# Task 3: Software Design & UML Architecture

**Project:** Personal Portfolio Website — Adilet Sergazyuly (KBTU, Information Systems)  
**Aligned Sources:** `docs/implementation_plan.md` (`CL-00`–`CL-02`), `docs/task2_privacy_ethics.md`, `profile-data.md`  
**Date:** 2026-12-06  
**Status:** Design Complete (Pre-Implementation — No HTML/CSS/JS generated yet)

---

## 1. Confirmed Design Baseline

| Parameter | Confirmed Decision |
| :--- | :--- |
| **Visual Direction** | High-contrast **monochrome** editorial/illustrative layout (pure/near-white paper canvas, deep charcoal/black ink, sharp typographic hierarchy, crisp hairline borders, `>= 4.5:1` WCAG AA contrast). |
| **Default Language** | **Kazakh (`KZ`)** fallback with browser locale auto-detection on first visit (`kk` → `kz`, `ru` → `ru`, `en` → `en`, any other → `kz`), persisted in `localStorage`. |
| **Core Content (v1)** | Normalized bio (`"Aspiring CS student interested in AI, ICPC, and Math"`), verified ICPC 2025 NERC wording (`"Overall (Northern Eurasia Finals): 166 of 317 teams"`), 2 real subject-linked projects (*Telco Customer Churn Prediction*, *University Subject Registration System*), and 1–2 clearly labeled sample English technical notes for owner review/editing. |
| **Safe Contact Links** | Public Email (`4d1let0@gmail.com`), GitHub (`Ad1let1`), LinkedIn (`adilet-sergazyuly`), Codeforces (`adl`). Zero phone number, address, grades, or IDs. |
| **Deferred Scope** | **Job Experience** is unrendered in v1 (`SCP-OUT-01`); reserved only as an optional `experience` schema hook (`NFR-07`). |

---

## 2. Sitemap

Single-page editorial static portfolio (`index.html`) with semantic section anchors, an accessible interactive **Blog & Notes Reader Modal**, and validated external links (`target="_blank" rel="noopener noreferrer"`):

```text
Personal Portfolio Website (https://<subdomain>.<infinityfree-domain>/)
├── Header (Sticky Navigation + KZ | RU | EN Switcher + Mobile Drawer Toggle)
├── #about       — Hero & Personal Profile (Name, Role, Bio, Editorial SVG Illustration)
├── #education   — Education (KBTU 2024–2028, Shaltay Smagulov Lyceum 2021–2024) & ICPC Olympiads (2024–2026)
├── #subjects    — Key Subjects (Math, CS Basics, Programming), Spoken Languages & Next-Year AI/ML Focus
├── #projects    — Subject-Linked Projects + Interactive Subject Filter Chips ("All", "Intro to ML", "OOP in Java")
├── #blog        — Blog & Notes (Localized UI Chrome + EN-only Notice in KZ/RU + Category Filter)
│   └── [Modal]  — Accessible Blog/Note Reader Dialog (English-only content, lang="en", Escape/Close focus return)
├── #hobbies     — Hobbies & Future Plans (AI/ML Engineer roadmap + Problem Solving, Languages, Hiking)
├── #contact     — Privacy-Safe Contact Channels
│   ├── mailto:4d1let0@gmail.com
│   ├── https://github.com/Ad1let1
│   ├── https://www.linkedin.com/in/adilet-sergazyuly/
│   └── https://codeforces.com/profile/adl
└── #privacy     — Footer & Trilingual Privacy Notice (Zero PII, Zero Trackers, localStorage language only)
```

---

## 3. Low-Fidelity ASCII Wireframes

### 3.1 Desktop Layout (`1440px`)

