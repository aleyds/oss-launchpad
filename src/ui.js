(function () {
  const api = window.OssLaunchpad;
  const STORAGE_KEY = 'oss_launchpad_state_v1';

  const defaultState = {
    title: 'OSS Launchpad',
    owner: 'aleyds',
    repo: 'oss-launchpad',
    stack: 'HTML, CSS, JavaScript, Node.js',
    license: 'MIT',
    demoUrl: 'https://aleyds.github.io/oss-launchpad/',
    summary:
      'An interactive open-source repository readiness checker and starter-file generator created during MLH Global Hack Week: Open Source Week.',
    checked: ['readme', 'license', 'contributing', 'codeowners', 'tests', 'ci']
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { ...defaultState };
      const parsed = JSON.parse(raw);
      return {
        ...defaultState,
        ...parsed,
        checked: Array.isArray(parsed.checked) ? parsed.checked : defaultState.checked
      };
    } catch {
      return { ...defaultState };
    }
  }

  function saveState(state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota or private-mode restrictions
    }
  }

  const state = loadState();
  let activeTab = 'readme';

  const fields = {
    title: document.getElementById('field-title'),
    owner: document.getElementById('field-owner'),
    repo: document.getElementById('field-repo'),
    stack: document.getElementById('field-stack'),
    license: document.getElementById('field-license'),
    demoUrl: document.getElementById('field-demo'),
    summary: document.getElementById('field-summary')
  };

  const checklistEl = document.getElementById('checklist');
  const scoreValueEl = document.getElementById('score-value');
  const scoreGradeEl = document.getElementById('score-grade');
  const scoreRingEl = document.getElementById('score-ring');
  const missingTipEl = document.getElementById('missing-tip');
  const previewCodeEl = document.getElementById('preview-code');
  const copyBtn = document.getElementById('btn-copy');
  const downloadBtn = document.getElementById('btn-download');
  const resetBtn = document.getElementById('btn-reset');
  const tabButtons = Array.from(document.querySelectorAll('[data-tab]'));

  function getActiveOutput() {
    switch (activeTab) {
      case 'contributing':
        return { filename: 'CONTRIBUTING.md', content: api.buildContributing(state) };
      case 'codeowners':
        return { filename: 'CODEOWNERS', content: api.buildCodeowners(state) };
      case 'badges':
        return { filename: 'badges.md', content: api.buildBadges(state) };
      case 'readme':
      default:
        return { filename: 'README.md', content: api.buildReadme(state) };
    }
  }

  function renderChecklist() {
    checklistEl.innerHTML = '';
    const checkedSet = new Set(state.checked);

    for (const item of api.CHECKLIST_ITEMS) {
      const label = document.createElement('label');
      label.className = 'check-row';

      const input = document.createElement('input');
      input.type = 'checkbox';
      input.checked = checkedSet.has(item.id);
      input.addEventListener('change', () => {
        if (input.checked) {
          if (!state.checked.includes(item.id)) state.checked.push(item.id);
        } else {
          state.checked = state.checked.filter((id) => id !== item.id);
        }
        saveState(state);
        renderScore();
      });

      const text = document.createElement('span');
      text.className = 'check-label';
      text.textContent = item.label;

      const meta = document.createElement('span');
      meta.className = 'check-meta';
      meta.textContent = `${item.category} · +${item.weight}`;

      label.appendChild(input);
      label.appendChild(text);
      label.appendChild(meta);
      checklistEl.appendChild(label);
    }
  }

  function renderScore() {
    const result = api.calculateReadiness(state.checked);
    scoreValueEl.textContent = `${result.score}%`;
    scoreGradeEl.textContent = result.grade;
    scoreRingEl.style.setProperty('--pct', String(result.score));

    if (result.missing.length === 0) {
      missingTipEl.textContent = 'All open-source readiness checks passed. Ready to publish!';
    } else {
      const nextNames = result.missing.slice(0, 2).map((item) => item.label).join(', ');
      missingTipEl.textContent = `Next up: ${nextNames}${result.missing.length > 2 ? ` (+${result.missing.length - 2} more)` : ''}`;
    }
  }

  function renderPreview() {
    const { content } = getActiveOutput();
    previewCodeEl.textContent = content;

    for (const btn of tabButtons) {
      const isActive = btn.dataset.tab === activeTab;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-selected', String(isActive));
    }
  }

  function syncInputsFromState() {
    for (const [key, el] of Object.entries(fields)) {
      if (el) el.value = state[key] || '';
    }
  }

  for (const [key, el] of Object.entries(fields)) {
    if (!el) continue;
    el.addEventListener('input', () => {
      state[key] = el.value;
      saveState(state);
      renderPreview();
    });
  }

  for (const btn of tabButtons) {
    btn.addEventListener('click', () => {
      activeTab = btn.dataset.tab;
      renderPreview();
    });
  }

  copyBtn.addEventListener('click', async () => {
    const { content } = getActiveOutput();
    try {
      await navigator.clipboard.writeText(content);
      copyBtn.textContent = 'Copied!';
    } catch {
      const temp = document.createElement('textarea');
      temp.value = content;
      document.body.appendChild(temp);
      temp.select();
      document.execCommand('copy');
      document.body.removeChild(temp);
      copyBtn.textContent = 'Copied!';
    }
    setTimeout(() => {
      copyBtn.textContent = 'Copy Output';
    }, 1400);
  });

  downloadBtn.addEventListener('click', () => {
    const { filename, content } = getActiveOutput();
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  });

  resetBtn.addEventListener('click', () => {
    Object.assign(state, { ...defaultState, checked: [...defaultState.checked] });
    saveState(state);
    syncInputsFromState();
    renderChecklist();
    renderScore();
    renderPreview();
  });

  syncInputsFromState();
  renderChecklist();
  renderScore();
  renderPreview();
})();
