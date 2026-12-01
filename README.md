# WhaleGerman Offline

WhaleGerman is a 100% offline-first Android German learning app. The original five built-in German lessons, vocabulary, Arabic/English support, progress tracking, streaks, SRS schedules, quizzes, and local audio workflows are preserved.

## Offline architecture

- `www/data/lessons.js` contains the original built-in lesson payload unchanged.
- `www/js/app.js` contains the application runtime and uses native German `de-DE` TTS when available, with Web Speech API fallback.
- `www/css/app.css` contains the local mobile-first styling with safe-area support.
- Progress is mirrored to localStorage, IndexedDB, and Capacitor Preferences where available.
- The More screen provides JSON export/import backups.
- No CDN, remote font, remote TTS, API, or network fetch is used by the app.

## Build locally

```bash
npm ci
npx cap add android
npx capacitor-assets generate --android
npx cap sync android
cd android
./gradlew assembleDebug
```

GitHub Actions runs the same build on every push to `main` and uploads `app-debug.apk` as the `WhaleGerman-APK` artifact.
