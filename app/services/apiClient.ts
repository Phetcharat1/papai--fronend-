const API_BASE_URL =
    process.env.NEXT_PUBLIC_API_URL || "http://localhost:8888";

export async function apiFetch<T>(
    endpoint: string,
    options: RequestInit = {}
): Promise<T> {
    const url = `${API_BASE_URL}${endpoint}`;

    const response = await fetch(url, {
        ...options,
        headers: {
            "Content-Type": "application/json",
            ...options.headers,
        },
    });

    const data = await response.json().catch(() => null);

    if (!response.ok) {
        const message =
            data?.error || `API Error: ${response.status} ${response.statusText}`;
        throw new Error(message);
    }

    return data as T;
}