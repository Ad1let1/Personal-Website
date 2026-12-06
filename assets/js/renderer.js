/* ==========================================================================
   Safe DOM Renderer (textContent & createElement only)
   ========================================================================== */

import {
  clearNode,
  createIconSvg,
  createKineticText,
  createSafeLink,
  createWavyUnderline,
  el,
} from "./security.js";
import { getDictionary } from "./i18n-engine.js";
import { PROFILE } from "./data/profile.js";
import { BLOG_POSTS } from "./data/posts.js";

function pick(localized, locale) {
  if (localized && typeof localized === "object") {
    return localized[locale] ?? localized.en ?? localized.kz ?? "";
  }
  return String(localized ?? "");
}

function getNavItems(dict, pageType) {
  const prefix = pageType === "blog" ? "index.html" : "";
  return [
    { id: "about", href: `${prefix}#about`, label: dict.nav.about, isBlog: false },
    { id: "education", href: `${prefix}#education`, label: dict.nav.education, isBlog: false },
    { id: "subjects", href: `${prefix}#subjects`, label: dict.nav.subjects, isBlog: false },
    { id: "projects", href: `${prefix}#projects`, label: dict.nav.projects, isBlog: false },
    { id: "hobbies", href: `${prefix}#hobbies`, label: dict.nav.hobbies, isBlog: false },
    { id: "contact", href: `${prefix}#contact`, label: dict.nav.contact, isBlog: false },
    { id: "blog", href: "blog.html", label: dict.nav.blog, isBlog: true },
  ];
}

async function copyTextSafe(text) {
  if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback below if clipboard permission denied
    }
  }
  try {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.className = "sr-only";
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(area);
    return ok;
  } catch {
    return false;
  }
}

export function renderSharedChrome(locale, pageType, onLocaleSelect) {
  const dict = getDictionary(locale);

  setText("skip-link", dict.skipToContent);
  setText("brand-wordmark-label", dict.brandShort);
  setText("drawer-brand-label", dict.brandShort);

  // Corner social icons (GitHub, LinkedIn, Codeforces — magnetic pull enabled)
  const cornerSocials = document.getElementById("corner-socials");
  if (cornerSocials) {
    clearNode(cornerSocials);
    const cornerChannels = PROFILE.contacts.filter((c) => c.id !== "email");
    for (const ch of cornerChannels) {
      const link = createSafeLink(
        ch.href,
        {
          className: "icon-link",
          external: true,
          dataset: {
            magnetic: "true",
            magneticStrength: "0.32",
            magneticMax: "6",
          },
          attrs: { "aria-label": pick(ch.label, locale), title: pick(ch.label, locale) },
        },
        [createIconSvg(ch.icon)]
      );
      cornerSocials.appendChild(link);
    }
  }

  // Primary navigation with kinetic dual-layer roll
  const nav = document.getElementById("primary-nav");
  if (nav) {
    nav.setAttribute("aria-label", dict.nav.mainAria);
  }

  const navList = document.getElementById("nav-list");
  if (navList) {
    clearNode(navList);
    for (const item of getNavItems(dict, pageType)) {
      const linkAttrs = {};
      if (item.isBlog && pageType === "blog") {
        linkAttrs["aria-current"] = "page";
      } else if (!item.isBlog && pageType === "portfolio" && item.id === "about") {
        linkAttrs["aria-current"] = "true";
      }

      const children = [createKineticText(item.label)];
      if (item.isBlog) {
        children.push(createIconSvg("arrow-up-right"));
      }

      const a = createSafeLink(
        item.href,
        {
          className: item.isBlog
            ? "nav-link nav-link--blog kinetic-trigger"
            : "nav-link kinetic-trigger",
          external: false,
          allowRelative: true,
          dataset: { navId: item.id },
          attrs: linkAttrs,
        },
        children
      );

      navList.appendChild(el("li", {}, [a]));
    }
  }

  // Language switcher buttons
  const switcher = document.getElementById("lang-switcher");
  if (switcher) {
    switcher.setAttribute("aria-label", dict.nav.langSwitcherAria);
    clearNode(switcher);
    for (const code of ["kz", "ru", "en"]) {
      const btn = el("button", {
        className: "lang-btn",
        text: code.toUpperCase(),
        attrs: {
          type: "button",
          "aria-pressed": locale === code ? "true" : "false",
          "data-lang": code,
        },
      });
      btn.addEventListener("click", () => onLocaleSelect(code));
      switcher.appendChild(btn);
    }
  }

  // Mobile menu toggle
  const menuToggle = document.getElementById("menu-toggle");
  if (menuToggle) {
    menuToggle.setAttribute("aria-label", dict.nav.mobileOpen);
    clearNode(menuToggle);
    menuToggle.appendChild(createIconSvg("menu"));
  }

  // Mobile drawer contents
  const drawerClose = document.getElementById("drawer-close");
  if (drawerClose) {
    drawerClose.setAttribute("aria-label", dict.nav.mobileClose);
    clearNode(drawerClose);
    drawerClose.appendChild(createIconSvg("x"));
  }

  const drawerNav = document.getElementById("mobile-drawer-nav");
  if (drawerNav) {
    drawerNav.setAttribute("aria-label", dict.nav.mobileNavAria);
  }

  const drawerNavList = document.getElementById("drawer-nav-list");
  if (drawerNavList) {
    clearNode(drawerNavList);
    for (const item of getNavItems(dict, pageType)) {
      const link = createSafeLink(
        item.href,
        {
          className: "drawer-link",
          external: false,
          allowRelative: true,
          dataset: { drawerLink: "true" },
        },
        [el("span", { text: item.label }), createIconSvg("arrow-up-right")]
      );
      drawerNavList.appendChild(el("li", {}, [link]));
    }
  }

  const drawerSocials = document.getElementById("drawer-socials");
  if (drawerSocials) {
    clearNode(drawerSocials);
    for (const ch of PROFILE.contacts) {
      const link = createSafeLink(
        ch.href,
        {
          className: "drawer-social-link",
          external: ch.external,
        },
        [createIconSvg(ch.icon), el("span", { text: pick(ch.label, locale) })]
      );
      drawerSocials.appendChild(link);
    }
  }

  // Compact footer copyright text (Privacy trigger managed by privacy-modal.js)
  setText("footer-copyright", dict.privacy.copyright);
}

