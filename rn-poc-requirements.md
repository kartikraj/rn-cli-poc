# React Native POC — AI Agent Prompt

## Role

You are a senior React Native engineer. Generate a complete, production-style POC app following every specification below exactly. Output every file with its full relative path and complete contents. Do not skip, abbreviate, or summarise any file.

---

## 1. Project Initialisation

```bash
npx @react-native-community/cli init RnPoc --version 0.85
```

- Enable **New Architecture** (Fabric + TurboModules) in the generated project.
  - Android: set `newArchEnabled=true` in `android/gradle.properties`.
  - iOS: ensure `ENV['RCT_NEW_ARCH_ENABLED'] = '1'` in the Podfile or use the default 0.85 behaviour if it is on by default.
- Language: **TypeScript** (the CLI template already scaffolds TS; keep it).

---

## 2. Dependencies to Install

| Package | Purpose |
|---------|---------|
| `@react-navigation/native` | Navigation core |
| `@react-navigation/bottom-tabs` | Bottom tab navigator |
| `@react-navigation/native-stack` | Native stack navigator |
| `react-native-screens` | Native screen containers |
| `react-native-safe-area-context` | Safe area handling |
| `@reduxjs/toolkit` | Redux state management |
| `react-redux` | React bindings for Redux |
| `@tanstack/react-query` | Server-state / data fetching |

Provide the exact `npm install` (or `yarn add`) command.

---

## 3. Folder Structure

Use a **feature-module** layout. Each feature has two layers: **data** and **ui**.

```
src/
├── core/                        # Shared constants & theme
│   ├── constants/
│   │   ├── strings.ts           # All user-facing text (labels, titles, button text)
│   │   └── colors.ts            # All colour values used across the app
│   └── theme/
│       └── spacing.ts           # (Optional) shared spacing/sizing tokens
│
├── app/                         # App-level wiring
│   ├── App.tsx                  # Root component (providers, navigation container)
│   ├── navigation/
│   │   ├── BottomTabNavigator.tsx
│   │   ├── RootNavigator.tsx    # Wraps tab navigator + any full-screen stacks
│   │   └── types.ts             # Navigation param-list types
│   └── store/
│       ├── store.ts             # Redux store configuration
│       └── hooks.ts             # Typed useAppDispatch / useAppSelector
│
├── features/
│   ├── home/
│   │   └── ui/
│   │       ├── HomeScreen.tsx        # Placeholder text only
│   │       └── homeScreen.styles.ts  # StyleSheet for HomeScreen
│   │
│   ├── more/
│   │   └── ui/
│   │       ├── MoreScreen.tsx        # Button to navigate to Profile with a dummy string argument
│   │       └── moreScreen.styles.ts  # StyleSheet for MoreScreen
│   │
│   └── profile/
│       ├── data/
│       │   ├── models/
│       │   │   └── Post.ts              # TypeScript interface for the API response
│       │   ├── repository/
│       │   │   └── PostRepository.ts    # Fetches data from the API
│       │   └── api/
│       │       └── postApi.ts           # Raw fetch/axios call (single-responsibility)
│       └── ui/
│           ├── ProfileScreen.tsx              # Reads nav arg, shows it + post list
│           ├── profileScreen.styles.ts        # StyleSheet for ProfileScreen
│           ├── hooks/
│           │   └── useProfileViewModel.ts     # Custom hook (ViewModel) — calls use-case, exposes state
│           ├── components/
│           │   ├── PostItem.tsx                # Renders a single post (title + body)
│           │   └── postItem.styles.ts         # StyleSheet for PostItem
│           └── usecases/
│               └── GetPostsUseCase.ts         # Calls PostRepository, returns typed data
```

> **Why this layout?** Think of each feature folder like a self-contained mini-app.
> - `data/` is the **kitchen** — it knows how to fetch and prepare raw ingredients (API calls, models).
> - `ui/` is the **dining room** — it only knows how to present the meal to the user.
> - The **use-case** is the **waiter** — it takes the order from the dining room, walks to the kitchen, and brings back exactly what was requested.

---

## 4. Architecture Rules

### 4.1 Clean Architecture (2-Layer)

| Layer | Contains | Allowed to depend on |
|-------|----------|----------------------|
| **data** | API calls, repository implementations, models/DTOs | Nothing in `ui/` |
| **ui** | Screens, components, ViewModels (hooks), use-cases | `data/` layer of the same feature |

### 4.2 MVVM with Custom Hooks as ViewModels

Each screen has a **custom hook** that acts as its ViewModel.

```
Screen (View)  →  useXxxViewModel (ViewModel)  →  UseCase  →  Repository  →  API
```

