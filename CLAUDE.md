# Third Eye — ESP Trainer

## What this is
A single-page HTML app (`www/index.html`) wrapped with Capacitor to produce an
Android APK. Gamified ESP training: a 3-course Academy (18 gates + 5 daily
"sadhana" drills), training games (coin flip, 3/4/5 hidden-ball boxes), a harsh
XP economy, badges, stats, and local quote notifications.

## Hard constraints — do not violate
1. **Fairness rule (core product promise):** every random outcome (coin flip,
   ball position, Zener card, ganzfeld door) MUST be generated *after* the user
   commits their choice, using `crypto.getRandomValues` (see `rnd()` in
   index.html). Never pre-generate outcomes.
2. **XP economy:** XP is earned only from Academy gates/drills and correct
   training guesses. Wrong guesses cost MORE than hits pay. At 0 XP the
   training grounds lock (10-min cooldown for +30 XP, or Academy gates).
   Do not soften this without being asked.
3. **Light mode only.** Palette lives in `:root` CSS vars. Keep the temple-calm
   lavender/gold aesthetic; fonts are Marcellus (display) + Outfit (body).
4. **Touch-first UI**, target device OnePlus 15 (~450px CSS width, tall screen,
   Android). Max content width 480px. All interactions must work with touch;
   `navigator.vibrate` is used for haptics (harsh pattern = negative
   reinforcement on misses — intentional).
5. **No copyrighted content.** All quotes in `www/quotes.js` are original.
   Never add real quotes, song lyrics, or branded material.
6. **State** persists via localStorage wrapper `store` (key `te_state3`).
   If you change the state shape, bump the key and keep `freshState()` valid.

## Environment
- GitHub Codespaces (Linux). The user CANNOT install anything on their laptop;
  everything happens in the Codespace.
- Java 17, Android SDK platform 34, build-tools 34.0.0 (install via sdkmanager
  if missing — see README.md for exact commands).
- Gradle must run low-memory: `org.gradle.jvmargs=-Xmx2048m`,
  `org.gradle.workers.max=1` in `android/gradle.properties`.
- Node 20+. Capacitor 6 (`@capacitor/core`, `@capacitor/android`,
  `@capacitor/local-notifications`).

## Build pipeline
```
npm install
npx cap add android        # first time only
npx cap sync android
cd android && ./gradlew assembleDebug
# output: android/app/build/outputs/apk/debug/app-debug.apk
```
After any edit to files in `www/`: `npx cap sync android` then rebuild.

## Verification expectations
- After JS edits, syntax-check: extract <script> from index.html and run
  `node --check`.
- The HTML must keep working standalone in a browser (notification code
  no-ops outside Capacitor).
- Before declaring a build done, confirm the APK file exists and report its
  path + size.

## Roadmap (build in this order when asked)
1. Impression journal (dated entries, tags: dream/hunch/confirmed/missed,
   localStorage, no backend)
2. Rolling hit-rate trend chart per game vs chance line
3. Sound design: ambient menu drone, ganzfeld white-noise toggle, hit/miss
   chimes (Web Audio API, no external assets)
4. Rank titles by level (Novice → Listener → Receiver → Viewer → Seer → Master)
5. Onboarding (4 screens, first launch only)
6. Settings screen: haptics toggle, notification window, fairness explainer
