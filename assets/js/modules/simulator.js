/* Multi-Domain Cyber-Physical Closed-Loop Simulator (Smart Grid · Ceramic Kiln · Industrial Boiler) */
import { t } from './i18n.js';
import { showToast } from './ui.js';

const DOMAIN_PROFILES = {
  grid: {
    spInit: 0.70, spAlt: 0.56, tauAgent: 0.44, tauPid: 0.58,
    unit: 'Hz', mapVal: (v) => (49.30 + v * 1.0).toFixed(2),
    disturbAmp: -0.30
  },
  kiln: {
    spInit: 0.74, spAlt: 0.60, tauAgent: 0.62, tauPid: 0.80,
    unit: '°C', mapVal: (v) => Math.round(1120 + v * 90).toString(),
    disturbAmp: -0.26
  },
  boiler: {
    spInit: 0.68, spAlt: 0.52, tauAgent: 0.52, tauPid: 0.68,
    unit: 'MPa', mapVal: (v) => (3.20 + v * 0.9).toFixed(2),
    disturbAmp: -0.34
  }
};

export function initSimulator() {
  const canvas = document.getElementById('controlCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  const MAX_POINTS = 220;
  let domain = 'grid';
  let mode = 'agent';
  let sp = DOMAIN_PROFILES.grid.spInit;
  let pv = 0.26;
  let pvMeas = 0.26;
  let pvEst = 0.26;
  let mv = 0.30;
  let integral = 0;
  let prevErr = 0;
  let disturbance = 0;
  let iae = 0;
  let peakPv = 0.26;

  const history = { sp: [], pv: [], mv: [] };

  function resetState() {
    const prof = DOMAIN_PROFILES[domain];
    sp = prof.spInit;
    pv = 0.26;
    pvMeas = 0.26;
    pvEst = 0.26;
    mv = 0.30;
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
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(300, Math.floor(rect.width * dpr));
    canvas.height = Math.max(200, Math.floor(rect.height * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function stepPhysics() {
    const prof = DOMAIN_PROFILES[domain];
    const dt = 0.08;

    if (mode === 'pid') {
      // BASELINE: raw noisy measurement + underdamped fixed-gain PID without derivative filtering
      const err = sp - pvMeas;
      integral = Math.max(-1.4, Math.min(1.4, integral + err * dt));
      const deriv = (err - prevErr) / dt;
      const targetMv = 0.44 * sp + 1.85 * err + 1.45 * integral + 0.22 * deriv;
      mv = Math.max(0.06, Math.min(0.95, targetMv));
      prevErr = err;
    } else {
      // RTA-AGENT: state observer low-pass filter + smooth feedforward + slew-rate bounded actuation
      pvEst = pvEst + 0.35 * (pvMeas - pvEst);
      const err = sp - pvEst;
      integral = Math.max(-0.9, Math.min(0.9, integral + err * dt * 1.15));
      const deriv = (err - prevErr) / dt;
      const rawMv = 0.56 * sp + 1.92 * err + 1.12 * integral + 0.16 * deriv - disturbance * 0.65;
      const clampedMv = Math.max(0.06, Math.min(0.95, rawMv));
      const maxStep = 0.045;
      mv = mv + Math.max(-maxStep, Math.min(maxStep, clampedMv - mv));
      prevErr = err;
    }

    const tau = mode === 'agent' ? prof.tauAgent : prof.tauPid;
    pv += ((mv + disturbance - pv) / tau) * dt;
    pv = Math.max(0.02, Math.min(1.04, pv));

    const sensorNoise = (Math.random() - 0.5) * (mode === 'agent' ? 0.0024 : 0.0075);
    pvMeas = Math.max(0.02, Math.min(1.04, pv + sensorNoise));

    disturbance *= 0.94;
    iae += Math.abs(sp - pv) * dt;
    if (pv > peakPv) peakPv = pv;

    history.sp.push(sp);
    history.pv.push(mode === 'agent' ? pv : pvMeas);
    history.mv.push(mv);
    if (history.sp.length > MAX_POINTS) {
      history.sp.shift(); history.pv.shift(); history.mv.shift();
    }

    const modeEl = document.getElementById('teleMode');
    const pvEl = document.getElementById('telePv');
    const overEl = document.getElementById('teleOver');
    const iaeEl = document.getElementById('teleIae');
    if (modeEl) modeEl.textContent = mode === 'agent' ? 'RTA-AGENT' : 'BASELINE';
    if (pvEl) pvEl.textContent = `${prof.mapVal(pv)} ${prof.unit}`;
    if (overEl) overEl.textContent = `${Math.max(0, ((peakPv - sp) / sp) * 100).toFixed(1)}%`;
    if (iaeEl) iaeEl.textContent = iae.toFixed(2);
  }

  function draw() {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    ctx.clearRect(0, 0, w, h);

    ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
    ctx.lineWidth = 1;
    for (let c = 1; c < 12; c++) {
      const x = (w / 12) * c;
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
    }
    for (let r = 1; r < 5; r++) {
      const y = (h / 5) * r;
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
    }

    const yOf = (v) => h - 22 - v * (h - 44);
    const yTop = yOf(Math.min(1, sp + 0.06));
    const yBot = yOf(Math.max(0, sp - 0.06));
    ctx.fillStyle = 'rgba(26, 115, 232, 0.11)';
    ctx.fillRect(0, yTop, w, yBot - yTop);

    const plotLine = (arr, color, width, dash = []) => {
      ctx.save();
      ctx.strokeStyle = color; ctx.lineWidth = width; ctx.setLineDash(dash);
      ctx.beginPath();
      arr.forEach((val, idx) => {
        const x = (idx / (MAX_POINTS - 1)) * w;
        const y = yOf(val);
        if (idx === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      });
      ctx.stroke();
      ctx.restore();
    };

    plotLine(history.sp, '#8c95a6', 1.4, [6, 5]);
    plotLine(history.mv, '#f79009', 1.5);
    plotLine(history.pv, mode === 'agent' ? '#4f9cf9' : '#06aed4', 2.6);
  }

  document.querySelectorAll('.domain-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      const d = btn.dataset.domain;
      if (!DOMAIN_PROFILES[d]) return;
      domain = d;
      document.querySelectorAll('.domain-tab').forEach((b) => b.classList.toggle('active', b === btn));
      resetState();
    });
  });

  document.querySelectorAll('.mode-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      mode = btn.dataset.mode === 'pid' ? 'pid' : 'agent';
      document.querySelectorAll('.mode-btn').forEach((b) => b.classList.toggle('active', b === btn));
      resetState();
    });
  });

  const stepSpBtn = document.getElementById('stepSpBtn');
  if (stepSpBtn) {
    stepSpBtn.addEventListener('click', () => {
      const prof = DOMAIN_PROFILES[domain];
      sp = Math.abs(sp - prof.spInit) < 0.02 ? prof.spAlt : prof.spInit;
      peakPv = pv;
      showToast(`${t('toast.spChanged')} (${prof.mapVal(sp)} ${prof.unit})`);
    });
  }

  const disturbBtn = document.getElementById('disturbBtn');
  if (disturbBtn) {
    disturbBtn.addEventListener('click', () => {
      disturbance = DOMAIN_PROFILES[domain].disturbAmp;
      showToast(t('toast.disturbance'));
    });
  }

  const resetBtn = document.getElementById('resetSimBtn');
  if (resetBtn) resetBtn.addEventListener('click', resetState);

  resize(); resetState();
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
