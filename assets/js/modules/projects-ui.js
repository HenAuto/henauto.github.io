/* Antigravity Sticky Scrollytelling Product Showcase + Auto-Discovered MD/PDF/Chart Viewer */
import { getLang, t, onLanguageChange } from './i18n.js';
import { loadMarkdownDoc } from './catalog-loader.js';
import { renderMarkdown } from './markdown.js';

let allProducts = [];
let activeCategory = 'all';
let searchQuery = '';
let activeProduct = null;
let activeTab = 'overview';
let currentStageProduct = null;
let stepObserver = null;

function loc(field) {
  const lang = getLang();
  if (typeof field === 'string') return field;
  return (field && (field[lang] || field.zh || field.en)) || '';
}

function openLightbox(src, alt) {
  const lb = document.getElementById('chartLightbox');
  const img = document.getElementById('lightboxImg');
  if (!lb || !img) return;
  img.src = src; img.alt = alt || '';
  lb.classList.add('open');
}

function closeLightbox() {
  const lb = document.getElementById('chartLightbox');
  if (lb) lb.classList.remove('open');
}

function updatePinnedStage(product) {
  if (!product) return;
  currentStageProduct = product;
  const assets = product.assets || { docs: [], guides: [], charts: [] };
  const primaryChart = assets.charts[0] || null;

  const titleEl = document.getElementById('pinnedStageTitle');
  const layerEl = document.getElementById('pinnedStageLayer');
  const chartWrap = document.getElementById('pinnedChartWrap');
  const badgesEl = document.getElementById('pinnedAssetBadges');

  if (titleEl) titleEl.textContent = `${product.code || product.id} · ${loc(product.name)}`;
  if (layerEl) layerEl.textContent = product.layer || loc(product.status);

  if (chartWrap) {
    if (primaryChart) {
      chartWrap.innerHTML = `<img src="${primaryChart.path}" alt="${primaryChart.title}" />`;
      chartWrap.onclick = () => openLightbox(primaryChart.path, primaryChart.title);
    } else {
      chartWrap.innerHTML = `<div style="padding:64px 24px;text-align:center;color:var(--ink-3);font-family:var(--mono);font-size:0.82rem;">${t('modal.noCharts')}</div>`;
      chartWrap.onclick = null;
    }
  }

  if (badgesEl) {
    badgesEl.innerHTML = `
      <button type="button" class="asset-badge" data-stage-tab="docs">MD (${assets.docs.length})</button>
      <button type="button" class="asset-badge" data-stage-tab="guides">PDF (${assets.guides.length})</button>
      <button type="button" class="asset-badge" data-stage-tab="charts">IMG (${assets.charts.length})</button>
    `;
    badgesEl.querySelectorAll('[data-stage-tab]').forEach((b) => {
      b.addEventListener('click', () => openProjectModal(product, b.dataset.stageTab));
    });
  }
}