```text
+------------------------------------------------------------------------------------------------------+
| [ADILET SERGAZYULY]     About  Education  Subjects  Projects  Blog  Hobbies  Contact   [KZ]|RU|EN    |
+------------------------------------------------------------------------------------------------------+
|                                                                                                      |
|  KBTU · INFORMATION SYSTEMS · 2028                            +-----------------------------------+  |
|  ===================================                          |                                   |  |
|  ADILET                                                       |    [ Monochrome Editorial SVG ]   |  |
|  SERGAZYULY                                                   |    Abstract algorithmic / graph   |  |
|                                                               |    line-art illustration          |  |
|  Future AI/ML Engineer, KBTU 2028.                            |    (aria-hidden="true")           |  |
|  Aspiring CS student interested in AI, ICPC, and Math.        |                                   |  |
|                                                               +-----------------------------------+  |
|  [ View Projects -> ]   [ Read Notes ]                                                               |
+------------------------------------------------------------------------------------------------------+
|  01 / EDUCATION & ICPC OLYMPIADS                                                                     |
|  +-------------------------------------------+  +-------------------------------------------------+  |
|  | EDUCATION                                 |  | ICPC COMPETITIVE PROGRAMMING                    |  |
|  | * KBTU — BSc CS in Information Systems    |  | 2026–27 | KZ Regional: Rank 7/173 (1st Degree)  |  |
|  |   2024–2028 · Almaty, Kazakhstan          |  |         | NERC Finals · Team O(DA^2)            |  |
|  | * Shaltay Smagulov Specialized Lyceum     |  | 2025–26 | KZ Regional: Rank 19 (2nd Degree)     |  |
|  |   2021–2024 · Almaty, Kazakhstan          |  |         | NERC: 20/68 CA · 166/317 Overall      |  |
|  |                                           |  | 2024–25 | KZ Regional: Rank 47 (3rd Degree)     |  |
|  +-------------------------------------------+  +-------------------------------------------------+  |
+------------------------------------------------------------------------------------------------------+
|  02 / KEY SUBJECTS & LANGUAGES                                                                       |
|  +---------------------------+  +---------------------------+  +----------------------------------+  |
|  | MATH                      |  | CS BASICS                 |  | PROGRAMMING                      |  |
|  | - Linear Algebra          |  | - Algorithms & DS         |  | - C++ / Python / Java (OOP)      |  |
|  | - Calculus 1, 2           |  | - Networks / Cybersec     |  | - Intro to Machine Learning      |  |
|  | - Discrete Math           |  | - Architecture / ICT / IS |  | - Web / Backend / PostgreSQL     |  |
|  +---------------------------+  +---------------------------+  +----------------------------------+  |
|  [ Languages: KZ C2 · RU B2 · EN B1 · ZH A1 ]   [ Next Focus: DL · ML · RL · Computer Vision ]       |
+------------------------------------------------------------------------------------------------------+
|  03 / SUBJECT-LINKED PROJECTS                   Filter: [ All ]  [ Intro to ML ]  [ OOP in Java ]    |
|  +-----------------------------------------------+  +---------------------------------------------+  |
|  | [Intro to ML]                                 |  | [OOP in Java]                               |  |
|  | Telco Customer Churn Prediction               |  | University Subject Registration System      |  |
|  | Concise factual summary & methods...          |  | Concise factual summary & OOP design...     |  |
|  +-----------------------------------------------+  +---------------------------------------------+  |
+------------------------------------------------------------------------------------------------------+
|  04 / BLOG & NOTES    (Notice in KZ/RU: "Posts & notes are written in English")  [All] [Blog] [Note] |
|  +-----------------------------------------------+  +---------------------------------------------+  |
|  | [NOTE · SAMPLE]  2026-12-06        lang="en"  |  | [NOTE · SAMPLE]  2026-12-06       lang="en" |  |
|  | Sample Note Title (ICPC / Algorithms)         |  | Sample Note Title (ML Fundamentals)         |  |
|  | Short English excerpt...        [ Read -> ]   |  | Short English excerpt...      [ Read -> ]   |  |
|  +-----------------------------------------------+  +---------------------------------------------+  |
|                                  (Clicking "Read ->" opens centered accessible Modal Dialog)         |
+------------------------------------------------------------------------------------------------------+
|  05 / HOBBIES & FUTURE PLANS                                                                         |
|  +-----------------------------------------------+  +---------------------------------------------+  |
|  | FUTURE PLANS                                  |  | HOBBIES                                     |  |
|  | Become an AI/ML Engineer; deepen DL, ML,      |  | * Solving algorithmic problems              |  |
|  | Reinforcement Learning & Computer Vision.     |  | * Learning languages                        |  |
|  |                                               |  | * Hiking                                    |  |
|  +-----------------------------------------------+  +---------------------------------------------+  |
+------------------------------------------------------------------------------------------------------+
|  06 / CONTACT                                                                                        |
|  [ Email: 4d1let0@gmail.com ]   [ GitHub -> ]   [ LinkedIn -> ]   [ Codeforces -> ]                  |
+------------------------------------------------------------------------------------------------------+
|  PRIVACY NOTICE (Localized KZ / RU / EN): Public academic info only. No address, phone, grades, IDs. |
|  No analytics or tracking cookies (localStorage stores language preference only).   © 2026 Adilet S. |
+------------------------------------------------------------------------------------------------------+
```

