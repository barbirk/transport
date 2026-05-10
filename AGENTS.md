# AGENTS.md — Les Transports QC 1905

> This file contains project-specific context for AI coding agents. The reader is assumed to know nothing about this project.

---

## Project Overview

**Les Transports — Québec vers 1905** is a bilingual (French/English), interactive educational Progressive Web App (PWA) for children. It teaches how people traveled in Quebec around 1905 through lessons, quizzes, and mini-games.

- **Live URL:** https://barbirk.github.io/transport/
- **License:** MIT
- **Primary language of app content:** French (default), with English toggle.
- **Language of code comments and docs:** English.

---

## Technology Stack

- **Frontend:** Vanilla HTML5, CSS3, JavaScript (ES6+). No frameworks, no build tools, no bundlers.
- **Styling:** Custom CSS with CSS variables for theming (light/dark modes). Google Fonts: Fredoka One (display) + Nunito (body).
- **PWA:** `manifest.json` + `sw.js` (service worker) for offline support and installability.
- **State:** `localStorage` for user progress, language preference, and theme preference.
- **No backend:** Fully static, client-side application.

---

## Project Structure

```
.
├── index.html              # Single-page app shell; contains all view sections
├── manifest.json           # PWA manifest (icons, theme, display mode)
├── sw.js                   # Service worker for offline asset caching
├── css/
│   └── styles.css          # All application styles, animations, responsive rules
├── js/
│   ├── data.js             # All educational content: lessons, quizzes, games, glossary
│   ├── i18n.js             # Bilingual string dictionary and i18n utilities
│   ├── games.js            # Mini-games engine (6 game types)
│   └── app.js              # Main app: navigation, routing, progress, quiz logic, FX
├── icons/                  # PWA icons (192x192, 512x512, apple-touch-icon)
├── references/             # Reference images (not loaded by the app)
└── .github/workflows/
    └── deploy.yml          # GitHub Actions: deploy to GitHub Pages on push to main
```

### Key Files and Responsibilities

| File | Role |
|------|------|
| `index.html` | App shell with hidden `<section>` views. All UI markup lives here. |
| `js/data.js` | Centralized content database. **This is the primary place to edit educational material.** |
| `js/i18n.js` | Translation strings (`STRINGS` object). Keys are dot-notated. All UI text must go through `t(key)`. |
| `js/games.js` | `GAMES` object with `initMatch`, `initTimeline`, `initScramble`, `initSort`, `initFillIn`, `initTrueFalse`. |
| `js/app.js` | `APP` object: router (`navigate`/`goBack`), lesson renderer, quiz engine, progress persistence, confetti FX. |
| `css/styles.css` | Single stylesheet using CSS custom properties for theming. Mobile-first responsive breakpoints at 768px. |
| `sw.js` | Caches core assets. Update `CACHE_NAME` when deploying new versions. |

---

## Build and Run

There is **no build step**. The project is a collection of static files.

### Local Development

Serve the project root with any static HTTP server:

```bash
# Using npx serve
npx serve .

# Using Python 3
python3 -m http.server 8000

# Using Node http-server
npx http-server .
```

Then open `http://localhost:8000` (or the port shown).

### Important Notes

- Do **not** open `index.html` directly via `file://` protocol — the service worker and some assets may fail to load.
- There is no hot reload built in; refresh the browser after edits.

---

## Deployment

The app deploys automatically to **GitHub Pages** via GitHub Actions.

- **Trigger:** Push to `main` branch, or manual trigger (`workflow_dispatch`).
- **Workflow file:** `.github/workflows/deploy.yml`
- The entire repository root is uploaded as the Pages artifact.

If you add new static assets (images, fonts, JSON files), update the `ASSETS_TO_CACHE` array in `sw.js` so offline mode continues to work.

---

## Code Style Guidelines

### JavaScript

- Use **ES6+** features: `const`/`let`, arrow functions, template literals, destructuring.
- Keep code compact but readable. `data.js` is intentionally minified-style (no extra whitespace) to keep the dataset dense.
- Global utilities in `i18n.js`: `getLang()`, `setLang(l)`, `t(key)`, `applyI18n()`.
- Global app object in `app.js`: `APP`.
- Global games object in `games.js`: `GAMES`.
- Global data object in `data.js`: `APP_DATA`.

