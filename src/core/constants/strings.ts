/**
 * Centralised user-facing string constants for the entire app.
 * All user-visible text must live here — never inline string literals in component files.
 */
export const Strings = {
  // Home
  HOME_TITLE: 'Welcome to Home',

  // More
  MORE_TITLE: 'More',
  MORE_GO_TO_PROFILE: 'Go to Profile',

  // Profile
  PROFILE_TITLE: 'Profile',
  PROFILE_LOADING: 'Loading posts…',

  // Post item
  POST_ITEM_NO_TITLE: 'Untitled',
  POST_ITEM_NO_BODY: 'No content available.',

  // Navigation greetings
  MORE_GREETING: 'Hello from More screen!',

  // Tab labels
  TAB_HOME: 'Home',
  TAB_MORE: 'More',

  // Native Toast
  HOME_SHOW_TOAST_BUTTON: 'Show Native Toast',
  HOME_TOAST_MESSAGE: 'Hello from Native!',
} as const;
