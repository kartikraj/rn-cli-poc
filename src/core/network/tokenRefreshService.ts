/**
 * tokenRefreshService — pluggable token refresh mechanism.
 * Default implementation is a no-op. Wire in a real refresh API via
 * setRefreshTokenFn when ready (e.g., a call to /auth/refresh).
 */
import { setTokenGetter } from './authTokenProvider';

type RefreshFn = () => Promise<string | null>;

/** Dummy default: always resolves to null (no refresh available yet). */
let _refreshFn: RefreshFn = async () => null;

/**
 * Register the real refresh-token function.
 * The function should call the refresh endpoint and return the new access token,
 * or null if the refresh failed. Use { skipAuth: true } on the refresh API call.
 */
export const setRefreshTokenFn = (fn: RefreshFn): void => {
  _refreshFn = fn;
};

/**
 * Called by the retry interceptor on receiving a 401.
 * Executes the registered refresh function and, if successful, updates the
 * token getter so subsequent requests use the new token automatically.
 */
export const executeRefresh = async (): Promise<string | null> => {
  const newToken = await _refreshFn();
  if (newToken !== null) {
    setTokenGetter(() => newToken);
  }
  return newToken;
};
