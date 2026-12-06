# AGENTS.md — Engineering & AI Agent Guidelines

This repository contains the personal portfolio website for **Adilet Sergazyuly** (Kazakh-British Technical University — **KBTU**, BSc Computer Science in Information Systems, 2024–2028). Follow these rules strictly during Iteration 1, Iteration 2, and all future edits.

---

## 1. Project Scope & Confirmed Product Decisions

- **Architecture:** 100% static client-side website hosted on **InfinityFree** free HTTPS subdomain (no custom backend, no database, no login/auth, \$0 budget).
- **Visual Direction:** Clean, high-contrast **monochrome** editorial/illustrative layout (`>= 4.5:1` WCAG 2.1 AA contrast, fluid `320px`–`1440px+` layout, zero horizontal overflow).
- **Trilingual Support (`KZ` / `RU` / `EN`):**
  - Default initial language: **auto-detect `navigator.language`** (`kk` → `kz`, `ru` → `ru`, `en` → `en`) with **`kz` (Kazakh) fallback** when no `localStorage` preference (`portfolio_lang`) is saved.
  - 100% of UI chrome, navigation, privacy notice, and core portfolio sections must translate instantly (`< 100ms`) without reload, updating `document.documentElement.lang` (`kk`, `ru`, `en`) and `document.title`.
  - **Blog & Notes** post bodies remain **English-only** (`lang="en"` on post containers per WCAG 3.1.2), with localized KZ/RU/EN UI chrome and an explicit localized *"Posts & notes are written in English"* notice in `kz`/`ru` modes.
- **Confirmed Content Rules:**
  - Single source of truth: `profile-data.md`.
  - Normalized bio: `"Aspiring CS student interested in AI, ICPC, and Math"`.
  - ICPC 2025 NERC phrasing: `"Overall (Northern Eurasia Finals): 166 of 317 teams"`.
  - Projects (v1): Strictly the 2 real projects (*Telco Customer Churn Prediction* linked to *Intro to ML*; *University Subject Registration System* linked to *OOP in Java*). **Never invent extra projects.**
  - Starter Blog & Notes (v1): 1–2 short English technical notes **clearly labeled as Sample Notes** (e.g., ICPC/Algorithms, ML Fundamentals) for owner review and editing.
  - **Job Experience:** Deferred (`SCP-OUT-01`). **Do NOT render** an empty Job Experience section in v1; only maintain an optional empty `experience: []` hook in the data schema.
  - Safe Contact Channels: `mailto:4d1let0@gmail.com`, `https://github.com/Ad1let1`, `https://www.linkedin.com/in/adilet-sergazyuly/`, `https://codeforces.com/profile/adl`.

---

## 2. Target Repository Structure

```text
.
├── index.html                  # Semantic HTML5 shell + <meta> CSP fallback
├── .htaccess                   # InfinityFree HTTPS redirect & HTTP security headers
├── assets/
│   ├── css/                    # tokens.css, base.css, layout.css
│   ├── js/
│   │   ├── data/               # i18n.js (KZ/RU/EN), profile.js (KZ/RU/EN), posts.js (EN-only)
│   │   ├── security.js         # URL allowlist & safe DOM node helpers
│   │   ├── renderer.js         # Safe DOM rendering (textContent / createElement only)
│   │   ├── i18n-engine.js      # Locale detection, localStorage, html[lang] sync
│   │   ├── blog-modal.js       # Accessible English-only post reader dialog
│   │   ├── motion.js           # GSAP + Lenis 60fps controller + reduced-motion gate
│   │   └── main.js             # Bootstrap, mobile nav drawer, filters, scroll-spy
│   └── vendor/                 # Optional self-hosted minified GSAP & Lenis builds
├── docs/
│   ├── implementation_plan.md  # SRS, FR-01..FR-10, NFR-01..NFR-07, US-01..US-06, Backlog
│   ├── task2_privacy_ethics.md # Content/media ledger, PII classification, Privacy Statement
│   ├── task3_design.md         # Sitemap, wireframes, architecture, decisions
│   └── diagrams/               # sequence_i18n_blog.mmd, component_architecture.mmd
├── profile-data.md             # Owner factual source data
├── AGENTS.md                   # This file
└── README.md                   # Local preview, content updates & InfinityFree deployment
```

---

## 3. Mandatory Coding, Security & Ethical Conventions

### 3.1 Security & Anti-Attack Rules (`NFR-05`)
- **Zero XSS Sinks:** NEVER use `innerHTML`, `outerHTML`, `insertAdjacentHTML`, `document.write`, `eval`, `new Function`, or inline HTML event handlers (`onclick="..."`, `onload="..."`). Build all dynamic content via `document.createElement` and `textContent`.
- **Strict URL Allowlist:** Validate every external URL rendered from data files before assigning `href`: permit ONLY `https:` and `mailto:` schemes (block `javascript:`, `data:`, `http:`).
- **Safe External Links:** Every `target="_blank"` link MUST include `rel="noopener noreferrer"`.
- **SQLi & CSRF Prevention:** Keep the site 100% static (zero SQL databases, zero server-side query/form endpoints, zero auth cookies).
- **InfinityFree `.htaccess` Hardening:** Enforce HTTP-to-HTTPS redirect, `Content-Security-Policy`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, `Options -Indexes`, and block access to dotfiles (`.git`, `.htaccess`). Pair with a `<meta http-equiv="Content-Security-Policy">` fallback in `index.html`.
- **Supply Chain Integrity:** Self-host verified minified GSAP/Lenis bundles under `assets/vendor/` or pin exact CDN URLs with Subresource Integrity (`integrity="..." crossorigin="anonymous"`).

