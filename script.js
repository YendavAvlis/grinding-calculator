'use strict';

const modes = {
  standard: { name: 'Standard', fights: 3, bonus: 3000 },
  epic: { name: 'Epic', fights: 5, bonus: 10000 },
  ultimate: { name: 'Ultimate', fights: 7, bonus: 21000 }
};
const rates = { standard: 100, epic: 100, ultimate: 100 };
const $ = id => document.getElementById(id);
const fmt = new Intl.NumberFormat('en-US');
const display = n => Number.isFinite(n) ? fmt.format(Math.round(n)) : '—';
const set = (id, text) => { $(id).textContent = text; };
const modeInputs = [...document.querySelectorAll('input[name="mode"]')];
const avgInputs = [...document.querySelectorAll('input[name="avg-br"]')];
const targetInputs = [...document.querySelectorAll('input[name="target"]')];
const teams = $('teams-range'), average = $('average-range'), completion = $('completion-range');
const averageInput = $('average-input');
const target = $('custom-target'), current = $('current-br'), days = $('remaining-days');
let mode = 'epic';
const STORAGE_KEY = 'injustice-grinding-calculator:v1';

// Keep all calculator inputs in browser storage, not the HTTP cache.
function saveState() {
  // Do not overwrite saved values while a numeric field is temporarily invalid.
  if ([averageInput, target, current, days].some(input => input.value === '' || !input.validity.valid)) return;
  const state = {
    mode, teams: Number(teams.value), averageBR: Number(average.value),
    rates: { ...rates }, targetBR: Number(target.value),
    currentBR: Number(current.value), days: Number(days.value)
  };
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    set('storage-status', 'Progress and settings saved on this browser.');
  } catch {
    set('storage-status', 'Browser storage is unavailable. Changes will not be saved after closing this page.');
  }
}

function restoreState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    if (!saved || typeof saved !== 'object') return;
    const restore = (input, value) => {
      if (Number.isFinite(value)) input.value = boundedValue(input, value);
    };
    restore(teams, saved.teams);
    restore(average, saved.averageBR);
    averageInput.value = average.value;
    restore(target, saved.targetBR);
    restore(current, saved.currentBR);
    restore(days, saved.days);
    for (const key of Object.keys(modes)) {
      const value = saved.rates?.[key];
      if (Number.isFinite(value)) rates[key] = Math.max(0, Math.min(100, Math.round(value / 5) * 5));
    }
    if (Object.hasOwn(modes, saved.mode)) mode = saved.mode;
    modeInputs.forEach(input => { input.checked = input.value === mode; });
    completion.value = rates[mode];
    syncRadios(avgInputs, Number(average.value));
    syncRadios(targetInputs, Number(target.value));
  } catch {
    // A blocked storage API or malformed saved state must not break the calculator.
  }
}
function boundedValue(input, value) {
  return Math.min(Number(input.max), Math.max(Number(input.min), Math.round(value)));
}

function bounded(input, fallback) {
  const value = input.value === '' ? fallback : Number(input.value);
  return Math.min(Number(input.max), Math.max(Number(input.min), Math.round(Number.isFinite(value) ? value : fallback)));
}
function calculate(key, teamCount, avg, rate, remaining, dayCount) {
  const { fights, bonus } = modes[key];
  const ladderBR = avg * fights + bonus;
  const expected = ladderBR * rate / 100;
  const rotation = expected * teamCount;
  const attempts = remaining === 0 ? 0 : expected > 0 ? Math.ceil(remaining / expected) : Infinity;
  return { ladderBR, expected, rotation, perfect: ladderBR * teamCount,
    attempts, attemptsDay: Math.ceil(attempts / dayCount),
    completed: Math.ceil(remaining / ladderBR), rotations: Math.ceil(attempts / teamCount) };
}
function paint(range) {
  const fraction = (Number(range.value) - Number(range.min)) / (Number(range.max) - Number(range.min));
  range.style.setProperty('--fill', `${fraction * 100}%`);
}
function syncRadios(inputs, value) { inputs.forEach(input => { input.checked = Number(input.value) === value; }); }

