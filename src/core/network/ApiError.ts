/**
 * ApiError — structured HTTP error wrapping AxiosError.
 * Carries status, method, and path so the UI can render meaningful messages.
 */
import type { AxiosError } from 'axios';

export class ApiError extends Error {
  readonly status: number;
  readonly path: string;
  readonly method: string;

  constructor(axiosError: AxiosError) {
    super(axiosError.message);
    this.name = 'ApiError';
    this.status = axiosError.response?.status ?? 0;
    this.path = axiosError.config?.url ?? '';
    this.method = (axiosError.config?.method ?? 'UNKNOWN').toUpperCase();
  }
}