export function renderProjectsGrid() {
  const container = document.getElementById('projectsGrid');
  if (!container) return;
  container.innerHTML = '';
  if (stepObserver) stepObserver.disconnect();

  const q = searchQuery.trim().toLowerCase();
  const filtered = allProducts.filter((p) => {
    const matchCat = activeCategory === 'all' || p.category === activeCategory;
    if (!matchCat) return false;
    if (!q) return true;
    return [p.code, p.slug, loc(p.name), loc(p.tagline), loc(p.summary), loc(p.challenge), loc(p.mechanism), ...(p.tags || [])]
      .join(' ').toLowerCase().includes(q);
  });

  if (!filtered.length) {
    container.innerHTML = `<div style="padding:48px 0;color:var(--ink-2);">${t('projects.empty')}</div>`;
    return;
  }

  const stepEls = [];
  filtered.forEach((product, idx) => {
    const assets = product.assets || { docs: [], guides: [], charts: [] };
    const specs = Array.isArray(product.specs) ? product.specs : [];
    const primaryChart = assets.charts[0] || null;
    const stepNum = String(idx + 1).padStart(2, '0');

    const el = document.createElement('article');
    el.className = `scrolly-step${idx === 0 ? ' is-active' : ''}`;
    el.id = `product-${product.slug || product.id}`;
    el.dataset.idx = String(idx);

    el.innerHTML = `
      <div class="step-meta">
        <span class="step-num">${stepNum}</span>
        <span class="step-code">${product.code || product.id}</span>
        <span class="step-status">· ${loc(product.status)}</span>
      </div>
      <h3 class="step-title">${loc(product.name)}</h3>
      <p class="step-tagline">${loc(product.tagline)}</p>

      ${product.challenge ? `
        <div class="step-detail-group">
          <span class="step-detail-label">${t('dossier.challenge')}</span>
          <p class="step-detail-text">${loc(product.challenge)}</p>
        </div>` : ''}

      <div class="step-detail-group">
        <span class="step-detail-label">${t('dossier.mechanism')}</span>
        <p class="step-detail-text">${product.mechanism ? loc(product.mechanism) : loc(product.summary)}</p>
      </div>

      ${primaryChart ? `
        <div class="mobile-inline-chart">
          <div class="pinned-chart-wrap" data-mob-zoom="${primaryChart.path}">
            <img src="${primaryChart.path}" alt="${primaryChart.title}" loading="lazy" />
          </div>
        </div>` : ''}

      ${specs.length ? `
        <div class="step-specs">
          ${specs.map((s) => `<div class="step-spec-row"><span>${loc(s.k)}</span><span>${s.v}</span></div>`).join('')}
        </div>` : ''}

      <div class="step-actions">
        <button type="button" class="btn btn-dark btn-sm" data-open-tab="docs">${t('modal.tabDocs')} (${assets.docs.length})</button>
        <button type="button" class="btn btn-sm" data-open-tab="guides">${t('modal.tabGuides')} (${assets.guides.length})</button>
        <button type="button" class="btn btn-sm" data-open-tab="charts">${t('modal.tabCharts')} (${assets.charts.length})</button>
        <a class="btn btn-ghost btn-sm" href="${product.repoUrl || 'https://github.com/HenAuto'}" target="_blank" rel="noopener noreferrer">GitHub →</a>
      </div>
    `;

    el.addEventListener('click', (e) => {
      if (e.target.closest('button, a')) return;
      stepEls.forEach((s) => s.classList.toggle('is-active', s === el));
      updatePinnedStage(product);
    });

    el.querySelectorAll('[data-open-tab]').forEach((btn) => {
      btn.addEventListener('click', () => openProjectModal(product, btn.dataset.openTab));
    });

    const mobZoom = el.querySelector('[data-mob-zoom]');
    if (mobZoom) mobZoom.addEventListener('click', () => openLightbox(mobZoom.dataset.mobZoom, loc(product.name)));

    container.appendChild(el);
    stepEls.push(el);
  });

  updatePinnedStage(filtered[0]);

  if ('IntersectionObserver' in window) {
    stepObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.dataset.idx);
            stepEls.forEach((s, i) => s.classList.toggle('is-active', i === idx));
            updatePinnedStage(filtered[idx]);
          }
        });
      },
      { rootMargin: '-32% 0px -48% 0px', threshold: 0.01 }
    );
    stepEls.forEach((s) => stepObserver.observe(s));
  }
}

