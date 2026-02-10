// @ts-check

// Convenience config so you can run from `tests/bank`:
//   cd tests/bank
//   npx playwright test
//
// It reuses the repo root config (including `.env` loading) but scopes discovery
// to this folder.

const base = require('../../playwright.config.js');

/** @type {import('@playwright/test').PlaywrightTestConfig} */
module.exports = {
  ...base,
  testDir: '.',
};

