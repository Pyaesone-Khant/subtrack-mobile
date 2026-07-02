# Expo iOS Bundling & Environment Variables Guide

This document summarizes common workarounds and solutions for iOS bundling issues and environment variable injection in this Expo project.

## 1. Supabase Bundle Error (`index.cjs` not found)
**The Problem:** 
Running the bundler throws an error stating it cannot resolve the `main` module field for `@supabase/supabase-js` (specifically `index.cjs`).
**The Cause:** 
Overwriting `config.resolver.sourceExts` in `metro.config.js` with an array that excludes `.cjs` and `.mjs`.
**The Fix:** 
Instead of overwriting, append new extensions to the existing Metro defaults.
```javascript
// In metro.config.js
config.resolver.sourceExts = [...config.resolver.sourceExts, "cjs", "mjs"];
```

## 2. Environment Variables Missing in JS Bundle
**The Problem:** 
Variables prefixed with `EXPO_PUBLIC_` in `.env.local` are `undefined` in the app when using a custom `npm run bundle` script (`npx react-native bundle`).
**The Cause:** 
`babel-preset-expo` handles `EXPO_PUBLIC_` variables at build time, but it expects them to be present in `process.env`. Expo CLI commands load `.env` files automatically, but the raw `react-native bundle` CLI does not.
**The Fix for manual bundling:** 
Export the variables into the shell session before running the bundle command, and ensure you clear the Metro cache.
```bash
export $(grep -v '^#' .env.local | xargs) && npx react-native bundle --entry-file node_modules/expo-router/entry.js --platform ios --dev false --bundle-output ios/main.jsbundle --assets-dest ios --reset-cache
```

## 3. How to Build for iOS (Release) with Environment Variables
You do NOT need to manually generate a bundle using `expo export` and drag it into Xcode. Xcode has a built-in phase that generates the JS bundle dynamically.

**Option A: The Expo Way (Recommended)**
Run the release build via Expo CLI. This automatically loads `.env.local` and coordinates Xcode for you.
```bash
npx expo run:ios --configuration Release
```

**Option B: Building inside the Xcode GUI**
If you prefer archiving inside the Xcode app (Product -> Archive), Xcode's internal bundler script will fail to read `.env.local` by default. 
To fix this, we updated `ios/.xcode.env.local` to inject the variables before Xcode's build phase runs:
```bash
# Inside ios/.xcode.env.local
export NODE_BINARY=/path/to/your/node
# Load .env.local for Xcode build phases
export $(grep -v '^#' ../.env.local | xargs)
```
Now, clicking Archive inside Xcode will automatically bundle your code with the correct environment variables.