### 3.2 Mobile Layout (`375px`)

```text
+-----------------------------------+     +-----------------------------------+
| [ADILET S.]   [KZ|RU|EN]   [===]  | --> | MOBILE DRAWER (Full-height overlay|
+-----------------------------------+     |  focus-trapped, Escape to close)  |
|                                   |     |  [X] Close                        |
| KBTU · INFORMATION SYSTEMS · 2028 |     |  > About                          |
| ADILET SERGAZYULY                 |     |  > Education & ICPC               |
| Future AI/ML Engineer, KBTU 2028. |     |  > Key Subjects                   |
| Aspiring CS student interested    |     |  > Projects                       |
| in AI, ICPC, and Math.            |     |  > Blog & Notes                   |
| [ View Projects -> ]              |     |  > Hobbies & Plans                |
| +-------------------------------+ |     |  > Contact                        |
| | [ Monochrome Editorial SVG ]  | |     +-----------------------------------+
| +-------------------------------+ |
+-----------------------------------+
| 01 / EDUCATION & ICPC             |
| +-------------------------------+ |
| | KBTU (2024–2028)              | |
| | Shaltay Smagulov Lyceum       | |
| +-------------------------------+ |
| | ICPC 2026–27 · O(DA^2) #7/173 | |
| | ICPC 2025–26 · TORNADO++      | |
| | ICPC 2024–25 · KAY            | |
| +-------------------------------+ |
+-----------------------------------+
| 02 / KEY SUBJECTS (Stacked cards) |
| [ Math ] [ CS ] [ Programming ]   |
+-----------------------------------+
| 03 / PROJECTS                     |
| Filter: [All] [Intro ML] [OOP]    |
| +-------------------------------+ |
| | Telco Customer Churn...       | |
| +-------------------------------+ |
| | University Subject Reg...     | |
| +-------------------------------+ |
+-----------------------------------+
| 04 / BLOG & NOTES                 |
| (i) Written in English (KZ/RU)    |
| +-------------------------------+ |
| | [NOTE · SAMPLE]     lang="en" | |
| | Sample Title...    [ Read -> ]| |
| +-------------------------------+ |
+-----------------------------------+
| 05 / HOBBIES & FUTURE PLANS       |
| (Stacked editorial blocks)        |
+-----------------------------------+
| 06 / CONTACT (44x44px+ targets)   |
| [ Email ] [ GitHub ]              |
| [ LinkedIn ] [ Codeforces ]       |
+-----------------------------------+
| PRIVACY NOTICE (KZ / RU / EN)     |
| Zero PII · Zero Trackers          |
+-----------------------------------+
```

---

## 4. Software Architecture Overview

### 4.1 Planned Modular Folder Structure (Iteration 1–2)

