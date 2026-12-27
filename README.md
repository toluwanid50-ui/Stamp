# Stamp – offline photo editor (PWA)

A Snapseed-style photo editor that runs entirely on your phone. No account, no uploads.
Curves, healing, selective edits, brush, 71 looks, background removal, bulk convert and more.

## Put it on GitHub Pages (about 3 minutes)

1. Unzip this folder.
2. On github.com click **New repository**, give it a name (for example `stamp`), set it to **Public**, and create it.
3. Click **Add file → Upload files** and drag in **everything from the unzipped folder**:
   `index.html`, `sw.js`, `manifest.webmanifest`, `.nojekyll`, `README.md` and the whole `icons` folder.
   Keep the `icons` folder as a folder. Click **Commit changes**.
4. Open **Settings → Pages**. Under *Build and deployment* choose **Deploy from a branch**, pick **main** and **/ (root)**, then **Save**.
5. After a minute your app is live at `https://YOUR-USERNAME.github.io/YOUR-REPO/`.

## Install it on your phone

- **Android (Chrome):** open the link, wait for “Ready to work offline”, then tap **Install** at the top (or ⋮ menu → **Install app**).
- **iPhone (Safari):** open the link, tap **Share → Add to Home Screen**.

Open the app once while online so everything is saved. After that it works in airplane mode.

## Good to know

- **Fonts:** the Space Grotesk font is saved the first time you open the app online. Offline before that, the app uses your phone's normal font.
- **Saving photos:** on Android and desktop, files download normally. On iPhone, Save opens the share sheet so you can choose Save Image or Save to Files.
- **Share to Stamp (Android):** after installing, share a photo from your gallery and choose Stamp.
- **Shortcut:** long-press the app icon to jump straight to Bulk convert.
- **AI assist** only exists inside Claude, so it is hidden here. The Box tool, Keep, Remove, Erase and Restore do the same job on-device.
- **Updating the app:** upload new files, and change `VERSION` at the top of `sw.js` (for example `stamp-v2`) so phones fetch the new version.
