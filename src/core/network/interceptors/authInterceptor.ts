/**
 * authInterceptor — Axios request interceptor that injects the Bearer token.
 * Skipped entirely when config._skipAuth is true (e.g., login, register).
 */
import type { InternalAxiosRequestConfig } from 'axios';
import { getToken } from '../authTokenProvider';

export const authInterceptor = (
  config: InternalAxiosRequestConfig,
): InternalAxiosRequestConfig => {
  if (config._skipAuth === true) {
    return config;
  }
  const token = getToken();
  if (token !== null) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
};
