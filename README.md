# Daftar Notes: a React app turned into an Android app with Capacitor 8

**Daftar Notes** is a simple notes app (daftar means notebook). You write a
note, it is saved on the device, and you can delete it. The same React code
runs in a browser and inside an Android app made with **Capacitor 8**.

At the bottom of the screen the app shows where it is running, using
`Capacitor.getPlatform()`: `Running on: android`, `ios` or `web`.

Built for the "Capacitor 8 fundamentals" topic (Delhi College, AI-Powered
Full-Stack, Month 2).

## Status: read this first

| Requirement | Status |
|---|---|
| Capacitor 8 added, with `appId`, `appName` and `webDir: 'dist'` | Done |
| `android/` project committed | Done |
| `Capacitor.getPlatform()` shown in the app | Done, and seen working in a browser ("Running on: web") |
| App running on an emulator or a real phone | **Not done yet** |
| Screenshot of the app running on Android | **Not added yet** |

The project was set up in a cloud workspace that has no Android SDK and no
emulator, so the Android app has **not been built or run**. The steps to do
that on a computer with Android Studio are under
[Run it on Android](#run-it-on-android).

## Screenshot

In a browser at phone size (390px wide):

<img src="screenshots/web-390.png" width="260" alt="The notes app in a browser with two notes. The bottom line says Running on: web">

**On Android:** not added yet. When the app has run on an emulator or phone,
save the screenshot as `screenshots/android.png` and add it here. The bottom
line should then say "Running on: android".

## The Capacitor settings

`capacitor.config.ts`:

```ts
const config: CapacitorConfig = {
  appId: 'ke.co.mahadupdalla.notes',
  appName: 'Daftar Notes',
  webDir: 'dist'
};
```

- **appId** is a reverse-domain name that identifies the app on the phone and
  in Google Play. It cannot contain spaces.
- **appName** is the name under the icon.
- **webDir** is the folder Capacitor copies into the app. Vite builds into
  `dist`, so it must be `dist`.

Versions: `@capacitor/core`, `@capacitor/cli` and `@capacitor/android` are all
**8.7.1**. Capacitor 9 is the newest version on npm today, so the packages
were installed with `@8` to stay on the version the course teaches.

## The commands that were run, in order

These were run in the cloud workspace with Node.js 22.

```bash
# 1. the React app
npm create vite@latest notes-capacitor-app -- --template react-ts
cd notes-capacitor-app
npm install

# 2. Capacitor 8
npm install @capacitor/core@8
npm install -D @capacitor/cli@8
npx cap init "Daftar Notes" ke.co.mahadupdalla.notes --web-dir dist

# 3. the Android platform
npm install @capacitor/android@8
npm run build
npx cap add android
npx cap sync

# 4. check the setup
npx cap doctor

# 5. app icon and splash screen (optional part)
npm install -D @capacitor/assets
npx capacitor-assets generate --android
npx cap sync
```

Output of `npx cap doctor`:

```
Latest Dependencies:
  @capacitor/cli: 9.2.0
  @capacitor/core: 9.2.0
  @capacitor/android: 9.2.0
  @capacitor/ios: 9.2.0

Installed Dependencies:
  @capacitor/ios: not installed
  @capacitor/cli: 8.7.1
  @capacitor/core: 8.7.1
  @capacitor/android: 8.7.1

[success] Android looking great! 👌
```

"Android looking great" means the project files are in place. It does not
mean the app was built.

**Not run:** `npx cap run android`, `npx cap open android`, and live reload
(`npx cap run android --livereload --external`). They need the Android SDK.

## Run it on Android

You need:

- Node.js 22 or newer
- Android Studio Otter (2025.2.1) or newer, with an emulator (a virtual
  phone) created in its Device Manager, or a real Android phone connected by
  USB with USB debugging switched on

Then:

```bash
git clone https://github.com/Mahadupdalla/notes-capacitor-app.git
cd notes-capacitor-app
npm install
npm run build
npx cap sync
npx cap run android
```

`npx cap run android` builds the app, asks which emulator or phone to use, and
starts it. The first build downloads Gradle and can take several minutes.

Every time the React code changes, run `npm run build` and `npx cap sync`
again before `npx cap run android`. Otherwise the phone still shows the old
version.

If the build fails, copy the **whole** error from the terminal, run
`npx cap doctor`, and give both to the AI together with "I am using
Capacitor 8 and Vite".

## Run it in a browser

```bash
npm install
npm run dev
```

Then open the address the terminal prints (normally http://localhost:5173).
The bottom line says "Running on: web".

## Where things are

```
capacitor.config.ts   appId, appName and webDir
src/App.tsx           the notes screen, and the "Running on" line
src/notes.ts          loading, saving and date formatting
src/index.css         styles, with safe-area padding for the status bar
assets/               the source pictures for the icon and splash screen
android/              the Android project that Capacitor created (committed
                      on purpose: it is a real project that gets edited)
```

iOS was not added. It is optional in the brief and needs a Mac with Xcode 26
or newer.

## AI tools and prompts

**Tool:** Claude (Anthropic), working as a coding agent.

**How it was used, honestly:** Claude wrote the notes app, ran every command
listed above, drew the icon, and wrote this README. The commits are marked
`Co-Authored-By: Claude`. I gave the instructions and I am studying the code
and the commands so I can explain them.

**The prompts I gave:**

1. Two screenshots of the build brief, with the message "build ga" (Somali
   for "the build").
2. An instruction from earlier in the same conversation still applied: build
   the whole project in one go, with one commit per step, and include the
   optional parts.

That is all I wrote. The brief says to tell the AI "Capacitor 8 and Vite";
those words reached Claude through the brief. No build failed, so no Gradle
error was pasted to the AI.

## What was checked, and how

- `npm run build` and `npm run lint` pass.
- In headless Chrome at 390px: "Running on: web" is shown, a note can be
  added, notes are still there after reloading, a note can be deleted, the
  Add button is off while the box is empty, there is no sideways scrolling at
  320px or 390px, and there are no console errors.
- `npx cap add android`, `npx cap sync` and `npx cap doctor` finished without
  errors, and the Android project has the right `applicationId`
  (`ke.co.mahadupdalla.notes`) and app name.

**Not checked:**

- The Android app was **never built with Gradle and never run**, on an
  emulator or on a phone. So "Running on: android" has not been seen.
- The icon and splash screen were generated but have not been seen on a
  device.
- Live reload was not tried.
