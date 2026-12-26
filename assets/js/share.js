export async function generateShareCard() {
  const rows = JSON.parse(localStorage.getItem('lookmaxx-tracker') || '[]');
  const last14 = rows.slice(-14);
  const avg = k => last14.length
    ? (last14.reduce((s, r) => s + (r[k] || 0), 0) / last14.length).toFixed(1)
    : '—';
  const W = 1080, H = 1080;
  const c = document.createElement('canvas');
  c.width = W; c.height = H;
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, W, H);
  g.addColorStop(0, '#020617'); g.addColorStop(1, '#0f172a');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#22c55e'; ctx.fillRect(0, 0, W, 12);
  ctx.fillStyle = '#e5e7eb';
  ctx.font = '800 72px system-ui,sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('LOOKMAXXING', W / 2, 180);
  ctx.fillStyle = '#22c55e';
  ctx.fillText('GUIDE', W / 2, 260);
  const days = new Set(rows.map(r => r.date));
  let streak = 0; const d = new Date();
  for (let i = 0; i < 365; i++) {
    if (days.has(d.toISOString().slice(0, 10))) streak++;
    else if (i > 0) break;
    d.setDate(d.getDate() - 1);
  }
  ctx.fillStyle = '#94a3b8';
  ctx.font = '600 32px system-ui';
  ctx.fillText('CURRENT STREAK', W / 2, 380);
  ctx.fillStyle = '#f59e0b';
  ctx.font = '800 140px system-ui';
  ctx.fillText(`${streak}🔥`, W / 2, 520);
  const stats = [
    ['SLEEP', avg('sleep_h') + 'h', '#38bdf8'],
    ['WATER', avg('water_L') + 'L', '#22c55e'],
    ['STEPS', Math.round(avg('steps')), '#a855f7'],
    ['MOOD', avg('mood') + '/10', '#f59e0b']
  ];
  stats.forEach(([label, val, color], i) => {
    const col = i % 2, row = Math.floor(i / 2);
    const x = 140 + col * 420, y = 660 + row * 180;
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(x - 100, y - 60, 320, 140);
    ctx.fillStyle = color;
    ctx.font = '700 28px system-ui';
    ctx.textAlign = 'left';
    ctx.fillText(label, x - 80, y - 20);
    ctx.fillStyle = '#e5e7eb';
    ctx.font = '800 64px system-ui';
    ctx.fillText(String(val), x - 80, y + 60);
  });
  ctx.fillStyle = '#64748b';
  ctx.font = '600 24px system-ui';
  ctx.textAlign = 'center';
  ctx.fillText('lookmaxxing-guide · 100% free', W / 2, H - 50);
  const url = c.toDataURL('image/png');
  const a = document.createElement('a');
  a.href = url;
  a.download = `lookmaxx-progress-${new Date().toISOString().slice(0, 10)}.png`;
  a.click();
}