### Internationalization (i18n)

- **All user-facing strings must be translatable.** Add entries to `STRINGS` in `js/i18n.js` with `fr` and `en` keys.
- In HTML, use `data-i18n="key"` for text and `data-i18n-ph="key"` for placeholders.
- In JS, use `t('key')` to retrieve the current language's string.
- **French is the default and primary language.** The app launches in French unless the user has previously switched to English (stored in `localStorage` key `tq-lang`).

### Content Data (`js/data.js`)

- All lesson text, quiz questions, game configs, and glossary entries are stored as bilingual objects:
  ```js
  { fr: '...', en: '...' }
  ```
- When adding new quiz questions, follow the existing schema:
  ```js
  { q: {fr, en}, opts: {fr: [...], en: [...]}, a: <index>, exp: {fr, en} }
  ```
- When adding new games, ensure the game type has a matching `init*` method in `js/games.js`.

### CSS

- Use CSS custom properties (variables) defined on `:root` and `[data-theme="dark"]`.
- Avoid hardcoding colors; reference the semantic variable names (e.g., `var(--accent-gold)`).
- Animations are defined inline in the stylesheet (keyframes for `floatUp`, `trainMove`, `fadeSlideUp`, `popIn`, `shake`, `steamRise`).

---

## Testing Instructions

There are **no automated tests** in this project. Testing is manual.

### Manual Checklist

1. **Language toggle:** Click "EN"/"FR" in the header. All text should switch instantly.
2. **Theme toggle:** Click 🌙/☀️. Dark mode should apply without reload.
3. **Lessons:** Complete each lesson and verify the progress bar updates and XP is awarded.
4. **Quizzes:** Answer correctly/incorrectly; verify lives system, feedback text, and result screen.
5. **Games:** Test all 6 game types, especially drag-and-drop on both desktop (mouse) and touch devices.
6. **Glossary:** Use the search bar; results should filter in real time in the current language.
7. **Offline:** After first load, disconnect from the internet and refresh. The app should still function (service worker caching).
8. **PWA install:** Verify `manifest.json` is valid and icons appear when adding to home screen.

### Browser Support

- Modern evergreen browsers (Chrome, Firefox, Safari, Edge).
- Optimized for tablets (iPad) and desktops. Mobile portrait is supported via responsive CSS.

---

## State and Persistence

User progress is stored in `localStorage` under these keys:

| Key | Value |
|-----|-------|
| `tq-progress` | JSON string: `{ xp: number, progress: { lessons: string[], quizzes: string[], games: string[] } }` |
| `tq-lang` | `'fr'` or `'en'` |
| `tq-theme` | `'light'` or `'dark'` |

There is no server-side state. Clearing browser data resets all progress.

---

## Security Considerations

- This is a **purely static client-side application** with no backend, no API calls, and no authentication.
- No sensitive data is collected or transmitted.
- All external dependencies are limited to Google Fonts (loaded via `<link>`).
- User input is minimal (search bar, text input in games) and is used only for local filtering/comparison; no XSS vectors are present because no user input is rendered as HTML.
- If modifying the service worker (`sw.js`), ensure the cache strategy does not inadvertently cache sensitive or dynamic content — currently it only caches static app assets.

---

## Adding New Features (Quick Reference)

- **New lesson:** Add to `APP_DATA.lessons` in `js/data.js`. Use existing card types: `info`, `stats`, `flip`, `callout`, `comparison`.
- **New quiz:** Add to `APP_DATA.quizzes`. The app will auto-render it in the quiz list.
- **New game:** Add config to `APP_DATA.games` and implement the `init*` renderer in `js/games.js`. Wire it in `APP.startGame()`.
- **New glossary term:** Add to `APP_DATA.glossary`. Sorting is handled at runtime.
- **New view/screen:** Add a `<section id="view-..." class="hidden">` in `index.html`, then add routing logic in `app.js`.
- **New image/asset:** Place in project root or appropriate subfolder, then:
  1. Reference it in HTML/JS/CSS.
  2. Add its path to `ASSETS_TO_CACHE` in `sw.js`.
