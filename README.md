<!-- README auto-generated for the RnPoc project -->
# RnPoc

A React Native 0.85 proof-of-concept demonstrating Clean Architecture, MVVM with custom hooks, TanStack Query for server-state, and Redux Toolkit for client-state.

---

## How to Run

### Prerequisites
- Node.js ≥ 22
- React Native environment set up (Xcode for iOS, Android Studio for Android)
- CocoaPods (for iOS)

### Install dependencies

```bash
npm install @react-navigation/native @react-navigation/bottom-tabs @react-navigation/native-stack react-native-screens react-native-safe-area-context @reduxjs/toolkit react-redux @tanstack/react-query
```

### iOS

```bash
npx react-native run-ios
```

### Android

```bash
npx react-native run-android
```

### Start Metro bundler manually

```bash
npx react-native start
```

---

## Architecture Overview

The app follows a **feature-module / Clean Architecture** layout. Each feature (`home`, `more`, `profile`) is a self-contained directory with two layers: a **data** layer (API calls, repository, models) and a **ui** layer (screens, components, custom-hook ViewModels, use-cases). Navigation uses React Navigation's native-stack + bottom-tabs combo. **TanStack Query** owns all server state (posts list), and **Redux Toolkit** manages a minimal global client-state slice (`appReady`). All colours are centralised in `src/core/constants/colors.ts` and all user-facing strings in `src/core/constants/strings.ts`; no hex codes or string literals appear inside component files. Every component and hook is a plain function — zero class components exist in the codebase.

---

## Folder Structure

```
src/
├── core/
│   ├── constants/
│   │   ├── colors.ts
│   │   └── strings.ts
│   └── theme/
│       └── spacing.ts
├── app/
│   ├── App.tsx
│   ├── navigation/
│   │   ├── BottomTabNavigator.tsx
│   │   ├── RootNavigator.tsx
│   │   └── types.ts
│   └── store/
│       ├── appSlice.ts
│       ├── store.ts
│       └── hooks.ts
└── features/
    ├── home/ui/
    │   ├── HomeScreen.tsx
    │   └── homeScreen.styles.ts
    ├── more/ui/
    │   ├── MoreScreen.tsx
    │   └── moreScreen.styles.ts
    └── profile/
        ├── data/
        │   ├── models/Post.ts
        │   ├── api/postApi.ts
        │   └── repository/PostRepository.ts
        └── ui/
            ├── ProfileScreen.tsx
            ├── profileScreen.styles.ts
            ├── hooks/useProfileViewModel.ts
            ├── components/
            │   ├── PostItem.tsx
            │   └── postItem.styles.ts
            └── usecases/GetPostsUseCase.ts
```