async function renderModalTabContent() {
  const body = document.getElementById('modalBody');
  if (!body || !activeProduct) return;
  const assets = activeProduct.assets || { docs: [], guides: [], charts: [] };
  document.querySelectorAll('.modal-tab').forEach((btn) => btn.classList.toggle('active', btn.dataset.tab === activeTab));

  if (activeTab === 'overview') {
    const highlights = loc(activeProduct.highlights) || [];
    body.innerHTML = `
      <p style="margin-top:0;color:var(--ink-2);">${loc(activeProduct.summary)}</p>
      <h4 style="margin:20px 0 10px;font-size:0.95rem;">${t('modal.highlights')}</h4>
      <ul style="margin:0 0 22px;padding-left:20px;">
        ${(Array.isArray(highlights) ? highlights : []).map((h) => `<li style="margin-bottom:6px;">${h}</li>`).join('')}
      </ul>
      <a class="btn btn-dark btn-sm" href="${activeProduct.repoUrl || 'https://github.com/HenAuto'}" target="_blank" rel="noopener noreferrer">${t('modal.openRepo')}</a>
    `;
    return;
  }

  if (activeTab === 'docs') {
    if (!assets.docs.length) {
      body.innerHTML = `<div style="padding:32px;text-align:center;color:var(--ink-2);">${t('modal.noDocs')}</div>`;
      return;
    }
    body.innerHTML = `<div class="md-picker" id="mdPicker"></div><div class="md-prose" id="mdProse">Loading...</div>`;
    const picker = document.getElementById('mdPicker');
    const prose = document.getElementById('mdProse');
    const showDoc = async (docItem, idx) => {
      picker.querySelectorAll('button').forEach((b, i) => b.classList.toggle('btn-dark', i === idx));
      prose.innerHTML = renderMarkdown(await loadMarkdownDoc(docItem));
    };
    assets.docs.forEach((d, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button'; btn.className = 'btn btn-sm';
      btn.textContent = `${d.name} (${d.sizeKB} KB)`;
      btn.addEventListener('click', () => showDoc(d, idx));
      picker.appendChild(btn);
    });
    await showDoc(assets.docs[0], 0);
    return;
  }

  if (activeTab === 'guides') {
    if (!assets.guides.length) {
      body.innerHTML = `<div style="padding:32px;text-align:center;color:var(--ink-2);">${t('modal.noGuides')}</div>`;
      return;
    }
    body.innerHTML = `<div class="guide-list">${assets.guides.map((g) => `
      <div class="guide-item">
        <div class="guide-bar">
          <div><strong>${g.title}</strong> <span class="mono" style="margin-left:8px;font-size:0.74rem;color:var(--ink-3);">${g.name} · ${g.sizeKB} KB</span></div>
          <div style="display:flex;gap:8px;">
            <a class="btn btn-sm" href="${g.path}" target="_blank" rel="noopener noreferrer">${t('modal.openPdf')}</a>
            <a class="btn btn-dark btn-sm" href="${g.path}" download="${g.name}">${t('modal.downloadPdf')}</a>
          </div>
        </div>
        <iframe class="guide-frame" src="${g.path}" title="${g.title}"></iframe>
      </div>`).join('')}</div>`;
    return;
  }

  if (activeTab === 'charts') {
    if (!assets.charts.length) {
      body.innerHTML = `<div style="padding:32px;text-align:center;color:var(--ink-2);">${t('modal.noCharts')}</div>`;
      return;
    }
    body.innerHTML = `<div class="charts-grid">${assets.charts.map((c) => `
      <figure class="chart-card" style="margin:0;" data-src="${c.path}" data-alt="${c.title}">
        <img src="${c.path}" alt="${c.title}" loading="lazy" />
        <figcaption class="chart-caption"><span>${c.name}</span><span>${t('modal.zoomHint')}</span></figcaption>
      </figure>`).join('')}</div>`;
    body.querySelectorAll('.chart-card').forEach((c) => c.addEventListener('click', () => openLightbox(c.dataset.src, c.dataset.alt)));
  }
}

export function openProjectModal(product, initialTab = 'overview') {
  activeProduct = product; activeTab = initialTab;
  const modal = document.getElementById('projectModal');
  if (!modal) return;
  document.getElementById('modalCode').textContent = product.code || product.id;
  document.getElementById('modalStatus').textContent = loc(product.status);
  document.getElementById('modalTitle').textContent = loc(product.name);
  document.getElementById('modalTagline').textContent = loc(product.tagline);

  const assets = product.assets || { docs: [], guides: [], charts: [] };
  document.getElementById('tabDocsCount').textContent = `(${assets.docs.length})`;
  document.getElementById('tabGuidesCount').textContent = `(${assets.guides.length})`;
  document.getElementById('tabChartsCount').textContent = `(${assets.charts.length})`;

  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
  renderModalTabContent();
}

export function closeProjectModal() {
  const modal = document.getElementById('projectModal');
  if (!modal) return;
  modal.classList.remove('open');
  document.body.style.overflow = '';
  activeProduct = null;
}

export function initProjectsUI(products) {
  allProducts = products || [];

  document.querySelectorAll('.filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCategory = btn.dataset.category || 'all';
      document.querySelectorAll('.filter-btn').forEach((b) => b.classList.toggle('active', b === btn));
      renderProjectsGrid();
    });
  });

  const searchInput = document.getElementById('projectSearch');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value || '';
      renderProjectsGrid();
    });
  }

  document.querySelectorAll('.modal-tab').forEach((tab) => {
    tab.addEventListener('click', () => { activeTab = tab.dataset.tab || 'overview'; renderModalTabContent(); });
  });

  const closeBtn = document.getElementById('modalCloseBtn');
  if (closeBtn) closeBtn.addEventListener('click', closeProjectModal);
  const modal = document.getElementById('projectModal');
  if (modal) modal.addEventListener('click', (e) => { if (e.target === modal) closeProjectModal(); });
  const lb = document.getElementById('chartLightbox');
  if (lb) lb.addEventListener('click', closeLightbox);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { closeLightbox(); closeProjectModal(); } });

  onLanguageChange(() => {
    renderProjectsGrid();
    if (activeProduct) openProjectModal(activeProduct, activeTab);
  });

  renderProjectsGrid();
}