export function renderPortfolioPage(locale, { activeSubjectFilter = "all", onSubjectFilter } = {}) {
  const dict = getDictionary(locale);

  // Hero text & kinetic magnetic CTAs
  setText("hero-kicker-text", dict.hero.kicker);
  setText("hero-first-name", pick(PROFILE.identity.firstName, locale));
  setText("hero-last-name", pick(PROFILE.identity.lastName, locale));
  setText("hero-role", pick(PROFILE.identity.role, locale));
  setText("hero-bio", pick(PROFILE.identity.bio, locale));

  const heroCtaProjects = document.getElementById("hero-cta-projects");
  if (heroCtaProjects) {
    clearNode(heroCtaProjects);
    heroCtaProjects.append(
      createKineticText(dict.hero.ctaProjects),
      createIconSvg("arrow-down")
    );
  }

  const heroCtaBlog = document.getElementById("hero-cta-blog");
  if (heroCtaBlog) {
    clearNode(heroCtaBlog);
    heroCtaBlog.append(
      createKineticText(dict.hero.ctaBlog),
      createIconSvg("arrow-up-right")
    );
  }

  const heroHud = document.getElementById("hero-hud");
  if (heroHud) {
    heroHud.setAttribute("aria-label", dict.hero.hudAria);
  }

  setText("hero-svg-label", dict.hero.svgLabel);
  setText("hero-svg-index", dict.hero.svgIndex);
  setText("hero-meta-location", dict.hero.metaLocation);
  setText("hud-almaty-tz", dict.hero.metaTimeZone);
  setText("hud-scroll-label", dict.hero.metaScrollLabel);
  setText("hero-meta-focus", dict.hero.metaFocus);

  const scrollCue = document.getElementById("hero-scroll-cue");
  if (scrollCue) {
    clearNode(scrollCue);
    scrollCue.append(
      el("span", { text: dict.hero.scrollCue }),
      createIconSvg("arrow-down")
    );
  }

  // Section 01 — Education & ICPC (3 curated entries with floating hover previews)
  setText("edu-index", dict.sections.education.index);
  setText("edu-title", dict.sections.education.title);
  setText("edu-subtitle", dict.sections.education.subtitle);
  setText("edu-subheading", dict.sections.education.eduSubheading);
  setText("icpc-subheading", dict.sections.education.icpcSubheading);

  const eduList = document.getElementById("education-list");
  if (eduList) {
    clearNode(eduList);
    for (const entry of PROFILE.education) {
      const row = el("article", { className: "editorial-row reveal-row" }, [
        el("div", { className: "row-meta" }, [
          el("div", { text: entry.period }),
          el("div", { text: pick(entry.location, locale) }),
        ]),
        el("div", { className: "row-main" }, [
          el("h4", { className: "row-title", text: pick(entry.institution, locale) }),
          el("p", { className: "row-detail", text: pick(entry.program, locale) }),
        ]),
      ]);
      eduList.appendChild(row);
    }
  }

  const icpcList = document.getElementById("icpc-list");
  if (icpcList) {
    clearNode(icpcList);
    for (const item of PROFILE.icpc) {
      const row = el(
        "article",
        {
          className: "editorial-row reveal-row",
          attrs: { "data-preview-id": item.id },
        },
        [
          el("div", { className: "row-meta" }, [
            el("div", { text: item.season }),
            el("div", { text: `${dict.sections.education.teamLabel}: ${item.team}` }),
          ]),
          el("div", { className: "row-main" }, [
            el("h4", { className: "row-title", text: pick(item.contest, locale) }),
            el("p", { className: "row-highlight", text: pick(item.result, locale) }),
          ]),
        ]
      );
      icpcList.appendChild(row);
    }
  }

  // Section 02 — Key Subjects & Languages
  setText("subjects-index", dict.sections.subjects.index);
  setText("subjects-title", dict.sections.subjects.title);
  setText("subjects-subtitle", dict.sections.subjects.subtitle);
  setText("languages-heading", dict.sections.subjects.languagesHeading);
  setText("next-focus-heading", dict.sections.subjects.nextFocusHeading);

  const subjectsGrid = document.getElementById("subjects-grid");
  if (subjectsGrid) {
    clearNode(subjectsGrid);
    for (const cat of PROFILE.subjectCategories) {
      const items = pick(cat.items, locale);
      const list = el(
        "ul",
        { className: "subject-items" },
        items.map((name) => el("li", { className: "subject-item", text: name }))
      );
      const col = el("div", { className: "subject-col reveal-row" }, [
        el("h3", { className: "subject-col-title", text: pick(cat.title, locale) }),
        list,
      ]);
      subjectsGrid.appendChild(col);
    }
  }

  const languagesList = document.getElementById("languages-list");
  if (languagesList) {
    clearNode(languagesList);
    for (const langItem of PROFILE.languages) {
      languagesList.appendChild(
        el("li", {
          className: "spec-item",
          text: `${pick(langItem.name, locale)} — ${langItem.level}`,
        })
      );
    }
  }

  const nextFocusList = document.getElementById("next-focus-list");
  if (nextFocusList) {
    clearNode(nextFocusList);
    for (const topic of pick(PROFILE.nextYearFocus, locale)) {
      nextFocusList.appendChild(el("li", { className: "spec-item", text: topic }));
    }
  }

  // Section 03 — Subject-Linked Projects (Nocturnal Chapter + Hover Previews)
  setText("projects-index", dict.sections.projects.index);
  setText("projects-title", dict.sections.projects.title);
  setText("projects-subtitle", dict.sections.projects.subtitle);
  setText("projects-note", dict.sections.projects.statusNote);

  const filterBar = document.getElementById("project-filter-bar");
  if (filterBar) {
    clearNode(filterBar);
    filterBar.appendChild(
      el("span", { className: "filter-label", text: dict.sections.projects.filterLabel })
    );

    const filterOptions = [
      { id: "all", label: dict.sections.projects.filterAll },
      ...PROFILE.projects.map((p) => ({
        id: p.subjectId,
        label: pick(p.subjectLabel, locale),
      })),
    ];

    for (const opt of filterOptions) {
      const btn = el("button", {
        className: "filter-btn",
        text: opt.label,
        attrs: {
          type: "button",
          "aria-pressed": activeSubjectFilter === opt.id ? "true" : "false",
          "data-subject-filter": opt.id,
        },
      });
      if (onSubjectFilter) {
        btn.addEventListener("click", () => onSubjectFilter(opt.id));
      }
      filterBar.appendChild(btn);
    }
  }

  const projectsList = document.getElementById("projects-list");
  if (projectsList) {
    clearNode(projectsList);
    const visibleProjects =
      activeSubjectFilter === "all"
        ? PROFILE.projects
        : PROFILE.projects.filter((p) => p.subjectId === activeSubjectFilter);

    for (const proj of visibleProjects) {
      const titleChildren = [
        el("h3", { className: "row-title", text: pick(proj.title, locale) }),
      ];

      if (proj.url) {
        titleChildren.push(
          createSafeLink(
            proj.url,
            {
              className: "icon-link",
              external: true,
              attrs: { "aria-label": pick(proj.title, locale) },
            },
            [createIconSvg("arrow-up-right")]
          )
        );
      } else {
        titleChildren.push(
          createIconSvg("arrow-up-right", { className: "project-arrow-indicator" })
        );
      }

      const row = el(
        "article",
        {
          className: "project-row reveal-row",
          attrs: {
            "data-preview-id": proj.id,
          },
        },
        [
          el("div", { className: "row-meta" }, [
            el("span", {
              className: "project-subject-tag",
              text: pick(proj.subjectLabel, locale),
            }),
            el("span", {
              className: "project-status",
              text: pick(proj.status, locale),
            }),
          ]),
          el("div", { className: "row-main" }, [
            el("div", { className: "project-title-row" }, titleChildren),
            el("p", { className: "row-detail", text: pick(proj.summary, locale) }),
            el(
              "ul",
              { className: "project-tools" },
              proj.tools.map((tool) => el("li", { text: `# ${tool}` }))
            ),
          ]),
        ]
      );
      projectsList.appendChild(row);
    }
  }

  // Section 04 — Future Plans & Left-Aligned Hobbies (with Hover Previews)
  setText("hobbies-index", dict.sections.hobbies.index);
  setText("hobbies-title", dict.sections.hobbies.title);
  setText("hobbies-subtitle", dict.sections.hobbies.subtitle);
  setText("plans-heading", dict.sections.hobbies.plansHeading);
  setText("hobbies-heading", dict.sections.hobbies.hobbiesHeading);
  setText("plans-goal", pick(PROFILE.futurePlans.goal, locale));
  setText("plans-desc", pick(PROFILE.futurePlans.description, locale));

  const hobbiesList = document.getElementById("hobbies-list");
  if (hobbiesList) {
    clearNode(hobbiesList);
    for (const hobby of PROFILE.hobbies) {
      hobbiesList.appendChild(
        el(
          "li",
          {
            className: "hobby-item reveal-row",
            attrs: { "data-preview-id": hobby.id },
          },
          [
            el("span", { className: "hobby-bullet", text: "•", attrs: { "aria-hidden": "true" } }),
            el("span", { className: "hobby-text", text: pick(hobby.label, locale) }),
          ]
        )
      );
    }
  }

  // Section 05 — Single-Line Contact Directory + One-Click Copy on Email
  setText("contact-index", dict.sections.contact.index);
  setText("contact-title", dict.sections.contact.title);
  setText("contact-subtitle", dict.sections.contact.subtitle);

  const contactList = document.getElementById("contact-list");
  if (contactList) {
    clearNode(contactList);
    for (const ch of PROFILE.contacts) {
      const valueWrap = el("span", { className: "contact-value-wrap" }, [
        el("span", { className: "contact-value", text: ch.display }),
        createWavyUnderline(),
      ]);

      if (ch.id === "email" && ch.copyValue) {
        const mailLink = createSafeLink(
          ch.href,
          {
            className: "contact-main-link",
            external: false,
          },
          [
            el("span", { className: "contact-channel", text: pick(ch.label, locale) }),
            valueWrap,
          ]
        );

        const copyLabel = el("span", { text: dict.sections.contact.copyBtn });
        const copyIconWrap = el("span", { attrs: { "aria-hidden": "true" } }, [
          createIconSvg("copy"),
        ]);

        const copyBtn = el(
          "button",
          {
            className: "copy-email-btn",
            attrs: {
              type: "button",
              "data-copy-email": ch.copyValue,
            },
          },
          [copyIconWrap, copyLabel]
        );

        const copyStatus = el("span", {
          className: "sr-only",
          attrs: { role: "status", "aria-live": "polite" },
        });

        let resetTimer = null;
        copyBtn.addEventListener("click", async () => {
          const ok = await copyTextSafe(ch.copyValue);
          if (!ok) return;
          copyBtn.classList.add("is-copied");
          clearNode(copyIconWrap);
          copyIconWrap.appendChild(createIconSvg("check"));
          copyLabel.textContent = dict.sections.contact.copiedBtn;
          copyStatus.textContent = `${dict.sections.contact.copiedBtn}: ${ch.copyValue}`;

          if (resetTimer) window.clearTimeout(resetTimer);
          resetTimer = window.setTimeout(() => {
            copyBtn.classList.remove("is-copied");
            clearNode(copyIconWrap);
            copyIconWrap.appendChild(createIconSvg("copy"));
            copyLabel.textContent = dict.sections.contact.copyBtn;
            copyStatus.textContent = "";
          }, 2000);
        });

        const row = el("div", { className: "contact-row contact-row--email reveal-row" }, [
          mailLink,
          el("div", { className: "contact-actions" }, [copyBtn, copyStatus]),
        ]);
        contactList.appendChild(row);
        continue;
      }

      const link = createSafeLink(
        ch.href,
        {
          className: "contact-row reveal-row",
          external: ch.external,
        },
        [
          el("div", { className: "contact-row-left" }, [
            el("span", { className: "contact-channel", text: pick(ch.label, locale) }),
            valueWrap,
          ]),
          createIconSvg("arrow-up-right", { className: "contact-arrow" }),
        ]
      );
      contactList.appendChild(link);
    }
  }
}

