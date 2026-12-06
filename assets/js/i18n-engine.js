/* ==========================================================================
   i18n Engine — Locale Detection, localStorage Persistence & html[lang] Sync
   - Initial order: saved localStorage -> navigator.language -> "kz" fallback
   ========================================================================== */

import { I18N, LOCALE_HTML_LANG } from "./data/i18n.js";

const STORAGE_KEY = "portfolio_lang";
const SUPPORTED_LOCALES = new Set(["kz", "ru", "en"]);
const DEFAULT_LOCALE = "kz";

function readStoredLocale() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved && SUPPORTED_LOCALES.has(saved)) {
      return saved;
    }
  } catch {
    // Ignore storage access restrictions (e.g., strict privacy mode)
  }
  return null;
}

function writeStoredLocale(locale) {
  try {
    window.localStorage.setItem(STORAGE_KEY, locale);
  } catch {
    // Ignore storage write errors
  }
}

function detectBrowserLocale() {
  const candidates = Array.isArray(navigator.languages) && navigator.languages.length > 0
    ? navigator.languages
    : [navigator.language || ""];

  for (const raw of candidates) {
    const code = String(raw || "").toLowerCase().split(/[-_]/)[0];
    if (code === "kk" || code === "kz") {
      return "kz";
    }
    if (code === "ru") {
      return "ru";
    }
    if (code === "en") {
      return "en";
    }
  }

  return DEFAULT_LOCALE;
}

export function resolveInitialLocale() {
  return readStoredLocale() || detectBrowserLocale();
}

export function isSupportedLocale(locale) {
  return SUPPORTED_LOCALES.has(locale);
}

export function applyLocaleMeta(locale, pageType = "portfolio") {
  const safeLocale = isSupportedLocale(locale) ? locale : DEFAULT_LOCALE;
  const htmlLang = LOCALE_HTML_LANG[safeLocale] || "kk";
  const dict = I18N[safeLocale] || I18N[DEFAULT_LOCALE];

  document.documentElement.lang = htmlLang;
  document.title = pageType === "blog" ? dict.meta.blogTitle : dict.meta.portfolioTitle;

  return safeLocale;
}

export function saveLocale(locale) {
  if (isSupportedLocale(locale)) {
    writeStoredLocale(locale);
  }
}

export function getDictionary(locale) {
  return I18N[isSupportedLocale(locale) ? locale : DEFAULT_LOCALE];
}
