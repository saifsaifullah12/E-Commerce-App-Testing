# React Native (Android)
## NativeWind v4 + Detox E2E Testing
### Complete Setup, Troubleshooting & Run Guide

| React Native | NativeWind | Detox |
|---|---|---|
| 0.84 | v4 (Tailwind 3.4) | v20+ / Jest 29 |

---

## 1. Overview

This guide covers the complete workflow for setting up, building, and running Detox E2E tests on Android (emulator or physical device) with a React Native 0.84 project using NativeWind v4 for styling. iOS is not covered here — this document is **Android-only**.

> **IMPORTANT:** Always follow the steps in the exact order shown. Skipping or reordering steps is the most common cause of build and test failures.

---

## 2. Quick-Start Run Checklist

Use this checklist every time you want to run tests on a fresh session:

- Emulator is running (launch from Android Studio or AVD Manager)
- `adb devices` confirms the emulator is listed as `device`
- Metro bundler is running with cache cleared
- App opens on the emulator via `react-native run-android`
- Detox build is up-to-date (re-run after any native changes)
- `npx detox test` runs the E2E suite

---

## 3. Step-by-Step: Full Run Procedure

### STEP 1 — Verify Emulator is Running (`adb devices`)

Open Android Studio or launch your AVD from the command line. Once the emulator is fully booted (home screen visible), run:

```bash
adb devices
```

**Expected output:**

```
List of devices attached
emulator-5554   device
```

> **Warning:** If the status shows `offline` or `unauthorized`, restart the emulator and run `adb kill-server && adb start-server`, then re-check.

---

### STEP 2 — Clean & Rebuild the Android APK

Navigate into the android directory and run the following Gradle commands in order. This step is required after any native code change, dependency update, or if you suspect a stale build.

```bash
cd android
./gradlew clean
./gradlew assembleDebug
./gradlew assembleAndroidTest
```

> **Note:** On Windows, replace `./gradlew` with `gradlew.bat` — or simply use `gradlew` (without the dot-slash).

---

### STEP 3 — Disable New Architecture in `gradle.properties`

Open `android/gradle.properties` and ensure the following values are set. React Native 0.84's New Architecture can cause Detox compatibility issues, so it should be disabled for testing.

```properties
# android/gradle.properties
newArchEnabled=false
hermesEnabled=true
```

> **Warning:** After editing `gradle.properties`, you must re-run the Gradle build from Step 2 for changes to take effect.

---

### STEP 4 — Increase Detox Test Timeout

Open `e2e/jest.config.js` and configure it as shown below. The timeout is increased to 300,000 ms (5 minutes) to allow for slow emulator startup and app launch times. The `preset` line is intentionally removed to avoid `ts-jest` dependency issues.

```js
// e2e/jest.config.js
module.exports = {
  rootDir: '..',
  testMatch: ['<rootDir>/e2e/**/*.test.ts'],
  testTimeout: 300000,
  maxWorkers: 1,
  globalSetup: 'detox/runners/jest/globalSetup',
  globalTeardown: 'detox/runners/jest/globalTeardown',
  reporters: ['detox/runners/jest/reporter'],
  testEnvironment: 'detox/runners/jest/testEnvironment',
  verbose: true,
};
```

> **Note:** `maxWorkers: 1` ensures tests run sequentially, which is critical for Detox — it cannot run multiple device instances in parallel by default.

---

### STEP 5 — Wipe Emulator Data & Cold Boot

A stale emulator state is a frequent cause of test launch failures. To guarantee a clean environment:

1. Open Android Studio.
2. Go to **Device Manager** (AVD Manager).
3. Click the three-dot menu next to your AVD (e.g., `Pixel_2`).
4. Select **Wipe Data** and confirm.
5. Start the emulator using **Cold Boot** (not snapshot boot).

> **Warning:** Always use Cold Boot when running Detox tests for the first time or after a wipe. Snapshot boots can restore stale app states that interfere with test isolation.

---

### STEP 6 — Clear Metro Cache & Launch the App

From the project root directory, start the Metro bundler with cache cleared. This is mandatory after any change to Babel or Tailwind configuration.

```bash
npx react-native start --reset-cache
```

In a **new terminal window** (keep Metro running), launch the app on the emulator:

```bash
npx react-native run-android
```

Wait until the app is fully visible on the emulator screen before proceeding to the next step.

> **Note:** If port 8081 is already in use, clear it first — run `netstat -ano | findstr :8081` (Windows) to find the PID, then `taskkill /f /pid <PID>`.

---

### STEP 7 — Build Detox & Run E2E Tests

With the emulator running and the app open, execute the Detox build followed by the test run:

```bash
npx detox build --configuration android.emu.debug
npx detox test --configuration android.emu.debug
```

**Expected successful output:**

```
Test Suites: 1 passed, 1 total
Tests:       4 passed, 4 total
Time:        ~120s
```

---

## 4. Running on a Physical Android Device

To run tests on an attached Android phone instead of an emulator, use the `att` (attached) configuration. First, ensure **USB debugging** is enabled on the device.

```bash
npx detox build --configuration android.att.debug
npx detox test --configuration android.att.debug --cleanup --loglevel trace
```

The `--loglevel trace` flag outputs verbose logs, which is helpful for diagnosing connection or launch issues on physical devices.

---

## 5. Project Setup & Configuration Files

### 5.1 Install Dependencies

#### Core Styling — NativeWind v4

```bash
npm install nativewind@^4.0.0 tailwindcss@^3.4.0 react-native-reanimated react-native-safe-area-context
```

#### E2E Testing — Detox & Jest

