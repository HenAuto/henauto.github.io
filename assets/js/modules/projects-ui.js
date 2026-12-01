/* Projects Grid, Filtering, Search & Auto-Discovered Asset Viewer Modal */
import { getLang, t, onLanguageChange } from './i18n.js';
import { loadMarkdownDoc } from './catalog-loader.js';
import { renderMarkdown } from './markdown.js';

let allProducts = [];
let activeCategory = 'all';
let searchQuery = '';
let activeProduct = null;
let activeTab = 'overview';

function loc(field) {
  const lang = getLang();
  if (typeof field === 'string') return field;
  return (field && (field[lang] || field.zh || field.en)) || '';
}

function createProjectCard(product) {
  const assets = product.assets || { docs: [], guides: [], charts: [] };
  const card = document.createElement('article');
  card.className = 'project-card';
  card.setAttribute('tabindex', '0');
  card.setAttribute('role', 'button');
  card.dataset.productId = product.id;

  const statusClass = `status-${product.statusType || 'roadmap'}`;
  card.innerHTML = `
    <div class="project-card-top">
      <span class="code-badge">${product.code || product.id}</span>
      <span class="status-badge ${statusClass}">${loc(product.status)}</span>
    </div>
    <div>
      <h3 class="project-card-title">${loc(product.name)}</h3>
      <p class="project-card-tagline">${loc(product.tagline)}</p>
    </div>
    <p class="project-card-summary">${loc(product.summary)}</p>
    <div class="tag-row">
      ${(product.tags || []).map((tag) => `<span class="tag-chip">${tag}</span>`).join('')}
    </div>
    <div class="asset-counts">
      <span class="asset-pill">MD <strong>${assets.docs.length}</strong></span>
      <span class="asset-pill">PDF <strong>${assets.guides.length}</strong></span>
      <span class="asset-pill">IMG <strong>${assets.charts.length}</strong></span>
    </div>
  `;

  const open = () => openProjectModal(product);
  card.addEventListener('click', open);
  card.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      open();
    }
  });
  return card;
}

export function renderFeaturedGrid() {
  const grid = document.getElementById('featuredGrid');
  if (!grid) return;
  grid.innerHTML = '';
  const list = allProducts.filter((p) => p.featured !== false).slice(0, 4);
  list.forEach((p) => grid.appendChild(createProjectCard(p)));
}

