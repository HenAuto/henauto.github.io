/* hentalk // Interactive Multi-Color Pixel Cursor Trail & Click Burst Engine */
(function () {
  const PALETTE = ['#2563eb', '#06b6d4', '#f97316', '#ec4899', '#10b981', '#facc15', '#8b5cf6'];
  const bgCanvas = document.getElementById('bg-pixel-canvas');
  const fxCanvas = document.getElementById('cursor-fx-canvas');
  if (!bgCanvas || !fxCanvas) return;

  const bgCtx = bgCanvas.getContext('2d');
  const fxCtx = fxCanvas.getContext('2d');
  let width = 0;
  let height = 0;
  let enabled = true;

  try {
    const saved = localStorage.getItem('hentalk_fx');
    if (saved === 'off') enabled = false;
  } catch (e) {}

  const particles = [];
  const bgBlocks = [];
  let lastX = -999;
  let lastY = -999;

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    bgCanvas.width = width;
    bgCanvas.height = height;
    fxCanvas.width = width;
    fxCanvas.height = height;
    initBgBlocks();
  }

  function initBgBlocks() {
    bgBlocks.length = 0;
    const count = Math.min(28, Math.max(12, Math.floor(width / 55)));
    for (let i = 0; i < count; i++) {
      bgBlocks.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: [8, 12, 16][i % 3],
        vy: -(0.18 + Math.random() * 0.35),
        vx: (Math.random() - 0.5) * 0.16,
        color: PALETTE[i % PALETTE.length],
        alpha: 0.12 + Math.random() * 0.14
      });
    }
  }

  function spawnPixel(x, y, burst) {
    const count = burst ? 14 : 2;
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = burst ? 1.8 + Math.random() * 4.2 : 0.4 + Math.random() * 1.4;
      particles.push({
        x: x + (Math.random() - 0.5) * 6,
        y: y + (Math.random() - 0.5) * 6,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - (burst ? 1.0 : 0.3),
        size: burst ? [6, 8, 10][i % 3] : [5, 7, 9][Math.floor(Math.random() * 3)],
        color: PALETTE[Math.floor(Math.random() * PALETTE.length)],
        life: 1,
        decay: burst ? 0.025 + Math.random() * 0.02 : 0.038 + Math.random() * 0.025
      });
    }
    if (particles.length > 220) {
      particles.splice(0, particles.length - 220);
    }
  }

  window.addEventListener('pointermove', function (e) {
    if (!enabled) return;
    const dx = e.clientX - lastX;
    const dy = e.clientY - lastY;
    if (dx * dx + dy * dy > 36) {
      spawnPixel(e.clientX, e.clientY, false);
      lastX = e.clientX;
      lastY = e.clientY;
    }
  });

  window.addEventListener('pointerdown', function (e) {
    if (!enabled) return;
    spawnPixel(e.clientX, e.clientY, true);
  });

  function tick() {
    bgCtx.clearRect(0, 0, width, height);
    fxCtx.clearRect(0, 0, width, height);

    if (enabled) {
      for (let i = 0; i < bgBlocks.length; i++) {
        const b = bgBlocks[i];
        b.x += b.vx;
        b.y += b.vy;
        if (b.y < -24) { b.y = height + 24; b.x = Math.random() * width; }
        if (b.x < -24) b.x = width + 24;
        if (b.x > width + 24) b.x = -24;

        bgCtx.save();
        bgCtx.globalAlpha = b.alpha;
        bgCtx.fillStyle = b.color;
        bgCtx.fillRect(Math.round(b.x), Math.round(b.y), b.size, b.size);
        bgCtx.strokeStyle = '#0f172a';
        bgCtx.lineWidth = 1.5;
        bgCtx.strokeRect(Math.round(b.x), Math.round(b.y), b.size, b.size);
        bgCtx.restore();
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.06;
        p.life -= p.decay;
        if (p.life <= 0) {
          particles.splice(i, 1);
          continue;
        }
        fxCtx.save();
        fxCtx.globalAlpha = Math.max(0, p.life);
        fxCtx.fillStyle = p.color;
        const s = Math.max(2, Math.round(p.size * p.life));
        fxCtx.fillRect(Math.round(p.x - s / 2), Math.round(p.y - s / 2), s, s);
        fxCtx.strokeStyle = '#0f172a';
        fxCtx.lineWidth = 1;
        fxCtx.strokeRect(Math.round(p.x - s / 2), Math.round(p.y - s / 2), s, s);
        fxCtx.restore();
      }
    }
    window.requestAnimationFrame(tick);
  }

  function syncToggleBtn() {
    const btn = document.getElementById('fx-toggle');
    if (!btn) return;
    btn.textContent = enabled ? 'FX: ON' : 'FX: OFF';
    btn.classList.toggle('px-btn-yellow', enabled);
    btn.classList.toggle('px-btn-off', !enabled);
  }

  window.HentalkFX = {
    toggle: function () {
      enabled = !enabled;
      if (!enabled) particles.length = 0;
      try { localStorage.setItem('hentalk_fx', enabled ? 'on' : 'off'); } catch (e) {}
      syncToggleBtn();
    },
    isEnabled: function () { return enabled; }
  };

  window.addEventListener('resize', resize);
  resize();
  syncToggleBtn();
  window.requestAnimationFrame(tick);
})();
