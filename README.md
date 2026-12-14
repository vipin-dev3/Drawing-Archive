<div align="center">

# AVATAR — Drawing Archive

**A museum-grade fine art exhibition web application for browsing, inspecting under a 3.0x optical loupe, and downloading 26 original hand drawings in master resolution.**

[![CI](https://img.shields.io/github/actions/workflow/status/vipin-dev3/Drawing-Archive/ci.yml?branch=main&label=CI)](https://github.com/vipin-dev3/Drawing-Archive/actions/workflows/ci.yml)
[![Deploy](https://img.shields.io/github/actions/workflow/status/vipin-dev3/Drawing-Archive/deploy.yml?branch=main&label=Pages%20Deploy)](https://github.com/vipin-dev3/Drawing-Archive/actions/workflows/deploy.yml)
[![Release](https://img.shields.io/github/v/release/vipin-dev3/Drawing-Archive)](https://github.com/vipin-dev3/Drawing-Archive/releases)
[![License: MIT](https://img.shields.io/github/license/vipin-dev3/Drawing-Archive)](./LICENSE)

[Live Gallery (GitHub Pages)](https://vipin-dev3.github.io/Drawing-Archive/) · [Report Bug](.github/ISSUE_TEMPLATE/bug_report.md) · [Request Feature](.github/ISSUE_TEMPLATE/feature_request.md) · [Contributing](./CONTRIBUTING.md)

</div>

---

## 1. What Does It Do?

**Drawing Archive (AVATAR)** solves a common problem for fine-art portfolios: full-resolution hand-drawing scans (some up to ~48.7 MB, such as `Radha.png`) make traditional image galleries slow to load, while heavy compression ruins delicate graphite crosshatching and charcoal tooth.

This app separates **exhibition browsing** from **master preservation**:
- Visitors browse lightweight WebP previews across a responsive gallery wall with a cursor-following spotlight beam and 5 curated ambient lighting themes (including **Gallery Daylight** light mode and **Darkroom B&W**).
- Clicking any piece opens a **Studio Zoom Inspector** with `1.0x–3.5x` pan/zoom, a `3.0x` optical texture loupe, tone enhancement filters, and one-click download of the untouched master scan with its original filename intact.

### Exhibition Preview

| Atelier Gold (Default) | Gallery Daylight (Light Mode) |
| :---: | :---: |
| ![Atelier Gold Exhibition Gallery](docs/screenshots/gallery-atelier.png) | ![Gallery Daylight Light Mode](docs/screenshots/gallery-daylight.png) |

| Studio Zoom & 3.0x Texture Loupe | Commission Studio |
| :---: | :---: |
| ![Studio Inspector Modal](docs/screenshots/studio-inspector.png) | ![Commission Studio Section](docs/screenshots/commission-studio.png) |

*(Screenshots are generated deterministically from the built app via [`docs/scripts/capture-screenshots.mjs`](docs/scripts/capture-screenshots.mjs).)*

---

## 2. Key Features

- **26 Original Works Across 4 Collections**: *Wildlife & Realism* (8), *Divine & Character* (3), *Mythic & Anime* (9), and *Samurai & Gestures* (6), with live search across titles, mediums, and tags.
- **5 Curated Exhibition Themes**: *Atelier Gold*, *Gallery Daylight* (light mode), *Darkroom B&W* (high-contrast safelight), *Midnight Sapphire*, and *Warm Parchment*, persisted in `localStorage` and controllable via `[T]` and `[D]`.
- **Interactive Studio Inspector**: Drag-to-pan, scroll/button zoom (`1.0x–3.5x`), `3.0x` crosshair texture loupe, tone filters (*Standard*, *Contrast*, *Warm*, *Mono*), and clipboard share links.
- **Master-Resolution Downloads**: Streams original files (`Radha.png`, `JOKER.png`, `ITACHI UCHIHA.jpg`, etc.) as blobs with automatic fallback so original filenames are preserved.
- **Procedural Studio Soundscape**: Self-contained Web Audio API synthesizer producing subtle studio room resonance and paper-pencil stroke whispers with zero external `.mp3` dependencies.
- **Custom Commission Estimator UI**: Interactive tier, drawing scale (`Studio Study`, `Gallery Standard`, `Master Salon`, `Monumental`), framing, and pre-filled artwork inquiry workflow with gold confetti confirmation.

---

## 3. How Does It Work?

### Architecture

```mermaid
flowchart TD
    User["Visitor Browser"] --> App["App.jsx (Search, Category, Theme State)"]
    App --> Navbar["Navbar + ThemeSelector + StudioAudio (Web Audio API)"]
    App --> Filter["CategoryFilter (Framer Motion Tabs)"]
    App --> Grid["GalleryGrid (Spotlight Cursor Beam + Quick Download)"]
    App --> Modal["ArtworkDetailModal (Pan/Zoom, 3x Loupe, Tone Filters)"]
    App --> Commission["CommissionSection (Tier/Scale Form + Confetti)"]

    Data["src/data/artworksData.js + themesData.js"] --> App
    Data -->|"Optimized Previews"| WebP["public/artworks/optimized/*.webp"]
    Modal -->|"Master File Fetch"| Download["src/utils/downloadHelper.js"]
    Download -->|"Full-Res Scan"| Masters["public/artworks/*.(png|jpg)"]
```

### Main Data & Rendering Flow

1. **Metadata & Asset Resolution**: `src/data/artworksData.js` maps 26 artwork records to WebP thumbnails (`public/artworks/optimized/`) for instant gallery rendering and full-resolution scans (`public/artworks/`) for inspection/download, resolving base paths automatically for both root (`/`) and GitHub Pages (`/Drawing-Archive/`).
2. **State Orchestration**: `src/App.jsx` manages active category, live search filtering, `localStorage`-backed theme selection (`src/data/themesData.js`), keyboard shortcuts (`[D]`, `[T]`), and root `<html>` `dark`/`light` class synchronization.
3. **Interactive Rendering**: `GalleryGrid.jsx` tracks pointer coordinates on each matted frame to update CSS custom properties (`--spot-x`, `--spot-y`) for GPU-composited radial spotlights, while `ArtworkDetailModal.jsx` handles pan/zoom transforms and the `3.0x` texture loupe.

---

## 4. How Do I Run It?

### Quick Start (< 60 Seconds)

**Prerequisites:** [Node.js](https://nodejs.org/) `>= 20.0.0` and `npm`.

```bash
git clone https://github.com/vipin-dev3/Drawing-Archive.git
cd Drawing-Archive
npm ci
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Verify Lint, Tests, Coverage & Production Build

```bash
npm run lint           # Strict oxlint static analysis (0 warnings allowed)
npm run test:coverage  # Vitest + React Testing Library suite with v8 coverage
npm run build          # Builds static bundle into dist/
npm run preview        # Previews dist/ locally on http://localhost:4173
```

### Adding New Drawings

1. Add the optimized preview (`.webp`) to `public/artworks/optimized/` and the full-resolution master scan to `public/artworks/`.
2. Append an artwork object to `RAW_ARTWORKS_DATA` in `src/data/artworksData.js`.
3. Run `npm test` — `tests/artworksData.test.js` validates unique IDs/slugs, valid categories, and that every referenced image file exists on disk.

### Run with Docker (Optional Self-Hosting)

```bash
docker build -t drawing-archive:latest .
docker run --rm -p 8080:80 drawing-archive:latest
```

Open [http://localhost:8080](http://localhost:8080).

### Reference Tables

#### NPM Scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Start Vite development server with HMR (`http://localhost:5173`) |
| `npm run build` | Build production static bundle into `dist/` |
| `npm run preview` | Serve production `dist/` bundle locally |
| `npm run lint` | Run `oxlint --deny-warnings` across `src/` and `tests/` |
| `npm test` | Run Vitest unit & UI integration tests once |
| `npm run test:watch` | Run Vitest in interactive watch mode |
| `npm run test:coverage` | Run Vitest with `v8` coverage (`text`, `json-summary`, `lcov`) |
| `npm run screenshots` | Regenerate UI screenshots into `docs/screenshots/` via Playwright |

#### Keyboard Shortcuts

| Key | Scope | Action |
|---|---|---|
| `T` | Global (outside inputs) | Cycle through all 5 exhibition themes |
| `D` | Global (outside inputs) | Toggle **Darkroom B&W** safelight mode |
| `+` / `=` | Studio Inspector Modal | Zoom in (up to `3.5x`) |
| `-` | Studio Inspector Modal | Zoom out (down to `1.0x`) |
| `0` | Studio Inspector Modal | Reset zoom (`1.0x`) and pan position |
| `Esc` | Theme Dropdown / Modal | Close active popover or Studio Inspector |

#### Exhibition Themes (`src/data/themesData.js`)

| Theme ID | Display Name | Mode | Accent |
|---|---|---|---|
| `atelier` | Atelier Gold *(default)* | Dark | `#d4af37` |
| `light` | Gallery Daylight | Light | `#c5a059` |
| `darkroom` | Darkroom B&W | Dark (High-Contrast) | `#ef4444` |
| `midnight` | Midnight Sapphire | Dark | `#38bdf8` |
| `sepia` | Warm Parchment | Dark | `#d97706` |

#### Environment Variables (`.env.example`)

| Variable | Default | Description |
|---|---|---|
| `GITHUB_PAGES` | unset (`./` base) | Set to `'true'` during build to configure Vite `base: '/Drawing-Archive/'` for GitHub Pages subpath hosting. No secrets or API keys are used. |

---

## 5. What Did You Build It With?

All dependencies are pinned to exact versions in `package.json` and locked via `package-lock.json`.

### Runtime Dependencies

| Package | Version | Justification |
|---|---|---|
| `react` / `react-dom` | `19.3.0` | Declarative UI rendering and React 19 concurrent state updates |
| `framer-motion` | `13.4.6` | Layout-animated category pills, dropdown transitions, and modal choreography |
| `lucide-react` | `1.49.0` | Crisp tree-shakable vector iconography across controls and metadata badges |
| `canvas-confetti` | `1.9.4` | Lightweight celebratory gold particle burst on commission form submission |

### Development & Testing Tooling

| Package | Version | Justification |
|---|---|---|
| `vite` | `8.4.2` | Fast ES-module dev server and optimized production bundler |
| `@vitejs/plugin-react` | `6.1.1` | Fast Refresh and JSX compilation for React 19 |
| `tailwindcss` / `@tailwindcss/vite` | `4.3.3` | Zero-runtime utility CSS v4 engine integrated directly with Vite |
| `oxlint` | `1.86.0` | High-speed Rust linter enforcing React hooks/compiler and JS best practices |
| `vitest` / `@vitest/coverage-v8` | `5.1.2` | Vite-native test runner and v8 code coverage reporting (`76.45%` statements / `79.38%` lines across 21 tests; CI uploads `coverage/` artifacts) |
| `@testing-library/react` / `jest-dom` / `user-event` / `jsdom` | `16.3.3` / `8.0.0` / `14.6.15` / `31.3.0` | Behavior-driven DOM component and keyboard-interaction testing |
| `playwright` | `1.66.0` | Headless Chromium driver for reproducible screenshot generation in `docs/scripts/` |

---

## 6. Folder Structure

```text
Drawing-Archive/
├── .github/
│   ├── ISSUE_TEMPLATE/         # Bug report & feature request templates
│   ├── workflows/
│   │   ├── ci.yml              # Cross-OS/Node matrix (lint, coverage, build) + npm audit
│   │   ├── deploy.yml          # GitHub Pages automated deployment on main
│   │   └── release.yml         # Tag-triggered (v*.*.*) GitHub Release + SHA256SUMS
│   ├── PULL_REQUEST_TEMPLATE.md
│   └── dependabot.yml          # Weekly npm & GitHub Actions dependency updates
├── docs/
│   ├── screenshots/            # Regenerable UI screenshots referenced in README
│   └── scripts/
│       └── capture-screenshots.mjs
├── public/
│   ├── artworks/
│   │   ├── optimized/          # 26 lightweight WebP previews for instant grid loading
│   │   └── ...                 # 26 master-resolution scans (PNG/JPG)
│   └── favicon.svg             # Metallic gold Temple 'V' SVG icon
├── src/
│   ├── components/ui/
│   │   ├── ArtworkDetailModal.jsx  # Pan/zoom studio viewer, 3.0x loupe & tone filters
│   │   ├── CategoryFilter.jsx      # Animated category filter bar with counts
│   │   ├── CommissionSection.jsx   # Commission inquiry form & tier/scale selector
│   │   ├── Footer.jsx              # Archive credits & Collector's Gazette form
│   │   ├── GalleryGrid.jsx         # Responsive gallery wall with spotlight hover
│   │   ├── Navbar.jsx              # Sticky header, mobile drawer & theme controls
│   │   ├── StudioAudio.jsx         # Procedural Web Audio API soundscape generator
│   │   ├── TempleLogo.jsx          # Custom gold Temple 'V' SVG component
│   │   └── ThemeSelector.jsx       # 5-theme dropdown switcher
│   ├── data/
│   │   ├── artworksData.js     # 26 artworks, 5 filter categories & 4 commission tiers
│   │   └── themesData.js       # 5 exhibition theme definitions & helpers
│   ├── utils/
│   │   └── downloadHelper.js   # Blob download utility with window fallback
│   ├── App.jsx                 # Root layout, search, shortcuts & modal orchestration
│   ├── index.css               # Tailwind v4 setup, theme scopes & spotlight shaders
│   └── main.jsx                # React root entry point
├── tests/                      # Vitest + RTL unit & integration suite (8 files, 21 tests)
├── .dockerignore
├── .editorconfig
├── .env.example
├── .gitignore
├── .oxlintrc.json
├── .pre-commit-config.yaml
├── CHANGELOG.md
├── CONTRIBUTING.md
├── Dockerfile
├── index.html
├── LICENSE
├── package.json
├── package-lock.json
├── README.md
├── SECURITY.md
├── vercel.json
├── vite.config.js
└── vitest.config.js
```

---

## 7. Roadmap

- [x] 5 ambient exhibition themes including **Gallery Daylight** light mode
- [x] High-resolution blob downloads & `3.0x` optical texture loupe
- [x] Vitest + React Testing Library test suite, cross-platform CI matrix & tag releases
- [ ] Optional serverless form backend integration (e.g., Formspree / Resend) for live commission email dispatch
- [ ] Keyboard arrow navigation (`←` / `→`) inside the Studio Inspector modal to step between artworks

---

## 8. Contributing & License

- Contributions are welcome! Please read [CONTRIBUTING.md](./CONTRIBUTING.md) before opening a pull request.
- Security disclosures are covered in [SECURITY.md](./SECURITY.md).
- Released under the [MIT License](./LICENSE) © 2026 Vipin B B.
