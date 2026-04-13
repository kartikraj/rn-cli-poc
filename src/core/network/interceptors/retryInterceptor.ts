/**
 * retryInterceptor — Axios error interceptor with configurable retry logic.
 * Per-request _retryConfig is merged on top of global defaults.
 * 503 (and other configured statuses): exponential backoff up to maxRetries.
 * 401 on authenticated requests: executeRefresh() then retry once.
 */
import type { AxiosInstance, AxiosError } from 'axios';
import { ApiError } from '../ApiError';
import { executeRefresh } from '../tokenRefreshService';

export interface RetryConfig {
  /** HTTP status codes that should trigger a backoff retry. */
  retryableStatuses: number[];
  /** Maximum number of backoff retry attempts. */
  maxRetries: number;
  /** Base delay in ms; actual delay = baseDelayMs * 2^retryCount. */
  baseDelayMs: number;
}

const GLOBAL_DEFAULTS: RetryConfig = {
  retryableStatuses: [503],
  maxRetries: 3,
  baseDelayMs: 300,
};

const sleep = (ms: number): Promise<void> =>
  new Promise(resolve => setTimeout(resolve, ms));

/**
 * Creates an Axios response error interceptor.
 * @param axiosInstance - The same instance used for API calls, needed to re-issue requests.
 * @param globalConfig - Global retry defaults (overridable per-request via _retryConfig).
 */
export const createRetryInterceptor = (
  axiosInstance: AxiosInstance,
  globalConfig: Partial<RetryConfig> = {},
) => {
  const globalResolved: RetryConfig = { ...GLOBAL_DEFAULTS, ...globalConfig };

  return async (error: AxiosError): Promise<unknown> => {
    const status = error.response?.status;
    const reqConfig = error.config;

    if (reqConfig === undefined) {
      return Promise.reject(new ApiError(error));
    }

    // Merge per-request override on top of global resolved config
    const effective: RetryConfig = {
      ...globalResolved,
      ...(reqConfig._retryConfig ?? {}),
    };

    const retryCount = reqConfig._retryCount ?? 0;

    // 401 path: attempt token refresh then retry once.
    // Skipped when _skipAuth is true (login/register — their 401 is expected).
    if (
      status === 401 &&
      reqConfig._skipAuth !== true &&
      reqConfig._refreshAttempted !== true
    ) {
      reqConfig._refreshAttempted = true;
      const newToken = await executeRefresh();
      if (newToken !== null) {
        // Auth interceptor will pick up the refreshed token on retry
        return axiosInstance.request(reqConfig);
      }
      // Refresh failed or returned null — fall through to ApiError
    }

    // Backoff retry for 503 and other configured retryable statuses
    if (
      status !== undefined &&
      effective.retryableStatuses.includes(status) &&
      retryCount < effective.maxRetries
    ) {
      const delay = effective.baseDelayMs * Math.pow(2, retryCount);
      await sleep(delay);
      reqConfig._retryCount = retryCount + 1;
      return axiosInstance.request(reqConfig);
    }

    return Promise.reject(new ApiError(error));
  };
};