- The **screen** calls the hook and destructures the data it needs. The screen contains zero business logic.
- The **hook/ViewModel** orchestrates: it calls the use-case (via TanStack Query), holds UI-relevant derived state, and returns a flat object.
- The **use-case** is a plain exported async function that calls the repository. Even if it's thin today, include it to demonstrate the pattern.
- The **repository** calls the raw API function and can map DTOs → domain models if needed.

### 4.3 State Management Split

| Kind of state | Managed by | Example in this POC |
|---------------|-----------|---------------------|
| **Server state** (API data, caching, loading) | TanStack Query | Posts list on Profile screen |
| **App / client state** (global flags, session, UI prefs) | Redux Toolkit | Minimal slice to demonstrate setup (e.g., an `appSlice` with a dummy `appReady` boolean) |

Do **not** duplicate API data into Redux. TanStack Query is the single source of truth for server data.

### 4.4 Styling

- Use `StyleSheet.create()` for all component styles.
- No external styling libraries (no styled-components, no NativeWind).
- **Styles must live in a separate file** next to the component they belong to, following the naming pattern `<componentName>.styles.ts` (camelCase). Example: `ProfileScreen.tsx` imports its styles from `profileScreen.styles.ts` in the same directory. The styles file exports a single `styles` object. Component files must contain zero inline `StyleSheet.create()` calls.

  ```ts
  // profileScreen.styles.ts
  import { StyleSheet } from 'react-native';
  import { Colors } from '@core/constants/colors';

  export const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: Colors.BACKGROUND },
    greeting: { fontSize: 16, color: Colors.TEXT_PRIMARY },
  });
  ```

### 4.5 Constants — Strings & Colours

All hard-coded text and colour values must be extracted into centralised constant files inside `src/core/constants/`. Think of these files like a **settings panel** — if a designer asks you to change every button label or the primary colour, you change it in one place and it ripples everywhere.

**`colors.ts`** — export a frozen object (or `as const`) containing every colour used in the app:

```ts
export const Colors = {
  PRIMARY: '#4A90D9',
  BACKGROUND: '#FFFFFF',
  TEXT_PRIMARY: '#1A1A1A',
  TEXT_SECONDARY: '#666666',
  BORDER: '#E0E0E0',
  // ... add as needed
} as const;
```

**`strings.ts`** — export a frozen object containing every user-facing string:

```ts
export const Strings = {
  HOME_TITLE: 'Welcome to Home',
  MORE_TITLE: 'More',
  MORE_GO_TO_PROFILE: 'Go to Profile',
  MORE_GREETING: 'Hello from More screen!',
  PROFILE_TITLE: 'Profile',
  // ... add as needed
} as const;
```

**Rules:**
- No colour hex codes anywhere outside `colors.ts`.
- No user-facing string literals anywhere outside `strings.ts`.
- Screens / components import from `@core/constants/colors` and `@core/constants/strings`.

### 4.6 Functional Components Only

- **Every component and screen must be a functional component.** Do not use `class` components, `React.Component`, or `React.PureComponent` anywhere in the codebase — zero exceptions.
- Use-cases must be plain exported functions (not classes). For example:

  ```ts
  // ✅ CORRECT — plain function
  export const getPostsUseCase = async (): Promise<Post[]> => {
    return postRepository.getPosts();
  };

  // ❌ WRONG — class
  class GetPostsUseCase { ... }
  ```

- If a use-case needs dependencies, accept them as function parameters, not constructor injection.

---

## 5. Feature Specifications

### 5.1 Bottom Tab Navigator

