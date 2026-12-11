# Rasa

A recipe discovery mobile application built with **Expo**, **React Native**, and **TypeScript (strict mode)** for **IN3210 Mobile Applications Development — Assignment 2**.

Users sign in, browse meal categories and recipes from [TheMealDB](https://www.themealdb.com/), view full recipe details (ingredients, measurements, step-by-step instructions, and YouTube links), save persistent favourites with a spring-animated heart toggle, and share meals via deep links (`rasa://meal/<idMeal>` / Expo Go `exp://.../--/meal/<idMeal>`).

---

## Features

- **Authentication:** Login and Register screens powered by `react-hook-form` and `zod` with inline validation, password visibility toggle, API error banners, and startup session restoration.
- **Recipe Discovery:** Horizontal category chips (`GET /categories.php`) and a responsive meal grid (`GET /filter.php?c=<Category>`) — 2 columns on phones and 3 columns on screens wider than `600dp` — with pull-to-refresh, loading, empty, and retryable error states.
- **Recipe Details:** Fetches full recipe details by `mealId` only (`GET /lookup.php?i=<idMeal>`), displaying a hero photo, overlapping rounded content sheet, category/area chips, ingredients table, numbered instructions, and an optional YouTube video link.
- **Persistent Favourites:** Toggle favourites from Home cards, Details, or the Favourites tab with a live tab badge count and a Reanimated spring scale animation. Saved meals persist across app restarts.
- **Share & Deep Linking (Twist):** Share any meal from Details using the native share sheet. Opening a shared link launches directly into that meal's Details screen—or redirects there immediately after login if opened while signed out.

---

## Tech Stack

- **Framework:** Expo (SDK 58), React Native (`0.88`), TypeScript (`strict: true`)
- **Navigation:** React Navigation (`@react-navigation/native`, `native-stack`, `bottom-tabs`)
- **State & Networking:** Redux Toolkit, RTK Query, `react-redux`, `redux-persist`, `@react-native-async-storage/async-storage`
- **Security & Deep Linking:** `expo-secure-store`, `expo-linking`
- **Forms & Validation:** `react-hook-form`, `zod`, `@hookform/resolvers`
- **UI & Animation:** `@expo/vector-icons` (`Feather` icon set only), `react-native-reanimated`, `react-native-safe-area-context`
- **Quality & Testing:** Jest (`jest-expo`), ESLint (`eslint-config-expo`), Prettier

---

## Prerequisites & Setup

- Node.js `>= 22` and `npm`
- **Expo Go** installed on your iOS or Android phone (or an emulator/simulator)

```sh
git clone https://github.com/mishal111/rasa.git
cd rasa
npm install
npx expo start
```

Scan the QR code printed in the terminal using **Expo Go** (ensure your phone and computer are on the same network).

### Demo Login Credentials

Use the following real DummyJSON account to sign in:

- **Username:** `emilys`
- **Password:** `emilyspass`

> **Note:** Registration (`POST /users/add`) is simulated by DummyJSON and does not persist new users on the server, so signing in requires an existing DummyJSON user such as `emilys`.

---

## Architecture Overview

### Folder Structure

```text
src/
  app/
    hooks.ts                  # Typed useAppDispatch / useAppSelector
    store.ts                  # Redux store + redux-persist config
    providers/AppProviders.tsx
    navigation/               # RootNavigator, AuthStack, MainTabs, HomeStack, FavouritesStack, linking.ts, types.ts
  features/
    auth/                     # DummyJSON authApi, authSlice, schemas, tokenStorage, Login & Register screens
    meals/                    # TheMealDB mealsApi, mappers, types, CategoryChip, MealCard, HomeList & Details screens
    favourites/               # favouritesSlice, selectors, FavouritesScreen
    share/                    # linkUtils (buildMealLink, parseMealLink), shareMeal, pendingLinkSlice
    profile/                  # ProfileScreen
  shared/
    theme/                    # Design tokens (colors, spacing, radii, typography, shadows)
    components/               # Reusable Button, TextField, ScreenHeader, FavouriteButton, Loading/Error/Empty views
```

### Data Flow

```mermaid
flowchart LR
  UI["Screens & Components"] --> Hooks["Typed Redux Hooks & RTK Query Hooks"]
  Hooks --> RTK["RTK Query (authApi / mealsApi)"]
  Hooks --> Slices["Redux Slices (auth, favourites, pendingLink)"]
  RTK --> APIs["DummyJSON & TheMealDB APIs"]
  Slices --> Persist["redux-persist -> AsyncStorage (favourites only)"]
  Slices --> Secure["expo-secure-store (accessToken only)"]
```

---

## State Management, Storage & Deep Linking

### State Management Choice
- **RTK Query** (`authApi`, `mealsApi`) handles all API requests, caching, loading/fetching flags, errors, and refetches without manual thunks.
- **Redux Slices** hold local client state: `auth` (session status + user profile), `favourites` (normalized `items` map + `order` array), and `pendingLink` (deferred deep-link `mealId`).

### Secure Token Storage
- Auth access tokens are stored **exclusively** in `expo-secure-store` (`src/features/auth/tokenStorage.ts`), backed by iOS Keychain and Android Keystore.
- The token is never placed in Redux state, AsyncStorage, `redux-persist`, or production logs. On app start, `restoreSession` reads the token from `SecureStore` and validates it against `GET /auth/me`. On logout, `clearToken()` deletes it and resets both RTK Query caches.

### Favourites Persistence
- `redux-persist` (`src/app/store.ts`) uses `AsyncStorage` with `whitelist: ['favourites']` **only**, storing lightweight `MealSummary` objects (`id`, `name`, `thumbnail`, `category`) so the Favourites tab renders immediately offline/on restart.

### Share & Deep Link Twist
- **Link utilities (`src/features/share/linkUtils.ts`):** Pure `buildMealLink` and `parseMealLink` functions support both custom scheme links (`rasa://meal/<id>`) and Expo Go links (`exp://<host>/--/meal/<id>`), safely handling trailing slashes, query parameters, and non-numeric IDs.
- **Expo & Navigation config:** `app.json` declares `"scheme": "rasa"`. `src/app/navigation/linking.ts` configures `prefixes: [Linking.createURL('/'), 'rasa://']` and maps `meal/:mealId` to `Main -> HomeTab -> Details`.
- **Auth gating:** If a deep link arrives while signed out, `RootNavigator` saves `mealId` into `pendingLinkSlice` and shows `Login`. After login succeeds, the app automatically navigates to `Details` for that `mealId` and clears the pending link.
- **Invalid IDs:** If a meal ID does not exist (`meals: null`), `DetailsScreen` renders an `EmptyView` ("Recipe not found") with a **Go Home** button instead of crashing.
- **Expo Go vs. Standalone Builds:** In Expo Go, `Linking.createURL('meal/' + id)` generates an `exp://.../--/meal/<id>` URL. The custom `rasa://meal/<id>` scheme works in standalone or development builds (EAS builds).

To test an Expo Go deep link on Android with `adb`:
```sh
adb shell am start -a android.intent.action.VIEW -d "<your exp://.../--/meal/52772 link>"
```

---

## Testing & Verification

```sh
npm test        # Run Jest unit tests (auth schemas, favourites slice/selectors, deep link utils, meal mappers)
npm run lint    # Run Expo ESLint checks
npm run typecheck # Run TypeScript strict type checking (tsc --noEmit)
```

---

## Optional: Building an Android Preview APK with EAS

To test the custom `rasa://meal/<id>` scheme in an installable Android APK:

```sh
npm install -g eas-cli
eas login
eas build:configure
```

In `eas.json`, set `buildType` to `"apk"` under the `preview` profile:

```json
{
  "build": {
    "preview": {
      "android": {
        "buildType": "apk"
      }
    }
  }
}
```

Then start the cloud build:

```sh
eas build -p android --profile preview
```

Once finished, download the `.apk` from the build URL printed in your terminal or from your Expo dashboard (`expo.dev`).

---

## Screenshots

| Login | Home | Details | Favourites | Deep Link Launch |
| :---: | :---: | :---: | :---: | :---: |
| ![Login](docs/screenshots/login.png) | ![Home](docs/screenshots/home.png) | ![Details](docs/screenshots/details.png) | ![Favourites](docs/screenshots/favourites.png) | ![Deep Link](docs/screenshots/deeplink.png) |

---

## Key Decisions

- **Why RTK Query over manual thunks?**
  - Almost all of my async logic is fetching data from two APIs (DummyJSON and TheMealDB). With thunks I would have had to write loading, error and success reducers for every endpoint by hand. RTK Query gives me caching, `isLoading`/`isError` flags and `refetch` for free, which I use directly for the loading, error-with-retry and empty states. I kept plain slices only for local state that isn't fetched from a server: auth status, favourites and the pending deep link.

- **Why this feature-based folder structure?**
  - I grouped code by feature (`auth`, `meals`, `favourites`, `share`, `profile`) instead of by type, so everything for one feature (screens, API, slice, tests) sits in one folder. This keeps API calls, state and UI separate, as the assignment asks, and makes each feature easy to test and change without touching the others. Things used everywhere (theme tokens, Button, TextField, loading/error/empty views) live in `shared/`.

- **How does the Share & Deep Link twist work end-to-end (including signed-out gating)?**
  - On the Details screen, the share button builds a link with `Linking.createURL('meal/<id>')` and opens the native share sheet. In Expo Go this link is `exp://<host>/--/meal/<id>`, and in a real build it is `rasa://meal/<id>`. `app.json` declares the `rasa` scheme, and my React Navigation `linking` config maps `meal/:mealId` to Home → Details with a typed `mealId` param. Details only receives the ID and loads the meal itself. If the link is opened while the user is signed out, the meal ID is saved in a `pendingLink` slice and the user is sent to Login. After a successful login the app navigates to that meal and clears the pending ID. If the ID doesn't exist, Details shows a "Recipe not found" state with a Go Home button instead of crashing.

- **Why use `expo-secure-store` for tokens and `redux-persist` only for `favourites`?**
  - The access token is sensitive, so it goes in `expo-secure-store`, which uses the iOS Keychain and Android Keystore. The assignment doesn't allow AsyncStorage or MMKV for tokens. Favourites are not sensitive and need to survive restarts, so `redux-persist` with AsyncStorage is a good fit. I whitelisted only the `favourites` slice, so the token and the auth state are never written to AsyncStorage.

- **Why build with Expo (and Expo Go) for this project?**
  - Xcode wasn't working on my Mac, so a React Native CLI build for iOS wasn't practical. Expo Go let me test on my phone quickly without native tooling. The assignment allows Expo, and everything I needed (secure store, linking, Reanimated, vector icons) is supported in Expo Go. The trade-off is that in Expo Go the share link is an `exp://` link, and `rasa://` links only work in a real build, which I documented above.
