/**
 * Navigation param-list type definitions for the entire app.
 * Used to type-check navigation calls and route params throughout all screens.
 */

/** Root native-stack navigator param list. */
export type RootStackParamList = {
  MainTabs: undefined;
  Profile: { greeting: string };
};

/** Bottom tab navigator param list. */
export type BottomTabParamList = {
  Home: undefined;
  More: undefined;
};
