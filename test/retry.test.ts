import { describe, expect, it } from "bun:test";
import { retry } from "../src/retry";

describe("retry", () => {
    it("returns successful and non-retryable responses without retrying", async () => {
        let successAttempts = 0;
        const success = await retry(async () => {
            successAttempts++;
            return new Response(null, { status: 200 });
        }, 3);

        let clientErrorAttempts = 0;
        const clientError = await retry(async () => {
            clientErrorAttempts++;
            return new Response(null, { status: 400 });
        }, 3);

        expect(success.status).toBe(200);
        expect(successAttempts).toBe(1);
        expect(clientError.status).toBe(400);
        expect(clientErrorAttempts).toBe(1);
    });

    it("treats retries as attempts after the initial request", async () => {
        let attempts = 0;
        const response = await retry(async () => {
            attempts++;
            return new Response(null, { status: attempts === 1 ? 500 : 200 });
        }, 1);

        expect(response.status).toBe(200);
        expect(attempts).toBe(2);
    });

    it("retries network failures and returns the final retryable response", async () => {
        let networkAttempts = 0;
        const recovered = await retry(async () => {
            networkAttempts++;
            if (networkAttempts === 1) throw new TypeError("network unavailable");
            return new Response(null, { status: 200 });
        }, 1);

        let responseAttempts = 0;
        const exhausted = await retry(async () => {
            responseAttempts++;
            return new Response(null, { status: 429 });
        }, 2);

        expect(recovered.status).toBe(200);
        expect(networkAttempts).toBe(2);
        expect(exhausted.status).toBe(429);
        expect(responseAttempts).toBe(3);
    });

    it("does not retry replayed idempotent responses", async () => {
        let attempts = 0;
        const response = await retry(async () => {
            attempts++;
            return new Response(null, { status: 500, headers: { "idempotency-replay": "true" } });
        }, 3);

        expect(response.status).toBe(500);
        expect(attempts).toBe(1);
    });

    it("does not retry aborted requests", async () => {
        let attempts = 0;
        const error = new DOMException("cancelled", "AbortError");

        await expect(
            retry(async () => {
                attempts++;
                throw error;
            }, 3),
        ).rejects.toBe(error);
        expect(attempts).toBe(1);
    });
    it("does not retry abort errors from another realm", async () => {
        let attempts = 0;
        const error = { name: "AbortError", message: "cancelled" };

        await expect(
            retry(async () => {
                attempts++;
                throw error;
            }, 3),
        ).rejects.toBe(error);
        expect(attempts).toBe(1);
    });
});
