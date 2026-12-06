# Contributing to OSS Launchpad

Thank you for your interest in contributing to OSS Launchpad!

## How to Contribute

1. Fork the repository and create a branch from `main` (for example, `feat/add-template` or `fix/score-rounding`).
2. Keep pull requests focused on a single improvement or bug fix.
3. Run the automated test suite before submitting:
   ```bash
   npm test
   ```
4. Open a pull request describing what changed, why it helps, and how you tested it.

## Code Guidelines

- Keep `src/core.js` free of browser-only globals so it remains testable in Node.js.
- Avoid introducing unnecessary runtime dependencies; the app should continue working as a plain static site.
- Include unit tests in `tests/core.test.js` for any new generation or scoring behavior.
