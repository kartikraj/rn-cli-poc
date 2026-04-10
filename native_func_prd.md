# PRD: Native Toast Function — `showNativeToast`

**Date:** 2026-04-10  
**Project:** RnPoc (React Native 0.85, New Architecture)

---

## 1. Overview

Implement a cross-platform native module that exposes a single function, `showNativeToast(message: string)`, callable from JavaScript/TypeScript. The function triggers a platform-native toast notification on Android and a UIAlertController-based brief alert on iOS. A button on `HomeScreen` will serve as the integration point.

---

## 2. Goals

- Demonstrate TurboModule (New Architecture) native module authoring for both platforms.
- Provide a reusable, typed TypeScript interface consumable anywhere in the app.
- Wire the native function to the existing `HomeScreen` via a single button.

---

## 3. Non-Goals

- No customisation options beyond `message` (no duration, gravity, style, or icon).
- No error-boundary handling for native failures.
- No unit or integration tests for the native module itself (happy path only).

---

## 4. Requirements

### 4.1 Native Module Interface

| Property | Detail |
|---|---|
| Module name | `NativeToast` |
| Exported function | `showNativeToast(message: string): void` |
| Parameter | `message` — non-empty string displayed in the toast |
| Architecture | TurboModule (New Architecture); `NativeModule` fallback not required |

### 4.2 Android Implementation

- **Language:** Kotlin  
- **API:** `android.widget.Toast`  
- **Duration:** `Toast.LENGTH_SHORT`  
- **Files to create:**

| File | Path |
|---|---|
| Kotlin module | `android/app/src/main/java/com/rnpoc/NativeToastModule.kt` |
| Kotlin package | `android/app/src/main/java/com/rnpoc/NativeToastPackage.kt` |
| TurboModule spec | `android/app/src/main/java/com/rnpoc/NativeNativeToastSpec.kt` *(auto-generated via codegen)* |

- Register `NativeToastPackage` inside `MainApplication.kt` → `getPackages()`.
- The module must run `Toast.makeText(…)` on the main (UI) thread.

### 4.3 iOS Implementation

- **Language:** Objective-C (`.mm` for C++ interop required by New Architecture)  
- **API:** `UIAlertController` with a single "OK" action, presented on the key window's root view controller. `UIAlertController` is used because iOS has no built-in public toast API.  
- **Files to create:**

| File | Path |
|---|---|
| Header | `ios/NativeToastModule.h` |
| Implementation | `ios/NativeToastModule.mm` |
| TurboModule spec | `ios/NativeToastSpec.h` / `NativeToastSpec.mm` *(auto-generated via codegen)* |

- Register the module via `RCT_EXPORT_MODULE()`.
- All UIKit calls must dispatch to the main queue.

### 4.4 JavaScript / TypeScript Spec

- **File:** `src/core/native/NativeToast.ts`
- Use `TurboModuleRegistry.getEnforcing<Spec>('NativeToast')` pattern.
- Export a typed `NativeToast` object with `showNativeToast(message: string): void`.
- The spec file must also include a `NativeModule` codegen spec type (`Spec`) compatible with `@react-native/codegen`.

```ts
// src/core/native/NativeToast.ts
import { TurboModuleRegistry } from 'react-native';
import type { TurboModule } from 'react-native';

export interface Spec extends TurboModule {
  showNativeToast(message: string): void;
}

export default TurboModuleRegistry.getEnforcing<Spec>('NativeToast');
```

### 4.5 Codegen Configuration

Add the following to `package.json` under the `"codegenConfig"` key so React Native generates the native specs during the build:

```json
"codegenConfig": {
  "name": "RnPocSpec",
  "type": "modules",
  "jsSrcsDir": "src/core/native",
  "android": {
    "javaPackageName": "com.rnpoc"
  }
}
```

### 4.6 HomeScreen Button

- **File to modify:** `src/features/home/ui/HomeScreen.tsx`
- Add a `TouchableOpacity` (or `Button`) labelled **"Show native toast"**.
- On press, call `NativeToast.showNativeToast('Hello from React Native!')`.
- Button must be styled using `StyleSheet.create()` consistent with existing `homeScreen.styles.ts`.

**String constant** — add to `src/core/constants/strings.ts`:

```ts
SHOW_NATIVE_TOAST_BUTTON: 'Show native toast',
NATIVE_TOAST_MESSAGE: 'Hello from React Native!',
```

---

## 5. File Change Summary

| Action | File |
|---|---|
| Create | `src/core/native/NativeToast.ts` |
| Modify | `src/core/constants/strings.ts` |
| Modify | `src/features/home/ui/HomeScreen.tsx` |
| Modify | `src/features/home/ui/homeScreen.styles.ts` |
| Create | `android/app/src/main/java/com/rnpoc/NativeToastModule.kt` |
| Create | `android/app/src/main/java/com/rnpoc/NativeToastPackage.kt` |
| Modify | `android/app/src/main/java/com/rnpoc/MainApplication.kt` |
| Create | `ios/NativeToastModule.h` |
| Create | `ios/NativeToastModule.mm` |
| Modify | `package.json` (codegenConfig) |

---

## 6. Acceptance Criteria

1. Running on **Android**: tapping "Show native toast" displays a short native `Toast` with the message string.
2. Running on **iOS**: tapping the button presents a `UIAlertController` alert with the message string and a dismissable "OK" button.
3. TypeScript compilation passes with `strict` mode — no `any` types.
4. The `NativeToast` module is accessed only through the typed `src/core/native/NativeToast.ts` wrapper — no raw `NativeModules` access anywhere.
5. No regressions on existing screens (Home, More, Profile).