- Two tabs: **Home** and **More**.
- Minimal look — default tab bar styling is fine.
- Use simple text or any basic icon (e.g., a unicode character or a small inline icon from react-native's `Image` component). No third-party icon library required.

### 5.2 Home Screen (`home/ui/HomeScreen.tsx`)

- Display a centred placeholder text: **"Welcome to Home"**.
- No other logic.

### 5.3 More Screen (`more/ui/MoreScreen.tsx`)

- Display a centred title: **"More"**.
- A button labelled **"Go to Profile"**.
- On press, navigate to the **Profile** screen and pass a navigation parameter:
  ```ts
  navigation.navigate('Profile', { greeting: 'Hello from More screen!' });
  ```

### 5.4 Profile Screen (`profile/ui/ProfileScreen.tsx`)

This is a **full screen** (pushed on top of the tab navigator via a native stack), not another tab.

**What it shows:**

1. A `Text` component at the top displaying the `greeting` navigation argument received from the More screen.
2. Below that, a `FlatList` showing posts fetched from the API.

**Data flow:**

```
ProfileScreen
  → useProfileViewModel(greeting)
      → GetPostsUseCase.execute()
          → PostRepository.getPosts()
              → postApi.fetchPosts()   // GET https://jsonplaceholder.typicode.com/posts
```

- `useProfileViewModel` uses `useQuery` from TanStack Query internally.
- It returns `{ greeting: string; posts: Post[]; isLoading: boolean }`.
- The screen renders based on these values. **Happy path only** — show a simple `ActivityIndicator` while loading; no error state needed.

**Post model:**

```ts
interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}
```

**PostItem component:**

- Displays both `title` (bold) and `body` (regular) for each post.
- No pull-to-refresh. No pagination. Just a plain `FlatList`.

---

## 6. Navigation Architecture

```
RootNavigator (NativeStack)
├── MainTabs (BottomTabNavigator)    ← screen
│   ├── Home tab  → HomeScreen
│   └── More tab  → MoreScreen
└── Profile        ← screen (full-screen overlay on top of tabs)
```

**Navigation types** (in `navigation/types.ts`):

```ts
// Root stack
export type RootStackParamList = {
  MainTabs: undefined;
  Profile: { greeting: string };
};

// Bottom tabs
export type BottomTabParamList = {
  Home: undefined;
  More: undefined;
};
```

Use `@react-navigation/native-stack` for the root stack and `@react-navigation/bottom-tabs` for the tabs.

---

## 7. Redux Store (Minimal)

Create a minimal Redux setup to demonstrate the pattern:

```
store/
├── store.ts     # configureStore with a single slice
└── hooks.ts     # useAppDispatch, useAppSelector (typed)
```

**appSlice** — a simple slice with one boolean field (`appReady: true`). This is only to prove that Redux is wired up. No screen needs to read or write to it in this POC, but include it so the pattern is clear.

Wrap the app in `<Provider store={store}>`.

---

## 8. TanStack Query Setup

- Create a `QueryClient` instance and wrap the app in `<QueryClientProvider>`.
- The only query in this POC is `useQuery({ queryKey: ['posts'], queryFn: ... })` inside `useProfileViewModel`.

---

## 9. Root App Component (`App.tsx`)

Wrap everything in the correct provider order:

```tsx
<Provider store={store}>          {/* Redux */}
  <QueryClientProvider client={queryClient}>   {/* TanStack */}
    <NavigationContainer>
      <RootNavigator />
    </NavigationContainer>
  </QueryClientProvider>
</Provider>
```

---

## 10. Code Style & Conventions

- **TypeScript strict mode** — no `any` types.
- **Functional components only** — no class components anywhere. This applies to screens, components, navigators — everything.
- All components use **arrow-function syntax** with explicit typed props.
- File names: **PascalCase** for components/screens (`HomeScreen.tsx`), **camelCase** for hooks, utils, api, and styles files (`useProfileViewModel.ts`, `postApi.ts`, `profileScreen.styles.ts`).
- Use `React.FC` or plain typed props — either is fine, just be consistent across all files.
- Keep imports absolute using a `src/` path alias (configure `@core`, `@features`, `@app` aliases in `tsconfig.json`), OR use relative imports — be consistent.
- **No string literals or hex colours in component/screen files** — always import from `Strings` and `Colors` constants.
- Add a brief JSDoc comment (1–2 lines) at the top of each file explaining its purpose.

---

## 11. Deliverables

Generate **every file listed in the folder structure above** with complete, runnable code. Also include:

1. The `npm install` command for all dependencies.
2. Any changes needed in `android/gradle.properties` or `ios/Podfile` for New Architecture.
3. The updated root `index.js` (or `index.ts`) pointing to `src/app/App.tsx`.
4. A brief `README.md` with:
   - How to run the app (iOS + Android).
   - Architecture overview (one short paragraph).

**Do not** generate test files, `.eslintrc`, or CI config — this is a POC.

---

## 12. Summary Checklist

Before finishing, verify every item:

- [ ] Project initialised with RN 0.85, New Architecture enabled.
- [ ] Folder structure matches Section 3 exactly (including `core/constants/` and separate `.styles.ts` files).
- [ ] Bottom tabs with Home (placeholder text) and More (button to Profile).
- [ ] Profile is a full-screen native-stack screen, not a tab.
- [ ] Navigation argument (`greeting` string) is passed from More → Profile and displayed.
- [ ] Posts fetched via TanStack Query following the chain: ViewModel hook → UseCase → Repository → API.
- [ ] `FlatList` renders `PostItem` with title (bold) + body.
- [ ] Redux store exists with a minimal `appSlice` and typed hooks.
- [ ] All providers wrapped in correct order in `App.tsx`.
- [ ] TypeScript throughout, no `any`.
- [ ] `StyleSheet.create()` in **separate `.styles.ts` files** — zero inline styles in component files.
- [ ] **All colours** defined in `core/constants/colors.ts` — no hex codes elsewhere.
- [ ] **All user-facing strings** defined in `core/constants/strings.ts` — no string literals in components.
- [ ] **Functional components only** — zero class components or class-based use-cases in the entire codebase.
- [ ] Happy path only — `ActivityIndicator` while loading, no error handling.
- [ ] No tests, no linting config.