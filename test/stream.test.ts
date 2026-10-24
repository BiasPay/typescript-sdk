import { afterEach, beforeEach, describe, expect, it, jest } from "bun:test";
import { BiasError } from "../src";
import { makeRequest } from "../src/request";
import type { Resource } from "../src/types";

const encoder = new TextEncoder();

function event(id: string, created_at: number) {
    return { object: "event", id, created_at };
}

type Stream = ReturnType<typeof openStream>;

function openStream(date?: number) {
    let controller!: ReadableStreamDefaultController<Uint8Array>;
    const body = new ReadableStream<Uint8Array>({
        start(c) {
            controller = c;
        },
    });
    const headers: Record<string, string> = { "Content-Type": "application/x-ndjson" };
    if (date !== undefined) headers.Date = new Date(date).toUTCString();
    return {
        response: new Response(body, { headers }),
        send(...events: unknown[]) {
            controller.enqueue(
                encoder.encode(events.map((e) => `${JSON.stringify(e)}\n`).join("")),
            );
        },
        heartbeat() {
            controller.enqueue(encoder.encode(" "));
        },
        close() {
            controller.close();
        },
        error(reason: unknown) {
            controller.error(reason);
        },
    };
}

/** A fake API: stream requests take the next queued stream response, list requests the next queued page. */
function fakeServer() {
    const streams: (Stream | Response)[] = [];
    const pages: Response[] = [];
    const streamRequests: URL[] = [];
    const listRequests: URL[] = [];

    const fetch = async (input: RequestInfo | URL, init?: RequestInit) => {
        const url = new URL(input.toString());
        const isStream = url.searchParams.get("stream") === "true";
        (isStream ? streamRequests : listRequests).push(url);
        const next = isStream ? streams.shift() : pages.shift();
        if (!next) throw new TypeError("fetch failed");
        if (next instanceof Response) return next;
        init?.signal?.addEventListener("abort", () => {
            try {
                next.error(init.signal!.reason);
            } catch {}
        });
        return next.response;
    };

    return {
        fetch,
        streamRequests,
        listRequests,
        stream(date?: number) {
            const stream = openStream(date);
            streams.push(stream);
            return stream;
        },
        failStream(status: number, body: unknown = {}) {
            streams.push(Response.json(body, { status }));
        },
        page(items: unknown[], has_more = false) {
            pages.push(Response.json({ object: "list", items, has_more }));
        },
    };
}

function eventsResource(fetch: Resource["config"]["fetch"]): Resource {
    return {
        path: "/v1/events",
        method: "GET",
        params: {
            path: [],
            query: ["expand", "ending_before", "starting_after", "limit", "stream", "filters"],
            body: [],
        },
        config: {
            apiKey: "test_key",
            baseURL: "https://api.example.test",
            fetch,
            networkRetries: 0,
            timeout: 1_000,
        },
    };
}

const flush = () => new Promise((resolve) => setImmediate(resolve));

/** Advances fake time in small steps, letting the stream's promises settle between them. */
async function advance(ms: number) {
    for (let elapsed = 0; elapsed < ms; elapsed += 100) {
        await flush();
        jest.advanceTimersByTime(100);
    }
    await flush();
}

function collect(stream: AsyncIterable<{ id: string }>) {
    const ids: string[] = [];
    const done = (async () => {
        for await (const item of stream) ids.push(item.id);
    })();
    const result = { ids, error: undefined as unknown, done };
    done.catch((error) => (result.error = error));
    return result;
}

