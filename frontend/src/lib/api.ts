const configuredBaseUrl = import.meta.env.VITE_API_BASE_URL?.trim();
export const API_BASE_URL = configuredBaseUrl && configuredBaseUrl.length > 0 ? configuredBaseUrl.replace(/\/$/, "") : "";

export async function fetchJson<T>(path: string, init?: RequestInit): Promise<T> {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const response = await fetch(`${API_BASE_URL}${normalizedPath}`, init);

  if (!response.ok) {
    const rawText = await response.text();
    let message = rawText;

    try {
      const parsed = JSON.parse(rawText) as { detail?: string; message?: string };
      message = parsed.detail ?? parsed.message ?? rawText;
    } catch {
      // Fall back to the raw response text when the backend does not return JSON.
    }

    throw new Error(message || `Request failed with status ${response.status}`);
  }

  return response.json() as Promise<T>;
}
