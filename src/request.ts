import { BiasError } from "./index";
import { retry } from "./retry";
import type { RequestConfig, Resource } from "./types";

function makePath(path: string, params: Record<string, any>) {
    return path.replace(/\{([^}]+)\}/g, (_, key) => {
        if (params[key] === undefined) {
            throw new Error(`Missing required path parameter: ${key}`);
        }
        return params[key];
    });
}

/**
 * Selects specified properties from an object and returns a new object with only those properties.
 *
 * @param {T} obj - The source object to pick properties from.
 * @param {K} keys - An array of keys to select from the object.
 * @returns {Pick<T, K[number]>} A new object containing only the specified properties.
 *
 * @example
 * const obj = { a: 1, b: 2, c: 3 };
 * const result = pick(obj, ['a', 'c']);
 * // result is { a: 1, c: 3 }
 */
function pick<T extends Record<string, any>, K extends (keyof T)[]>(
    obj: T,
    keys: K,
): Pick<T, K[number]> {
    const result = {} as { [P in K[number]]: T[P] };
    for (const key of keys) {
        result[key] = obj[key];
    }
    return result;
}

function platformString() {
    if (typeof navigator !== "undefined") {
        return "Browser";
    }
    if (typeof Bun !== "undefined") {
        return `Bun/${Bun.version}`;
    }
    // @ts-expect-error
    if (typeof Deno !== "undefined") {
        // @ts-expect-error
        return `Deno/${Deno.version.deno}`;
    }
    if (typeof process !== "undefined") {
        return `Node/${process.version}`;
    }
    return "Unknown";
}

function buildFormData(data: Record<string, any>) {
    const formData = new FormData();
    for (const [key, value] of Object.entries(data)) {
        formData.append(key, value);
    }
    return formData;
}

export async function makeRequest(
    input: Record<string, any>,
    requestConfig: RequestConfig,
    { config, ...resource }: Resource,
): Promise<any> {
    const mergedConfig = { ...config, ...requestConfig };

    const params = [...resource.params.query, ...resource.params.path, ...resource.params.body];
    for (const key of Object.keys(input)) {
        if (!params.includes(key as any)) {
            throw new BiasError(`Unexpected parameter: ${key}`);
        }
    }

    const queryString = new URLSearchParams(
        Object.fromEntries(
            Object.entries(pick(input, resource.params.query))
                .filter(([, value]) => value !== undefined)
                .map(([key, value]) => [
                    key,
                    typeof value === "object" ? JSON.stringify(value) : value,
                ]),
        ),
    ).toString();

    const url = [
        mergedConfig.baseURL,
        makePath(resource.path, pick(input, resource.params.path)),
        queryString ? `?${queryString}` : "",
    ].join("");

    const bodyObject = pick(input, resource.params.body);

    const body = resource.params.body.length
        ? resource.contentType === "multipart/form-data"
            ? buildFormData(bodyObject)
            : JSON.stringify(bodyObject)
        : undefined;

    const idempotencyKey = mergedConfig.idempotencyKey ?? crypto.randomUUID();

    if (mergedConfig.signal?.aborted) {
        throw mergedConfig.signal.reason;
    }

    let controller!: AbortController;
    const response = await retry(async () => {
        controller = new AbortController();

        const onAbort = () => controller.abort(mergedConfig.signal!.reason);
        mergedConfig.signal?.addEventListener("abort", onAbort);

        const promise = mergedConfig.fetch!(url, {
            method: resource.method,
            body,
            headers: {
                "user-agent": `Bias JavaScript SDK/v1.0 (${platformString()})`,
                "api-version": "2025-07-01",
                ...(resource.method === "POST" || resource.method === "PATCH"
                    ? { "idempotency-key": idempotencyKey }
                    : undefined),
                ...(mergedConfig.apiKey !== null
                    ? { Authorization: `Bearer ${mergedConfig.apiKey}` }
                    : undefined),
                ...(resource.contentType === "application/json"
                    ? { "Content-Type": "application/json" }
                    : undefined),
                ...mergedConfig.headers,
            },
            signal: controller.signal,
        });
        const timeout = setTimeout(() => controller.abort(), mergedConfig.timeout);
        return await promise.finally(() => {
            clearTimeout(timeout);
            mergedConfig.signal?.removeEventListener("abort", onAbort);
        });
    }, mergedConfig.networkRetries ?? 1);

    if (input.stream === true && response.ok) {
        return parseJsonLines(response, controller);
    }

    const contentType = response.headers.get("Content-Type");
    if (contentType !== "application/json" && response.status >= 200 && response.status < 300) {
        const blob = await response.blob();
        // get file name
        const fileName = response.headers
            .get("Content-Disposition")
            ?.match(/filename="([^"]+)"/)?.[1];
        return new File([blob], fileName || "file", { type: blob.type });
    }

    return await response.json();
}

async function* readLines(reader: ReadableStreamDefaultReader<Uint8Array<ArrayBufferLike>>) {
    const utf8Decoder = new TextDecoder("utf-8");
    const { value, done } = await reader.read();
    let chunk = value ? utf8Decoder.decode(value, { stream: true }) : "";

    const re = /\r?\n/g;
    let startIndex = 0;
    let readerDone = done;

    for (;;) {
        const result = re.exec(chunk);
        if (!result) {
            if (readerDone) break;
            const remainder = chunk.substring(startIndex);
            const { value, done } = await reader.read();
            chunk = remainder + (value ? utf8Decoder.decode(value, { stream: true }) : "");
            readerDone = done;
            startIndex = re.lastIndex = 0;
            continue;
        }
        const line = chunk.substring(startIndex, result.index);
        if (line.length > 0) yield line;
        startIndex = re.lastIndex;
    }
    if (startIndex < chunk.length) {
        // The last line didn't end in a newline char
        const line = chunk.substring(startIndex);
        if (line.length > 0) yield line;
    }
}

async function* parseJsonLines(response: Response, controller: AbortController) {
    try {
        if (!response.body) throw new Error("No body on fetch response");
        const reader = response.body.getReader();
        for await (const line of readLines(reader)) {
            yield JSON.parse(line);
        }
    } finally {
        controller!.abort();
    }
}
