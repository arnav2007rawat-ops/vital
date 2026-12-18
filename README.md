# Vital — Health & Fitness app

A phone-first health and fitness app. It runs in a browser and in an Android app.
The design comes from the "Vital — Health & Fitness App Layout" design file: same
screens, colours and program data.

## Screens

- Home: daily step goal, today's plan, this week.
- Workout detail: exercises, sets and reps, start button.
- Progress: week / month / year chart, stat cards, personal best.
- Sign in: first name and last name. Each name has its own saved data.
- Profile: your name, member stats, settings list with a reminder switch.
- Programs: category chips that filter the list.
- Program detail: four screens, one each for Strength, Cardio, Yoga and HIIT.
  Each has a week line, a progress bar, day chips and its own exercise list.

Vital asks for your first name and last name at the start. A new name makes a
new account. The same name signs you back in to the same account. All data is
saved in the browser storage of this device: finished sessions, streak days and
the reminder switch. The greeting, avatar, progress counts, streak and member
since date come from this saved data.

## Run it on your computer

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # makes the `dist` folder
```

## Host it on GitHub Pages

1. Make a new repository on GitHub and push this folder to the `main` branch.
2. Open the repository, then **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **GitHub Actions**.
4. Push again, or open **Actions → Deploy to GitHub Pages → Run workflow**.
5. The site is at `https://<your-user>.github.io/<repo>/` when the job is green.

`.github/workflows/deploy-pages.yml` does the build and the deploy. The build uses
relative paths, so it works at any repository name or under a custom domain.

## Get the Android APK

`.github/workflows/android-apk.yml` builds the APK on GitHub. You do not need
Android tools on your computer.

1. Push the folder to GitHub, `main` branch. The workflow runs on every push.
2. **Download the APK from a release (best for phones):**

   ```bash
   git tag v1.0.0
   git push origin v1.0.0
   ```

   Wait for the "Build Android APK" job. Open **Releases** in your repository and
   download `vital.apk`.
3. **Or download the APK from the run:** open **Actions → Build Android APK**, pick
   the newest run, then download the `vital-apk` artifact. Unzip it to get `vital.apk`.

Install on the phone:

1. Copy `vital.apk` to the phone, or open the release page in the phone browser.
2. Tap the file. Android asks to allow installs from this app — allow it.
3. Tap **Install**, then **Open**.

This is a debug build: it installs on any phone, but the Play Store needs a signed
release build. To make one, add a keystore and use `./gradlew assembleRelease`.

The launcher icon and the splash screen use the Vital colours. `assets/icon.svg`
is the source, the same mark as `public/icon.svg`. The workflow runs
`npm run android:icons` to write the icon files, the green splash screens and the
Android 12 splash colour into the Android project. Run it again after you change
`assets/icon.svg`.

## Back button on Android

The Android back button and the back gesture go one screen back. On a tab other
than Home they go to Home. On Home they close the app. This uses the
`@capacitor/app` plugin, which `npx cap sync android` adds to the project.

## Build the APK on your computer (optional)

```bash
npm install
npm run build
npm run android:add     # makes the android folder, once
npm run android:sync
npm run android:icons
cd android && ./gradlew assembleDebug
# APK: android/app/build/outputs/apk/debug/app-debug.apk
```

You need JDK 17 and the Android SDK for this.

## Files

```
src/App.tsx      screens and navigation
src/store.ts     accounts and saved data for each user
src/data.ts      programs, days and exercises
src/Icon.tsx     inline icons
src/styles.css   the design system
```

The app stores these values in `localStorage`:

- `vital.accounts.v1`: the list of names.
- `vital.session.v1`: the id of the signed-in user.
- `vital.user.<id>.v1`: the data of one user (sessions, streak days, reminders).
