import { describe, expect, it } from "bun:test";
import { fetchListPages, iterateListPages } from "../src/auto_pagination";

type Item = { id: string };
type Page = { object: "list"; items: Item[]; has_more: boolean };
type ApiError = { object: "error"; code: string };
type Params = { status: string; starting_after?: string };

describe("iterateListPages", () => {
    it("advances the cursor while retaining the original params and config", async () => {
        const calls: { params: Params; timeout?: number }[] = [];
        const resource = async (params: Params, config?: { timeout?: number }): Promise<Page> => {
            calls.push({ params, timeout: config?.timeout });
            return params.starting_after
                ? { object: "list", items: [{ id: "item_2" }], has_more: false }
                : { object: "list", items: [{ id: "item_1" }], has_more: true };
        };

        const pages: Page[] = [];
        for await (const page of iterateListPages(resource, { status: "paid" }, { timeout: 50 })) {
            pages.push(page);
        }

        expect(pages).toHaveLength(2);
        expect(calls).toEqual([
            { params: { status: "paid" }, timeout: 50 },
            { params: { status: "paid", starting_after: "item_1" }, timeout: 50 },
        ]);
    });
});

describe("fetchListPages", () => {
    it("combines pages and reports that pagination completed", async () => {
        const resource = async (params: Params): Promise<Page> =>
            params.starting_after
                ? { object: "list", items: [{ id: "item_2" }], has_more: false }
                : { object: "list", items: [{ id: "item_1" }], has_more: true };

        await expect(fetchListPages(resource, { status: "paid" }, {})).resolves.toEqual({
            object: "list",
            items: [{ id: "item_1" }, { id: "item_2" }],
            has_more: false,
        });
    });

    it("stops at maxItems and preserves whether more items are available", async () => {
        let calls = 0;
        const resource = async (): Promise<Page> => {
            calls++;
            return {
                object: "list",
                items: [{ id: "item_1" }, { id: "item_2" }, { id: "item_3" }],
                has_more: true,
            };
        };

        await expect(
            fetchListPages(resource, { status: "paid" }, { maxItems: 2 }),
        ).resolves.toEqual({
            object: "list",
            items: [{ id: "item_1" }, { id: "item_2" }],
            has_more: true,
        });
        expect(calls).toBe(1);
    });

    it("returns API errors instead of converting them to an empty list", async () => {
        const error: ApiError = { object: "error", code: "rate_limit" };
        const resource = async (): Promise<Page | ApiError> => error;

        await expect(fetchListPages(resource, { status: "paid" }, {})).resolves.toBe(error);
    });
});
