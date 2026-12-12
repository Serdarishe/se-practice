"use strict";

(() => {
  const root = document.documentElement;
  const storageKey = "portfolio-theme";
  const system = matchMedia("(prefers-color-scheme: dark)");
  const localFile = location.protocol === "file:";
  const valid = value => value === "light" || value === "dark";

  function readPreference() {
    try {
      const saved = localStorage.getItem(storageKey);
      return valid(saved) ? saved : null;
    } catch {
      return null;
    }
  }

  function savePreference(value) {
    try {
      localStorage.setItem(storageKey, value);
    } catch { /* The current page keeps the selection in memory. */ }
  }

  // File previews can have a different storage bucket for each language page.
  const carried = localFile ? new URL(location.href).searchParams.get("theme") : null;
  let manual = valid(carried) ? carried : readPreference();
  if (valid(carried)) savePreference(carried);

  function applyTheme() {
    root.dataset.theme = manual ?? (system.matches ? "dark" : "light");
  }

  // This script runs before the stylesheet so saved colours render on first paint.
  applyTheme();

  document.addEventListener("DOMContentLoaded", () => {
    const button = document.querySelector(".theme-toggle");
    if (!button) return;
    button.innerHTML = `
      <svg class="theme-sun" viewBox="0 0 28 28" aria-hidden="true" focusable="false">
        <path d="M14 2.5v3m0 17v3M2.5 14h3m17 0h3M5.9 5.9l2.2 2.2m11.8 11.8 2.2 2.2m0-16.2-2.2 2.2M8.1 19.9l-2.2 2.2"
          fill="none" stroke="#3449a8" stroke-width="1.65" stroke-linecap="round"/>
        <circle cx="14" cy="14" r="6" fill="#9dbbff" stroke="#3449a8" stroke-width="1.35"/>
        <path d="M10.6 13.1a3.6 3.6 0 0 1 3.25-2.6" fill="none" stroke="#edf4ff" stroke-width="1.5" stroke-linecap="round"/>
        <path d="M12 15.1c.9 1.5 3.1 1.5 4 0" fill="none" stroke="#253777" stroke-width="1.1" stroke-linecap="round"/>
      </svg>
      <svg class="theme-moon" viewBox="0 0 28 28" aria-hidden="true" focusable="false">
        <path d="M21.7 6.9c-.3 5.6-4.9 10.2-10.5 10.5-2.4.1-4.6-.5-6.4-1.7a9.4 9.4 0 1 0 16.9-8.8Z"
          fill="#a6b3f9" stroke="#dfe5ff" stroke-width="1.4" stroke-linejoin="round"/>
        <circle cx="11.1" cy="20.4" r="1" fill="#5566a6"/>
        <circle cx="16.9" cy="20.1" r="1.45" fill="#5566a6"/>
        <circle cx="20" cy="15.9" r=".85" fill="#5566a6"/>
        <path d="M9 3.6c.4 2.2 1.2 3 3.4 3.4C10.2 7.4 9.4 8.2 9 10.4 8.6 8.2 7.8 7.4 5.6 7 7.8 6.6 8.6 5.8 9 3.6Z" fill="#ffe1a0"/>
        <circle cx="15.4" cy="4.8" r="1.05" fill="#f1f3ff"/>
        <circle cx="4.4" cy="11.9" r=".75" fill="#dfe5ff"/>
      </svg>`;

    function syncButton() {
      const dark = root.dataset.theme === "dark";
      button.setAttribute("aria-pressed", String(dark));
      button.title = dark ? button.dataset.light : button.dataset.dark;
      if (localFile && manual) {
        for (const link of document.querySelectorAll(".locales a")) {
          const target = new URL(link.href);
          target.searchParams.set("theme", manual);
          link.href = target.href;
        }
      }
    }

    function refresh() {
      applyTheme();
      syncButton();
    }

    syncButton();
    button.hidden = false;

    button.addEventListener("click", () => {
      manual = root.dataset.theme === "dark" ? "light" : "dark";
      savePreference(manual);
      if (localFile) {
        const target = new URL(location.href);
        target.searchParams.set("theme", manual);
        try { history.replaceState(history.state, "", target); } catch { /* Language links still carry the selection. */ }
      }
      refresh();
    });
    system.addEventListener("change", () => {
      if (!manual) refresh();
    });
    window.addEventListener("storage", event => {
      if (!localFile && (event.key === storageKey || event.key === null)) {
        manual = readPreference();
        refresh();
      }
    });
    window.addEventListener("pageshow", event => {
      if (!localFile && event.persisted) {
        manual = readPreference();
        refresh();
      }
    });

    requestAnimationFrame(() => requestAnimationFrame(() => root.classList.add("theme-ready")));
  });
})();
