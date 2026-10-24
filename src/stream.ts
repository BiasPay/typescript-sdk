import { BiasError } from "./index";

/** Three missed heartbeats (the server sends one every 10 seconds). */
const IDLE_TIMEOUT_MS = 30_000;
const MAX_RECONNECT_DELAY_MS = 30_000;
/** How far before the last delivered event a catch-up looks, for events that committed after it. */
const CATCH_UP_OVERLAP_MS = 5_000;
const CATCH_UP_PAGE_SIZE = 100;
const SEEN_LIMIT = 1_000;

type Item = { id: string; created_at: number };

export type Connection = { response: Response; controller: AbortController };

export type StreamOptions = {
    first: Connection;
    connect: () => Promise<Connection>;
    /** A page of the same list, newest first. */
    list: (params: { limit: number; starting_after?: string }) => Promise<Connection>;
    limit?: number;
    signal?: AbortSignal;
};

/** Reads one connection's newline-delimited JSON, skipping heartbeats. Ends when the server closes it. */
export async function* readStream<T>({ response, controller }: Connection): AsyncGenerator<T> {
    if (!response.body) throw new Error("No body on fetch response");
    const reader = response.body.getReader();
    const decoder = new TextDecoder("utf-8");
    let buffered = "";
    try {
        for (;;) {
            const { value, done } = await readWithin(reader, IDLE_TIMEOUT_MS);
            buffered += done ? decoder.decode() : decoder.decode(value, { stream: true });
            const lines = buffered.split(/\r?\n/);
            buffered = done ? "" : lines.pop()!;
            for (const line of lines) {
                if (line.trim()) yield JSON.parse(line);
            }
            if (done) return;
        }
    } finally {
        controller.abort();
        reader.cancel().catch(() => {});
    }
}

/**
 * Yields a stream's items across reconnects. After a drop it reconnects with backoff, then lists what it missed while
 * down, skipping anything already delivered.
 */
export async function* reconnectingStream<T extends Item>(
    options: StreamOptions,
): AsyncGenerator<T> {
    const seen = new Set<string>();
    const connectedAt = serverTime(options.first.response);
    let lastCreatedAt: number | undefined;
    let delivered = 0;
    let failures = 0;
    let connection: Connection | undefined = options.first;

    function accept(item: T) {
        if (seen.has(item.id)) return false;
        seen.add(item.id);
        if (seen.size > SEEN_LIMIT) seen.delete(seen.values().next().value!);
        lastCreatedAt = Math.max(lastCreatedAt ?? item.created_at, item.created_at);
        delivered += 1;
        return true;
    }

    for (;;) {
        const openedAt = Date.now();
        let healthy = false;
        try {
            if (!connection) {
                connection = await options.connect();
                await check(connection.response);
                const floor =
                    lastCreatedAt === undefined ? connectedAt : lastCreatedAt - CATCH_UP_OVERLAP_MS;
                for (const item of await missed<T>(options, floor)) {
                    if (!accept(item)) continue;
                    healthy = true;
                    yield item;
                    if (delivered === options.limit) return;
                }
            }
            for await (const item of readStream<T>(connection)) {
                if (!accept(item)) continue;
                healthy = true;
                yield item;
                if (delivered === options.limit) return;
            }
        } catch (error) {
            if (options.signal?.aborted || error instanceof BiasError) throw error;
        } finally {
            connection?.controller.abort();
            connection = undefined;
        }

        if (healthy || Date.now() - openedAt >= IDLE_TIMEOUT_MS) failures = 0;
        await wait(backoff(failures), options.signal);
        failures += 1;
    }
}

/** Events created since `floor`, oldest first. */
async function missed<T extends Item>(options: StreamOptions, floor: number) {
    const items: T[] = [];
    let startingAfter: string | undefined;
    for (;;) {
        const { response } = await options.list({
            limit: CATCH_UP_PAGE_SIZE,
            starting_after: startingAfter,
        });
        await check(response);
        const page: { items: T[]; has_more: boolean } = await response.json();
        for (const item of page.items) {
            if (item.created_at < floor) return items.reverse();
            items.push(item);
        }
        if (!page.has_more || !page.items.length) return items.reverse();
        startingAfter = page.items.at(-1)!.id;
    }
}

/** Throws a `BiasError` for responses a reconnect can't fix, and a plain `Error` for those it might. */
async function check(response: Response) {
    if (response.ok) return;
    if (response.status === 408 || response.status === 429 || response.status >= 500) {
        await response.body?.cancel();
        throw new Error(`Event stream request failed with status ${response.status}`);
    }
    const body = await response.json().catch(() => undefined);
    throw new BiasError(
        body?.error?.message ?? `Event stream request failed with status ${response.status}`,
        body,
    );
}

async function readWithin(reader: ReadableStreamDefaultReader<Uint8Array>, ms: number) {
    let timer: ReturnType<typeof setTimeout> | undefined;
    const stalled = new Promise<never>((_, reject) => {
        timer = setTimeout(() => reject(new Error("Event stream stalled")), ms);
    });
    try {
        return await Promise.race([reader.read(), stalled]);
    } finally {
        clearTimeout(timer);
    }
}

function serverTime(response: Response) {
    const date = Date.parse(response.headers.get("date") ?? "");
    return Number.isNaN(date) ? Date.now() : date;
}

function backoff(failures: number) {
    const delay = Math.min(1_000 * 2 ** failures, MAX_RECONNECT_DELAY_MS);
    return delay * (0.5 + Math.random() / 2);
}

function wait(ms: number, signal: AbortSignal | undefined) {
    return new Promise<void>((resolve, reject) => {
        if (signal?.aborted) return reject(signal.reason);
        const timer = setTimeout(done, ms);
        signal?.addEventListener("abort", done, { once: true });
        function done() {
            clearTimeout(timer);
            signal?.removeEventListener("abort", done);
            if (signal?.aborted) reject(signal.reason);
            else resolve();
        }
    });
}
