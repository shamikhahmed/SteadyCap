'use strict';
const Onboarding = (() => {
  let step = 0;
  let selectedHabits = [];
  let habitConfigs = {};

  function render() {
    const screen = document.getElementById('screen-onboarding');
    if (!screen) return;
    screen.classList.add('active');
    document.getElementById('nav').style.display = 'none';
    renderStep();
  }

  function renderStep() {
    const screen = document.getElementById('screen-onboarding');
    if (step === 0) screen.innerHTML = buildWelcome();
    else if (step === 1) screen.innerHTML = buildStep1();
    else if (step === 2) screen.innerHTML = buildStep2();
    else if (step === 3) screen.innerHTML = buildStep3();
  }

  function buildDots(active) {
    return `<div class="ob-progress">${[1,2,3].map(i =>
      `<div class="ob-dot${i < active ? ' done' : i === active ? ' active' : ''}"></div>`
    ).join('')}</div>`;
  }

  function buildWelcome() {
    return `<div class="cap-poster cap-poster--page"><img class="cap-poster__art" src="assets/welcome.webp" alt="" width="900" height="1440"><div class="cap-poster__copy"><p class="cap-poster__name">SteadyCap</p><h1 class="cap-poster__line">Find your level again.</h1><p class="cap-poster__sub">Track habits, medicines and hard moments without judgement. SOS help works offline, and your data never leaves this device.</p><button type="button" class="cap-poster__go" onclick="Onboarding._goToStep1()">I’m ready to start</button></div></div>`;
  }

  function buildStep1() {
    const habits = window.HABITS_CONFIG || {};
    return `<div class="ob-screen">
      <div class="ob-logo">SteadyCap</div>
      ${buildDots(1)}
      <div class="ob-title">What are you quitting?</div>
      <div class="ob-sub">Select all that apply. You can add more later.</div>
      <div class="habit-grid" id="habit-grid">
        ${Object.entries(habits).map(([key, h]) => `
          <button type="button" class="habit-chip${selectedHabits.includes(key) ? ' selected' : ''}" aria-pressed="${selectedHabits.includes(key)}" data-habit="${key}" onclick="Onboarding._toggleHabit('${key}')">
            <span class="habit-chip-icon" aria-hidden="true">${SCIcon.draw(h.icon)}</span>
            <span class="habit-chip-name">${h.name}</span>
          </button>
        `).join('')}
      </div>
      <div class="ob-footer">
        <button type="button" class="btn btn-primary" onclick="Onboarding._nextStep1()" id="ob-btn1" ${selectedHabits.length === 0 ? 'style="opacity:0.4"' : ''}>Continue →</button>
      </div>
    </div>`;
  }

  function buildStep2() {
    const habits = window.HABITS_CONFIG || {};
    const sections = selectedHabits.map(key => {
      const h = habits[key];
      if (!h) return '';
      const cfg = habitConfigs[key] || {};
      const fields = h.configFields.filter(f => f.type !== 'hidden');
      return `<div style="margin-bottom:28px">
        <div style="display:flex;align-items:center;gap:10px;margin-bottom:16px">
          <span style="font-size:1.6rem">${SCIcon.draw(h.icon)}</span>
          <span class="t-heading">${h.name}</span>
        </div>
        ${window.STOP_SAFELY?.[key] ? `<div class="safety-note" role="note">${window.STOP_SAFELY[key]}</div>` : ''}
        <div class="ob-field">
          <div class="ob-label">When did you last use it?</div>
          <input class="ob-input" type="datetime-local" id="quit_${key}"
            value="${cfg.quitTime || DateTimeLocal.toInputValue(new Date(Date.now() - 3600000))}"
            oninput="Onboarding._setQuit('${key}', this.value)" onchange="Onboarding._setQuit('${key}', this.value)">
        </div>
        ${fields.map(f => {
          const shouldShow = !f.showIf || (cfg[f.showIf.field] === f.showIf.value);
          const style = shouldShow ? '' : 'style="display:none"';
          const fieldId = `f_${key}_${f.id}`;
          if (f.type === 'select') {
            return `<div class="ob-field" id="wrap_${key}_${f.id}" ${style}>
              <label class="ob-label" for="${fieldId}">${f.label}</label>
              <select class="ob-select" id="${fieldId}" aria-label="${f.label}" onchange="Onboarding._setField('${key}','${f.id}',this.value)">
                ${(f.options||[]).map(o => `<option value="${o}" ${cfg[f.id]===o?'selected':''}>${o}</option>`).join('')}
              </select></div>`;
          }
          if (f.type === 'text') {
            return `<div class="ob-field" id="wrap_${key}_${f.id}" ${style}>
              <div class="ob-label">${f.label}${f.optional?' <span style="color:var(--text3)">(optional)</span>':''}</div>
              <input class="ob-input" type="text" id="${fieldId}" placeholder="${f.placeholder||''}"
                value="${cfg[f.id]||''}" oninput="Onboarding._setField('${key}','${f.id}',this.value)"></div>`;
          }
          return `<div class="ob-field" id="wrap_${key}_${f.id}" ${style}>
            <div class="ob-label">${f.label}${f.optional?' <span style="color:var(--text3)">(optional)</span>':''}</div>
            <input class="ob-input" type="number" id="${fieldId}" placeholder="${f.placeholder||''}"
              value="${cfg[f.id]||''}" oninput="Onboarding._setField('${key}','${f.id}',this.value)"></div>`;
        }).join('')}
      </div>`;
    }).join('');

    return `<div class="ob-screen" style="overflow-y:auto;-webkit-overflow-scrolling:touch">
      <div class="ob-logo">SteadyCap</div>
      ${buildDots(2)}
      <div class="ob-title">Set your start date</div>
      <div class="ob-sub">When did you last use each habit?</div>
      ${sections}
      <div class="ob-footer">
        <button type="button" class="btn btn-primary" onclick="Onboarding._nextStep2()">Continue →</button>
        <button type="button" class="btn btn-ghost" style="text-align:center;padding:10px" onclick="Onboarding._back()">← Back</button>
      </div>
    </div>`;
  }

  function buildStep3() {
    const state = window.State ? State.get() : {};
    const name = (state.user && state.user.name) || '';
    const currency = (state.settings && state.settings.currency) || 'USD';
    return `<div class="ob-screen">
      <div class="ob-logo">SteadyCap</div>
      ${buildDots(3)}
      <div class="ob-title">Almost done</div>
      <div class="ob-sub">A few quick details to personalise your recovery.</div>
      <div class="ob-field">
        <div class="ob-label">Your name <span style="color:var(--text3)">(optional)</span></div>
        <input class="ob-input" type="text" id="ob-name" placeholder="What should we call you?" value="${escapeHtml(name)}">
      </div>
      <div class="ob-field">
        <label class="ob-label" for="ob-currency">Currency</label>
        <select class="ob-select" id="ob-currency" aria-label="Currency">
          ${['USD','GBP','AED','PKR','EUR'].map(c => `<option value="${c}" ${currency===c?'selected':''}>${c}</option>`).join('')}
        </select>
      </div>
      <div class="ob-field">
        <div class="ob-label">Why you're quitting <span style="color:var(--text3)">(powers SOS screen)</span></div>
        <textarea class="ob-input" id="ob-goals" rows="3" placeholder="One reason per line — e.g. My family, My health, Save money" style="resize:vertical;min-height:72px"></textarea>
      </div>
      <div class="ob-footer">
        <button type="button" class="btn btn-primary" onclick="Onboarding._finish()">Start Recovery →</button>
        <button type="button" class="btn btn-ghost" style="text-align:center;padding:10px" onclick="Onboarding._back()">← Back</button>
      </div>
    </div>`;
  }

  function _toggleHabit(key) {
    const idx = selectedHabits.indexOf(key);
    if (idx === -1) selectedHabits.push(key);
    else selectedHabits.splice(idx, 1);
    renderStep();
  }

  function _setQuit(key, val) {
    habitConfigs[key] = habitConfigs[key] || {};
    habitConfigs[key].quitTime = val;
  }

  function _setField(key, field, val) {
    habitConfigs[key] = habitConfigs[key] || {};
    habitConfigs[key][field] = val;
    const habits = window.HABITS_CONFIG || {};
    const hCfg = habits[key];
    if (hCfg) {
      hCfg.configFields.forEach(f => {
        if (f.showIf) {
          const wrap = document.getElementById(`wrap_${key}_${f.id}`);
          if (wrap) {
            wrap.style.display = (habitConfigs[key][f.showIf.field] === f.showIf.value) ? '' : 'none';
          }
        }
      });
    }
  }

  function _goToStep1() {
    step = 1;
    renderStep();
  }

  function _nextStep1() {
    if (selectedHabits.length === 0) return;
    step = 2;
    renderStep();
    setTimeout(() => document.querySelector('.ob-screen').scrollTop = 0, 50);
  }

  function _nextStep2() {
    selectedHabits.forEach(key => {
      const el = document.getElementById('quit_' + key);
      if (el && el.value) _setQuit(key, el.value);
    });
    step = 3;
    renderStep();
  }

  function _back() {
    if (step > 0) { step--; renderStep(); }
  }

  function _finish() {
    const name = document.getElementById('ob-name').value.trim();
    const currency = document.getElementById('ob-currency').value;
    const goalsRaw = (document.getElementById('ob-goals')?.value || '').trim();
    const goals = goalsRaw.split('\n').map(g => g.trim()).filter(Boolean).slice(0, 5);
    State.update(d => {
      d.user.name = name;
      d.user.currency = currency;
      d.user.goals = goals.length ? goals : d.user.goals;
      d.settings.currency = currency;
    });
    selectedHabits.forEach(key => {
      const cfg = habitConfigs[key] || {};
      const quitTime = cfg.quitTime
        ? DateTimeLocal.fromInputValue(cfg.quitTime)
        : new Date(Date.now() - 3600000).toISOString();
      const config = { ...cfg };
      delete config.quitTime;
      State.addHabit({ type: key, quitTime, config });
    });
    State.set('onboardingComplete', true);
    document.getElementById('nav').style.display = '';
    document.getElementById('screen-onboarding').classList.remove('active');
    if (window.App) App.launch();
  }

  return { render, _goToStep1, _toggleHabit, _setQuit, _setField, _nextStep1, _nextStep2, _back, _finish };
})();
window.Onboarding = Onboarding;
