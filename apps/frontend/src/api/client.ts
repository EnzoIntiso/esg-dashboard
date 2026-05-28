/**
 * Thin HTTP client wrapper for the mock API.
 * Provides a typed, generic GET function with error handling.
 * Uses native fetch — no axios dependency needed for simple GET requests.
 *
 * The base URL defaults to localhost:3001 but can be overridden
 * via the VITE_API_URL environment variable for deployment flexibility.
 */

const API_BASE = import.meta.env.VITE_API_URL ?? "http://localhost:3001";

/**
 * Perform a typed GET request against the mock API.
 * @param path - API path (e.g., "/api/overview")
 * @returns Parsed JSON response cast to type T
 * @throws Error with status code and status text on non-2xx responses
 */
export async function apiGet<T>(path: string): Promise<T> {
  const response = await fetch(`${API_BASE}${path}`);

  if (!response.ok) {
    throw new Error(
      `API request failed: ${response.status} ${response.statusText} (${path})`
    );
  }

  return response.json() as Promise<T>;
}
