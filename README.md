# Demo DevOps — Node.js dependency sample

A tiny project for practicing npm dependencies and GitHub Actions.

## Requirements

- Node.js 22 or later
- npm

## Run locally

```bash
npm install
npm test
npm start
```

`npm install` installs the dependency and creates `package-lock.json`.
Commit both `package.json` and `package-lock.json`.

## Why `npm ci` in GitHub Actions?

`npm ci` performs a clean, reproducible install from the committed lock file.
It requires `package-lock.json` (or `npm-shrinkwrap.json`) to exist and match
`package.json`.

Do not commit `node_modules/`; it is ignored by `.gitignore`.
