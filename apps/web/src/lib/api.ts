export async function apiFetch<T = unknown>(
  path: string,
  init?: RequestInit
): Promise<T> {
  const isFormData = init?.body instanceof FormData;

  let res: Response;
  try {
    // Routed through the same-origin /api rewrite in next.config.ts so the
    // session cookie set by the backend lands on this domain, not the
    // backend's own — otherwise cross-domain cookies never reach it.
    res = await fetch(`/api${path}`, {
      ...init,
      credentials: "include",
      headers: {
        ...(init?.body && !isFormData ? { "Content-Type": "application/json" } : {}),
        ...init?.headers,
      },
    });
  } catch (networkError) {
    // Full technical detail stays in the console for debugging — the user
    // never sees "TypeError: Failed to fetch" or similar.
    console.error(`[api] network error on ${init?.method ?? "GET"} ${path}`, networkError);
    throw new Error("Could not reach the server. Please check your connection and try again.");
  }

  if (!res.ok) {
    const body = await res.json().catch(() => null);
    // The backend's global exception filter already guarantees body.message
    // is a safe, user-facing string (never a raw stack trace or DB error) —
    // still log the full response here so the browser console has context.
    console.error(`[api] ${init?.method ?? "GET"} ${path} -> ${res.status}`, body);
    throw new Error(body?.message || "Something went wrong. Please try again.");
  }

  if (res.status === 204) return undefined as T;
  return res.json();
}
