/**
 * Root application component.
 * Wires together Redux, TanStack Query, and React Navigation providers
 * in the correct order before rendering the navigator tree.
 */
import '../core/network/axiosConfigTypes';
import React from 'react';
import { Provider } from 'react-redux';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { NavigationContainer } from '@react-navigation/native';
import { store } from './store/store';
import { RootNavigator } from './navigation/RootNavigator';
import { setTokenGetter } from '../core/network/authTokenProvider';
// import { setRefreshTokenFn } from '../core/network/tokenRefreshService'; // wire when real refresh endpoint is ready

// Replace () => null with () => store.getState().auth.accessToken ?? null when auth slice is added
setTokenGetter(() => null);

const queryClient = new QueryClient();

/** Root component — wraps the entire app in all required providers. */
const App: React.FC = () => {
  return (
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        <NavigationContainer>
          <RootNavigator />
        </NavigationContainer>
      </QueryClientProvider>
    </Provider>
  );
};

export default App;
