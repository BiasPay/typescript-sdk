function shouldRetry(response: Response) {
    // A replayed response is the stored outcome for this idempotency key; retrying returns it again.
    if (response.headers.get("idempotency-replay") === "true") return false;
    return response.status === 429 || response.status >= 500;
}

function timeoutTime(i: number) {
    const maxTimeout = 1000 * 15; // 15 seconds
    return Math.min(2 ** i * 10, maxTimeout);
}

export async function retry(fn: () => Promise<Response>, retries: number): Promise<Response> {
    const retryCount = Math.max(0, Math.floor(retries));

    for (let i = 0; i <= retryCount; i++) {
        try {
            const response = await fn();
            if (response.ok || !shouldRetry(response) || i === retryCount) {
                return response;
            }
        } catch (error) {
            if (
                i === retryCount ||
                (typeof error === "object" &&
                    error !== null &&
                    "name" in error &&
                    error.name === "AbortError")
            ) {
                throw error;
            }
        }

        await new Promise((resolve) => setTimeout(resolve, timeoutTime(i)));
    }

    throw new Error("Retry loop exited unexpectedly");
}
