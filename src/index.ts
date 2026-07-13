import { type Error as ApiError, resources } from "./generated";
import type { AssertExpandable, InstanceConfig } from "./types";

export * from "./auto_pagination";
export type { Expanded } from "./expands";
export type * from "./generated";
export type * from "./types";
export type { List } from "./utility_types";

export class BiasError extends Error {
    response?: ApiError;

    constructor(message: string, response?: ApiError) {
        super(message);
        this.name = "BiasError";
        this.response = response;
    }
}

type Resources = ReturnType<typeof resources>;
export interface Bias extends Resources {}

function createBias(options: InstanceConfig) {
    const fetch_ = options.fetch ?? globalThis.fetch.bind(globalThis);
    if (!fetch_) throw new BiasError("No fetch implementation available");
    if (options.apiKey == null) throw new BiasError("No API key provided");

    const baseURL = options.baseURL ?? "https://api.biaspay.com";
    const networkRetries = options.networkRetries ?? 1;
    const timeout = options.timeout ?? 30_000;

    return resources({
        apiKey: options.apiKey,
        fetch: fetch_,
        baseURL,
        networkRetries,
        timeout,
        headers: options.headers,
    });
}

export const Bias = createBias as unknown as {
    new (options: InstanceConfig): Bias;
};

export function assertExpanded<T>(value: AssertExpandable<T>) {
    if (typeof value === "string")
        throw new BiasError(
            `The field/value provided was not expanded in the request. Expected object, received ${value}.`,
        );
    return value as Exclude<T, string>;
}

export function getId(field: string | { id: string }): string {
    return typeof field === "string" ? field : field.id;
}
