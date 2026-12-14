# Contributing to Drawing Archive (AVATAR)

Thank you for helping improve **Drawing Archive**! Whether you are fixing a bug, adding tests, improving accessibility, or refining exhibition themes, contributions are welcome.

## Development Setup

```bash
git clone https://github.com/vipin-dev3/Drawing-Archive.git
cd Drawing-Archive
npm ci
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) to preview locally.

## Quality Checks

Run these checks locally before opening a pull request:

```bash
npm run lint           # Strict oxlint check (0 warnings, 0 errors)
npm run test:coverage  # Vitest unit & UI integration suite + coverage
npm run build          # Vite production bundle
```

### Optional Pre-commit Hooks

If you use [`pre-commit`](https://pre-commit.com/):

```bash
pip install pre-commit
pre-commit install
pre-commit run --all-files
```

### Regenerating Documentation Screenshots

If your PR changes the UI layout or themes, regenerate the screenshots in `docs/screenshots/`:

```bash
npm run build
npx playwright install chromium
npm run screenshots
```

## Adding New Artworks

1. Add the optimized preview image under `public/artworks/optimized/` and the full-resolution master file under `public/artworks/`.
2. Add the artwork metadata entry to `RAW_ARTWORKS_DATA` in `src/data/artworksData.js`.
3. Run `npm test` — `tests/artworksData.test.js` automatically verifies that every artwork entry has valid metadata, unique IDs/slugs, and existing files on disk.

## Commit Style

This repository uses [Conventional Commits](https://www.conventionalcommits.org/):

- `feat:` — new user-facing capability
- `fix:` — bug fix or warning resolution
- `docs:` — documentation or screenshot updates
- `test:` — adding or updating tests
- `ci:` — workflow, Dependabot, or automation changes
- `chore:` — maintenance, dependency pinning, or tooling