```text
personal-website/
├── index.html                  # Semantic HTML5 shell + <meta> CSP fallback
├── .htaccess                   # InfinityFree HTTPS redirect, CSP & security headers, Options -Indexes
├── assets/
│   ├── css/
│   │   ├── tokens.css          # Monochrome palette, typography scale, spacing, contrast tokens
│   │   ├── base.css            # Reset, accessible focus rings, reduced-motion defaults
│   │   └── layout.css          # Responsive editorial grids, nav drawer, cards, Blog reader modal
│   ├── js/
│   │   ├── data/
│   │   │   ├── i18n.js         # KZ / RU / EN UI chrome dictionary & Privacy Statement
│   │   │   ├── profile.js      # KZ / RU / EN portfolio data (ICPC, subjects, projects, hobbies) + future `experience` hook
│   │   │   └── posts.js        # English-only static Blog & Notes entries
│   │   ├── security.js         # URL protocol allowlist (https:/mailto:) & safe DOM helper utilities
│   │   ├── renderer.js         # Pure textContent/createElement DOM renderer (zero innerHTML)
│   │   ├── i18n-engine.js      # Locale detection (auto-detect -> KZ fallback), localStorage, html[lang]
│   │   ├── blog-modal.js       # Accessible English-only post reader (focus trap, Escape, lang="en")
│   │   ├── motion.js           # GSAP + Lenis 60fps controller gated by prefers-reduced-motion
│   │   └── main.js             # App bootstrap, responsive navigation drawer, filters, scroll-spy
│   └── vendor/                 # Optional self-hosted minified GSAP & Lenis builds (or SRI-pinned CDN)
├── docs/                       # SRS, Privacy/Ethics, Design & UML diagrams
├── AGENTS.md                   # Engineering, security & verification rules
└── README.md                   # Local preview, content update & InfinityFree deployment guide
```

### 4.2 Navigation, Trilingual Switching & Static Storage Mechanism

1. **Responsive Navigation & Scroll-Spy:**
   - Desktop renders a sticky monochrome top bar with section anchor links (`#about` through `#contact`) and an inline `KZ | RU | EN` segmented toggle.
   - Mobile (`< 768px`) collapses links into an accessible full-height drawer (`aria-expanded`, `aria-controls`, `Escape` close, focus return, `>= 44x44px` tap targets).
   - An `IntersectionObserver` updates `aria-current="true"` on the active section link without polling scroll offsets.
2. **Client-Side KZ / RU / EN Language Switching:**
   - **Initial Resolution Order:** `localStorage.getItem("portfolio_lang")` → browser `navigator.language` prefix match (`kk` → `kz`, `ru` → `ru`, `en` → `en`) → **default fallback `kz`**.
   - **Zero-Reload Update:** Switching language saves the validated key to `localStorage`, updates `document.documentElement.lang` (`kk`, `ru`, or `en`) and `document.title`, and re-renders every text node via `textContent` in `< 100ms`.
   - **Mixed-Language Blog Handling (WCAG 3.1.2):** Blog & Notes post containers always carry `lang="en"`. When the active site language is `kz` or `ru`, the section header, filter pills, *"Sample Note"* badge, and an explicit *"Posts & notes are written in English"* banner render in Kazakh/Russian while the article title/body stays in English.
3. **Static Data Storage & Future `experience` Extension Point:**
   - All content lives in modular static ES modules under `assets/js/data/` (requiring zero backend, zero database, and zero build tooling to deploy on InfinityFree).
   - `profile.js` documents an optional `experience: []` field that is **not rendered** while empty (`SCP-OUT-01`). When Adilet later adds internships or jobs, enabling the Experience section requires only populating that array and registering one renderer block (`NFR-07`).

---

## 5. UML Diagrams

Editable Mermaid sources live in [`docs/diagrams/sequence_i18n_blog.mmd`](diagrams/sequence_i18n_blog.mmd) and [`docs/diagrams/component_architecture.mmd`](diagrams/component_architecture.mmd).

### 5.1 UML Sequence Diagram — Language Switching & Blog Post Reader

