import { describe, expect, it } from "bun:test";
import { assertExpanded, Bias, BiasError, getId } from "../src";

describe("public package API", () => {
    it("constructs the client and exposes utility helpers", () => {
        expect(new Bias({ apiKey: "test_key" })).toBeDefined();
        expect(getId("cus_123")).toBe("cus_123");
        expect(getId({ id: "cus_456" })).toBe("cus_456");
    });

    it("connects generated customer params to the public HTTP client", async () => {
        let requestedURL: string | undefined;
        let requestedInit: RequestInit | undefined;
        const customer = { object: "customer", id: "cus_123", name: "Acme" };
        const client = new Bias({
            apiKey: "test_key",
            baseURL: "https://api.example.test",
            networkRetries: 0,
            fetch: async (input, init) => {
                requestedURL = input.toString();
                requestedInit = init;
                return new Response(JSON.stringify(customer), {
                    headers: { "Content-Type": "application/json" },
                });
            },
        });

        const result = await client.customers.create({ name: "Acme" });

        expect(requestedURL).toBe("https://api.example.test/v1/customers");
        expect(requestedInit!.method).toBe("POST");
        expect(requestedInit!.body).toBe(JSON.stringify({ name: "Acme" }));
        expect(result).toEqual(customer as typeof result);
    });

    it("asserts that expandable values were requested as objects", () => {
        const expanded = { id: "cus_123" };
        expect(assertExpanded(expanded as string | { id: string })).toBe(expanded);
        expect(() => assertExpanded("cus_123" as string | { id: string })).toThrow(BiasError);
    });
});