export function renderBlogPage(
  locale,
  { activeCategory = "all", onCategoryChange, onOpenPost } = {}
) {
  const dict = getDictionary(locale);

  const backLink = document.getElementById("back-to-portfolio");
  if (backLink) {
    clearNode(backLink);
    backLink.append(
      createIconSvg("arrow-left"),
      el("span", { text: dict.blogPage.backToPortfolio }),
      createWavyUnderline()
    );
  }

  setText("blog-kicker", dict.blogPage.kicker);
  setText("blog-title", dict.blogPage.title);
  setText("blog-subtitle", dict.blogPage.subtitle);

  const noticeBanner = document.getElementById("blog-en-notice");
  if (noticeBanner) {
    if (locale === "en") {
      noticeBanner.hidden = true;
      clearNode(noticeBanner);
    } else {
      noticeBanner.hidden = false;
      clearNode(noticeBanner);
      noticeBanner.append(createIconSvg("info"), el("p", { text: dict.blogPage.enNotice }));
    }
  }

  const filterBar = document.getElementById("blog-filter-bar");
  if (filterBar) {
    clearNode(filterBar);
    filterBar.appendChild(
      el("span", { className: "filter-label", text: dict.blogPage.filterLabel })
    );

    const categories = [
      { id: "all", label: dict.blogPage.filterAll },
      { id: "note", label: dict.blogPage.filterNote },
      { id: "blog", label: dict.blogPage.filterBlog },
    ];

    for (const cat of categories) {
      const btn = el("button", {
        className: "filter-btn",
        text: cat.label,
        attrs: {
          type: "button",
          "aria-pressed": activeCategory === cat.id ? "true" : "false",
        },
      });
      if (onCategoryChange) {
        btn.addEventListener("click", () => onCategoryChange(cat.id));
      }
      filterBar.appendChild(btn);
    }
  }

  const blogList = document.getElementById("blog-list");
  if (blogList) {
    clearNode(blogList);
    const filtered =
      activeCategory === "all"
        ? BLOG_POSTS
        : BLOG_POSTS.filter((post) => post.category === activeCategory);

    if (filtered.length === 0) {
      blogList.appendChild(
        el("p", { className: "row-detail", text: dict.blogPage.emptyState })
      );
      return;
    }

    for (const post of filtered) {
      const badges = [
        el("span", {
          className: "blog-badge",
          text: post.category === "blog" ? dict.blogPage.typeBlog : dict.blogPage.typeNote,
        }),
      ];

      if (post.isSample) {
        badges.push(
          el("span", {
            className: "blog-badge blog-badge--sample",
            text: dict.blogPage.sampleBadge,
          })
        );
      }

      const readBtn = el(
        "button",
        {
          className: "read-post-btn kinetic-trigger",
          dataset: {
            magnetic: "true",
            magneticStrength: "0.22",
            magneticMax: "6",
          },
          attrs: {
            type: "button",
            "data-post-id": post.id,
          },
        },
        [createKineticText(dict.blogPage.readButton), createIconSvg("arrow-up-right")]
      );

      if (onOpenPost) {
        readBtn.addEventListener("click", () => onOpenPost(post.id, readBtn));
      }

      const row = el(
        "article",
        {
          className: "blog-row reveal-row",
        },
        [
          el("div", { className: "blog-meta-col" }, [
            el("div", { text: `${post.date} · ${post.readTime}` }),
            el("div", { className: "blog-badge-row" }, badges),
          ]),
          el("div", { className: "row-main", attrs: { lang: "en" } }, [
            el("h2", { className: "blog-post-title", text: post.title }),
            el("p", { className: "blog-post-excerpt", text: post.excerpt }),
            el("div", { className: "blog-post-footer" }, [
              el(
                "ul",
                { className: "blog-tags" },
                post.tags.map((tag) => el("li", { text: `# ${tag}` }))
              ),
              readBtn,
            ]),
          ]),
        ]
      );

      blogList.appendChild(row);
    }
  }
}

function setText(id, value) {
  const node = document.getElementById(id);
  if (node) {
    node.textContent = value;
  }
}
