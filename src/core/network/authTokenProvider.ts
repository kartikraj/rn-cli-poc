/**
 * authTokenProvider — registers a token getter for the auth interceptor.
 * Decouples token storage (Redux, SecureStore, etc.) from the network layer.
 */

type TokenGetter = () => string | null;

let _tokenGetter: TokenGetter = () => null;

/**
 * Register a function that returns the current access token.
 * Call once at app startup before any authenticated API calls.
 * Example: setTokenGetter(() => store.getState().auth.accessToken ?? null)
 */
export const setTokenGetter = (getter: TokenGetter): void => {
  _tokenGetter = getter;
};

/** Returns the current access token, or null if none is available. */
export const getToken = (): string | null => _tokenGetter();
