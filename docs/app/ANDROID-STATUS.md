# Tara Android 1.0.1 test build

The Android source is on the Android branch of Calisthenics-app. Its existing web counterpart is on `tara-dev`. The native app uses Drift over local SQLite and its own assets. The Rank Up write-up in `docs/reports/rankup-teardown.md` is a behavioral reference, not a dependency.

## What works in this iteration

- Native Account with class medals, levels, saved workouts and set-level history, plus repeating a prior workout as a new session.
- Training week calendar, day details and starting a program workout. This is the existing fixed Tara program, not a plan generator.
- Skill ladder progress with confirmation; progress and the log event are saved together.
- Weekly reward claim and quest EXP are tracked locally. A week cannot be claimed twice. The finish screen shows the earned EXP after the daily cap.
- Backups exported by Tara web merge workout records and ladder events in one SQLite transaction. Duplicate input rows and re-imports don't duplicate records. This is not a full migration of the web game's ranks, achievements, shields, or closet.
- JDK 21 runs Gradle, while Java and Kotlin sources still target 17. The old APK runner crashed inside Android Lint when it tried to call a JDK 21 method on JDK 17. Lint is not bypassed. The review branch uploads a test artifact only; it does not publish a GitHub Release.

## Still outstanding

Health Connect, plan generation and meal planning, reminder inbox, achievements and cosmetic rewards, full Android backup and restore, and real-device QA. Reference screenshots and the user's videos are not committed, so screen-for-screen parity is not verified. Keep Tara artwork original and don't add any Rank Up binaries or assets.

## Reproduce

Use Flutter 3.50.2, JDK 21 and Android API 36. In a fresh checkout:

```sh
bash tools/restore-binaries.sh
node tools/build-app-data.mjs
node tools/build-p3d.mjs
cd app
flutter pub get --enforce-lockfile
flutter analyze
flutter test
flutter build apk --release
```

Use `bash tools/pack-native-source.sh` from the root after editing Android source. It excludes generated bundles and personal Android Studio settings. The test APK uses a debug signing key. Don't uninstall an older build to install it unless your workouts are backed up; a different key prevents Android from updating in place. Do not use that key for a production or Play Store release.