export function renderProjectsGrid() {
  const grid = document.getElementById('projectsGrid');
  if (!grid) return;
  grid.innerHTML = '';

  const q = searchQuery.trim().toLowerCase();
  const filtered = allProducts.filter((p) => {
    const matchCat = activeCategory === 'all' || p.category === activeCategory;
    if (!matchCat) return false;
    if (!q) return true;
    const haystack = [
      p.code,
      p.slug,
      loc(p.name),
      loc(p.tagline),
      loc(p.summary),
      ...(p.tags || [])
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(q);
  });

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="empty-state">${t('projects.empty')}</div>`;
    return;
  }

  filtered.forEach((p) => grid.appendChild(createProjectCard(p)));
}

async function renderModalTabContent() {
  const body = document.getElementById('modalBody');
  if (!body || !activeProduct) return;

  const assets = activeProduct.assets || { docs: [], guides: [], charts: [] };
  document.querySelectorAll('.modal-tab').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.tab === activeTab);
  });

  if (activeTab === 'overview') {
    const highlights = loc(activeProduct.highlights) || [];
    body.innerHTML = `
      <p style="margin-top:0;color:var(--ink-secondary);">${loc(activeProduct.summary)}</p>
      <h4 style="margin:20px 0 10px;font-size:0.95rem;">${t('modal.highlights')}</h4>
      <ul style="margin:0 0 20px;padding-left:20px;color:var(--ink-primary);">
        ${(Array.isArray(highlights) ? highlights : []).map((h) => `<li style="margin-bottom:6px;">${h}</li>`).join('')}
      </ul>
      <div class="tag-row" style="margin-bottom:22px;">
        ${(activeProduct.tags || []).map((tag) => `<span class="tag-chip">${tag}</span>`).join('')}
      </div>
      <a class="btn btn-primary" href="${activeProduct.repoUrl || 'https://github.com/HenAuto'}" target="_blank" rel="noopener noreferrer">
        ${t('modal.openRepo')}
      </a>
    `;
    return;
  }

  if (activeTab === 'docs') {
    if (!assets.docs.length) {
      body.innerHTML = `<div class="empty-state">${t('modal.noDocs').replace('{slug}', activeProduct.slug)}</div>`;
      return;
    }
    body.innerHTML = `<div class="md-picker" id="mdPicker"></div><div class="md-prose" id="mdProse">Loading...</div>`;
    const picker = document.getElementById('mdPicker');
    const prose = document.getElementById('mdProse');

    const showDoc = async (docItem, idx) => {
      picker.querySelectorAll('button').forEach((b, i) => b.classList.toggle('btn-primary', i === idx));
      const md = await loadMarkdownDoc(docItem);
      prose.innerHTML = renderMarkdown(md);
    };

    assets.docs.forEach((d, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn btn-sm';
      btn.textContent = `${d.name} (${d.sizeKB} KB)`;
      btn.addEventListener('click', () => showDoc(d, idx));
      picker.appendChild(btn);
    });
    await showDoc(assets.docs[0], 0);
    return;
  }

  if (activeTab === 'guides') {
    if (!assets.guides.length) {
      body.innerHTML = `<div class="empty-state">${t('modal.noGuides').replace('{slug}', activeProduct.slug)}</div>`;
      return;
    }
    body.innerHTML = `
      <div class="guide-list">
        ${assets.guides
          .map(
            (g) => `
          <div class="guide-item">
            <div class="guide-bar">
              <div>
                <strong>${g.title}</strong>
                <span class="mono" style="margin-left:10px;font-size:0.76rem;color:var(--ink-muted);">${g.name} · ${g.sizeKB} KB</span>
              </div>
              <div style="display:flex;gap:8px;">
                <a class="btn btn-sm" href="${g.path}" target="_blank" rel="noopener noreferrer">${t('modal.openPdf')}</a>
                <a class="btn btn-sm btn-primary" href="${g.path}" download="${g.name}">${t('modal.downloadPdf')}</a>
              </div>
            </div>
            <iframe class="guide-frame" src="${g.path}" title="${g.title}"></iframe>
          </div>`
          )
          .join('')}
      </div>
    `;
    return;
  }

  if (activeTab === 'charts') {
    if (!assets.charts.length) {
      body.innerHTML = `<div class="empty-state">${t('modal.noCharts').replace('{slug}', activeProduct.slug)}</div>`;
      return;
    }
    body.innerHTML = `
      <div class="charts-grid">
        ${assets.charts
          .map(
            (c) => `
          <figure class="chart-card" style="margin:0;" data-src="${c.path}" data-alt="${c.title}">
            <img src="${c.path}" alt="${c.title}" loading="lazy" />
            <figcaption class="chart-caption">
              <span>${c.name}</span>
              <span>${t('modal.zoomHint')}</span>
            </figcaption>
          </figure>`
          )
          .join('')}
      </div>
    `;
    body.querySelectorAll('.chart-card').forEach((card) => {
      card.addEventListener('click', () => openLightbox(card.dataset.src, card.dataset.alt));
    });
  }
}

function openLightbox(src, alt) {
  const lb = document.getElementById('chartLightbox');
  const img = document.getElementById('lightboxImg');
  if (!lb || !img) return;
  img.src = src;
  img.alt = alt || '';
  lb.classList.add('open');
}

function closeLightbox() {
  const lb = document.getElementById('chartLightbox');
  if (lb) lb.classList.remove('open');
}

export function openProjectModal(product) {
  activeProduct = product;
  activeTab = 'overview';

  const modal = document.getElementById('projectModal');
  if (!modal) return;

  const codeEl = document.getElementById('modalCode');
  const statusEl = document.getElementById('modalStatus');
  const titleEl = document.getElementById('modalTitle');
  const tagEl = document.getElementById('modalTagline');

  if (codeEl) codeEl.textContent = product.code || product.id;
  if (statusEl) {
    statusEl.className = `status-badge status-${product.statusType || 'roadmap'}`;
    statusEl.textContent = loc(product.status);
  }
  if (titleEl) titleEl.textContent = loc(product.name);
  if (tagEl) tagEl.textContent = loc(product.tagline);

  const assets = product.assets || { docs: [], guides: [], charts: [] };
  const setCount = (id, count) => {
    const el = document.getElementById(id);
    if (el) el.textContent = `(${count})`;
  };
  setCount('tabDocsCount', assets.docs.length);
  setCount('tabGuidesCount', assets.guides.length);
  setCount('tabChartsCount', assets.charts.length);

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

  // Populate auto-indexed asset telemetry counters if present (projects.html)
  const statProd = document.getElementById('statProducts');
  const statDocs = document.getElementById('statDocs');
  const statGuides = document.getElementById('statGuides');
  const statCharts = document.getElementById('statCharts');
  if (statProd) statProd.textContent = String(allProducts.length);
  if (statDocs) statDocs.textContent = String(allProducts.reduce((s, p) => s + ((p.assets && p.assets.docs && p.assets.docs.length) || 0), 0));
  if (statGuides) statGuides.textContent = String(allProducts.reduce((s, p) => s + ((p.assets && p.assets.guides && p.assets.guides.length) || 0), 0));
  if (statCharts) statCharts.textContent = String(allProducts.reduce((s, p) => s + ((p.assets && p.assets.charts && p.assets.charts.length) || 0), 0));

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
    tab.addEventListener('click', () => {
      activeTab = tab.dataset.tab || 'overview';
      renderModalTabContent();
    });
  });

  const closeBtn = document.getElementById('modalCloseBtn');
  if (closeBtn) closeBtn.addEventListener('click', closeProjectModal);

  const modal = document.getElementById('projectModal');
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeProjectModal();
    });
  }

  const lb = document.getElementById('chartLightbox');
  if (lb) lb.addEventListener('click', closeLightbox);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeLightbox();
      closeProjectModal();
    }
  });

  onLanguageChange(() => {
    renderFeaturedGrid();
    renderProjectsGrid();
    if (activeProduct) openProjectModal(activeProduct);
  });

  renderFeaturedGrid();
  renderProjectsGrid();
}
