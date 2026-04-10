# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm start          # Start Expo dev server
npm run ios        # Run on iOS simulator
npm run android    # Run on Android emulator
npm run web        # Run in browser
npm test           # Run Jest tests (watch mode)
npm run lint       # Run ESLint via Expo lint
```

## Architecture

React Native / Expo app using **Expo Router** (file-based routing) with TypeScript.

### Navigation
There are two navigation setups in this project — `app/_layout.tsx` (Expo Router, the primary routing mechanism) and `app/App.tsx` (manual `NavigationContainer` + Stack). Expo Router is authoritative; `App.tsx` is legacy/redundant.

**Screens:**
- `app/index.tsx` — Workout entry form (picker for type, text inputs for name/duration). Navigates to `DetailsScreen` on submit.
- `app/DetailsScreen.tsx` — Receives `workoutType` param, displays workout details.
- `app/WorkoutDetails.tsx` — Placeholder, not yet implemented.

### Styles
Centralized in `styles/auth.styles.js`. Blue color scheme (`#0000FF` text, `#007BFF` buttons). Add new screen styles here rather than inline.

### Key Config
- `app.json` — Expo config; New Architecture enabled, typed routes experiment enabled.
- `tsconfig.json` — Strict mode, path alias `@/*` maps to project root.