```bash
npm install detox@^20.0.0 jest@^29.0.0 ts-jest@^29.0.0 --save-dev
```

#### Babel Preset for React Native 0.84

```bash
npm install @react-native/babel-preset@0.84.0 --save-dev
```

---

### 5.2 `babel.config.js`

**Critical:** NativeWind v4 must be placed in `presets` — not `plugins`. This is the most common setup mistake.

```js
// babel.config.js
module.exports = {
  presets: [
    'module:@react-native/babel-preset',
    'nativewind/babel',
  ],
};
```

---

### 5.3 `metro.config.js`

```js
// metro.config.js
const { getDefaultConfig, mergeConfig } = require('@react-native/metro-config');
const { withNativeWind } = require('nativewind/metro');

const config = {};

module.exports = withNativeWind(
  mergeConfig(getDefaultConfig(__dirname), config),
  { input: './global.css' }
);
```

---

### 5.4 `tailwind.config.js`

```js
// tailwind.config.js
module.exports = {
  content: [
    './App.{js,jsx,ts,tsx}',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  presets: [require('nativewind/preset')],
  theme: { extend: {} },
  plugins: [],
};
```

---

### 5.5 `index.js` — Entry Point

The global CSS import must be the **very first line** in `index.js` so styles are loaded before anything else.

```js
// index.js  —  global CSS must be imported FIRST
import './global.css';
import { AppRegistry } from 'react-native';
import App from './App';
import { name as appName } from './app.json';

AppRegistry.registerComponent(appName, () => App);
```

---

### 5.6 `.detoxrc.js` — Android Configuration

```js
// .detoxrc.js
module.exports = {
  testRunner: {
    args: { '$0': 'jest', config: 'e2e/jest.config.js' },
  },
  apps: {
    'android.debug': {
      type: 'android.apk',
      binaryPath: 'android/app/build/outputs/apk/debug/app-debug.apk',
      build: 'cd android && gradlew assembleDebug assembleAndroidTest -DtestBuildType=debug',
    },
  },
  devices: {
    emulator: {
      type: 'android.emulator',
      device: { avdName: 'Pixel_2' },
    },
  },
  configurations: {
    'android.emu.debug': { device: 'emulator', app: 'android.debug' },
  },
};
```

> **Note:** Replace `Pixel_2` with the exact AVD name shown in your Android Studio Device Manager.

---

### 5.7 `MainActivity.kt` — Saved State Fix

If the app crashes on launch during tests, ensure `MainActivity.kt` passes `null` to `super.onCreate()`. This prevents a known crash caused by Detox clearing the saved instance state.

```kotlin
// android/app/src/main/java/.../MainActivity.kt
class MainActivity : ReactActivity() {

    override fun getMainComponentName(): String = "YourAppName"

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(null)   // Pass null — this is important for Detox
    }
}
```

---

## 6. Troubleshooting Common Errors

| Error | Fix |
|---|---|
| `EADDRINUSE :8081` | Port 8081 is occupied. Find the PID with `netstat -ano \| findstr :8081` and kill it with `taskkill /f /pid <PID>`, then restart Metro. |
| `.plugins is not valid` | NativeWind is in the `plugins` array instead of `presets` in `babel.config.js`. Move it to `presets` and clear Metro cache. |
| App crashes on launch | Pass `null` to `super.onCreate()` in `MainActivity.kt` (see Section 5.7). |
| Emulator `offline` | Run `adb kill-server && adb start-server`, then restart the emulator. |
| Timeout / app not ready | Increase `testTimeout` in `e2e/jest.config.js` to `300000`. Also verify Metro is running before Detox starts. |
| Stale APK / old code | Re-run `./gradlew clean assembleDebug assembleAndroidTest` and `npx detox build`. |
| Styles not applying | Ensure `global.css` is imported as the very first line in `index.js`, then restart Metro with `--reset-cache`. |
| `typeText` unreliable | Replace `typeText()` with `replaceText()` in all Detox test files for more reliable input simulation. |

---

## 7. Key Best Practices

- **Use `replaceText`, not `typeText`** — In Detox tests, `element(by.id('id')).replaceText('value')` is faster and more reliable than `typeText`. It avoids issues with pre-existing text and slow keyboard animations.

- **Always reset Metro cache** — After any change to `babel.config.js`, `tailwind.config.js`, or `metro.config.js`, restart Metro with `--reset-cache`. Otherwise stale transforms will be used.

- **NativeWind goes in `presets`** — NativeWind v4's babel integration acts structurally as a preset. Placing it in `plugins` causes a `.plugins is not a valid Plugin property` error.

- **`newArchEnabled=false` for Detox** — React Native 0.84 ships with the New Architecture on by default. Detox v20 is not fully compatible — disable it in `gradle.properties`.

- **Cold Boot emulator for tests** — Snapshot boots can restore stale app or network state. Always cold boot the emulator before a full Detox test run.

- **`maxWorkers: 1` in Jest config** — Detox controls one device at a time. Multiple workers will cause conflicts. Always set `maxWorkers: 1` in your jest config.

- **Keep tests isolated** — Set `newInstance: true` in `launchApp()` calls within your tests to guarantee a fresh app state for each test case.

---

## 8. Verified Test Results

After following this guide, all 4 login flow E2E tests pass successfully:

- should show login screen on app launch
- should show error for invalid credentials
- should login successfully with valid credentials
- should logout and return to login screen

```
Test Suites: 1 passed, 1 total
Tests:       4 passed, 4 total
Time:        ~120s
```

> **Styling verification:** Visual check confirms Tailwind classes are active — dark slate background, violet buttons, and rounded corners render correctly.
