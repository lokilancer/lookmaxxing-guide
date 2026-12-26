const STORE_KEY = 'lookmaxx-tracker';

function getData() {
  try { return JSON.parse(localStorage.getItem(STORE_KEY)) || []; }
  catch { return []; }
}
function saveData(rows) {
  localStorage.setItem(STORE_KEY, JSON.stringify(rows));
}
export function addEntry(entry) {
  const rows = getData();
  rows.push({ date: new Date().toISOString().slice(0,10), ...entry });
  saveData(rows);
  drawAll();
}

function drawChart(canvas, values, labels, color, title) {
  const ctx = canvas.getContext('2d');
  const dpr = window.devicePixelRatio || 1;
  const W = canvas.clientWidth, H = canvas.clientHeight;
  canvas.width = W * dpr; canvas.height = H * dpr;
  ctx.scale(dpr, dpr);
  ctx.clearRect(0, 0, W, H);

  if (!values.length) {
    ctx.fillStyle = '#94a3b8';
    ctx.font = '13px system-ui';
    ctx.textAlign = 'center';
    ctx.fillText('No data yet — log today!', W/2, H/2);
    return;
  }
  const pad = { l: 36, r: 16, t: 28, b: 28 };
  const max = Math.max(...values) * 1.1 || 1;
  const min = Math.min(...values, 0);
  const x = i => pad.l + (W - pad.l - pad.r) * (values.length === 1 ? 0.5 : i / (values.length - 1));
  const y = v => pad.t + (H - pad.t - pad.b) * (1 - (v - min) / (max - min || 1));

  ctx.strokeStyle = '#1e293b'; ctx.lineWidth = 1;
  for (let g = 0; g <= 4; g++) {
    const gy = pad.t + (H - pad.t - pad.b) * g / 4;
    ctx.beginPath(); ctx.moveTo(pad.l, gy); ctx.lineTo(W - pad.r, gy); ctx.stroke();
  }

  ctx.beginPath();
  ctx.moveTo(x(0), y(values[0]));
  values.forEach((v, i) => ctx.lineTo(x(i), y(v)));
  ctx.lineTo(x(values.length - 1), H - pad.b);
  ctx.lineTo(x(0), H - pad.b);
  ctx.closePath();
  const grad = ctx.createLinearGradient(0, pad.t, 0, H - pad.b);
  grad.addColorStop(0, color + '55');
  grad.addColorStop(1, color + '00');
  ctx.fillStyle = grad; ctx.fill();

  ctx.beginPath();
  values.forEach((v, i) => i ? ctx.lineTo(x(i), y(v)) : ctx.moveTo(x(i), y(v)));
  ctx.strokeStyle = color; ctx.lineWidth = 2.5; ctx.stroke();

  values.forEach((v, i) => {
    ctx.beginPath(); ctx.arc(x(i), y(v), 4, 0, Math.PI * 2);
    ctx.fillStyle = color; ctx.fill();
    ctx.strokeStyle = '#020617'; ctx.lineWidth = 2; ctx.stroke();
  });

  ctx.fillStyle = '#e5e7eb'; ctx.font = '600 13px system-ui';
  ctx.textAlign = 'left'; ctx.fillText(title, pad.l, 18);
}

export function drawAll() {
  const rows = getData();
  const last14 = rows.slice(-14);
  const map = { sleep: r => r.sleep_h, water: r => r.water_L, steps: r => r.steps, mood: r => r.mood };
  document.querySelectorAll('canvas[data-metric]').forEach(c => {
    const key = c.dataset.metric;
    const vals = last14.map(map[key]).filter(v => typeof v === 'number');
    const colors = { sleep: '#38bdf8', water: '#22c55e', steps: '#a855f7', mood: '#f59e0b' };
    drawChart(c, vals, [], colors[key] || '#22c55e', key.toUpperCase());
  });
}

if (typeof window !== 'undefined') {
  window.addEventListener('DOMContentLoaded', () => {
    drawAll();
    window.addEventListener('resize', drawAll);
  });
}
