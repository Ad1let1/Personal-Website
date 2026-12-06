/* ==========================================================================
   Accessible Blog Reader Modal Controller
   - Enforces lang="en" on post body container (WCAG 3.1.2)
   - Traps keyboard focus, handles Escape/backdrop close, restores trigger focus
   - Pauses Lenis smooth scroll while open
   ========================================================================== */

import { clearNode, createIconSvg, el, trapDialogFocus } from "./security.js";
import { getDictionary } from "./i18n-engine.js";
import { BLOG_POSTS } from "./data/posts.js";

export function createBlogModalController({ onPauseScroll, onResumeScroll } = {}) {
  const backdrop = document.getElementById("blog-modal-backdrop");
  const dialog = document.getElementById("blog-modal-dialog");
  const metaNode = document.getElementById("blog-modal-meta");
  const articleNode = document.getElementById("blog-modal-article");
  const closeBtn = document.getElementById("blog-modal-close");
  const backBtn = document.getElementById("blog-modal-back");

  if (!backdrop || !dialog || !articleNode || !closeBtn || !backBtn) {
    return {
      openPost: () => {},
      close: () => {},
      syncLocale: () => {},
    };
  }

  let currentPostId = null;
  let currentLocale = "kz";
  let lastTrigger = null;
  let isOpen = false;

  function renderPostContent(post, locale) {
    const dict = getDictionary(locale);

    closeBtn.setAttribute("aria-label", dict.blogPage.closeModal);
    clearNode(closeBtn);
    closeBtn.appendChild(createIconSvg("x"));

    backBtn.textContent = dict.blogPage.modalBack;

    if (metaNode) {
      clearNode(metaNode);
      metaNode.append(
        el("span", { text: `${post.date} · ${post.readTime}` }),
        el("span", {
          className: "blog-badge",
          text: post.category === "blog" ? dict.blogPage.typeBlog : dict.blogPage.typeNote,
        })
      );
      if (post.isSample) {
        metaNode.appendChild(
          el("span", {
            className: "blog-badge blog-badge--sample",
            text: dict.blogPage.sampleBadge,
          })
        );
      }
    }

    clearNode(articleNode);
    articleNode.setAttribute("lang", "en");

    articleNode.appendChild(
      el("h2", {
        className: "modal-article-title",
        text: post.title,
        attrs: { id: "blog-modal-title" },
      })
    );

    for (const section of post.sections) {
      if (section.heading) {
        articleNode.appendChild(
          el("h3", { className: "modal-section-heading", text: section.heading })
        );
      }
      for (const paragraph of section.paragraphs) {
        articleNode.appendChild(
          el("p", { className: "modal-paragraph", text: paragraph })
        );
      }
    }
  }

  function handleKeyDown(event) {
    if (!isOpen) return;
    if (event.key === "Escape") {
      event.preventDefault();
      close();
    } else if (event.key === "Tab") {
      trapDialogFocus(dialog, event);
    }
  }

  function openPost(postId, triggerEl = null, locale = currentLocale) {
    const post = BLOG_POSTS.find((item) => item.id === postId);
    if (!post) return;

    currentPostId = post.id;
    currentLocale = locale;
    lastTrigger = triggerEl || document.activeElement;

    renderPostContent(post, currentLocale);

    backdrop.hidden = false;
    isOpen = true;
    document.body.classList.add("modal-open");
    if (onPauseScroll) onPauseScroll();

    document.addEventListener("keydown", handleKeyDown);
    articleNode.scrollTop = 0;
    dialog.scrollTop = 0;
    closeBtn.focus();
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
    if (isOpen && currentPostId) {
      const post = BLOG_POSTS.find((item) => item.id === currentPostId);
      if (post) {
        renderPostContent(post, currentLocale);
      }
    }
  }

  closeBtn.addEventListener("click", close);
  backBtn.addEventListener("click", close);
  backdrop.addEventListener("click", (event) => {
    if (event.target === backdrop) {
      close();
    }
  });

  return {
    openPost,
    close,
    syncLocale,
  };
}
