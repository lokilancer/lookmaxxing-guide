import { getStreakMessage } from './streak.js';

const STORAGE_KEY = 'lookmaxxing-guide-progress';
const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

function getWeekKey(date = new Date()) {
  const start = new Date(date);
  start.setHours(0, 0, 0, 0);
  start.setDate(start.getDate() - start.getDay());
  return `${start.getFullYear()}-${String(start.getMonth() + 1).padStart(2, '0')}-${String(start.getDate()).padStart(2, '0')}`;
}

function readProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    if (saved.week !== getWeekKey()) return { habit: saved.habit || '', week: getWeekKey(), days: [] };
    return { habit: saved.habit || '', week: saved.week, days: Array.isArray(saved.days) ? saved.days : [] };
  } catch (error) {
    console.error('Could not read saved progress.', error);
    return { habit: '', week: getWeekKey(), days: [] };
  }
}

export function initProgress() {
  const grid = document.querySelector('#week-grid');
  const habitInput = document.querySelector('#habit-input');
  if (!grid || !habitInput) return;

  let progress = readProgress();
  const save = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch (error) {
      console.error('Could not save progress.', error);
      document.querySelector('#streak-message').textContent = 'Progress could not be saved on this device.';
    }
    render();
  };

  function render() {
    const today = new Date();
    const weekStart = new Date(today);
    weekStart.setDate(today.getDate() - today.getDay());
    const days = progress.days.filter((day) => Number.isInteger(day) && day >= 0 && day <= 6);
    grid.replaceChildren();
    dayNames.forEach((name, index) => {
      const button = document.createElement('button');
      const checked = days.includes(index);
      button.className = 'day-check';
      button.type = 'button';
      button.setAttribute('aria-pressed', String(checked));
      const date = new Date(weekStart);
      date.setDate(weekStart.getDate() + index);
      button.setAttribute('aria-label', `${name}, ${date.toLocaleDateString()}: ${checked ? 'checked in' : 'not checked in'}`);
      button.innerHTML = `<span>${name}</span><i aria-hidden="true">${checked ? '✓' : ''}</i>`;
      button.addEventListener('click', () => {
        progress.days = checked ? days.filter((day) => day !== index) : [...days, index];
        save();
      });
      grid.append(button);
    });
    document.querySelector('#week-label').textContent = `WEEK OF ${weekStart.toLocaleDateString(undefined, { month: 'short', day: 'numeric' }).toUpperCase()}`;
    document.querySelector('#week-count').textContent = `${days.length} / 7 days`;
    document.querySelector('#tracker-habit').textContent = progress.habit ? progress.habit.toUpperCase() : 'YOUR WEEKLY CHECK-IN';
    document.querySelector('#streak-message').textContent = getStreakMessage(days.length, progress.habit);
    habitInput.value = progress.habit;
  }

  document.querySelector('#save-habit').addEventListener('click', () => {
    progress.habit = habitInput.value.trim();
    save();
  });
  habitInput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') document.querySelector('#save-habit').click();
  });
  document.querySelector('#reset-progress').addEventListener('click', () => {
    progress.days = [];
    save();
  });
  window.addEventListener('focus', () => {
    if (progress.week !== getWeekKey()) {
      progress = { ...progress, week: getWeekKey(), days: [] };
      save();
    }
  });
  render();
}
