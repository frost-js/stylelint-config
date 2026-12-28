# Frost Stylelint Config

[![CI](https://github.com/frost-js/stylelint-config/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/frost-js/stylelint-config/actions/workflows/ci.yml)
[![npm version](https://img.shields.io/npm/v/%40fr0st/stylelint-config?style=flat-square)](https://www.npmjs.com/package/@fr0st/stylelint-config)
[![npm downloads](https://img.shields.io/npm/dm/%40fr0st/stylelint-config?style=flat-square)](https://www.npmjs.com/package/@fr0st/stylelint-config)
[![license](https://img.shields.io/github/license/frost-js/stylelint-config?style=flat-square)](./LICENSE)

A shared Stylelint configuration for CSS and SCSS.

## Installation

```bash
npm i -D @fr0st/stylelint-config stylelint
```

## Usage

Create `stylelint.config.js`:

```js
export default {
    extends: ['@fr0st/stylelint-config'],
};
```

The config checks declaration order, enforces four-space indentation and double quotes, and applies SCSS-specific rules to `**/*.scss`.

## Compatibility

- Node: `^24.15.0 || >=26`
- Stylelint: `^18.0.0`
- File types: CSS and SCSS

## Development

See [Contributing](./CONTRIBUTING.md) for setup, linting and test instructions.

## License

Frost Stylelint Config is released under the [MIT License](./LICENSE).
