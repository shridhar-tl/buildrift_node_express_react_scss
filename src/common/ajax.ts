import { backendUrl } from './env.ts';

interface AjaxOptions {
    method?: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
    headers?: Record<string, string>;
    body?: unknown;
    signal?: AbortSignal;
}

export async function ajax<T = unknown>(path: string, options: AjaxOptions = {}): Promise<T> {
    const url = path.startsWith('http') ? path : `${backendUrl}${path.startsWith('/') ? path : `/${path}`}`;
    const headers: Record<string, string> = { 'Content-Type': 'application/json', ...(options.headers ?? {}) };
    const response = await fetch(url, {
        method: options.method ?? 'GET',
        headers,
        body: options.body === undefined ? undefined : JSON.stringify(options.body),
        signal: options.signal,
    });
    const text = await response.text();
    const json = text ? (JSON.parse(text) as unknown) : null;
    if (!response.ok) {
        let message = response.statusText;
        if (json && typeof json === 'object' && 'message' in json) {
            const candidate = (json as { message: unknown }).message;
            if (candidate) message = String(candidate);
        }
        throw new Error(message);
    }
    return json as T;
}

export default { ajax };
