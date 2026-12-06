# OSS Launchpad

An interactive, zero-dependency static web application built for **MLH Global Hack Week: Open Source Week**.

OSS Launchpad helps developers audit whether a repository meets open-source readiness standards and instantly generates clean starter files (`README.md`, `CONTRIBUTING.md`, `CODEOWNERS`, and status badges) directly in the browser.

## Features

- **Interactive Readiness Audit**: Toggle key open-source repository items (README, License, Contributing guide, CODEOWNERS, automated tests, CI workflow, demo showcase) to calculate a live readiness score and see next recommended steps.
- **Starter File Generator**: Enter project metadata once and preview generated `README.md`, `CONTRIBUTING.md`, `.github/CODEOWNERS`, and Markdown badges in real time.
- **One-Click Copy & Download**: Copy generated output to the clipboard or download files directly.
- **Zero-Build Static Architecture**: Runs straight from `index.html`, GitHub Pages, or any static object storage (such as Vultr Object Storage).
- **Automated Core Tests**: Shared browser/Node module tested via Node's built-in test runner (`node:test`).

## Project Structure

```text
oss-launchpad/
├── index.html                  # Main web application
├── styles.css                  # Responsive studio styling
├── src/
│   ├── core.js                 # Readiness scoring & template generator (browser + Node)
│   └── ui.js                   # Interactive DOM controller & localStorage state
├── tests/
│   └── core.test.js            # Automated unit tests
├── .github/
│   └── CODEOWNERS              # Repository ownership rules
├── CONTRIBUTING.md             # Contributor workflow guide
└── package.json                # Project metadata & test script
```

## Live Demo

- GitHub Pages: https://aleyds.github.io/oss-launchpad/
- Repository: https://github.com/aleyds/oss-launchpad

## Quick Start

### Run Locally in Browser

Open `index.html` directly in any modern browser, or start a local static server:

```bash
python -m http.server 8080
```

Then visit `http://localhost:8080`.

### Run Automated Tests

Requires Node.js 18+:

```bash
npm test
```

## Contributing

Contributions, bug reports, and feature ideas are welcome! Please see [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request.

## License

This project uses the MIT License (SPDX-License-Identifier: `MIT`).
