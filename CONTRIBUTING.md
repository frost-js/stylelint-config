# Contributing to Frost Stylelint Config

Use Node.js 24.15 or later in the 24.x line, or Node.js 26 or later. From the repository root, install the dependencies and run the checks.

```sh
npm ci
npm run lint
npm test
```

`npm test` checks valid CSS and SCSS fixtures and verifies the expected rule IDs for invalid fixtures.
