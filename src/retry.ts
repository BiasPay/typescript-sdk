function shouldRetry({ status }: { status: number }) {
    return status === 429 || status >= 500;
}

function timeoutTime(i: number) {
    const maxTimeout = 1000 * 15; // 15 seconds
    return Math.min(2 ** i * 10, maxTimeout);
}

export function retry(fn: () => Promise<Response>, retries: number): Promise<Response> {
    if (!retries) {
        return fn();
    }

    return new Promise<Response>(async (resolve, reject) => {
        for (let i = 0; i < retries; i++) {
            try {
                const response = await fn();
                if (response.ok) {
                    resolve(response);
                    return;
                }
                if (!shouldRetry(response)) {
                    resolve(response);
                    return;
                }
                if (i === retries - 1) {
                    resolve(response);
                    return;
                }
            } catch (error) {
                if (i === retries - 1 || (error instanceof Error && error.name === "AbortError")) {
                    reject(error);
                    return;
                }
            }

            await new Promise((resolve) => setTimeout(resolve, timeoutTime(i)));
        }
    });
}
