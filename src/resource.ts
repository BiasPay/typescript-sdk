import { makeRequest } from "./request";
import type { RequestConfig, Resource } from "./types";

export function resource<T extends Record<string, any>>(resource: Resource) {
    return (
        pathParams: Record<string, any>,
        otherParams: T | undefined,
        config: RequestConfig | undefined,
    ): Promise<any> => {
        const mergedParams = { ...pathParams, ...otherParams };
        return makeRequest((mergedParams as T) ?? {}, config ?? {}, resource);
    };
}