```mermaid
sequenceDiagram
    autonumber
    actor Visitor as Visitor (Desktop / Mobile)
    participant Nav as Header & Language Switcher
    participant I18n as i18n Engine & Storage
    participant Store as browser localStorage
    participant Data as Static Data Modules (KZ/RU/EN + EN Posts)
    participant DOM as Safe DOM Renderer
    participant Modal as Blog Reader Modal
    participant Motion as GSAP + Lenis Motion Layer

    Note over Visitor,Motion: Flow 1 — Trilingual Language Switching (KZ / RU / EN)
    Visitor->>Nav: Click language button (KZ, RU, or EN)
    Nav->>I18n: setLanguage(locale)
    I18n->>I18n: Validate locale in ["kz", "ru", "en"] (fallback: "kz")
    I18n->>Store: Save preferred locale ("portfolio_lang")
    I18n->>DOM: Update html[lang] ("kk" | "ru" | "en") and document.title
    I18n->>Data: Request UI chrome & portfolio content for locale
    Data-->>DOM: Return localized strings & validated links
    DOM->>DOM: Render UI & core sections via textContent / createElement (no innerHTML)
    alt Locale is KZ or RU
        DOM->>DOM: Show localized "Written in English" notice in Blog section
        DOM->>DOM: Preserve lang="en" on English-only Blog & Notes cards
    else Locale is EN
        DOM->>DOM: Hide redundant non-English notice and keep lang="en"
    end
    DOM->>Motion: Refresh ScrollTrigger positions (if reduced-motion is off)
    DOM-->>Visitor: Instant updated view (< 100ms, no page reload)

    Note over Visitor,Motion: Flow 2 — Opening an English-Only Blog / Technical Note
    Visitor->>DOM: Click or press Enter on a Blog / Note card
    DOM->>Modal: openPost(postId)
    Modal->>Data: Lookup post by validated postId
    Data-->>Modal: Return English post metadata & structured paragraphs
    Modal->>DOM: Populate dialog via textContent / createElement with lang="en"
    Modal->>Motion: Pause Lenis smooth scroll (lock background scroll)
    Modal->>Modal: Move keyboard focus to modal dialog & enable Escape handler
    Modal-->>Visitor: Display accessible English-only Blog / Note reader

    Visitor->>Modal: Click Close button, click backdrop, or press Escape
    Modal->>Motion: Resume Lenis smooth scroll
    Modal->>DOM: Close modal & restore focus to triggering card
    Modal-->>Visitor: Return cleanly to previous scroll position
```

### 5.2 UML Component Diagram — Static Architecture & Security Layers

```mermaid
flowchart TD
    subgraph Hosting["<<deployment>> InfinityFree Free HTTPS Subdomain"]
        HTACCESS["<<security>> Apache .htaccess Layer\nHTTPS Redirect, CSP, X-Frame-Options: DENY,\nnosniff, Referrer-Policy, Permissions-Policy,\nOptions -Indexes"]
    end

    subgraph Shell["<<presentation>> Static Presentation Shell"]
        HTML["<<component>> index.html\nSemantic HTML5 Landmarks\n(header, nav, main, section, article, footer)"]
        CSS["<<component>> Monochrome Editorial CSS\nDesign Tokens (>=4.5:1), Fluid Grid (320-1440px),\nReduced-Motion Styles"]
        ASSETS["<<assets>> Visual & Font Assets\nOriginal Inline SVGs, Lucide Icons (ISC/MIT),\nGoogle Fonts cyrillic-ext (SIL OFL 1.1)"]
    end

    subgraph App["<<application>> Client-Side JavaScript Modules"]
        BOOT["<<component>> App Bootstrap & Nav Controller\nResponsive Drawer, Scroll-Spy, Anchor Routing"]
        I18N["<<component>> i18n & Locale Controller\nAuto-Detect + KZ Fallback, localStorage,\nhtml[lang] Sync (kk / ru / en)"]
        RENDER["<<component>> Safe DOM Renderer\ntextContent & createElement Only (0 innerHTML),\nhttps:/mailto: URL Allowlist, rel=noopener noreferrer"]
        BLOG["<<component>> Blog & Notes Modal Controller\nAccessible Dialog, Focus Trap, Escape Close,\nWCAG 3.1.2 lang='en' Container"]
        MOTION["<<component>> Motion Controller\nGSAP Core + ScrollTrigger + Lenis (60fps GPU),\nprefers-reduced-motion Gate"]
    end

    subgraph DataLayer["<<data>> Static Data & Extension Modules"]
        DICT["<<data>> UI Translation Dictionary\nKZ / RU / EN Chrome & Privacy Statement"]
        PROFILE["<<data>> Portfolio Content Module\nIdentity, Education, ICPC, Subjects,\nProjects, Hobbies & Plans (KZ / RU / EN)"]
        POSTS["<<data>> Static Blog & Notes Module\nEnglish-Only Technical Notes & Posts"]
        EXP["<<future extension>> Experience Schema Hook\nDocumented Only — Unrendered in v1"]
    end

    Browser["<<external>> Visitor Browser\n(localStorage + prefers-reduced-motion)"]

    Browser -->|"HTTPS (TLS)"| HTACCESS
    HTACCESS --> HTML
    HTML --> CSS
    HTML --> ASSETS
    HTML --> BOOT

    BOOT --> I18N
    BOOT --> BLOG
    BOOT --> MOTION
    I18N <-->|"Read/Write lang pref"| Browser
    I18N --> DICT
    I18N --> PROFILE
    I18N --> RENDER
    BLOG --> POSTS
    BLOG --> RENDER
    BLOG -->|"Pause/Resume Scroll"| MOTION
    RENDER --> HTML
    Browser -.->|"prefers-reduced-motion"| MOTION
    MOTION -->|"transform / opacity only"| HTML
    EXP -.->|"Deferred (v2+)"| PROFILE
```

