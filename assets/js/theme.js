/* ============================================================
   AHS – theme.js
   Light / dark theme toggle, persisted in localStorage and
   following the system preference until the visitor chooses.
   The inline snippet in each page's <head> applies the stored
   theme before paint to avoid a flash of the wrong colours.
   ============================================================ */
(function () {
  'use strict';

  var STORAGE_KEY = 'ahs-theme';
  var root = document.documentElement;
  var media = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;

  function storedTheme() {
    try {
      var value = localStorage.getItem(STORAGE_KEY);
      return value === 'dark' || value === 'light' ? value : null;
    } catch (e) { return null; }
  }

  function saveTheme(value) {
    try { localStorage.setItem(STORAGE_KEY, value); } catch (e) { /* storage unavailable */ }
  }

  function applyTheme(value) {
    var dark = value === 'dark';
    if (dark) {
      root.setAttribute('data-theme', 'dark');
      root.setAttribute('data-bs-theme', 'dark');
    } else {
      root.removeAttribute('data-theme');
      root.removeAttribute('data-bs-theme');
    }
    var button = document.getElementById('themeToggle');
    if (button) {
      button.setAttribute('aria-pressed', dark ? 'true' : 'false');
      var label = dark ? 'Switch to light mode' : 'Switch to dark mode';
      button.setAttribute('aria-label', label);
      button.setAttribute('title', label);
    }
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', dark ? '#0B1220' : '#064C6B');
  }

  function currentTheme() {
    return storedTheme() || (media && media.matches ? 'dark' : 'light');
  }

  function init() {
    applyTheme(currentTheme());
    var button = document.getElementById('themeToggle');
    if (button) {
      button.addEventListener('click', function () {
        var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        saveTheme(next);
        applyTheme(next);
      });
    }
    if (media) {
      var followSystem = function () {
        if (!storedTheme()) applyTheme(media.matches ? 'dark' : 'light');
      };
      if (media.addEventListener) media.addEventListener('change', followSystem);
      else if (media.addListener) media.addListener(followSystem);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