describe("event streams", () => {
    beforeEach(() => jest.useFakeTimers());
    afterEach(() => jest.useRealTimers());

    it("reconnects after the stream ends and lists what it missed", async () => {
        const server = fakeServer();
        const first = server.stream();
        const stream = await makeRequest(
            { stream: true, filters: { type: "customer.created" } },
            {},
            eventsResource(server.fetch),
        );
        const result = collect(stream);

        first.send(event("evt_1", 10_000));
        await advance(0);
        expect(result.ids).toEqual(["evt_1"]);

        const second = server.stream();
        server.page([event("evt_3", 30_000), event("evt_2", 20_000), event("evt_1", 10_000)]);
        first.close();
        await advance(1_000);
        second.send(event("evt_3", 30_000), event("evt_4", 40_000));
        await advance(0);

        expect(result.ids).toEqual(["evt_1", "evt_2", "evt_3", "evt_4"]);
        expect(server.streamRequests).toHaveLength(2);
        const list = server.listRequests[0]!.searchParams;
        expect(list.get("stream")).toBeNull();
        expect(list.get("limit")).toBe("100");
        expect(list.get("filters")).toBe('{"type":"customer.created"}');
        expect(result.error).toBeUndefined();
    });

    it("catches up from when it first connected if nothing was delivered", async () => {
        const server = fakeServer();
        const connectedAt = Date.UTC(2026, 0, 1);
        const first = server.stream(connectedAt);
        const result = collect(
            await makeRequest({ stream: true }, {}, eventsResource(server.fetch)),
        );

        server.stream();
        server.page(
            [event("evt_4", connectedAt + 4_000), event("evt_3", connectedAt + 3_000)],
            true,
        );
        server.page(
            [event("evt_2", connectedAt + 2_000), event("evt_1", connectedAt - 1_000)],
            true,
        );
        first.close();
        await advance(1_000);

        expect(result.ids).toEqual(["evt_2", "evt_3", "evt_4"]);
        expect(server.listRequests.map((url) => url.searchParams.get("starting_after"))).toEqual([
            null,
            "evt_3",
        ]);
    });

    it("reconnects when the stream stalls", async () => {
        const server = fakeServer();
        const first = server.stream();
        const result = collect(
            await makeRequest({ stream: true }, {}, eventsResource(server.fetch)),
        );

        const second = server.stream();
        server.page([]);
        first.heartbeat();
        await advance(29_000);
        expect(server.streamRequests).toHaveLength(1);
        await advance(2_000);
        expect(server.streamRequests).toHaveLength(2);

        second.send(event("evt_1", Date.now()));
        await advance(0);
        expect(result.ids).toEqual(["evt_1"]);
    });

    it("retries transient failures and throws on the rest", async () => {
        const server = fakeServer();
        const first = server.stream();
        const result = collect(
            await makeRequest({ stream: true }, {}, eventsResource(server.fetch)),
        );

        server.failStream(503);
        server.failStream(401, {
            object: "error",
            error: { type: "authentication_error", message: "Invalid API key" },
        });
        first.close();
        await advance(10_000);

        expect(server.streamRequests).toHaveLength(3);
        expect(result.error).toBeInstanceOf(BiasError);
        expect((result.error as BiasError).message).toBe("Invalid API key");
    });

    it("counts its limit across reconnects", async () => {
        const server = fakeServer();
        const first = server.stream();
        const result = collect(
            await makeRequest({ stream: true, limit: 2 }, {}, eventsResource(server.fetch)),
        );

        first.send(event("evt_1", Date.now()));
        server.stream();
        server.page([event("evt_3", Date.now()), event("evt_2", Date.now())]);
        first.close();
        await advance(1_000);
        await result.done;

        expect(result.ids).toEqual(["evt_1", "evt_2"]);
    });

    it("stops reconnecting when the caller aborts", async () => {
        const server = fakeServer();
        const first = server.stream();
        const controller = new AbortController();
        const reason = new Error("caller cancelled");
        const result = collect(
            await makeRequest(
                { stream: true },
                { signal: controller.signal },
                eventsResource(server.fetch),
            ),
        );

        first.close();
        await advance(0);
        controller.abort(reason);
        await advance(0);

        expect(result.error).toBe(reason);
        expect(server.streamRequests).toHaveLength(1);
    });

    it("ends with the connection when reconnecting is off", async () => {
        const server = fakeServer();
        const first = server.stream();
        const result = collect(
            await makeRequest({ stream: true }, { reconnect: false }, eventsResource(server.fetch)),
        );

        first.send(event("evt_1", Date.now()));
        first.close();
        await result.done;

        expect(result.ids).toEqual(["evt_1"]);
        expect(server.streamRequests).toHaveLength(1);
    });
});
