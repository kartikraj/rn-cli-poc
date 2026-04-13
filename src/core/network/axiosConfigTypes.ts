/**
 * axiosConfigTypes — TypeScript module augmentation adding custom fields to
 * Axios's InternalAxiosRequestConfig. Import this file once at app startup.
 */
import type { RetryConfig } from './interceptors/retryInterceptor';

declare module 'axios' {
  /**
   * Extends both AxiosRequestConfig (call-site type) and InternalAxiosRequestConfig
   * (interceptor type) so custom fields are accepted at every stage of the pipeline.
   */
  interface AxiosRequestConfig {
    _skipAuth?: boolean;
    _retryConfig?: Partial<RetryConfig>;
    _retryCount?: number;
    _refreshAttempted?: boolean;
  }

  interface InternalAxiosRequestConfig {
    _skipAuth?: boolean;
    _retryConfig?: Partial<RetryConfig>;
    _retryCount?: number;
    _refreshAttempted?: boolean;
  }
}
