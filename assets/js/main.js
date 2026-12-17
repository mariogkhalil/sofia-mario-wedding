/* ==========================================================================
   Sofia & Mario Wedding — Main Interaction & i18n Engine
   ========================================================================== */

(function () {
  const STORAGE_KEY = "sofia_mario_lang";
  const SUPPORTED_LANGS = ["en", "fr", "es", "ar"];

  function getInitialLang() {
    const params = new URLSearchParams(window.location.search);
    const paramLang = params.get("lang");
    if (paramLang && SUPPORTED_LANGS.includes(paramLang)) {
      return paramLang;
    }
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved && SUPPORTED_LANGS.includes(saved)) {
        return saved;
      }
    } catch (_) {}
    return "en";
  }

  function applyLanguage(lang) {
    const dict = (window.WEDDING_TRANSLATIONS && window.WEDDING_TRANSLATIONS[lang]) ||
      window.WEDDING_TRANSLATIONS.en;

    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const isActive = btn.getAttribute("data-lang") === lang;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });

    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (_) {}
  }

  function initLangSwitcher() {
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const lang = btn.getAttribute("data-lang");
        if (SUPPORTED_LANGS.includes(lang)) {
          applyLanguage(lang);
        }
      });
    });
    applyLanguage(getInitialLang());
  }

  function initMobileMenu() {
    const toggle = document.querySelector(".menu-toggle");
    const navLinks = document.querySelector(".nav-links");
    if (!toggle || !navLinks) return;

    toggle.addEventListener("click", () => {
      const open = navLinks.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  function initCopyButtons() {
    document.querySelectorAll(".copy-btn[data-copy]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const value = btn.getAttribute("data-copy");
        const lang = document.documentElement.lang || "en";
        const dict = window.WEDDING_TRANSLATIONS[lang] || window.WEDDING_TRANSLATIONS.en;

        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(value);
          } else {
            const ta = document.createElement("textarea");
            ta.value = value;
            ta.style.position = "fixed";
            ta.style.opacity = "0";
            document.body.appendChild(ta);
            ta.select();
            document.execCommand("copy");
            document.body.removeChild(ta);
          }
          btn.classList.add("copied");
          btn.textContent = dict.btn_copied || "Copied!";
          setTimeout(() => {
            btn.classList.remove("copied");
            btn.textContent = dict.btn_copy || "Copy";
          }, 1800);
        } catch (_) {}
      });
    });
  }

  function initTabs() {
    const tabButtons = document.querySelectorAll(".tab-btn[data-tab]");
    const tabPanels = document.querySelectorAll(".tab-panel[data-panel]");
    if (!tabButtons.length) return;

    tabButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.getAttribute("data-tab");
        tabButtons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle("active", active);
          b.setAttribute("aria-selected", String(active));
        });
        tabPanels.forEach((panel) => {
          panel.classList.toggle("active", panel.getAttribute("data-panel") === target);
        });
      });
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initLangSwitcher();
    initMobileMenu();
    initCopyButtons();
    initTabs();
  });
})();
