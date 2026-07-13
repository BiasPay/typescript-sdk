import { describe, expect, it } from "bun:test";
import { Bias, getId } from "../src";

describe("public package API", () => {
    it("constructs the client and exposes utility helpers", () => {
        expect(new Bias({ apiKey: "test_key" })).toBeDefined();
        expect(getId("cus_123")).toBe("cus_123");
        expect(getId({ id: "cus_456" })).toBe("cus_456");
    });
});
