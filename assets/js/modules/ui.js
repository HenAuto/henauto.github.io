/* Shared UI Utilities: Toast, Email Copy, Mobile Menu, Single-Page Scroll-Spy */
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

export async function copyEmail(email = 'zhjin73@gmail.com') {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(email);
    } else {
      const ta = document.createElement('textarea');
      ta.value = email;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    showToast(t('toast.emailCopied'));
  } catch (_) {
    showToast(email);
  }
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

    // Determine active section based on viewport anchor line (header + 120px)
    const anchorY = scrollTop + 140;
    let currentId = sections[0].id;
    for (const item of sections) {
      if (item.section.offsetTop <= anchorY) {
        currentId = item.id;
      }
    }
    // Snap to last section when scrolled near bottom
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
  if (copyBtn) {
    copyBtn.addEventListener('click', () => copyEmail('zhjin73@gmail.com'));
  }

  initScrollSpy();
}
