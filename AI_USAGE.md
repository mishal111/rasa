# AI Usage Log

## Tools used
- **Claude (Anthropic chat assistant):** read the assignment, helped me plan the app, wrote and revised the step-by-step prompts I gave to the coding agent, and helped me debug testing problems.
- **Antigravity (agentic IDE):** generated the project code phase by phase from those prompts (scaffolding, theme, auth, API layer, favourites, share/deep link, tests, README draft).

## What I used AI for
- Working out my assignment variant from my index number (Food & Recipes domain, Share & deep link twist) and the requirements checklist.
- Planning the architecture: feature-based folders, RTK Query for server state, slices for auth/favourites/pending link.
- Generating the code in phases (setup and theme, navigation, auth with validation, TheMealDB API and Home, Details, favourites with persistence, share and deep link, tests), reviewing each phase before committing.
- Drafting the README structure and this log.
- Troubleshooting how to run the app and test deep links in Expo Go.

## A case where I corrected or changed the AI output and why
- **Switched from React Native CLI to Expo.** The first plan used the React Native CLI with `react-native-keychain` and native Android/iOS deep link setup. Xcode was not working on my Mac, so I could not run an iOS build. I changed the plan to Expo and tested in Expo Go on my phone. This meant replacing `react-native-keychain` with `expo-secure-store` (still backed by Keychain/Keystore, so the token is not in AsyncStorage), using `@expo/vector-icons` for Feather icons, and building deep links with `Linking.createURL` and the `scheme` in `app.json` instead of editing native files. I also had to adjust the deep link utility so it accepts both `rasa://meal/<id>` and Expo Go `exp://.../--/meal/<id>` links.
- **Rejected a simple like animation.** The first animation idea was a basic heart scale spring, which I thought was too small for a bonus feature. I asked for a richer Instagram/TikTok-style like interaction instead. [Keep this only if you actually implemented it; otherwise delete this bullet.]
- **Declined Google sign-in.** I considered adding Google authentication, but the assignment requires DummyJSON authentication and Google sign-in does not work cleanly in Expo Go, so I kept DummyJSON login with simulated registration.

## Things I verified myself
- Ran the app on my phone in Expo Go by scanning the QR code from `npx expo start`.
- Logged in with the DummyJSON demo user (`emilys`) and confirmed the name appears in the Home header and Profile.
- Browsed categories and meals, opened Details, and added/removed favourites.
- [Confirm before keeping] Killed and reopened the app and confirmed favourites were still there.
- Shared a meal and tested the shared link. In Expo Go the link is `exp://<ip>:8081/--/meal/<id>`. Opening it in a third-party browser gave a "hostname could not be found" error, so I opened it through Expo Go (Enter URL manually) instead, and checked that it lands on the meal's Details screen. [Also confirm cold start, warm start, signed-out login, and an invalid id.]
- [Confirm before keeping] Ran `npm test`, `npm run lint` and `npm run typecheck` and they pass.
- I read through the generated code so I can explain the navigation, RTK Query, secure storage, persistence and deep link parts in my demo video.
