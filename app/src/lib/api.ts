const BASE = import.meta.env.VITE_API_URL ?? '';

export async function api<T>(path: string): Promise<T | null> {
    try {
        const res = await fetch(`${BASE}${path}`, {
            headers: { Accept: 'application/json' },
        });
        if (!res.ok) return null;
        return (await res.json()) as T;
    } catch {
        return null;
    }
}