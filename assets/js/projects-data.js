/* Compatibility Shim: exposes window.HENAUTO_PROJECTS from auto-generated catalog */
(function () {
  if (!window.HENAUTO_PROJECTS && window.HENAUTO_CATALOG_FALLBACK) {
    window.HENAUTO_PROJECTS = window.HENAUTO_CATALOG_FALLBACK.products || [];
  }
})();
