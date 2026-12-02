/* Antigravity-Inspired Ambient Kinetic Vector Field (Subtle Daylight Particles) */
export function initHeroField() {
  const canvas = document.getElementById('heroFieldCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) return;

  let w = 0;
  let h = 0;
  const mouse = { x: -9999, y: -9999 };
  const dots = [];

  function resize() {
    const rect = canvas.parentElement.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = rect.width;
    h = rect.height;
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    dots.length = 0;
    const gap = 46;
    for (let x = gap / 2; x < w; x += gap) {
      for (let y = gap / 2; y < h; y += gap) {
        dots.push({ ox: x, oy: y, x, y, vx: 0, vy: 0 });
      }
    }
  }

  window.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;
  });

  window.addEventListener('mouseleave', () => {
    mouse.x = -9999;
    mouse.y = -9999;
  });

  window.addEventListener('resize', resize);
  resize();

  function tick() {
    ctx.clearRect(0, 0, w, h);
    for (let i = 0; i < dots.length; i++) {
      const d = dots[i];
      const dx = d.x - mouse.x;
      const dy = d.y - mouse.y;
      const dist = Math.hypot(dx, dy);
      const radius = 140;

      if (dist < radius && dist > 0.01) {
        const force = (1 - dist / radius) * 2.2;
        d.vx += (dx / dist) * force;
        d.vy += (dy / dist) * force;
      }

      // Spring back to lattice origin
      d.vx += (d.ox - d.x) * 0.08;
      d.vy += (d.oy - d.y) * 0.08;
      d.vx *= 0.82;
      d.vy *= 0.82;
      d.x += d.vx;
      d.y += d.vy;

      const disp = Math.hypot(d.x - d.ox, d.y - d.oy);
      const alpha = Math.min(0.42, 0.11 + disp * 0.018);
      ctx.fillStyle = disp > 2 ? `rgba(26, 115, 232, ${alpha})` : `rgba(118, 124, 135, ${alpha})`;
      ctx.beginPath();
      ctx.arc(d.x, d.y, disp > 2 ? 2.1 : 1.35, 0, Math.PI * 2);
      ctx.fill();
    }
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}
