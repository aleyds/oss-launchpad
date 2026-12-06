const test = require('node:test');
const assert = require('node:assert/strict');
const api = require('../src/core.js');

test('calculateReadiness computes exact score and grade', () => {
  const full = api.calculateReadiness(api.CHECKLIST_ITEMS.map((i) => i.id));
  assert.equal(full.score, 100);
  assert.equal(full.grade, 'Launch Ready');
  assert.equal(full.missing.length, 0);

  const partial = api.calculateReadiness(['readme', 'license']);
  assert.equal(partial.score, 40);
  assert.equal(partial.grade, 'Getting Started');
  assert.equal(partial.missing.length, api.CHECKLIST_ITEMS.length - 2);
});

test('sanitizeHandle and sanitizeSlug normalize noisy inputs', () => {
  assert.equal(api.sanitizeHandle('@@Alice_Dev!', 'fallback'), 'AliceDev');
  assert.equal(api.sanitizeSlug('  My Cool App!!  ', 'repo'), 'my-cool-app');
  assert.equal(api.sanitizeSlug('', 'fallback-repo'), 'fallback-repo');
});

test('buildReadme includes title, clone command, license, and optional demo URL', () => {
  const md = api.buildReadme({
    title: 'Demo Project',
    owner: '@octocat',
    repo: 'demo-project',
    stack: 'JavaScript',
    license: 'Apache-2.0',
    demoUrl: 'https://example.org/demo',
    summary: 'Sample summary text.'
  });

  assert.match(md, /# Demo Project/);
  assert.match(md, /git clone https:\/\/github\.com\/octocat\/demo-project\.git/);
  assert.match(md, /https:\/\/example\.org\/demo/);
  assert.match(md, /Apache-2\.0/);
});

test('buildCodeowners assigns cleaned GitHub handle', () => {
  const content = api.buildCodeowners({ owner: '@builder-1' });
  assert.match(content, /\* @builder-1/);
  assert.match(content, /\/\.github\/ @builder-1/);
});
