# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a React Native 0.85 POC app (`RnPoc`) with **New Architecture enabled** (Fabric + TurboModules), TypeScript, and a feature-module layout demonstrating Clean Architecture + MVVM.

## Setup

```bash
# Initialize (if not already done)
npx @react-native-community/cli init RnPoc --version 0.85

# Install dependencies
npm install @react-navigation/native @react-navigation/bottom-tabs @react-navigation/native-stack react-native-screens react-native-safe-area-context @reduxjs/toolkit react-redux @tanstack/react-query

# iOS
cd ios && pod install && cd ..
npx react-native run-ios

# Android
npx react-native run-android
```

New Architecture must be enabled:
- Android: `android/gradle.properties` → `newArchEnabled=true`
- iOS: `ENV['RCT_NEW_ARCH_ENABLED'] = '1'` in Podfile (default on 0.85)

## Architecture

### Folder Structure

```
src/
├── app/
│   ├── App.tsx                      # Root: Provider → QueryClientProvider → NavigationContainer → RootNavigator
│   ├── navigation/
│   │   ├── RootNavigator.tsx        # NativeStack with MainTabs + Profile screens
│   │   ├── BottomTabNavigator.tsx   # Home + More tabs
│   │   └── types.ts                 # RootStackParamList, BottomTabParamList
│   └── store/
│       ├── store.ts                 # configureStore with appSlice
│       └── hooks.ts                 # useAppDispatch, useAppSelector (typed)
└── features/
    ├── home/ui/HomeScreen.tsx
    ├── more/ui/MoreScreen.tsx
    └── profile/
        ├── data/
        │   ├── api/postApi.ts               # Raw fetch: GET jsonplaceholder.typicode.com/posts
        │   ├── repository/PostRepository.ts  # Calls postApi, maps to domain
        │   └── models/Post.ts               # Post interface
        └── ui/
            ├── ProfileScreen.tsx
            ├── hooks/useProfileViewModel.ts  # useQuery wrapper, returns { greeting, posts, isLoading }
            ├── components/PostItem.tsx
            └── usecases/GetPostsUseCase.ts  # Calls PostRepository.getPosts()
```

### Data Flow (Profile feature)

```
ProfileScreen → useProfileViewModel → GetPostsUseCase → PostRepository → postApi (fetch)
```

### State Management Split

- **Server state** (API data, loading): TanStack Query — do NOT put API data in Redux
- **Client/app state** (global flags, session): Redux Toolkit — only `appSlice` with `appReady: boolean` in this POC

### Navigation Structure

```
RootNavigator (NativeStack)
├── MainTabs (BottomTabNavigator)  ← screen name "MainTabs"
│   ├── Home → HomeScreen
│   └── More → MoreScreen
└── Profile                        ← full-screen overlay (not a tab)
```

`MoreScreen` navigates to Profile with: `navigation.navigate('Profile', { greeting: 'Hello from More screen!' })`

## Code Conventions

- TypeScript strict mode — no `any`
- Functional components with arrow-function syntax
- `StyleSheet.create()` for all styles — no external styling libraries
- PascalCase for components/screens, camelCase for hooks/utils/api files
- Use relative imports (consistent throughout)
- Each file has a 1–2 line JSDoc comment at the top describing its purpose
- Provider order in App.tsx: `<Provider store>` → `<QueryClientProvider>` → `<NavigationContainer>`
- Happy path only: `ActivityIndicator` while loading, no error handling needed
