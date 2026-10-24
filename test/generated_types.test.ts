import { describe, expectTypeOf, it } from "bun:test";
import type { Bias, CustomerCreateParams } from "../src";

describe("generated SDK types", () => {
    it("keeps customer create params aligned with the client method", () => {
        expectTypeOf<Parameters<Bias["customers"]["create"]>[0]>().toEqualTypeOf<
            CustomerCreateParams | undefined
        >();
    });
});
