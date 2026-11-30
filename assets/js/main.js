(() => {
  'use strict';

  const EMAIL = 'zhjin73@gmail.com';
  const I18N = {
    zh: {
      'nav.home': '主页',
      'nav.projects': '产品与项目',
      'nav.contact': '联系我们',
      'hero.status': 'AGENT FOR AUTOMATIC CONTROL SYSTEM',
      'hero.title.pre': '面向工业过程的',
      'hero.title.accent': '自动控制智能体',
      'hero.tagline': 'HenAuto — For Better Process Control',
      'hero.desc': 'HenAuto 专注于研发面向自动控制系统的智能体（Agent for Automatic Control System），将高层推理能力与确定性控制理论相融合，让复杂工业过程更稳定、更自适应、更易运维。',
      'hero.cta.projects': '探索产品矩阵',
      'hero.cta.contact': '联系合作',
      'hero.meta.org': 'GitHub 组织',
      'hero.meta.focus': '核心方向',
      'hero.meta.focusVal': '过程控制 · 智能体闭环',
      'hero.meta.email': '官方联系',
      'hud.label': 'CLOSED-LOOP SIMULATION',
      'hud.heading': '过程控制闭环实时仿真',
      'hud.state.locked': '稳态锁定',
      'hud.state.tracking': '动态调节中',
      'hud.mode.agent': 'HenAuto 智能体',
      'hud.mode.pid': '传统 PID',
      'hud.disturb': '注入扰动',
      'hud.sp': '设定值 SP',
      'hud.key.sp': '设定值 (SP)',
      'hud.key.pv': '过程变量 (PV)',
      'hud.key.err': '实时偏差 (ERR)',
      'hud.key.mode': '控制模式',
      'vision.kicker': 'ARCHITECTURE',
      'vision.title': '以安全闭环为核心的分层控制架构',
      'vision.subtitle': '坚守确定性安全底线，通过分层智能体架构持续提升过程控制系统的抗扰动与自适应能力。',
      'vision.c1.title': '多源感知与实时遥测',
      'vision.c1.body': '统一接入过程变量、设备状态与操作日志，实时识别工况切换、传感器漂移与异常振荡信号，为上层决策提供高信噪比上下文。',
      'vision.c2.title': '智能体控制与决策内核',
      'vision.c2.body': '融合机理模型与智能体推理能力，自动完成回路诊断、PID/MPC 参数协同整定与多目标工况优化，输出可解释的控制建议。',
      'vision.c3.title': '确定性安全闭环执行',
      'vision.c3.body': '所有控制指令均经过物理边界校验、速率限制与人工确认闸门，支持一键回退至本地基准控制器，确保工业现场安全可控。',
      'featured.kicker': 'PRODUCT ROADMAP',
      'featured.title': '核心产品方向与开源模块',
      'featured.subtitle': 'HenAuto 围绕控制智能体运行时、回路整定、过程仿真基准与工业协议网关持续发布产品与工具。',
      'featured.cta': '查看全部项目与架构详情',
      'contact.kicker': 'CONTACT',
      'contact.title': '与 HenAuto 建立联系',
      'contact.subtitle': '无论是过程控制智能体技术交流、工业场景试点合作，还是开源社区共建，欢迎随时通过邮件联系我们。',
      'contact.terminal.label': 'OFFICIAL EMAIL',
      'contact.btn.mail': '发送邮件',
      'contact.btn.copy': '复制邮箱',
      'contact.btn.github': 'GitHub 组织',
      'projects.kicker': 'PRODUCTS & PROJECTS',
      'projects.title': '产品与项目矩阵',
      'projects.subtitle': '围绕「Agent for Automatic Control System」愿景规划的核心产品与开源模块，持续迭代中。',
      'projects.filter.all': '全部模块',
      'projects.filter.control': '控制内核',
      'projects.filter.simulation': '仿真基准',
      'projects.filter.edge': '边缘与协议',
      'projects.search.placeholder': '搜索项目名称或技术标签...',
      'projects.empty': '未找到匹配的项目模块，请尝试切换分类或清空搜索词。',
      'projects.btn.detail': '查看架构详情',
      'projects.ext.title': '持续扩充产品目录',
      'projects.ext.desc': '后续发布新产品或开源仓库时，只需在 assets/js/projects-data.js 中追加一条配置即可自动更新本页。',
      'modal.highlights': '核心能力与设计要点',
      'modal.repo': '访问 GitHub',
      'modal.inquire': '邮件咨询此项目',
      'toast.copied': '已复制邮箱：zhjin73@gmail.com',
      'toast.disturbed': '已向过程回路注入阶跃负载扰动',
      'footer.tagline': 'HenAuto — For Better Process Control'
    },
    en: {
      'nav.home': 'Home',
      'nav.projects': 'Projects',
      'nav.contact': 'Contact',
      'hero.status': 'AGENT FOR AUTOMATIC CONTROL SYSTEM',
      'hero.title.pre': 'Intelligent Agents for',
      'hero.title.accent': 'Automatic Control Systems',
      'hero.tagline': 'HenAuto — For Better Process Control',
      'hero.desc': 'HenAuto builds autonomous agents for automatic control systems—bridging high-level reasoning with deterministic closed-loop control theory to make industrial processes more stable, adaptive, and resilient.',
      'hero.cta.projects': 'Explore Projects',
      'hero.cta.contact': 'Get in Touch',
      'hero.meta.org': 'GitHub Org',
      'hero.meta.focus': 'Focus',
      'hero.meta.focusVal': 'Process Control · Agentic Loops',
      'hero.meta.email': 'Contact',
      'hud.label': 'CLOSED-LOOP SIMULATION',
      'hud.heading': 'Process Control Loop Simulator',
      'hud.state.locked': 'Stable',
      'hud.state.tracking': 'Settling',
      'hud.mode.agent': 'HenAuto Agent',
      'hud.mode.pid': 'Baseline PID',
      'hud.disturb': 'Inject Disturbance',
      'hud.sp': 'Setpoint SP',
      'hud.key.sp': 'Setpoint (SP)',
      'hud.key.pv': 'Process Var (PV)',
      'hud.key.err': 'Error (ERR)',
      'hud.key.mode': 'Control Mode',
      'vision.kicker': 'ARCHITECTURE',
      'vision.title': 'Safety-First Layered Control Architecture',
      'vision.subtitle': 'Augmenting deterministic industrial control with layered autonomous reasoning—improving disturbance rejection and adaptability without compromising safety.',
      'vision.c1.title': 'Perception & Real-Time Telemetry',
      'vision.c1.body': 'Ingests process variables, actuator states, and operational logs to detect regime shifts, sensor drift, and loop oscillations with low latency.',
      'vision.c2.title': 'Agentic Control Core',
      'vision.c2.body': 'Combines process models with agentic reasoning for automated loop diagnostics, PID/MPC parameter tuning, and explainable supervisory optimization.',
      'vision.c3.title': 'Deterministic Safe Execution',
      'vision.c3.body': 'Every command passes through physical bound checks, rate limiters, and human-in-the-loop gates with instant fallback to baseline controllers.',
      'featured.kicker': 'PRODUCT ROADMAP',
      'featured.title': 'Product Directions & Open Modules',
      'featured.subtitle': 'Building an extensible suite spanning agent runtimes, loop tuning assistants, process simulation benchmarks, and industrial edge gateways.',
      'featured.cta': 'View All Projects & Architecture',
      'contact.kicker': 'CONTACT',
      'contact.title': 'Connect with HenAuto',
      'contact.subtitle': 'Interested in control-system agents, industrial pilot collaborations, or open-source contributions? Reach out directly via email.',
      'contact.terminal.label': 'OFFICIAL EMAIL',
      'contact.btn.mail': 'Send Email',
      'contact.btn.copy': 'Copy Email',
      'contact.btn.github': 'GitHub Organization',
      'projects.kicker': 'PRODUCTS & PROJECTS',
      'projects.title': 'Products & Projects Matrix',
      'projects.subtitle': 'Core product directions and open modules built around HenAuto’s vision of Agent for Automatic Control System.',
      'projects.filter.all': 'All Modules',
      'projects.filter.control': 'Control Core',
      'projects.filter.simulation': 'Simulation',
      'projects.filter.edge': 'Edge & Protocol',
      'projects.search.placeholder': 'Search modules or technical tags...',
      'projects.empty': 'No matching modules found. Try another category or clear the search query.',
      'projects.btn.detail': 'Inspect Architecture',
      'projects.ext.title': 'Extensible Product Catalog',
      'projects.ext.desc': 'Append new product entries in assets/js/projects-data.js to automatically publish cards, filters, and detail modals on this page.',
      'modal.highlights': 'Key Capabilities & Architecture',
      'modal.repo': 'View on GitHub',
      'modal.inquire': 'Email About This Project',
      'toast.copied': 'Email copied: zhjin73@gmail.com',
      'toast.disturbed': 'Load disturbance injected into process loop',
      'footer.tagline': 'HenAuto — For Better Process Control'
    }
  };

  let currentLang = 'zh';
  try {
    const saved = localStorage.getItem('henauto_lang');
    if (saved === 'zh' || saved === 'en') currentLang = saved;
  } catch (e) {
    // ignore storage errors
  }

  let toastTimer = null;
  function showToast(message) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
  }

  function t(key) {
    return (I18N[currentLang] && I18N[currentLang][key]) || key;
  }

  function applyLanguage() {
    document.documentElement.lang = currentLang === 'zh' ? 'zh-CN' : 'en';
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (key) el.textContent = t(key);
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (key) el.setAttribute('placeholder', t(key));
    });
    const langBtn = document.getElementById('langToggle');
    if (langBtn) {
      langBtn.textContent = currentLang === 'zh' ? 'EN / 中文' : '中文 / EN';
    }
    renderFeaturedPreview();
    renderProjectsGrid();
  }

  function copyEmail() {
    const onDone = () => showToast(t('toast.copied'));
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(EMAIL).then(onDone).catch(() => fallbackCopy(EMAIL, onDone));
    } else {
      fallbackCopy(EMAIL, onDone);
    }
  }

  function fallbackCopy(text, cb) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      cb();
    } catch (e) {
      showToast(EMAIL);
    }
    document.body.removeChild(ta);
  }

  // Precision Light-Mode Closed-Loop Control Simulator
  let simRaf = null;
  function initSimulator() {
    const canvas = document.getElementById('controlCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const spSlider = document.getElementById('spSlider');
    const disturbBtn = document.getElementById('disturbBtn');
    const modeBtns = document.querySelectorAll('[data-sim-mode]');
    const valSp = document.getElementById('valSp');
    const valPv = document.getElementById('valPv');
    const valErr = document.getElementById('valErr');
    const valMode = document.getElementById('valMode');
    const hudState = document.getElementById('hudState');

    const MAX_PTS = 150;
    const state = {
      mode: 'agent',
      sp: 68,
      pv: 42,
      vel: 0,
      integral: 0,
      prevErr: 26,
      disturbance: 0,
      historySp: Array(MAX_PTS).fill(42),
      historyPv: Array(MAX_PTS).fill(42),
      historyMv: Array(MAX_PTS).fill(50)
    };

    function resizeCanvas() {
      const rect = canvas.parentElement.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      canvas.width = Math.max(240, Math.floor(rect.width * dpr));
      canvas.height = Math.max(160, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    modeBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        state.mode = btn.getAttribute('data-sim-mode');
        modeBtns.forEach((b) => b.classList.toggle('active', b === btn));
        state.integral = 0;
        state.disturbance -= 10;
      });
    });

    if (spSlider) {
      spSlider.addEventListener('input', () => {
        state.sp = Number(spSlider.value);
      });
    }

    if (disturbBtn) {
      disturbBtn.addEventListener('click', () => {
        const sign = state.pv > 55 ? -1 : 1;
        state.disturbance += sign * 24;
        showToast(t('toast.disturbed'));
      });
    }

    function stepPhysics() {
      const dt = 0.08;
      const err = state.sp - state.pv;
      state.integral = Math.max(-80, Math.min(80, state.integral + err * dt));
      const deriv = (err - state.prevErr) / dt;
      state.prevErr = err;

      let u = 0;
      if (state.mode === 'agent') {
        const kp = 3.2;
        const ki = 1.65;
        const kd = 2.55;
        u = kp * err + ki * state.integral + kd * deriv - state.disturbance * 0.62;
      } else {
        const kp = 2.1;
        const ki = 0.95;
        const kd = 0.42;
        u = kp * err + ki * state.integral + kd * deriv;
      }

      const clampedU = Math.max(-90, Math.min(90, u));
      const acc = (clampedU + state.disturbance - 0.85 * state.vel) * 0.45;
      state.vel += acc * dt;
      state.pv = Math.max(5, Math.min(95, state.pv + state.vel * dt));
      state.disturbance *= 0.92;

      state.historySp.push(state.sp);
      state.historyPv.push(state.pv);
      state.historyMv.push(50 + clampedU * 0.42);
      if (state.historySp.length > MAX_PTS) {
        state.historySp.shift();
        state.historyPv.shift();
        state.historyMv.shift();
      }

      if (valSp) valSp.textContent = state.sp.toFixed(1) + '%';
      if (valPv) valPv.textContent = state.pv.toFixed(1) + '%';
      if (valErr) {
        const sign = err >= 0 ? '+' : '';
        valErr.textContent = sign + err.toFixed(2);
        valErr.className = 'tele-val ' + (Math.abs(err) < 1.5 ? 'emerald' : 'amber');
      }
      if (valMode) {
        valMode.textContent = state.mode === 'agent' ? 'AGENT' : 'PID';
      }
      if (hudState) {
        const stable = Math.abs(err) < 1.5 && Math.abs(state.vel) < 1.2;
        hudState.textContent = stable ? t('hud.state.locked') : t('hud.state.tracking');
        hudState.classList.toggle('disturbed', !stable);
      }
    }

    function draw() {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      ctx.clearRect(0, 0, w, h);

      // Precision drafting grid
      ctx.strokeStyle = 'rgba(15, 23, 42, 0.06)';
      ctx.lineWidth = 1;
      for (let i = 1; i < 5; i++) {
        const y = Math.round((h / 5) * i) + 0.5;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }
      for (let i = 1; i < 8; i++) {
        const x = Math.round((w / 8) * i) + 0.5;
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }

      const toY = (val) => h - 18 - ((val / 100) * (h - 36));
      const dx = w / (MAX_PTS - 1);

      // Soft area fill under Process Variable (PV)
      ctx.beginPath();
      state.historyPv.forEach((v, idx) => {
        const x = idx * dx;
        const y = toY(v);
        if (idx === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.lineTo((MAX_PTS - 1) * dx, h);
      ctx.lineTo(0, h);
      ctx.closePath();
      const grad = ctx.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, 'rgba(2, 132, 199, 0.14)');
      grad.addColorStop(1, 'rgba(2, 132, 199, 0.0)');
      ctx.fillStyle = grad;
      ctx.fill();

      // Control Output (MV) delicate indigo curve
      ctx.beginPath();
      state.historyMv.forEach((v, idx) => {
        const x = idx * dx;
        const y = toY(Math.max(4, Math.min(96, v)));
        if (idx === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.strokeStyle = 'rgba(79, 70, 229, 0.35)';
      ctx.lineWidth = 1.4;
      ctx.stroke();

      // Setpoint (SP) dashed amber reference line
      ctx.save();
      ctx.setLineDash([5, 4]);
      ctx.beginPath();
      state.historySp.forEach((v, idx) => {
        const x = idx * dx;
        const y = toY(v);
        if (idx === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.strokeStyle = '#d97706';
      ctx.lineWidth = 1.6;
      ctx.stroke();
      ctx.restore();

      // Process Variable (PV) crisp cobalt curve
      ctx.beginPath();
      state.historyPv.forEach((v, idx) => {
        const x = idx * dx;
        const y = toY(v);
        if (idx === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.strokeStyle = '#0284c7';
      ctx.lineWidth = 2.4;
      ctx.stroke();

      // Live head marker
      const lastX = (MAX_PTS - 1) * dx - 3;
      const lastY = toY(state.historyPv[state.historyPv.length - 1]);
      ctx.beginPath();
      ctx.arc(lastX, lastY, 4.5, 0, Math.PI * 2);
      ctx.fillStyle = '#ffffff';
      ctx.fill();
      ctx.lineWidth = 2.2;
      ctx.strokeStyle = '#0284c7';
      ctx.stroke();
    }

    for (let i = 0; i < 90; i++) stepPhysics();

    let frameTick = 0;
    function loop() {
      frameTick++;
      if (frameTick % 2 === 0) stepPhysics();
      draw();
      simRaf = requestAnimationFrame(loop);
    }
    if (simRaf) cancelAnimationFrame(simRaf);
    simRaf = requestAnimationFrame(loop);
  }

  function renderFeaturedPreview() {
    const container = document.getElementById('featuredGrid');
    if (!container || !Array.isArray(window.HENAUTO_PROJECTS)) return;
    const list = window.HENAUTO_PROJECTS.slice(0, 3);
    container.innerHTML = list
      .map(
        (p) => `
      <article class="cyber-card">
        <div class="project-card-head">
          <span class="card-index">${p.code}</span>
          <span class="tag ${p.status.tone}">${p.status[currentLang]}</span>
        </div>
        <h3 class="card-title">${p.name}</h3>
        <p class="card-body">${p.tagline[currentLang]}</p>
        <div class="tag-row">
          ${p.tags.map((tg) => `<span class="tag">${tg}</span>`).join('')}
        </div>
      </article>
    `
      )
      .join('');
  }

  let activeCategory = 'all';
  let searchQuery = '';

  function renderProjectsGrid() {
    const grid = document.getElementById('projectsGrid');
    if (!grid || !Array.isArray(window.HENAUTO_PROJECTS)) return;

    const q = searchQuery.trim().toLowerCase();
    const filtered = window.HENAUTO_PROJECTS.filter((p) => {
      const catOk = activeCategory === 'all' || p.category === activeCategory;
      if (!catOk) return false;
      if (!q) return true;
      const hay = [
        p.code,
        p.name,
        p.tagline.zh,
        p.tagline.en,
        p.summary.zh,
        p.summary.en,
        ...p.tags
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });

    if (filtered.length === 0) {
      grid.innerHTML = `<div class="cyber-card" style="grid-column: 1 / -1; text-align:center; padding:40px 24px;"><p class="card-body">${t('projects.empty')}</p></div>`;
      return;
    }

    grid.innerHTML = filtered
      .map(
        (p) => `
      <article class="cyber-card">
        <div class="project-card-head">
          <span class="card-index">${p.code}</span>
          <span class="tag ${p.status.tone}">${p.status[currentLang]}</span>
        </div>
        <h3 class="card-title">${p.name}</h3>
        <p class="mono" style="font-size:0.82rem; color:var(--accent);">${p.tagline[currentLang]}</p>
        <p class="card-body">${p.summary[currentLang]}</p>
        <div class="tag-row">
          ${p.tags.map((tg) => `<span class="tag">${tg}</span>`).join('')}
        </div>
        <div class="project-card-foot">
          <button type="button" class="btn btn-secondary btn-sm" data-open-project="${p.id}">${t('projects.btn.detail')}</button>
          <a class="mono" style="font-size:0.78rem; color:var(--ink-secondary);" href="${p.repoUrl}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
        </div>
      </article>
    `
      )
      .join('');

    grid.querySelectorAll('[data-open-project]').forEach((btn) => {
      btn.addEventListener('click', () => openProjectModal(btn.getAttribute('data-open-project')));
    });
  }

  function openProjectModal(id) {
    const modal = document.getElementById('projectModal');
    if (!modal || !Array.isArray(window.HENAUTO_PROJECTS)) return;
    const p = window.HENAUTO_PROJECTS.find((item) => item.id === id);
    if (!p) return;

    document.getElementById('modalCode').textContent = p.code;
    const statusEl = document.getElementById('modalStatus');
    statusEl.textContent = p.status[currentLang];
    statusEl.className = 'tag ' + p.status.tone;
    document.getElementById('modalTitle').textContent = p.name;
    document.getElementById('modalTagline').textContent = p.tagline[currentLang];
    document.getElementById('modalSummary').textContent = p.summary[currentLang];
    document.getElementById('modalHighlights').innerHTML = p.highlights[currentLang]
      .map((item) => `<li>${item}</li>`)
      .join('');
    document.getElementById('modalTags').innerHTML = p.tags
      .map((tg) => `<span class="tag">${tg}</span>`)
      .join('');
    document.getElementById('modalRepoLink').setAttribute('href', p.repoUrl);
    document
      .getElementById('modalMailLink')
      .setAttribute('href', `mailto:${EMAIL}?subject=${encodeURIComponent('[HenAuto] Inquiry: ' + p.name)}`);

    modal.classList.add('open');
  }

  function closeProjectModal() {
    const modal = document.getElementById('projectModal');
    if (modal) modal.classList.remove('open');
  }

  function initInteractions() {
    const langBtn = document.getElementById('langToggle');
    if (langBtn) {
      langBtn.addEventListener('click', () => {
        currentLang = currentLang === 'zh' ? 'en' : 'zh';
        try {
          localStorage.setItem('henauto_lang', currentLang);
        } catch (e) {
          // ignore
        }
        applyLanguage();
      });
    }

    const menuBtn = document.getElementById('mobileMenuBtn');
    const navLinks = document.getElementById('navLinks');
    if (menuBtn && navLinks) {
      menuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('open');
      });
    }

    document.querySelectorAll('[data-copy-email]').forEach((btn) => {
      btn.addEventListener('click', copyEmail);
    });

    document.querySelectorAll('[data-filter-cat]').forEach((pill) => {
      pill.addEventListener('click', () => {
        activeCategory = pill.getAttribute('data-filter-cat');
        document.querySelectorAll('[data-filter-cat]').forEach((el) => {
          el.classList.toggle('active', el === pill);
        });
        renderProjectsGrid();
      });
    });

    const searchInput = document.getElementById('projectSearch');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value;
        renderProjectsGrid();
      });
    }

    const modalClose = document.getElementById('modalClose');
    const modalBackdrop = document.getElementById('projectModal');
    if (modalClose) modalClose.addEventListener('click', closeProjectModal);
    if (modalBackdrop) {
      modalBackdrop.addEventListener('click', (e) => {
        if (e.target === modalBackdrop) closeProjectModal();
      });
    }
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeProjectModal();
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initInteractions();
    applyLanguage();
    initSimulator();
  });
})();