### 3.2 Privacy & Factual Integrity Rules (`NFR-04`, `Task 2`)
- **Zero Prohibited PII:** NEVER include home/street address, phone number, GPA/course grades, transcripts, IIN, passport/student ID numbers, scanned diplomas, or hosting/GitHub credentials anywhere in code, data, or commits.
- **Third-Party Respect:** Mention only public ICPC team names (`O(DA^2)`, `TORNADO++`, `KAY`). Never include teammates' names, photos, or private contacts without written consent. Never copy proprietary KBTU/ICPC logos.
- **No Fabricated Facts:** Never invent projects, job experience, awards, or metrics beyond `profile-data.md`.

### 3.3 Accessibility, Typography & Motion Rules (`NFR-01`, `NFR-03`, `NFR-06`)
- **Kazakh Unicode Verification:** Fonts MUST include `cyrillic-ext` coverage for `Ә, Ғ, Қ, Ң, Ө, Ұ, Ү, Һ, І`.
- **WCAG 2.1 Level AA:** Maintain `>= 4.5:1` text contrast (`>= 3:1` UI/large text), semantic HTML5 landmarks, visible keyboard focus indicators, `>= 44x44px` mobile touch targets, `aria-hidden="true"` on purely decorative SVGs, and `lang="en"` on Blog/Notes post containers.
- **60fps GPU-Only Motion:** Animate ONLY `transform` and `opacity` with GSAP + Lenis (`<= 16.67ms` frame budget). Pause Lenis when the Blog reader modal or mobile menu drawer is open.
- **Mandatory Reduced-Motion Gate:** When `window.matchMedia("(prefers-reduced-motion: reduce)").matches` is true, do NOT initialize Lenis smooth scrolling and render all GSAP-targeted elements immediately at full opacity with zero translation motion.

---

## 4. Local Preview & Verification Commands

Run all checks from the repository root before marking an iteration complete:

```bash
# 1. Local static preview server (zero dependencies)
python3 -m http.server 8000
# Open http://localhost:8000 in Chrome

# 2. Security static scan — MUST return zero matches in assets/js and index.html
grep -rnE "innerHTML|outerHTML|insertAdjacentHTML|document\.write|eval\(|new Function|javascript:" index.html assets/js/

# 3. External link safety check — verify every target="_blank" has rel="noopener noreferrer"
grep -rn 'target="_blank"' index.html assets/js/

# 4. PII & secrets guard scan — verify zero prohibited patterns
grep -rniE "(\+7|8\s?\(7[0-9]{2}\)|IIN|ИИН|ЖСН|GPA|transcript|password|ftp_pass)" index.html assets/

# 5. Live InfinityFree HTTPS security headers check (post-deployment)
curl -I https://<your-infinityfree-subdomain>
```

**Manual QA Targets:**
- Lighthouse Desktop Performance `>= 90`, Mobile Performance `>= 85`, Accessibility `>= 95`, CLS `< 0.1`, initial transfer `<= 1.5 MB`.
- `0px` horizontal overflow (`document.documentElement.scrollWidth <= window.innerWidth`) at `320px`, `375px`, `768px`, `1024px`, and `1440px` across **KZ**, **RU**, and **EN**.
- Full keyboard-only traversal (`Tab`, `Shift+Tab`, `Enter`, `Escape`) including mobile menu and Blog Reader Modal.
- DevTools Rendering emulation of `prefers-reduced-motion: reduce` disables Lenis and renders all content immediately.

---

## 5. Acceptance Criteria Reference (`AC-01`–`AC-17`)

| US ID | Mapped FRs | AC IDs | Verification Summary |
| :--- | :--- | :--- | :--- |
| `US-01` | `FR-01`, `FR-02` | `AC-01`, `AC-02`, `AC-03` | Hero identity/bio/SVG; KBTU + previous school (no grades/IDs, no empty Job Experience); ICPC 2024–2026 milestones across KZ/RU/EN. |
| `US-02` | `FR-03`, `FR-04` | `AC-04`, `AC-05`, `AC-06` | All key subjects rendered; subject-linked project cards with safe links; interactive subject filter ("All" + subject chips). |
| `US-03` | `FR-05`, `FR-06` | `AC-07`, `AC-08`, `AC-09` | Hobbies & Future Plans localized; Blog & Notes listing + accessible modal reader; English-only post bodies with `lang="en"` and KZ/RU notice. |
| `US-04` | `FR-07` | `AC-10`, `AC-11`, `AC-12` | Instant `< 100ms` KZ/RU/EN switch updating `html[lang]` and `<title>`; clean Kazakh Cyrillic glyphs; `localStorage` persistence across reload. |
| `US-05` | `FR-08`, `FR-09` | `AC-13`, `AC-14`, `AC-15` | Accessible mobile drawer (`< 768px`, `Escape` close); privacy-safe Contact links only; localized Privacy Notice in KZ/RU/EN with zero tracking cookies. |
| `US-06` | `FR-10` | `AC-16`, `AC-17` | 60fps GSAP + Lenis scroll animations under normal motion; instant non-animated rendering and native scroll under `prefers-reduced-motion: reduce`. |
