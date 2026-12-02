/* HenAuto Main Entry Point (ES Module) */
import { applyLanguage } from './modules/i18n.js';
import { loadCatalog } from './modules/catalog-loader.js';
import { initHeaderNavigation } from './modules/ui.js';
import { initHeroField } from './modules/hero-field.js';
import { initSimulator } from './modules/simulator.js';
import { initProjectsUI } from './modules/projects-ui.js';

async function bootstrap() {
  initHeaderNavigation();
  initHeroField();

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
  });

  applyLanguage();
  const catalog = await loadCatalog();
  initProjectsUI(catalog.products);
  initSimulator();
}

document.addEventListener('DOMContentLoaded', bootstrap);
