# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [0.1.0] - 2026-12-14

### Added
- Five exhibition ambience themes (`Atelier Gold`, `Gallery Daylight`, `Darkroom B&W`, `Midnight Sapphire`, `Warm Parchment`) with keyboard shortcuts (`[T]` cycle, `[D]` darkroom toggle) and `localStorage` persistence.
- Custom metallic gold Temple `V` SVG architectural brand mark across the navbar, footer, and favicon.
- Interactive 26-artwork exhibition gallery with real-time search, Framer Motion category filter tabs, cursor-follow spotlight beam, and one-click master-resolution downloads.
- Studio Zoom Inspector modal with pan/zoom (`1.0x`–`3.5x`), `3.0x` optical texture loupe, tone filter switcher, and shareable metadata panel.
- Self-contained procedural studio soundscape powered by the Web Audio API.
- Custom commission request form with tier, drawing scale (`Studio Study` through `Monumental`), and framing selection plus celebratory gold confetti confirmation.
- Vitest + React Testing Library test suite (21 tests) with `v8` coverage reporting.
- Cross-platform GitHub Actions CI (`ubuntu-latest`, `macos-latest`, `windows-latest` on Node 20 and 22), `npm audit` vulnerability scan, Dependabot updates, and tag-triggered GitHub Release workflow.
- Reproducible UI screenshot generator (`docs/scripts/capture-screenshots.mjs`) and repository maintenance files (`LICENSE`, `CONTRIBUTING.md`, `SECURITY.md`, `.editorconfig`, `.env.example`, `.pre-commit-config.yaml`, `Dockerfile`).

### Changed
- Streamlined gallery layout by pruning unused dependencies (`postcss`, `autoprefixer`, `sharp`) and dead `ARTIST_PROFILE` data.
- Resolved all `oxlint` warnings and React compiler hooks diagnostics (`0 warnings, 0 errors`).
- Hardened asset base-path resolution when `artworksData.js` is imported outside Vite.

### Security
- Patched `vite` (`8.4.2`) and `source-map-js` advisories, achieving zero high-severity `npm audit` findings.
