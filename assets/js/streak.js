const STORE = 'lookmaxx-tracker';
function getRows() {
  try { return JSON.parse(localStorage.getItem(STORE)) || []; }
  catch { return []; }
}
export function calcStreak() {
  const rows = getRows();
  if (!rows.length) return 0;
  const days = new Set(rows.map(r => r.date));
  let streak = 0;
  const d = new Date();
  for (let i = 0; i < 365; i++) {
    const key = d.toISOString().slice(0, 10);
    if (days.has(key)) streak++;
    else if (i > 0) break;
    d.setDate(d.getDate() - 1);
  }
  return streak;
}
export function renderStreak() {
  const el = document.getElementById('streakCount');
  if (!el) return;
  const s = calcStreak();
  el.textContent = s;
  el.parentElement.dataset.streak = s >= 7 ? 'hot' : s >= 3 ? 'warm' : 'cold';
}
export function confetti() {
  const canvas = document.createElement('canvas');
  canvas.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:9999';
  document.body.appendChild(canvas);
  const ctx = canvas.getContext('2d');
  canvas.width = innerWidth; canvas.height = innerHeight;
  const colors = ['#22c55e', '#38bdf8', '#a855f7', '#f59e0b', '#ef4444'];
  const pieces = Array.from({ length: 80 }, () => ({
    x: innerWidth / 2 + (Math.random() - 0.5) * 200,
    y: innerHeight / 2,
    vx: (Math.random() - 0.5) * 12,
    vy: Math.random() * -12 - 4,
    size: Math.random() * 8 + 4,
    color: colors[Math.floor(Math.random() * colors.length)],
    rot: Math.random() * Math.PI,
    vr: (Math.random() - 0.5) * 0.3,
    life: 1
  }));
  let raf;
  function tick() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let alive = false;
    for (const p of pieces) {
      p.x += p.vx; p.y += p.vy; p.vy += 0.4; p.rot += p.vr; p.life -= 0.012;
      if (p.life > 0) {
        alive = true;
        ctx.save();
        ctx.translate(p.x, p.y); ctx.rotate(p.rot);
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
        ctx.restore();
      }
    }
    if (alive) raf = requestAnimationFrame(tick);
    else { cancelAnimationFrame(raf); canvas.remove(); }
  }
  tick();
}
if (typeof window !== 'undefined') {
  window.addEventListener('DOMContentLoaded', () => {
    renderStreak();
    const form = document.getElementById('trackerForm');
    if (form) form.addEventListener('submit', () => {
      setTimeout(() => {
        renderStreak();
        const s = calcStreak();
        if (s === 1 || s % 7 === 0) confetti();
      }, 50);
    });
  });
}
