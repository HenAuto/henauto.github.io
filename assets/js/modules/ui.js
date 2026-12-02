/* Shared UI Utilities: Toast, Email Copy, Copy Logo SVG, Scroll-Spy & Reveal */
import { t } from './i18n.js';

let toastTimer = null;

export function showToast(message) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = message;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
}

async function copyText(text, toastMsg) {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
    } else {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    showToast(toastMsg);
  } catch (_) {
    showToast(toastMsg);
  }
}

export function copyEmail(email = 'zhjin73@gmail.com') {
  return copyText(email, t('toast.emailCopied'));
}

export function initScrollReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!els.length || !('IntersectionObserver' in window)) {
    els.forEach((el) => el.classList.add('in-view'));
    return;
  }
  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
  );
  els.forEach((el) => obs.observe(el));
}

export function initScrollSpy() {
  const navLinks = Array.from(document.querySelectorAll('.site-nav .nav-link[href^="#"]'));
  const progressBar = document.getElementById('scrollProgress');
  if (!navLinks.length) return;

  const sections = navLinks
    .map((link) => {
      const id = link.getAttribute('href').slice(1);
      const section = document.getElementById(id);
      return section ? { id, link, section } : null;
    })
    .filter(Boolean);

  const setActive = (activeId) => {
    sections.forEach(({ id, link }) => {
      const isCurrent = id === activeId;
      link.classList.toggle('active', isCurrent);
      if (isCurrent) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  };

  const updateOnScroll = () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (progressBar && docHeight > 0) {
      progressBar.style.width = `${Math.min(100, Math.max(0, (scrollTop / docHeight) * 100))}%`;
    }

    const anchorY = scrollTop + 150;
    let currentId = sections[0].id;
    for (const item of sections) {
      if (item.section.offsetTop <= anchorY) currentId = item.id;
    }
    if (window.innerHeight + scrollTop >= document.documentElement.scrollHeight - 24) {
      currentId = sections[sections.length - 1].id;
    }
    setActive(currentId);
  };

  window.addEventListener('scroll', updateOnScroll, { passive: true });
  window.addEventListener('resize', updateOnScroll, { passive: true });
  updateOnScroll();
}

export function initHeaderNavigation() {
  const toggle = document.getElementById('menuToggle');
  const nav = document.getElementById('siteNav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => nav.classList.remove('open'));
    });
  }

  const copyBtn = document.getElementById('copyEmailBtn');
  if (copyBtn) copyBtn.addEventListener('click', () => copyEmail('zhjin73@gmail.com'));

  const copySvgBtn = document.getElementById('copyLogoSvgBtn');
  if (copySvgBtn) {
    copySvgBtn.addEventListener('click', () => {
      const svg = document.getElementById('brandMarkSvg');
      if (svg) copyText(svg.outerHTML, t('toast.svgCopied'));
    });
  }

  initScrollSpy();
  initScrollReveal();
  initScrollLitManifesto();
  initIndustryTabs();
}

export function initScrollLitManifesto() {
  const container = document.getElementById('scrollLitManifesto');
  if (!container) return;
  const segs = Array.from(container.querySelectorAll('.lit-seg'));
  if (!segs.length) return;

  const update = () => {
    const rect = container.getBoundingClientRect();
    const vh = window.innerHeight || 800;
    const progress = Math.max(0, Math.min(1, (vh * 0.82 - rect.top) / (rect.height + vh * 0.35)));
    const activeCount = Math.max(1, Math.ceil(progress * segs.length));
    segs.forEach((seg, idx) => seg.classList.toggle('active', idx < activeCount));
  };
  window.addEventListener('scroll', update, { passive: true });
  update();
}

export function initIndustryTabs() {
  const tabs = Array.from(document.querySelectorAll('.industry-tab'));
  const panels = Array.from(document.querySelectorAll('.industry-panel'));
  if (!tabs.length) return;
  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.industry;
      tabs.forEach((t) => t.classList.toggle('active', t === tab));
      panels.forEach((p) => p.classList.toggle('active', p.dataset.industry === target));
    });
  });
}
