/* ==========================================================================
   Accessible Privacy Notice Modal Controller (FR-09 / AC-15)
   - Triggered from compact footer copyright bar on index.html & blog.html
   - Localized KZ / RU / EN statement, Escape/backdrop close, focus restore
   ========================================================================== */

import { clearNode, createIconSvg } from "./security.js";
import { getDictionary } from "./i18n-engine.js";

export function createPrivacyModalController({ onPauseScroll, onResumeScroll } = {}) {
  const triggerBtn = document.getElementById("privacy-trigger");
  const backdrop = document.getElementById("privacy-modal-backdrop");
  const dialog = document.getElementById("privacy-modal-dialog");
  const titleEl = document.getElementById("privacy-modal-title");
  const textEl = document.getElementById("privacy-modal-text");
  const closeIconBtn = document.getElementById("privacy-modal-close");
  const doneBtn = document.getElementById("privacy-modal-done");

  if (!triggerBtn || !backdrop || !dialog || !titleEl || !textEl || !closeIconBtn || !doneBtn) {
    return {
      open: () => {},
      close: () => {},
      syncLocale: () => {},
    };
  }

  let isOpen = false;
  let currentLocale = "kz";
  let lastTrigger = null;

  function renderCopy(locale) {
    const dict = getDictionary(locale);
    triggerBtn.textContent = dict.privacy.trigger;
    titleEl.textContent = dict.privacy.heading;
    textEl.textContent = dict.privacy.text;
    doneBtn.textContent = dict.privacy.closeBtn;

    closeIconBtn.setAttribute("aria-label", dict.privacy.closeBtn);
    clearNode(closeIconBtn);
    closeIconBtn.appendChild(createIconSvg("x"));
  }

  function trapFocus(event) {
    if (!isOpen || event.key !== "Tab") return;
    const focusables = dialog.querySelectorAll(
      'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
    );
    if (focusables.length === 0) return;

    const first = focusables[0];
    const last = focusables[focusables.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  function handleKeyDown(event) {
    if (!isOpen) return;
    if (event.key === "Escape") {
      event.preventDefault();
      close();
    } else if (event.key === "Tab") {
      trapFocus(event);
    }
  }

  function open() {
    if (isOpen) return;
    lastTrigger = document.activeElement || triggerBtn;
    renderCopy(currentLocale);
    backdrop.hidden = false;
    isOpen = true;
    document.body.classList.add("modal-open");
    if (onPauseScroll) onPauseScroll();
    document.addEventListener("keydown", handleKeyDown);
    closeIconBtn.focus();
  }

  function close() {
    if (!isOpen) return;
    isOpen = false;
    backdrop.hidden = true;
    document.body.classList.remove("modal-open");
    document.removeEventListener("keydown", handleKeyDown);
    if (onResumeScroll) onResumeScroll();
    if (lastTrigger && typeof lastTrigger.focus === "function") {
      lastTrigger.focus();
    }
  }

  function syncLocale(locale) {
    currentLocale = locale;
    renderCopy(locale);
  }

  triggerBtn.addEventListener("click", open);
  closeIconBtn.addEventListener("click", close);
  doneBtn.addEventListener("click", close);
  backdrop.addEventListener("click", (event) => {
    if (event.target === backdrop) {
      close();
    }
  });

  return {
    open,
    close,
    syncLocale,
  };
}