// Create comparison elements once so keyboard focus is not lost when the values change.
for (const [key, cfg] of Object.entries(modes)) {
  const card = document.createElement('article');
  card.className = 'ladder-card'; card.id = `compare-${key}`;
  card.innerHTML = `<button type="button" id="select-${key}" aria-pressed="false">${cfg.name}<span id="active-${key}"></span></button>
    <p class="compare-meta">${cfg.fights} fights · <span id="rate-${key}">100%</span> completion</p>
    <dl>${[['ladder','BR per completed ladder'],['rotation','BR per rotation'],['attempts','Season attempts'],['day','Attempts/day']].map(([id,label])=>`<div><dt>${label}</dt><dd id="${id}-${key}">—</dd></div>`).join('')}</dl>`;
  $('comparison-grid').append(card);
  $(`select-${key}`).addEventListener('click', () => selectMode(key));
}
function selectMode(key) {
  mode = key;
  modeInputs.forEach(input => { input.checked = input.value === key; });
  completion.value = rates[key];
  update();
}
// Each color applies until the next whole-percentage threshold.
function progressColor(percent) {
  if (percent < 34) return '#ED2939';
  if (percent < 67) return '#CC5500';
  if (percent < 86) return '#FFBF00';
  if (percent < 95) return '#ADFF2F';
  return '#32CD32';
}
function update() {
  const teamCount = Number(teams.value), avg = Number(average.value);
  const targetBR = bounded(target, 3000000), currentBR = bounded(current, 0), dayCount = bounded(days, 7);
  const remaining = Math.max(0, targetBR - currentBR);
  const progress = Math.min(100, currentBR / targetBR * 100);
  const r = calculate(mode, teamCount, avg, rates[mode], remaining, dayCount);
  set('teams-value', teamCount); set('completion-value', `${rates[mode]}%`);
  set('completion-mode', modes[mode].name); set('selected-mode', modes[mode].name);
  set('rotation-br', `${display(r.rotation)} BR`); set('perfect-br', display(r.perfect));
  set('three-rotations', display(r.rotation * 3)); set('ladder-br', display(r.ladderBR)); set('expected-ladder-br', display(r.expected));
  set('attempts', display(r.attempts)); set('attempts-day', display(r.attemptsDay)); set('daily-br', display(Math.ceil(remaining / dayCount)));
  set('completed-needed', display(r.completed)); set('rotations-needed', display(r.rotations));
  const progressBar = $('season-progress');
  progressBar.value = progress;
  progressBar.style.setProperty('--progress-color', progressColor(progress));
  set('progress-value', `${progress.toFixed(1)}%`);
  set('season-progress-label', remaining === 0 ? 'Season target reached' : `${display(remaining)} BR remaining`);
  set('planner-note', remaining === 0 ? 'Your target is already reached. Keep checking the leaderboard if your goal is a ranking.' : rates[mode] === 0 ? 'No completed-ladder BR is projected at 0% completion. Increase the completion rate to estimate attempts.' : 'Attempts and rotations are rounded up. Incomplete ladder BR is excluded, making this a conservative estimate.');
  for (const key of Object.keys(modes)) {
    const result = calculate(key, teamCount, avg, rates[key], remaining, dayCount);
    set(`rate-${key}`, `${rates[key]}%`); set(`ladder-${key}`, display(result.ladderBR)); set(`rotation-${key}`, display(result.rotation));
    set(`attempts-${key}`, display(result.attempts)); set(`day-${key}`, display(result.attemptsDay));
    $(`compare-${key}`).classList.toggle('selected', key === mode);
    $(`select-${key}`).setAttribute('aria-pressed', String(key === mode)); set(`active-${key}`, key === mode ? 'Selected' : 'Select');
  }
  [teams, average, completion].forEach(paint);
  teams.setAttribute('aria-valuetext', `${teamCount} teams`); average.setAttribute('aria-valuetext', `${display(avg)} BR`); completion.setAttribute('aria-valuetext', `${rates[mode]} percent`);
  saveState();
}
modeInputs.forEach(input => input.addEventListener('change', () => selectMode(input.value)));
function setAverage(value, syncInput = true) {
  average.value = String(value);
  if (syncInput) averageInput.value = average.value;
  syncRadios(avgInputs, Number(average.value));
  update();
}
avgInputs.forEach(input => input.addEventListener('change', () => setAverage(Number(input.value))));
targetInputs.forEach(input => input.addEventListener('change', () => { target.value = input.value; update(); }));
teams.addEventListener('input', update);
average.addEventListener('input', () => setAverage(Number(average.value)));
averageInput.addEventListener('input', () => {
  const value = averageInput.valueAsNumber;
  if (Number.isInteger(value) && value >= 1 && value <= 5000) setAverage(value, false);
});
averageInput.addEventListener('change', () => setAverage(bounded(averageInput, Number(average.value))));
completion.addEventListener('input', () => { rates[mode] = Number(completion.value); update(); });
for (const [input,fallback] of [[target,3000000],[current,0],[days,7]]) {
  input.addEventListener('input', () => { if (input === target) syncRadios(targetInputs, Number(target.value)); update(); });
  input.addEventListener('change', () => { input.value = bounded(input,fallback); if (input === target) syncRadios(targetInputs,Number(target.value)); update(); });
}
restoreState();
update();
