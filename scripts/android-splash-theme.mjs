// The android folder is made by `npx cap add android`, so this runs after it.
// It puts the Vital green behind the Android 12+ system splash, so the first
// frame matches the splash that capacitor-assets writes. Safe to run again.
import { readFile, writeFile } from "node:fs/promises";

const GREEN = "#047857";
const FILE = "android/app/src/main/res/values/styles.xml";
const STYLE = /<style name="AppTheme\.NoActionBarLaunch"[^>]*>/;
const ITEM = 'name="android:windowSplashScreenBackground"';

const xml = await readFile(FILE, "utf8");
const style = STYLE.exec(xml);

if (!style) {
  console.error(`No AppTheme.NoActionBarLaunch style in ${FILE}`);
  process.exit(1);
}

if (xml.includes(ITEM)) {
  console.log("Android splash theme already set.");
  process.exit(0);
}

const items = [
  `\n        <item name="android:windowSplashScreenBackground">${GREEN}</item>`,
  `\n        <item name="windowSplashScreenBackground">${GREEN}</item>`,
].join("");

await writeFile(FILE, xml.replace(STYLE, style[0] + items));
console.log(`Android splash theme set to ${GREEN}.`);
