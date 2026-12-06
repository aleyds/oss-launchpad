(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  }
  root.OssLaunchpad = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  const CHECKLIST_ITEMS = [
    { id: 'readme', label: 'README.md with setup steps', weight: 20, category: 'Docs' },
    { id: 'license', label: 'Open-source LICENSE file', weight: 20, category: 'Legal' },
    { id: 'contributing', label: 'CONTRIBUTING.md guidelines', weight: 15, category: 'Community' },
    { id: 'codeowners', label: '.github/CODEOWNERS configured', weight: 10, category: 'Governance' },
    { id: 'tests', label: 'Automated tests included', weight: 15, category: 'Quality' },
    { id: 'ci', label: 'GitHub Actions CI workflow', weight: 10, category: 'Automation' },
    { id: 'demo', label: 'Live demo URL or screenshots', weight: 10, category: 'Showcase' }
  ];

  function sanitizeSlug(value, fallback) {
    const cleaned = String(value || '')
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9-_]+/g, '-')
      .replace(/^-+|-+$/g, '');
    return cleaned || fallback;
  }

  function sanitizeHandle(value, fallback) {
    const cleaned = String(value || '')
      .trim()
      .replace(/^@+/, '')
      .replace(/[^a-zA-Z0-9-]/g, '');
    return cleaned || fallback;
  }

  function calculateReadiness(checkedIds) {
    const checkedSet = new Set(Array.isArray(checkedIds) ? checkedIds : []);
    let earned = 0;
    let total = 0;
    const missing = [];

    for (const item of CHECKLIST_ITEMS) {
      total += item.weight;
      if (checkedSet.has(item.id)) {
        earned += item.weight;
      } else {
        missing.push(item);
      }
    }

    const score = total > 0 ? Math.round((earned / total) * 100) : 0;
    let grade = 'Needs Setup';
    if (score >= 90) grade = 'Launch Ready';
    else if (score >= 70) grade = 'Strong Progress';
    else if (score >= 40) grade = 'Getting Started';

    return { score, earned, total, grade, missing };
  }

  function buildBadges(config) {
    const owner = sanitizeHandle(config.owner, 'your-github-handle');
    const repo = sanitizeSlug(config.repo, 'oss-launchpad');
    const license = encodeURIComponent(String(config.license || 'MIT').trim() || 'MIT');
    const stack = encodeURIComponent(String(config.stack || 'JavaScript').trim() || 'JavaScript');

    return [
      `![License](https://img.shields.io/badge/license-${license}-2563eb.svg)`,
      `![Stack](https://img.shields.io/badge/built%20with-${stack}-10b981.svg)`,
      `![PRs Welcome](https://img.shields.io/badge/PRs-welcome-f59e0b.svg)`,
      `![Repo](https://img.shields.io/badge/github-${owner}%2F${repo}-111827.svg)`
    ].join(' ');
  }

  function buildReadme(config) {
    const title = String(config.title || 'OSS Launchpad').trim() || 'OSS Launchpad';
    const owner = sanitizeHandle(config.owner, 'your-github-handle');
    const repo = sanitizeSlug(config.repo, 'oss-launchpad');
    const summary =
      String(config.summary || '').trim() ||
      'A lightweight open-source utility built for MLH Global Hack Week: Open Source Week.';
    const stack = String(config.stack || 'HTML, CSS, JavaScript').trim() || 'HTML, CSS, JavaScript';
    const license = String(config.license || 'MIT').trim() || 'MIT';
    const demoUrl = String(config.demoUrl || '').trim();
    const badges = buildBadges(config);

    const lines = [
      `# ${title}`,
      '',
      badges,
      '',
      summary,
      '',
      '## Key Highlights',
      '',
      `- Built with **${stack}**`,
      '- Zero heavy runtime setup — easy to clone, inspect, and extend',
      '- Structured for clean open-source collaboration and quick reviews',
      ''
    ];

    if (demoUrl) {
      lines.push('## Live Demo', '', demoUrl, '');
    }

    lines.push(
      '## Quick Start',
      '',
      '```bash',
      `git clone https://github.com/${owner}/${repo}.git`,
      `cd ${repo}`,
      'npm test',
      '```',
      '',
      '## Contributing',
      '',
      'Issues and pull requests are welcome. Please review `CONTRIBUTING.md` before submitting changes.',
      '',
      '## License',
      '',
      `Distributed under the **${license}** license.`
    );

    return lines.join('\n');
  }

  function buildContributing(config) {
    const title = String(config.title || 'OSS Launchpad').trim() || 'OSS Launchpad';
    return [
      `# Contributing to ${title}`,
      '',
      'Thanks for helping improve this project!',
      '',
      '## Workflow',
      '',
      '1. Fork the repository and create a focused feature branch (`git checkout -b feat/short-name`).',
      '2. Keep commits small, clear, and scoped to one change.',
      '3. Run `npm test` locally before opening a pull request.',
      '4. Describe what changed and how you verified it in the pull request summary.',
      '',
      '## Reporting Bugs',
      '',
      'Open an issue with reproduction steps, expected behavior, and actual output.'
    ].join('\n');
  }

  function buildCodeowners(config) {
    const owner = sanitizeHandle(config.owner, 'your-github-handle');
    return [
      '# Default maintainer for all files in this repository',
      `* @${owner}`,
      '',
      '# GitHub workflow and template changes require maintainer review',
      `/.github/ @${owner}`
    ].join('\n');
  }

  return {
    CHECKLIST_ITEMS,
    sanitizeSlug,
    sanitizeHandle,
    calculateReadiness,
    buildBadges,
    buildReadme,
    buildContributing,
    buildCodeowners
  };
});
