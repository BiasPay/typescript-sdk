import { describe, expect, it } from "bun:test";
import { BiasError } from "../src";
import { makeRequest } from "../src/request";
import type { Resource } from "../src/types";

function jsonResponse(body: unknown, status = 200, contentType = "application/json") {
    return new Response(JSON.stringify(body), {
        status,
        headers: { "Content-Type": contentType },
    });
}

function makeResource(
    fetch: Resource["config"]["fetch"],
    overrides: Partial<Resource> = {},
): Resource {
    return {
        path: "/v1/widgets/{id}",
        method: "POST",
        contentType: "application/json",
        params: {
            path: ["id"],
            query: ["expand", "filters"],
            body: ["name", "metadata"],
        },
        config: {
            apiKey: "test_key",
            baseURL: "https://api.example.test",
            fetch,
            networkRetries: 0,
            timeout: 1_000,
        },
        ...overrides,
    };
}

describe("makeRequest", () => {
    it("serializes path, query, and JSON body params into the request", async () => {
        let requestedURL: string | undefined;
        let requestedInit: RequestInit | undefined;
        const fetch = async (input: RequestInfo | URL, init?: RequestInit) => {
            requestedURL = input.toString();
            requestedInit = init;
            return jsonResponse({ object: "widget", id: "wid_123" });
        };

        const result = await makeRequest(
            {
                id: "wid_123",
                expand: "owner",
                filters: { active: true },
                name: "Example",
                metadata: { source: "test" },
            },
            { idempotencyKey: "idem_123", headers: { "x-client-header": "present" } },
            makeResource(fetch),
        );

        const url = new URL(requestedURL!);
        const headers = new Headers(requestedInit!.headers);
        expect(`${url.origin}${url.pathname}`).toBe("https://api.example.test/v1/widgets/wid_123");
        expect(url.searchParams.get("expand")).toBe("owner");
        expect(url.searchParams.get("filters")).toBe(JSON.stringify({ active: true }));
        expect(requestedInit!.method).toBe("POST");
        expect(requestedInit!.body).toBe(
            JSON.stringify({ name: "Example", metadata: { source: "test" } }),
        );
        expect(headers.get("authorization")).toBe("Bearer test_key");
        expect(headers.get("content-type")).toBe("application/json");
        expect(headers.get("idempotency-key")).toBe("idem_123");
        expect(headers.get("x-client-header")).toBe("present");
        expect(result).toEqual({ object: "widget", id: "wid_123" });
    });

    it("rejects unexpected and missing path parameters before fetching", async () => {
        let calls = 0;
        const fetch = async () => {
            calls++;
            return jsonResponse({});
        };
        const resource = makeResource(fetch);

        await expect(makeRequest({ id: "wid_123", surprise: true }, {}, resource)).rejects.toEqual(
            new BiasError("Unexpected parameter: surprise"),
        );
        await expect(makeRequest({ name: "Missing ID" }, {}, resource)).rejects.toThrow(
            "Missing required path parameter: id",
        );
        expect(calls).toBe(0);
    });

    it("uses FormData for multipart request bodies", async () => {
        let submittedBody: FormData | undefined;
        const fetch = async (_input: RequestInfo | URL, init?: RequestInit) => {
            submittedBody = init?.body as FormData;
            return jsonResponse({ object: "file" });
        };
        const file = new File(["contents"], "proof.txt", { type: "text/plain" });
        const resource = makeResource(fetch, {
            path: "/v1/files",
            contentType: "multipart/form-data",
            params: { path: [], query: [], body: ["file", "purpose"] },
        });

        await makeRequest({ file, purpose: "dispute_evidence" }, {}, resource);

        expect(submittedBody).toBeInstanceOf(FormData);
        const submittedFile = submittedBody!.get("file") as File;
        expect(submittedFile.name).toBe("proof.txt");
        expect(submittedFile.type).toStartWith("text/plain");
        expect(await submittedFile.text()).toBe("contents");
        expect(submittedBody!.get("purpose")).toBe("dispute_evidence");
    });

    it("omits undefined multipart request fields", async () => {
        let submittedBody: FormData | undefined;
        const fetch = async (_input: RequestInfo | URL, init?: RequestInit) => {
            submittedBody = init?.body as FormData;
            return jsonResponse({ object: "file" });
        };
        const file = new File(["contents"], "proof.txt", { type: "text/plain" });
        const resource = makeResource(fetch, {
            path: "/v1/files",
            contentType: "multipart/form-data",
            params: { path: [], query: [], body: ["file", "purpose", "merchant"] },
        });

        await makeRequest({ file, purpose: "dispute_evidence", merchant: undefined }, {}, resource);

        expect(submittedBody).toBeInstanceOf(FormData);
        expect(submittedBody!.has("merchant")).toBeFalse();
    });

    it("parses JSON content types with parameters", async () => {
        const fetch = async () =>
            jsonResponse({ object: "widget" }, 200, "application/json; charset=utf-8");

        await expect(makeRequest({ id: "wid_123" }, {}, makeResource(fetch))).resolves.toEqual({
            object: "widget",
        });
    });

    it("returns successful binary responses as named files", async () => {
        const fetch = async () =>
            new Response("document", {
                status: 200,
                headers: {
                    "Content-Type": "application/pdf",
                    "Content-Disposition": 'attachment; filename="invoice.pdf"',
                },
            });

        const result = await makeRequest({ id: "wid_123" }, {}, makeResource(fetch));

        expect(result).toBeInstanceOf(File);
        expect(result.name).toBe("invoice.pdf");
        expect(result.type).toBe("application/pdf");
        expect(await result.text()).toBe("document");
    });

    it("streams newline-delimited JSON across response chunks", async () => {
        let requestSignal: AbortSignal | undefined;
        const body = new ReadableStream<Uint8Array>({
            start(controller) {
                controller.enqueue(new TextEncoder().encode('{"id":"one"}\n{"id":'));
                controller.enqueue(new TextEncoder().encode('"two"}\n'));
                controller.close();
            },
        });
        const fetch = async (_input: RequestInfo | URL, init?: RequestInit) => {
            requestSignal = init?.signal ?? undefined;
            return new Response(body, { headers: { "Content-Type": "application/x-ndjson" } });
        };
        const resource = makeResource(fetch, {
            method: "GET",
            params: { path: ["id"], query: ["stream"], body: [] },
        });

        const stream = await makeRequest(
            { id: "wid_123", stream: true },
            { reconnect: false },
            resource,
        );
        const values = [];
        for await (const value of stream) values.push(value);

        expect(values).toEqual([{ id: "one" }, { id: "two" }]);
        expect(requestSignal!.aborted).toBe(true);
    });

    it("honors an already-aborted caller signal without fetching", async () => {
        let calls = 0;
        const fetch = async () => {
            calls++;
            return jsonResponse({});
        };
        const controller = new AbortController();
        const reason = new Error("caller cancelled");
        controller.abort(reason);

        await expect(
            makeRequest({ id: "wid_123" }, { signal: controller.signal }, makeResource(fetch)),
        ).rejects.toBe(reason);
        expect(calls).toBe(0);
    });

    it("aborts an in-flight request when its timeout expires", async () => {
        let requestSignal: AbortSignal | undefined;
        const fetch = async (_input: RequestInfo | URL, init?: RequestInit): Promise<Response> => {
            requestSignal = init?.signal ?? undefined;
            return await new Promise((_resolve, reject) => {
                requestSignal!.addEventListener("abort", () => reject(requestSignal!.reason));
            });
        };

        await expect(
            makeRequest({ id: "wid_123" }, { timeout: 5 }, makeResource(fetch)),
        ).rejects.toMatchObject({ name: "AbortError" });
        expect(requestSignal!.aborted).toBe(true);
    });

    it("omits bodies and idempotency keys from GET requests", async () => {
        let requestedInit: RequestInit | undefined;
        const fetch = async (_input: RequestInfo | URL, init?: RequestInit) => {
            requestedInit = init;
            return jsonResponse({ object: "widget" });
        };
        const resource = makeResource(fetch, {
            method: "GET",
            contentType: undefined,
            params: { path: ["id"], query: [], body: [] },
        });

        await makeRequest({ id: "wid_123" }, {}, resource);

        expect(requestedInit!.body).toBeUndefined();
        expect(new Headers(requestedInit!.headers).has("idempotency-key")).toBe(false);
    });

    it("reuses one idempotency key across retries", async () => {
        const keys: (string | null)[] = [];
        let attempts = 0;
        const fetch = async (_input: RequestInfo | URL, init?: RequestInit) => {
            attempts++;
            keys.push(new Headers(init?.headers).get("idempotency-key"));
            return attempts === 1
                ? jsonResponse({ object: "error" }, 500)
                : jsonResponse({ ok: true });
        };

        await expect(
            makeRequest(
                { id: "wid_123" },
                { idempotencyKey: "idem_stable" },
                makeResource(fetch, {
                    config: { ...makeResource(fetch).config, networkRetries: 1 },
                }),
            ),
        ).resolves.toEqual({ ok: true });
        expect(keys).toEqual(["idem_stable", "idem_stable"]);
    });
});
