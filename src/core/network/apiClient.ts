/**
 * apiClient — Axios-based HTTP client with a composable interceptor pipeline.
 * Backwards compatible: existing api.get/post/put/delete calls work unchanged.
 * Pass options.skipAuth = true for unauthenticated endpoints (login, register).
 * Pass options.retry to override the global retry config for a specific call.
 */
import './axiosConfigTypes';
import axios from 'axios';
import type { AxiosRequestConfig } from 'axios';
import { authInterceptor } from './interceptors/authInterceptor';
import { createRetryInterceptor } from './interceptors/retryInterceptor';
import type { RetryConfig } from './interceptors/retryInterceptor';

const BASE_URL = 'https://jsonplaceholder.typicode.com';

export const axiosInstance = axios.create({ baseURL: BASE_URL });

axiosInstance.interceptors.request.use(authInterceptor);
axiosInstance.interceptors.response.use(
  response => response,
  createRetryInterceptor(axiosInstance, {
    retryableStatuses: [503],
    maxRetries: 3,
    baseDelayMs: 300,
  }),
);

export interface ApiRequestOptions {
  /** Set to true to skip Authorization header injection (e.g., login, register). */
  skipAuth?: boolean;
  /** Override global retry defaults for this specific call. */
  retry?: Partial<RetryConfig>;
}

const buildConfig = (options?: ApiRequestOptions): AxiosRequestConfig => ({
  _skipAuth: options?.skipAuth ?? false,
  _retryConfig: options?.retry,
});

/**
 * Centralised HTTP client. Use api.get, api.post, api.put, or api.delete
 * in every feature API module. Pass options for per-call auth/retry control.
 */
export const api = {
  /**
   * Sends a GET request and returns the parsed JSON body typed as T.
   * @param path - Relative path (e.g. '/posts').
   * @param options - Optional skipAuth and retry overrides.
   */
  get: <T>(path: string, options?: ApiRequestOptions): Promise<T> =>
    axiosInstance.get<T>(path, buildConfig(options)).then(r => r.data),

  /**
   * Sends a POST request with a JSON body and returns the parsed response typed as T.
   * @param path - Relative path (e.g. '/posts').
   * @param body - Request payload (will be JSON-serialised by Axios).
   * @param options - Optional skipAuth and retry overrides.
   */
  post: <T>(path: string, body: unknown, options?: ApiRequestOptions): Promise<T> =>
    axiosInstance.post<T>(path, body, buildConfig(options)).then(r => r.data),

  /**
   * Sends a PUT request with a JSON body and returns the parsed response typed as T.
   * @param path - Relative path (e.g. '/posts/1').
   * @param body - Request payload (will be JSON-serialised by Axios).
   * @param options - Optional skipAuth and retry overrides.
   */
  put: <T>(path: string, body: unknown, options?: ApiRequestOptions): Promise<T> =>
    axiosInstance.put<T>(path, body, buildConfig(options)).then(r => r.data),

  /**
   * Sends a DELETE request and returns the parsed response typed as T.
   * @param path - Relative path (e.g. '/posts/1').
   * @param options - Optional skipAuth and retry overrides.
   */
  delete: <T>(path: string, options?: ApiRequestOptions): Promise<T> =>
    axiosInstance.delete<T>(path, buildConfig(options)).then(r => r.data),
};
