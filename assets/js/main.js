/* ==========================================================================
   Application Bootstrap — Portfolio (index.html) & Blog (blog.html)
   ========================================================================== */

import {
  applyLocaleMeta,
  resolveInitialLocale,
  saveLocale,
} from "./i18n-engine.js";
import {
  renderBlogPage,
  renderPortfolioPage,
  renderSharedChrome,
} from "./renderer.js";
import { createBlogModalController } from "./blog-modal.js";
import { createPrivacyModalController } from "./privacy-modal.js";
import { createMotionController } from "./motion.js";
import { createInteractionController } from "./interactions.js";
import { createAmbientCanvasController } from "./ambient-canvas.js";
import { createHoverPreviewController } from "./hover-preview.js";
import { trapDialogFocus } from "./security.js";

const GOOGLE_FONTS_HREF =
  "https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&family=Manrope:wght@400;500;600;700&family=Noto+Serif:ital,wght@0,400;0,500;0,600;1,400&display=swap";

function loadWebFontsNonBlocking() {
  if (document.querySelector('link[data-webfonts="true"]')) return;
  const link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = GOOGLE_FONTS_HREF;
  link.dataset.webfonts = "true";
  document.head.appendChild(link);
}

function bootstrap() {
  const pageType = document.body.dataset.page === "blog" ? "blog" : "portfolio";
  let currentLocale = resolveInitialLocale();
  let activeSubjectFilter = "all";
  let activeBlogCategory = "all";

  const ambientCanvas = createAmbientCanvasController();
  const motion = createMotionController({
    onAtmosphereChange: (darkMix) => ambientCanvas.setAtmosphere(darkMix),
  });
  const interactions = createInteractionController();
  const hoverPreview = createHoverPreviewController();

  const blogModal = createBlogModalController({
    onPauseScroll: () => motion.pause(),
    onResumeScroll: () => motion.resume(),
  });

  const privacyModal = createPrivacyModalController({
    onPauseScroll: () => motion.pause(),
    onResumeScroll: () => motion.resume(),
  });

  // Mobile Navigation Drawer State
  const menuToggle = document.getElementById("menu-toggle");
  const drawer = document.getElementById("mobile-drawer");
  const drawerClose = document.getElementById("drawer-close");
  let drawerOpen = false;

  function openDrawer() {
    if (!drawer || drawerOpen) return;
    drawerOpen = true;
    drawer.hidden = false;
    requestAnimationFrame(() => drawer.classList.add("is-open"));
    if (menuToggle) menuToggle.setAttribute("aria-expanded", "true");
    document.body.classList.add("drawer-open");
    motion.pause();
    if (drawerClose) drawerClose.focus();
  }

  function closeDrawer({ restoreFocus = true } = {}) {
    if (!drawer || !drawerOpen) return;
    drawerOpen = false;
    drawer.classList.remove("is-open");
    drawer.hidden = true;
    if (menuToggle) menuToggle.setAttribute("aria-expanded", "false");
    document.body.classList.remove("drawer-open");
    motion.resume();
    if (restoreFocus && menuToggle) {
      menuToggle.focus();
    }
  }

  if (menuToggle) {
    menuToggle.addEventListener("click", () => {
      if (drawerOpen) {
        closeDrawer();
      } else {
        openDrawer();
      }
    });
  }

  if (drawerClose) {
    drawerClose.addEventListener("click", () => closeDrawer());
  }

  document.addEventListener("keydown", (event) => {
    if (!drawerOpen) return;
    if (event.key === "Escape") {
      event.preventDefault();
      closeDrawer();
    } else if (event.key === "Tab") {
      trapDialogFocus(drawer, event);
    }
  });

  function wireAnchorNavigation() {
    const anchorLinks = document.querySelectorAll(
      '.nav-link[href^="#"], .drawer-link[href^="#"], .scroll-cue[href^="#"], a.btn[href^="#"]'
    );
    for (const link of anchorLinks) {
      if (link.dataset.anchorBound === "true") continue;
      link.dataset.anchorBound = "true";

      link.addEventListener("click", (event) => {
        const href = link.getAttribute("href");
        if (!href || !href.startsWith("#")) return;
        const target = document.querySelector(href);
        if (!target) return;

        event.preventDefault();
        if (drawerOpen) {
          closeDrawer({ restoreFocus: false });
        }
        motion.scrollToTarget(target);
      });
    }

    const drawerPageLinks = document.querySelectorAll(
      '.drawer-link[href^="index.html"], .drawer-link[href="blog.html"]'
    );
    for (const link of drawerPageLinks) {
      if (link.dataset.drawerCloseBound === "true") continue;
      link.dataset.drawerCloseBound = "true";
      link.addEventListener("click", () => closeDrawer({ restoreFocus: false }));
    }
  }

  // Active Section Scroll-Spy on Portfolio Page
  let scrollSpyObserver = null;
  let bottomSpyBound = false;

  function setActiveNavSection(activeId) {
    const navLinks = document.querySelectorAll("#nav-list .nav-link[data-nav-id]");
    for (const link of navLinks) {
      if (link.dataset.navId === "blog") continue;
      if (link.dataset.navId === activeId) {
        link.setAttribute("aria-current", "true");
      } else {
        link.removeAttribute("aria-current");
      }
    }
  }

  function initScrollSpy() {
    if (pageType !== "portfolio" || !("IntersectionObserver" in window)) return;
    if (scrollSpyObserver) scrollSpyObserver.disconnect();

    const sections = document.querySelectorAll("main section[id]");
    scrollSpyObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          setActiveNavSection(entry.target.id);
        }
      },
      {
        rootMargin: "-28% 0px -55% 0px",
        threshold: 0,
      }
    );

    for (const section of sections) {
      scrollSpyObserver.observe(section);
    }

    if (!bottomSpyBound) {
      let bottomSpyRaf = false;
      window.addEventListener(
        "scroll",
        () => {
          if (bottomSpyRaf) return;
          bottomSpyRaf = true;
          requestAnimationFrame(() => {
            const nearBottom =
              window.scrollY + window.innerHeight >=
              document.documentElement.scrollHeight - 40;
            if (nearBottom) {
              setActiveNavSection("contact");
            }
            bottomSpyRaf = false;
          });
        },
        { passive: true }
      );
      bottomSpyBound = true;
    }
  }

  function renderAll({ isInitial = false } = {}) {
    currentLocale = applyLocaleMeta(currentLocale, pageType);
    renderSharedChrome(currentLocale, pageType, handleLocaleChange);
    privacyModal.syncLocale(currentLocale);
    hoverPreview.syncLocale(currentLocale);

    if (pageType === "portfolio") {
      renderPortfolioPage(currentLocale, {
        activeSubjectFilter,
        onSubjectFilter: (subjectId) => {
          activeSubjectFilter = subjectId;
          hoverPreview.hide();
          renderAll();
        },
      });
      initScrollSpy();
    } else {
      renderBlogPage(currentLocale, {
        activeCategory: activeBlogCategory,
        onCategoryChange: (catId) => {
          activeBlogCategory = catId;
          renderAll();
        },
        onOpenPost: (postId, trigger) => {
          blogModal.openPost(postId, trigger, currentLocale);
        },
      });
      blogModal.syncLocale(currentLocale);
    }

    wireAnchorNavigation();

    if (isInitial) {
      ambientCanvas.init();
      motion.init();
      interactions.init();
      if (pageType === "portfolio") {
        hoverPreview.init();
      }
    } else {
      motion.refreshAfterRerender();
      interactions.refresh();
    }
  }

  function handleLocaleChange(nextLocale) {
    if (nextLocale === currentLocale) return;
    currentLocale = nextLocale;
    saveLocale(nextLocale);
    renderAll();
  }

  renderAll({ isInitial: true });
  loadWebFontsNonBlocking();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", bootstrap);
} else {
  bootstrap();
}
