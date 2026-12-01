/* Industrial Closed-Loop Control Simulator (Canvas 2D)
 * Simulates SP / PV / MV with switchable PID vs HenAuto Agent modes & disturbance injection
 */
import { t } from './i18n.js';
import { showToast } from './ui.js';

export function initSimulator() {
  const canvas = document.getElementById('controlCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  const MAX_POINTS = 220;
  let mode = 'agent'; // 'pid' | 'agent'
  let sp = 0.72;
  let pv = 0.25;
  let mv = 0.30;
  let integral = 0;
  let prevErr = 0;
  let disturbance = 0;
  let iae = 0;
  let peakPv = 0.25;

  const history = { sp: [], pv: [], mv: [] };

  function resetState() {
    sp = 0.72;
    pv = 0.22;
    mv = 0.28;
    integral = 0;
    prevErr = sp - pv;
    disturbance = 0;
    iae = 0;
    peakPv = pv;
    history.sp = Array(MAX_POINTS).fill(sp);
    history.pv = Array(MAX_POINTS).fill(pv);
    history.mv = Array(MAX_POINTS).fill(mv);
  }

  function resize() {
    const rect = canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    canvas.width = Math.max(300, Math.floor(rect.width * dpr));
    canvas.height = Math.max(180, Math.floor(rect.height * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function stepPhysics() {
    const dt = 0.08;
    const err = sp - pv;

    if (mode === 'pid') {
      // Slightly oscillatory baseline PID
      integral = Math.max(-1.2, Math.min(1.2, integral + err * dt));
      const deriv = (err - prevErr) / dt;
      mv = 0.48 * sp + 1.55 * err + 0.95 * integral + 0.14 * deriv;
    } else {
      // Safety-bounded HenAuto Agent: adaptive feedforward + smooth damping
      integral = Math.max(-0.8, Math.min(0.8, integral + err * dt * 1.15));
      const deriv = (err - prevErr) / dt;
      const ffDist = -disturbance * 0.65;
      mv = 0.56 * sp + 1.95 * err + 1.15 * integral + 0.34 * deriv + ffDist;
    }

    mv = Math.max(0.05, Math.min(0.98, mv));
    prevErr = err;

    // First-order + light nonlinear lag plant
    const tau = mode === 'agent' ? 0.52 : 0.62;
    const noise = (Math.random() - 0.5) * 0.004;
    pv += ((mv + disturbance - pv) / tau) * dt + noise;
    pv = Math.max(0.02, Math.min(1.05, pv));

    disturbance *= 0.94;
    iae += Math.abs(err) * dt;
    if (pv > peakPv) peakPv = pv;

    history.sp.push(sp);
    history.pv.push(pv);
    history.mv.push(mv);
    if (history.sp.length > MAX_POINTS) {
      history.sp.shift();
      history.pv.shift();
      history.mv.shift();
    }

    updateTelemetry(err);
  }

  function updateTelemetry(err) {
    const modeEl = document.getElementById('teleMode');
    const errEl = document.getElementById('teleErr');
    const overEl = document.getElementById('teleOver');
    const iaeEl = document.getElementById('teleIae');

    if (modeEl) modeEl.textContent = mode === 'agent' ? 'AGENT' : 'PID';
    if (errEl) errEl.textContent = Math.abs(err).toFixed(3);
    if (overEl) {
      const os = Math.max(0, ((peakPv - sp) / sp) * 100);
      overEl.textContent = `${os.toFixed(1)}%`;
    }
    if (iaeEl) iaeEl.textContent = iae.toFixed(2);
  }

  function draw() {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    ctx.clearRect(0, 0, w, h);

    // Oscilloscope grid
    ctx.strokeStyle = '#e8eaed';
    ctx.lineWidth = 1;
    const cols = 10;
    const rows = 5;
    for (let c = 1; c < cols; c++) {
      const x = (w / cols) * c;
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let r = 1; r < rows; r++) {
      const y = (h / rows) * r;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    const plotLine = (arr, color, width, dash = []) => {
      ctx.save();
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.setLineDash(dash);
      ctx.beginPath();
      arr.forEach((val, idx) => {
        const x = (idx / (MAX_POINTS - 1)) * w;
        const y = h - 18 - val * (h - 36);
        if (idx === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.stroke();
      ctx.restore();
    };

    plotLine(history.sp, '#5f6368', 1.5, [6, 4]);
    plotLine(history.mv, '#e37400', 1.5);
    plotLine(history.pv, mode === 'agent' ? '#1a73e8' : '#00838f', 2.4);
  }

  document.querySelectorAll('.mode-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      mode = btn.dataset.mode === 'pid' ? 'pid' : 'agent';
      document.querySelectorAll('.mode-btn').forEach((b) => b.classList.toggle('active', b === btn));
      resetState();
    });
  });

  const disturbBtn = document.getElementById('disturbBtn');
  if (disturbBtn) {
    disturbBtn.addEventListener('click', () => {
      disturbance = -0.34;
      showToast(t('toast.disturbance'));
    });
  }

  const stepSpBtn = document.getElementById('stepSpBtn');
  if (stepSpBtn) {
    stepSpBtn.addEventListener('click', () => {
      sp = sp > 0.65 ? 0.48 : 0.78;
      peakPv = pv;
      showToast(`${t('toast.spChanged')} (${sp.toFixed(2)})`);
    });
  }

  const resetBtn = document.getElementById('resetSimBtn');
  if (resetBtn) {
    resetBtn.addEventListener('click', resetState);
  }

  resize();
  resetState();
  window.addEventListener('resize', resize);

  let frame = 0;
  function loop() {
    frame++;
    if (frame % 2 === 0) stepPhysics();
    draw();
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
}
