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

// Smooth bezier curve
function drawChart(canvas, values, color, title) {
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

  const pad = { l: 36, r: 16, t: 32, b: 28 };
  const max = Math.max(...values) * 1.1 || 1;
  const min = Math.min(...values, 0);
  const x = i => pad.l + (W - pad.l - pad.r) * (values.length === 1 ? 0.5 : i / (values.length - 1));
  const y = v => pad.t + (H - pad.t - pad.b) * (1 - (v - min) / (max - min || 1));

  // Grid
  ctx.strokeStyle = 'rgba(148,163,184,.08)';
  ctx.lineWidth = 1;
  for (let g = 0; g <= 4; g++) {
    const gy = pad.t + (H - pad.t - pad.b) * g / 4;
    ctx.beginPath(); ctx.moveTo(pad.l, gy); ctx.lineTo(W - pad.r, gy); ctx.stroke();
  }

  // Build smooth path
  const points = values.map((v, i) => ({ x: x(i), y: y(v) }));
  const path = () => {
    ctx.beginPath();
    ctx.moveTo(points[0].x, points[0].y);
    for (let i = 1; i < points.length; i++) {
      const p0 = points[i - 1], p1 = points[i];
      const cx = (p0.x + p1.x) / 2;
      ctx.bezierCurveTo(cx, p0.y, cx, p1.y, p1.x, p1.y);
    }
  };

  // Area fill
  path();
  ctx.lineTo(points[points.length - 1].x, H - pad.b);
  ctx.lineTo(points[0].x, H - pad.b);
  ctx.closePath();
  const grad = ctx.createLinearGradient(0, pad.t, 0, H - pad.b);
  grad.addColorStop(0, color + '66');
  grad.addColorStop(1, color + '00');
  ctx.fillStyle = grad; ctx.fill();

  // Line
  path();
  ctx.strokeStyle = color;
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  ctx.shadowColor = color;
  ctx.shadowBlur = 12;
  ctx.stroke();
  ctx.shadowBlur = 0;

  // Dots
  points.forEach((p, i) => {
    ctx.beginPath();
    ctx.arc(p.x, p.y, 5, 0, Math.PI * 2);
    ctx.fillStyle = '#020617';
    ctx.fill();
    ctx.strokeStyle = color;
    ctx.lineWidth = 3;
    ctx.stroke();
  });

  // Title
  ctx.fillStyle = '#e5e7eb';
  ctx.font = '700 13px system-ui';
  ctx.textAlign = 'left';
  ctx.fillText(title, pad.l, 20);

  // Max/min labels
  ctx.fillStyle = '#64748b';
  ctx.font = '11px ui-monospace,monospace';
  ctx.fillText(String(Math.round(max)), 6, pad.t + 4);
  ctx.fillText(String(Math.round(min)), 6, H - pad.b + 4);
}

export function drawAll() {
  const rows = getData();
  const last14 = rows.slice(-14);
  const map = { sleep: r => r.sleep_h, water: r => r.water_L, steps: r => r.steps, mood: r => r.mood };
  document.querySelectorAll('canvas[data-metric]').forEach(c => {
    const key = c.dataset.metric;
    const vals = last14.map(map[key]).filter(v => typeof v === 'number');
    const colors = { sleep: '#38bdf8', water: '#22c55e', steps: '#a855f7', mood: '#f59e0b' };
    drawChart(c, vals, colors[key] || '#22c55e', key.toUpperCase());
  });
}

if (typeof window !== 'undefined') {
  window.addEventListener('DOMContentLoaded', () => {
    drawAll();
    window.addEventListener('resize', drawAll);
  });
}
