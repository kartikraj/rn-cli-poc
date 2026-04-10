/**
 * Shared API client for the app.
 * Centralises base URL configuration and exposes all 4 HTTP methods (GET, POST, PUT, DELETE).
 * Import the single `api` object throughout the app — never use raw `fetch` in feature modules.
 */

const BASE_URL = 'https://jsonplaceholder.typicode.com';

const buildUrl = (path: string): string => `${BASE_URL}${path}`;

const parseResponse = async <T>(response: Response, method: string, path: string): Promise<T> => {
  if (!response.ok) {
    throw new Error(`${method} ${path} failed with status ${response.status}`);
  }
  return response.json() as Promise<T>;
};

/**
 * Centralised HTTP client. Use `api.get`, `api.post`, `api.put`, or `api.delete`
 * in every feature API module.
 */
export const api = {
  /**
   * Sends a GET request and returns the parsed JSON body typed as T.
   * @param path - Relative path (e.g. '/posts').
   */
  get: async <T>(path: string): Promise<T> => {
    const response = await fetch(buildUrl(path));
    return parseResponse<T>(response, 'GET', path);
  },

  /**
   * Sends a POST request with a JSON body and returns the parsed response typed as T.
   * @param path - Relative path (e.g. '/posts').
   * @param body - Request payload (will be JSON-serialised).
   */
  post: async <T>(path: string, body: unknown): Promise<T> => {
    const response = await fetch(buildUrl(path), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    return parseResponse<T>(response, 'POST', path);
  },

  /**
   * Sends a PUT request with a JSON body and returns the parsed response typed as T.
   * @param path - Relative path (e.g. '/posts/1').
   * @param body - Request payload (will be JSON-serialised).
   */
  put: async <T>(path: string, body: unknown): Promise<T> => {
    const response = await fetch(buildUrl(path), {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    return parseResponse<T>(response, 'PUT', path);
  },

  /**
   * Sends a DELETE request and returns the parsed response typed as T.
   * @param path - Relative path (e.g. '/posts/1').
   */
  delete: async <T>(path: string): Promise<T> => {
    const response = await fetch(buildUrl(path), { method: 'DELETE' });
    return parseResponse<T>(response, 'DELETE', path);
  },
};
