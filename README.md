# 🔥 Ember — Gamified Daily Streak Tracker

**Ember** is a mobile-first, offline-capable Progressive Web App (PWA) designed to make building daily habits tactile, rewarding, and effortless. Inspired by modern streak mechanics, Ember pairs a multi-layered animated SVG flame engine with procedural Web Audio chimes, native haptic vibrations, and 100% on-device privacy.

---

## ✨ Key Features

- **Evolving Multi-Layered SVG Flame (`<StreakFlame />`)**
  - Dynamically shifts visual tiers as your streak grows: *Dormant Spark → Kindled Spark → Rising Blaze → Solar Inferno → Supernova Flame → Royal Phoenix → Mythic Blue Star*.
  - Supports `prefers-reduced-motion` and an in-app Reduced Motion toggle.
- **Tactile Mobile Gestures & Micro-Interactions**
  - **Swipe-to-Complete**: Swipe right on any habit card with elastic resistance and snap-back to log today's completion.
  - **Horizontal Tab Swiping**: Swipe smoothly between *Today*, *Calendar*, *Awards*, and *Settings*.
  - **Ripple & Shockwave Aftereffects**: Interactive radial button ripples, card shockwave rings, rolling number counters, and particle confetti bursts.
- **Sensory Feedback Engine (Offline Web Audio & Haptics)**
  - Synthesizes completion chimes, milestone fanfares, and achievement chords locally using the **Web Audio API** (zero external `.mp3` dependencies).
  - Triggers custom vibration patterns via the **Web Vibration API** with independent toggles in Settings.
- **Timezone-Aware Streak & Freeze Shield Engine**
  - Accurately computes consecutive streaks across custom timezones and active weekday schedules (rest days never break your streak).
  - **Streak Freeze Vault**: Automatically or manually shields missed scheduled days without inflating your streak count, while always preserving your personal best record.
  - Includes a built-in **6-assertion unit test suite** (*Settings → Verify Engine*).
- **Interactive Streak Calendar & 20-Week Consistency Matrix**
  - Monthly calendar view with completed, frozen, missed, and upcoming day states plus a GitHub-style 20-week activity heatmap.
- **Gamification, XP & Milestone Celebrations**
  - Earn XP for daily check-ins and unlock badges (*First Spark*, *Kindled Momentum*, *Week Warrior*, *Two-Week Champion*, *Monthly Master*, *Century Club*) with full-screen milestone celebrations at `3, 7, 14, 30, 50, 100, 180, and 365` days.
- **Custom Themes & Personalization**
  - First-launch Welcome Screen with editable profile greeting name.
  - **Light**, **Dark**, and **System** appearance modes paired with **5 accent palettes** (*Solar Ember*, *Crimson Pulse*, *Emerald Forge*, *Cobalt Surge*, *Royal Amethyst*).
- **100% Local-First & Private**
  - Zero accounts, zero backend servers, and zero analytics tracking. All data is persisted locally in `localStorage` with one-click JSON Backup Export/Import.

---

## 📁 Project Structure

```text
ember/
├── index.html      # App entry point, PWA meta tags, Tailwind & React CDN imports
├── app.js          # Complete React UI, streak calculation engine, audio/haptic synthesizer
├── manifest.json   # Web App Manifest for standalone full-screen mobile installation
├── sw.js           # Service Worker for offline caching & fast load times
└── README.md       # Project documentation
```

---

## 🚀 Quick Start & Hosting

Because `app.js` uses in-browser Babel (`type="text/babel"`) to transpile JSX over HTTP/HTTPS, serve the files via a local web server or static host (opening `index.html` directly via `file://` is blocked by browser CORS policies).

### 1. Run Locally
Using Node.js (`serve`) or Python:

```bash
# Option A: Using npx serve
npx serve .

# Option B: Using Python 3
python -m http.server 8080
```
Then open `http://localhost:3000` (or `http://localhost:8080`) in your browser.

### 2. Deploy for Free on GitHub Pages
1. Push `index.html`, `app.js`, `manifest.json`, and `sw.js` to the root of a public GitHub repository.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, and click **Save**.
4. Open your live `https://<username>.github.io/<repo-name>/` URL.

---

## 📱 Installing as a Mobile App (PWA)

### Android (Chrome / Edge / Brave)
1. Open your live HTTPS URL in Chrome.
2. Tap the **three-dot menu (`⋮`)** in the top-right corner.
3. Select **Install app** (or **Add to Home screen**) and confirm.
4. Ember will install with its custom vector icon and launch full-screen without browser bars.

### iOS / iPadOS (Safari)
1. Open your live HTTPS URL in **Safari**.
2. Tap the **Share** button (`□↑`) and select **Add to Home Screen**.

---

## 🔒 Privacy & Offline Guarantee

- **On-Device Storage Only**: All habits, completion logs, streak freezes, and settings are stored strictly inside your browser's local storage (`ember_streak_app_v3`).
- **Offline Ready**: Once loaded, `sw.js` caches the application shell so Ember continues to work seamlessly offline.
- **Data Portability**: Export or restore your entire progress anytime via **Settings → Export Backup / Import Backup**.

---

## 🛠️ Built With

- **React 18** (UMD + In-Browser Babel Standalone)
- **Tailwind CSS** (Utility-first responsive styling)
- **Lucide Icons** (100% crisp vector iconography)
- **Web Audio API & Web Vibration API** (Zero-dependency procedural sound & haptics)
- **Service Workers & Web App Manifest** (Installable offline-first PWA)