---

## 6. Design Decisions & Trade-offs

| Decision ID | Chosen Approach | Alternative Considered | Rationale & Trade-off Analysis |
| :--- | :--- | :--- | :--- |
| `DD-01` | **Static Client-Side Data Modules (`assets/js/data/*.js`)** | Custom PHP/MySQL backend or Headless CMS | **Pros:** \$0 hosting on InfinityFree, zero server maintenance, instant `< 100ms` language switching, and **architectural elimination of SQL Injection and CSRF** (`NFR-05`). **Trade-off:** Updating projects or notes requires editing data files and re-uploading static assets rather than using an online admin form—acceptable for a single-owner student portfolio (`CON-03`, `NFR-07`). |
| `DD-02` | **GSAP Core/ScrollTrigger + Lenis (GPU-Only) with `prefers-reduced-motion` Gate** | Pure CSS transitions & native scroll only | **Pros:** Achieves refined, smooth 60fps editorial scroll choreography and staggered typographic reveals (`FR-10`, `NFR-06`) while automatically bypassing Lenis/GSAP when `prefers-reduced-motion: reduce` is enabled (`NFR-03`). **Trade-off:** Adds ~35–45 KB gzipped JS and requires pausing Lenis when modals open; mitigated by GPU-only `transform`/`opacity` rules and self-hosted/SRI-pinned bundles. |
| `DD-03` | **English-Only Blog & Notes Bodies (`lang="en"`) with Localized KZ/RU/EN UI Chrome** | Machine-translating all Blog/Notes articles into KZ and RU | **Pros:** Preserves authentic technical writing voice (especially for ICPC/ML terminology), eliminates translation distortion/bias (`ETH-04`), lowers authoring friction, and satisfies **WCAG 3.1.2 (Language of Parts)** via `lang="en"` plus a localized KZ/RU notice (`FR-06`). **Trade-off:** Non-English readers cannot read post bodies in KZ/RU, which is clearly communicated upfront rather than hidden. |

---

## 7. Reused Components & Licenses Summary

| Component | Purpose | Source | License | Integration & Security Note |
| :--- | :--- | :--- | :--- | :--- |
| **Lucide Icons** | Monochrome editorial UI icons (arrows, links, menu, close, language) | `https://lucide.dev` | ISC License (MIT portions) | Inlined minimal SVGs only; zero external icon-font requests. |
| **Google Fonts (`cyrillic-ext`)** | High-contrast monochrome editorial font pairing with full Kazakh Cyrillic (`Ә, Ғ, Қ, Ң, Ө, Ұ, Ү, Һ, І`) | `https://fonts.google.com` | SIL Open Font License (OFL) 1.1 | `font-display: swap`; verified Kazakh pangram rendering. |
| **GSAP Core & ScrollTrigger** | 60fps scroll-triggered editorial reveals (`transform`/`opacity` only) | `https://gsap.com` | GSAP Standard "No Charge" License | Free core + ScrollTrigger only; self-hosted or SRI-pinned CDN; bypassed on reduced motion. |
| **Lenis** | Smooth editorial wheel/scroll interpolation | `https://github.com/darkroomengineering/lenis` | MIT License | Self-hosted or SRI-pinned CDN; paused on modal open; disabled on `prefers-reduced-motion: reduce`. |
| **Original Inline SVGs & Site Code** | Custom editorial monochrome illustrations & static app source | Authored in this repository | MIT License (repo `LICENSE`) | 100% owner-authored; zero third-party photos or proprietary logos. |
