import type { RequestConfig } from "./types";
import type { List } from "./utility_types";

export async function* iterateListPages<TParams, TResult extends List<any> | { object: "error" }>(
    resource: (params: TParams, config?: RequestConfig) => Promise<TResult>,
    params: TParams,
    config?: Omit<RequestConfig, "idempotencyKey">,
): AsyncGenerator<TResult, TResult, unknown> {
    let currentParams = { ...params };
    while (true) {
        const response = await resource(currentParams, config);
        if (response.object === "error") {
            yield response;
            return response;
        }
        yield response;
        if (!response.has_more) {
            break;
        }
        currentParams = {
            ...currentParams,
            starting_after: response.items[response.items.length - 1].id,
        };
    }

    return {
        object: "list",
        has_more: false,
        items: [],
    } satisfies List<any> as unknown as TResult;
}

export async function fetchListPages<TParams, TResult extends List<any> | { object: "error" }>(
    resource: (params: TParams, config?: RequestConfig) => Promise<TResult>,
    params: TParams,
    config: Omit<RequestConfig, "idempotencyKey"> & { maxItems?: number },
): Promise<TResult> {
    const items: any[] = [];
    let hasMore = true;

    for await (const response of iterateListPages(resource, params, config)) {
        if (response.object === "error") return response;

        hasMore = response.has_more;
        items.push(...response.items);

        if (config.maxItems && items.length >= config.maxItems) {
            items.splice(config.maxItems);
            break;
        }
    }

    return {
        object: "list",
        items,
        has_more: hasMore,
    } satisfies List<any> as unknown as TResult;
}
