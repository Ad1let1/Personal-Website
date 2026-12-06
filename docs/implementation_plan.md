# Implementation Plan & Software Requirements Specification: KBTU Student Personal Portfolio Website

> [!NOTE]
> **Planning Phase Only:** Per instructions, no HTML, CSS, or JavaScript code has been generated in this document. Implementation will begin only after you approve this plan and provide your personal data file.

---

## Architecture & Content Flow Overview

The website will be built as a zero-backend static web application hosted on **InfinityFree** (free HTTPS subdomain). All personal data, trilingual UI/portfolio translations (**KZ / RU / EN**), and English-only static Blog & Notes entries will be cleanly separated from presentation so updates require editing only structured data files. A documented extension point for **Job Experience** will be reserved in the data architecture for future releases, without rendering an empty section today.

```mermaid
flowchart LR
    Data["User Personal Data File\n(KZ / RU / EN Portfolio + ICPC)"] --> I18n["Client-Side i18n Engine\n(No-Reload Language Switching)"]
    Blog["Static Blog & Notes Data\n(English-Only Posts, lang='en')"] --> UI["Illustrative / Editorial Static UI\n(Semantic HTML + Responsive Layout)"]
    I18n --> UI
    UI --> Motion["Motion Layer\n(GSAP + Lenis 60fps)"]
    PRM["OS prefers-reduced-motion"] --> Motion
    UI --> Host["InfinityFree Static Hosting\n(Free HTTPS Subdomain)"]
```

---

## 1. Project Overview

### 1.1 Target Audience

| ID | Audience Segment | Description | Primary Needs |
| :--- | :--- | :--- | :--- |
| `AUD-01` | **University Instructors & Evaluators (KBTU)** | Course professors and project reviewers assessing software engineering discipline, requirements traceability, accessibility, and web craftsmanship. | Clear academic background, verifiable subject-to-project mapping, ICPC involvement, clean UX, full KZ/RU/EN parity, and privacy compliance. |
| `AUD-02` | **Tech Recruiters & Internship Coordinators** | Hiring managers and HR teams in Kazakhstan and internationally screening Information Systems students for internships or junior roles. | Fast overview of identity, KBTU major, ICPC problem-solving background, coursework projects, technical writing (English Blog/Notes), and privacy-safe contact links. |
| `AUD-03` | **Peers, Competitive Programmers & Collaborators** | Fellow KBTU students, ICPC teammates, and developer community peers exploring shared interests, technical notes, and collaboration opportunities. | Relatable hobbies, future plans, ICPC olympiad story, English technical notes/blogs, and quick external links (e.g., GitHub/Telegram/LinkedIn). |

### 1.2 User Goals

| ID | Audience | User Goal |
| :--- | :--- | :--- |
| `GOAL-01` | `AUD-01`, `AUD-02`, `AUD-03` | Understand the student's academic identity (Name, Surname, KBTU Information Systems major, previous school, and ICPC olympiad experience) within 10 seconds of landing. |
| `GOAL-02` | `AUD-01`, `AUD-02` | Browse key university subjects and inspect concrete academic projects linked directly to those subjects. |
| `GOAL-03` | `AUD-02`, `AUD-03` | Read the student's English-language blogs and technical/study notes, and learn about their personal hobbies and future plans. |
| `GOAL-04` | `AUD-01`, `AUD-02`, `AUD-03` | Navigate the entire portfolio seamlessly in **Kazakh (KZ)**, **Russian (RU)**, or **English (EN)** without broken layouts or untranslated UI strings (with a clear notice where Blog & Notes content is English-only). |
| `GOAL-05` | `AUD-01`, `AUD-02` | Contact the student through privacy-safe channels and verify that no sensitive personal data is exposed. |

### 1.3 Scope (In-Scope)

| ID | In-Scope Item | Description |
| :--- | :--- | :--- |
| `SCP-IN-01` | **Personal Profile, Education & ICPC Olympiads** | Hero/intro section (Name, Surname, KBTU, Information Systems major), Education (KBTU + previous school), and **ICPC Olympiads / Competitive Programming** achievements/participation. |
| `SCP-IN-02` | **Key Subjects & Subject-Linked Projects** | Structured showcase of key academic subjects paired with corresponding subject projects (title, summary, role/tools, subject tag, optional external repo/demo links). |
| `SCP-IN-03` | **Hobbies & Future Plans** | Dedicated editorial section highlighting personal interests, hobbies, and short-/long-term academic and career goals. |
| `SCP-IN-04` | **Static Blog & Notes (English-Only Posts)** | Static, file-driven **Blog & Notes** section where the student shares articles and study/technical notes in **English only**, wrapped in localized UI chrome (headings, dates/tags, reader modal/drawer or expandable view, and localized English-only notice when browsing in KZ/RU). |
| `SCP-IN-05` | **Full Trilingual Localization (KZ / RU / EN)** | Instant client-side language switching translating 100% of UI chrome, navigation, headings, aria labels, metadata, and core portfolio content across Kazakh, Russian, and English (excluding English-only Blog & Notes post bodies, marked with `lang="en"`). |
| `SCP-IN-06` | **Editorial / Illustrative Visual System** | Modern editorial typography, grid hierarchy, and lightweight custom/SVG editorial illustrations aligned with a clean portfolio aesthetic. |
| `SCP-IN-07` | **Smooth 60fps Scroll Animations** | GSAP + Lenis scroll-choreographed reveals and smooth scrolling with strict `prefers-reduced-motion` fallback. |
| `SCP-IN-08` | **Static Contact, Privacy Statement & InfinityFree HTTPS** | Privacy-safe contact links, localized Privacy & Data Transparency statement, and static deployment on free InfinityFree hosting with a free HTTPS subdomain. |

### 1.4 Exclusions (Out-of-Scope)

| ID | Out-of-Scope Item | Rationale |
| :--- | :--- | :--- |
| `SCP-OUT-01` | **Job Experience Section (Deferred to Future Release)** | Per student context, there is no prior job experience yet; **do not render** an empty or placeholder Job Experience section in Iterations 1–2. Only document it in the planned roadmap and keep the data schema extensible so it can be added cleanly later. |
| `SCP-OUT-02` | **Custom Backend, APIs, or Database** | Static-only constraint; no PHP/Node server logic, MySQL database, or dynamic CMS. |
| `SCP-OUT-03` | **User Authentication / Admin Dashboard / Blog CMS** | Single-owner static portfolio; portfolio entries and English Blog/Notes posts are maintained as static files in version control (no web editor, user comments, or login). |
| `SCP-OUT-04` | **Server-Side Contact Form Processing** | No backend mail relay or paid third-party form SaaS; static safe contact links are used instead. |
| `SCP-OUT-05` | **Paid Services, Domains, or Assets** | Strict \$0 budget constraint; excludes paid hosting, custom paid domains, paid fonts, or commercial GSAP Club plugins. |
| `SCP-OUT-06` | **Sensitive PII & Academic Records** | Home address, phone number, GPA/grades, transcripts, IIN, passport/student ID scans, or official certificates/diplomas with personal ID numbers are strictly excluded. |
| `SCP-OUT-07` | **Third-Party Analytics Trackers & Heavy WebGL/3D** | Avoids privacy-invasive cookies/trackers and prevents frame drops below 60fps on mobile devices. |

### 1.5 Constraints

| ID | Category | Constraint Description |
| :--- | :--- | :--- |
| `CON-01` | **Budget** | \$0 total cost — only free, open-source, or permissively licensed tools, fonts, and libraries may be used (including free-tier GSAP core/ScrollTrigger and open-source Lenis). |
| `CON-02` | **Hosting Platform** | Must run purely as static files on **InfinityFree** free hosting over a free **HTTPS** subdomain (subject to InfinityFree static file size limits, no Node/build runtime on host, and manual/FTP upload). |
| `CON-03` | **Architecture** | Client-side static architecture only (no custom backend, no database, no user login). |
| `CON-04` | **Privacy & Compliance** | Zero publication of home address, phone number, grades, or official IDs/documents anywhere in the UI, source files, or Git history. |
| `CON-05` | **Multilingual Rules** | All UI chrome and core portfolio sections must be translated into **KZ, RU, and EN** with verified Kazakh Cyrillic glyph support (`Ә, Ғ, Қ, Ң, Ө, Ұ, Ү, Һ, І`). **Blog & Notes post bodies are intentionally English-only**, clearly tagged with `lang="en"` and a localized notice when viewed in KZ or RU. |
| `CON-06` | **Motion & Performance** | Scroll animations must target smooth 60fps and strictly honor OS-level `prefers-reduced-motion: reduce`. |
| `CON-07` | **Data Dependency & Future Extensibility** | Final real content depends on the user-created personal data file; the data architecture must remain modular so new blog notes or a future **Job Experience** module can be added without structural rewrites. |

### 1.6 Risks & Mitigations

| ID | Risk Description | Likelihood | Impact | Mitigation Strategy |
| :--- | :--- | :---: | :---: | :--- |
| `RSK-01` | **Kazakh Unicode Glyph Fallback / Font Breakage:** Chosen web fonts lack Kazakh-specific Cyrillic letters (`Қ, Ғ, Ң, Ұ, Ү, Ө, Ә, І, Һ`), causing jarring system-font fallback in editorial typography. | High | Medium | Select Google Fonts with verified `cyrillic-ext` support (e.g., Inter, Manrope, Playfair Display, Onest, or Noto Sans/Serif) and explicitly test a Kazakh pangram during Iteration 1. |
| `RSK-02` | **Layout Overflow Across KZ / RU / EN:** Russian and Kazakh phrases are often 20–35% longer than English equivalents, breaking navigation bars, buttons, or editorial cards. | High | Medium | Design flexible fluid containers (`min-width: 0`, wrapping-safe grids, generous line-height) and test every viewport (`320px`–`1440px`) in all three languages. |
| `RSK-03` | **Mixed-Language UX Confusion in Blog & Notes:** Visitors browsing in KZ or RU might assume English blog posts are "untranslated bugs" or screen readers might mispronounce English text under `lang="kk"`/`"ru"`. | Medium | Medium | Translate all Blog/Notes UI chrome (headings, buttons, tags, empty/notice banner), display a clean localized *"Written in English"* badge/note in KZ/RU modes, and explicitly apply `lang="en"` on English post containers (WCAG 3.1.2). |
| `RSK-04` | **Animation Jank (< 60fps) on Mobile / Low-End Devices:** Over-animating layout properties or heavy SVG filters causes frame drops under GSAP + Lenis. | Medium | High | Animate only GPU-composited properties (`transform`, `opacity`), avoid layout thrashing, disable/simplify heavy parallax on touch devices if needed, and profile frames in Chrome DevTools Performance panel. |
| `RSK-05` | **Accidental PII Exposure:** Sensitive data (phone number, exact address, grade/GPA, ID photo, ICPC certificate with personal ID) slips into the user's data file, blog notes, or Git commits. | Medium | High | Provide a strict PII-free data template upfront and run a mandatory pre-deployment privacy checklist and keyword scan across the repository before publishing. |
| `RSK-06` | **InfinityFree Free SSL & Mixed-Content Issues:** Free SSL certificate provisioning delays or HTTP links cause browser security warnings on the HTTPS subdomain. | Medium | High | Configure InfinityFree Free SSL + HTTPS redirect (`.htaccess`), enforce relative or HTTPS-only asset URLs, and verify zero mixed-content console errors post-deploy. |
| `RSK-07` | **Accessibility Regression from Smooth Scroll or Blog Reader Overlay:** Lenis scroll hijacking, GSAP opacity hiding content, or blog reading overlays can trap/break keyboard focus. | Medium | High | Sync Lenis with native anchor focus, ensure content remains visible if JS fails or `prefers-reduced-motion: reduce` is active, implement accessible focus management/Escape handling on any post reader overlay, and run full keyboard QA in Iteration 2. |
| `RSK-08` | **Client-Side Injection (DOM XSS) or Misconfigured Security Headers on Shared Hosting:** Unsafe DOM insertion, malicious `javascript:` links, or unsupported `.htaccess` directives on InfinityFree could expose visitors or break asset loading. | Low | High | Strictly prohibit `innerHTML`/`eval` (use `textContent` and safe DOM creation only), enforce an `https:`/`mailto:` URL allowlist, test `.htaccess` security headers (`CSP`, `X-Frame-Options`, `nosniff`, `Options -Indexes`) live on InfinityFree, and pair with a `<meta>` CSP fallback. |

---

## 2. Functional Requirements (`FR-01` to `FR-10`)

| ID | Category | Requirement Statement | Testability / Verification Method |
| :--- | :--- | :--- | :--- |
| `FR-01` | **Hero & Profile Overview** | The website shall display a Hero / About section presenting the student's Name, Surname, university affiliation (**Kazakh-British Technical University — KBTU**), major (**Information Systems**), a concise editorial introduction, and an illustrative/editorial visual element loaded from the structured content source. | Inspect rendered DOM and visual layout in KZ, RU, and EN; verify all identity fields match the user's data file accurately. |
| `FR-02` | **Academic Background & ICPC Olympiads** | The website shall present an Education & Achievements section detailing the student's current studies at **KBTU (Information Systems)**, their **previous school**, and their **ICPC (International Collegiate Programming Contest) olympiad** participation/achievements—without displaying grades, GPA, or official IDs. *(Job Experience shall not be rendered in v1 as none exists yet, per `SCP-OUT-01`.)* | Verify KBTU, previous school, and ICPC olympiad entries render accurately across KZ, RU, and EN with zero grades, zero official IDs, and no empty Job Experience placeholder. |
| `FR-03` | **Key Subjects Showcase** | The website shall render a structured **Key Subjects** section listing the student's core Information Systems subjects from the data file, showing each subject's localized name, brief focus description, and optional category/semester tag. | Verify every subject defined in the data file appears in the UI with complete KZ/RU/EN text and clean visual alignment. |
| `FR-04` | **Subject-Linked Projects Portfolio** | The website shall display a **Projects** section where each project is explicitly linked to one or more Key Subjects and presents its localized title, summary, key technologies/methods used, subject badge/reference, and optional external link (e.g., GitHub repository or live demo); visitors shall be able to filter projects by subject. | Select a subject filter (or "All") and confirm only matching projects display; verify each card shows its subject link and valid external URL behavior. |
| `FR-05` | **Hobbies & Future Plans** | The website shall include a **Hobbies & Future Plans** section presenting the student's personal interests/hobbies alongside their short-term and long-term academic/career plans in an editorial layout. | Inspect rendered hobbies and future plans items across KZ, RU, and EN against the user's data file. |
| `FR-06` | **Static Blog & Notes (English-Only Content)** | The website shall provide a static **Blog & Notes** section listing the student's published articles and technical/study notes (title, publication date, type/tag such as *Blog* or *Note*, short excerpt, and full readable post view) loaded from static data files; post titles/bodies shall remain in **English only** with `lang="en"` applied to each post container, while surrounding UI chrome (section title, filter/type labels, read/close controls, and an *"English-only posts"* notice in KZ/RU modes) shall be fully localized. | Open the Blog & Notes section in EN, KZ, and RU; open and close at least one post; verify full post text renders cleanly in English with `lang="en"` while surrounding controls and the English-only notice translate accurately. |
| `FR-07` | **Trilingual Language Switcher (KZ / RU / EN)** | The website shall provide a persistent, accessible language switcher supporting **Kazakh (KZ)**, **Russian (RU)**, and **English (EN)** that dynamically translates 100% of UI labels, navigation links, page title, `html[lang]` attribute (`kk`, `ru`, `en`), and core portfolio content without reloading the page, persisting the chosen language in `localStorage`. | Switch sequentially through KZ, RU, and EN; verify instant text updates, `document.documentElement.lang` change, preserved `lang="en"` on Blog/Notes post bodies, and persistence after browser reload. |
| `FR-08` | **Responsive Navigation & Section Anchoring** | The website shall provide a sticky/accessible navigation bar on desktop and a collapsible accessible mobile menu drawer on viewports `< 768px`, allowing one-click navigation to every major section (About, Education & ICPC, Subjects, Projects, Blog & Notes, Hobbies & Plans, Contact) with active-section indication. | Test navigation links, keyboard focus/Escape-to-close on mobile drawer, and smooth scroll landing position across `375px`, `768px`, and `1440px` viewports. |
| `FR-09` | **Privacy-Safe Contact & Privacy Notice** | The website shall provide a static **Contact** section displaying only privacy-safe public channels (e.g., professional `mailto:` email, GitHub/LinkedIn/Telegram with `rel="noopener noreferrer"`), paired with a visible, localized **Privacy Notice** explicitly confirming that no home address, phone number, grades, or official IDs/documents are published and no tracking cookies are collected. | Verify contact links open safely without backend/login, confirm Privacy Notice renders in KZ/RU/EN, and verify zero prohibited PII and zero tracking cookies in DevTools. |
| `FR-10` | **Smooth Editorial Scroll Animations & Reduced Motion** | The website shall implement smooth scrolling and scroll-triggered editorial reveal animations using **GSAP** and **Lenis** targeting 60fps; when the user's OS/browser reports `prefers-reduced-motion: reduce`, smooth scroll interpolation shall be disabled and animated reveals shall render immediately without motion. | Verify scroll animations run smoothly under normal motion settings, then toggle `prefers-reduced-motion: reduce` in Chrome DevTools Rendering panel and confirm instant, non-animated rendering and native scroll behavior. |

---

## 3. Non-Functional Requirements (`NFR-01` to `NFR-07`)

| ID | Quality Attribute | Measurable Requirement | Verification Criteria / Metric |
| :--- | :--- | :--- | :--- |
| `NFR-01` | **Responsiveness** | The layout shall adapt fluidly across viewport widths from **`320px` (small mobile)** through **`768px` (tablet)** to **`1440px+` (wide desktop)** with **0px horizontal overflow** (including long-form Blog & Notes reading views) and mobile interactive touch targets of at least **`44 x 44px`**. | Chrome DevTools Device Toolbar checks at `320px`, `375px`, `768px`, `1024px`, and `1440px` across KZ, RU, and EN; verify `document.documentElement.scrollWidth <= window.innerWidth`. |
| `NFR-02` | **Usability** | Any visitor shall be able to reach any portfolio section, open a Blog/Notes entry, or switch between KZ, RU, and EN in **`<= 2` interactions (clicks/taps)**, with language updates completing in **`< 100ms`**, **0 untranslated UI keys or broken Kazakh glyphs**, and a clear localized note indicating English-only Blog/Notes posts in KZ/RU modes. | Timed manual task walkthrough + automated dictionary parity check confirming 100% key coverage across `kz`, `ru`, and `en` locales. |
| `NFR-03` | **Accessibility** | The website shall conform to **WCAG 2.1 Level AA**: text contrast ratio **`>= 4.5:1`** (`>= 3:1` for large text/UI icons), **100% keyboard navigability** (including Blog/Notes reader focus management), semantic landmarks (`header`, `nav`, `main`, `section`, `article`, `footer`), valid `html[lang]` switching plus **`lang="en"` on English-only Blog/Notes containers (WCAG 3.1.2)**, descriptive `alt` text (or `aria-hidden="true"` on decorative visuals), `prefers-reduced-motion` support, and a **Lighthouse Accessibility score `>= 95`**. | Run Chrome Lighthouse Accessibility audit, keyboard-only Tab/Enter/Escape traversal test, `lang` attribute inspection, and contrast ratio verification. |
| `NFR-04` | **Privacy** | The published website, Blog/Notes entries, source bundle, and public Git repository shall contain **0 occurrences** of prohibited PII: home address, phone number, academic grades/GPA, official IDs (IIN, passport, student ID), or scanned official documents; **0 third-party analytics or tracking cookies** shall be loaded. | Manual content review + repository grep audit for prohibited PII patterns + DevTools Network/Application audit confirming 0 third-party trackers/cookies. |
| `NFR-05` | **Security** | The production site on InfinityFree shall enforce defense-in-depth protections against common web attacks: **100% HTTPS** (0 mixed-content warnings), **0 unsafe DOM sinks** (`innerHTML`, `outerHTML`, `document.write`, `eval`) to prevent **XSS**, strict `https:`/`mailto:` URL allowlisting, **SQL Injection & CSRF elimination by static no-DB/no-session architecture**, HTTP security headers via `.htaccess` (`Content-Security-Policy`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, `Options -Indexes`), `rel="noopener noreferrer"` on all external links, and **SRI hashes** (or self-hosted verified builds) for third-party libraries. | Inspect live InfinityFree HTTPS response headers in DevTools Network/Security tabs, run a static code grep verifying 0 `innerHTML`/`eval`/`javascript:` occurrences, confirm directory browsing returns HTTP 403, and verify 0 console/CSP/mixed-content errors. |
| `NFR-06` | **Performance** | Scroll animations shall maintain **`60fps`** (frame time **`<= 16.67ms`**) by animating GPU-composited properties (`transform`, `opacity`) only; the deployed site shall achieve **Lighthouse Performance `>= 90` (desktop) / `>= 85` (mobile)**, **FCP `< 1.8s`**, **LCP `< 2.5s`**, **CLS `< 0.1`**, and total initial page weight **`<= 1.5 MB`**. | Run Lighthouse Performance audit (Desktop & Mobile presets) and Chrome DevTools Performance recording during scrolling on the live InfinityFree HTTPS URL. |
| `NFR-07` | **Maintainability** | Content, translations, and static Blog/Notes posts shall be fully decoupled from layout and styling via structured data files such that adding a new subject, project, ICPC entry, or English blog note takes **`<= 5 minutes` with 0 layout/structural edits**; additionally, the data architecture and `README.md` shall document a clean **extension point for a future Job Experience section** (currently omitted from UI) alongside local preview and InfinityFree deployment steps. | Perform a dry-run content update test (add a sample project and sample English note in data files only) and confirm clean rendering without editing layout or script logic; verify future Job Experience extension guide exists in `README.md`. |

### 3.1 Security Threat Model & Defense-in-Depth Controls (`NFR-05`)

| Threat / Attack Vector | Applicability to Static Architecture | Protection / Mitigation Control |
| :--- | :--- | :--- |
| **Cross-Site Scripting (DOM / Reflected / Stored XSS)** | **High relevance** (dynamic rendering of i18n text, project links, and Blog/Notes). | Render all text strictly via safe DOM text nodes (`textContent`) and programmatic element creation; ban `innerHTML`, `outerHTML`, `document.write`, `eval`, and inline event handlers; validate all external URLs against an `https:`/`mailto:` allowlist; enforce a strict **Content Security Policy (CSP)**. |
| **SQL Injection (SQLi)** | **Eliminated by architecture** (0 SQL databases, 0 backend query endpoints per `CON-03`). | Maintain zero database and zero server-side query processing in this static build; document that any future backend addition must enforce parameterized queries / prepared statements and server-side validation. |
| **Cross-Site Request Forgery (CSRF) & Session Hijacking** | **Eliminated by architecture** (no authentication, no sessions, no state-changing endpoints). | Zero auth cookies or server-side form handlers; only non-sensitive `localStorage` language preference is stored client-side. |
| **Clickjacking (UI Redressing)** | **Relevant** (external sites embedding portfolio in an `<iframe>`). | Set `X-Frame-Options: DENY` and CSP `frame-ancestors 'none'` via InfinityFree `.htaccess`. |
| **MIME-Type Sniffing & Drive-By Execution** | **Relevant** (browser misinterpreting static assets). | Set `X-Content-Type-Options: nosniff` via `.htaccess`. |
| **Man-in-the-Middle (MITM) & Mixed Content** | **Relevant** (unencrypted HTTP requests on shared hosting). | Enforce HTTPS-only delivery with automatic HTTP-to-HTTPS redirect in `.htaccess` and zero `http://` asset/link URLs. |
| **Reverse Tabnabbing & Referrer Leakage** | **Relevant** (external links to GitHub, LinkedIn, Codeforces, demos). | Apply `rel="noopener noreferrer"` on all `target="_blank"` links and set `Referrer-Policy: strict-origin-when-cross-origin`. |
| **Supply-Chain / CDN Script Tampering** | **Relevant** (third-party GSAP / Lenis scripts). | Self-host verified minified production bundles or pin exact CDN versions with **Subresource Integrity (SRI)** hashes and `crossorigin="anonymous"`. |
| **Directory Listing & Sensitive File Exposure** | **Relevant** (Apache shared hosting on InfinityFree). | Disable directory indexing (`Options -Indexes`), block HTTP access to hidden/config files (`.git`, `.htaccess`, backup files), and keep zero secrets/credentials in the repository. |
| **Unnecessary Browser API Exposure** | **Defense-in-depth**. | Set a restrictive `Permissions-Policy` header disabling unused sensitive APIs (camera, microphone, geolocation, payment). |

---

## 4. User Stories & Acceptance Criteria (`US-01` to `US-06`)

### `US-01`: Explore Student Identity, Academic Background & ICPC Olympiads
- **Story:** As a recruiter or KBTU instructor, I want to immediately see the student's Name, Surname, KBTU Information Systems major, previous school, and ICPC olympiad achievements so that I can quickly assess their academic and competitive programming profile.
- **Mapped FRs:** `FR-01`, `FR-02`

| AC ID | Acceptance Criteria (Given / When / Then) |
| :--- | :--- |
| `AC-01` | **Given** a visitor opens the portfolio homepage on any supported viewport, **When** the initial page finishes loading, **Then** the Hero section clearly displays the student's Name, Surname, "KBTU (Kazakh-British Technical University)", "Information Systems" major, editorial intro, and illustration without horizontal overflow. |
| `AC-02` | **Given** a visitor navigates to the Education & Achievements section, **When** the section enters the viewport, **Then** both the current KBTU Information Systems program and the student's previous school render accurately, zero grades or official IDs appear, and no empty "Job Experience" placeholder is shown. |
| `AC-03` | **Given** the student's data file includes ICPC olympiad entries, **When** the visitor views the ICPC Olympiads highlight in KZ, RU, or EN, **Then** each ICPC milestone (contest/stage, year, context/achievement) displays clearly in the selected language without exposing private IDs or certificates. |

---

### `US-02`: Review Key Subjects & Subject-Linked Projects
- **Story:** As an instructor or technical recruiter, I want to browse the student's key Information Systems subjects and inspect projects associated with each subject so that I can evaluate practical skills tied to coursework.
- **Mapped FRs:** `FR-03`, `FR-04`

| AC ID | Acceptance Criteria (Given / When / Then) |
| :--- | :--- |
| `AC-04` | **Given** the student's data file defines a list of key subjects, **When** the visitor views the Key Subjects section, **Then** every defined subject renders with its localized title and description matching the currently active language. |
| `AC-05` | **Given** the Projects section displays subject-linked projects, **When** the visitor reads any project card, **Then** the card clearly shows the project title, concise description, associated subject badge/label, technologies/methods used, and (when provided) a working external link opening in a new tab with `rel="noopener noreferrer"`. |
| `AC-06` | **Given** multiple subjects have associated projects, **When** the visitor selects a specific subject filter (or resets to "All"), **Then** the project list updates immediately to show only projects mapped to that subject (or all projects when "All" is active) without breaking page layout or scroll height synchronization. |

---

### `US-03`: Discover Hobbies, Future Plans & Read Static English Blog / Notes
- **Story:** As a peer, teammate, or recruiter, I want to read the student's English blog posts and technical notes as well as their hobbies and future plans so that I can understand their thinking style, interests, and career goals.
- **Mapped FRs:** `FR-05`, `FR-06`

| AC ID | Acceptance Criteria (Given / When / Then) |
| :--- | :--- |
| `AC-07` | **Given** a visitor scrolls to the Hobbies & Future Plans section, **When** the content renders in KZ, RU, or EN, **Then** personal hobbies/interests and future academic/career plans are presented in clearly distinguished, fully translated editorial blocks. |
| `AC-08` | **Given** the static Blog & Notes data file contains one or more English entries, **When** the visitor views the Blog & Notes section and selects an entry, **Then** the post list displays each entry's title, date, category/tag (*Blog* or *Note*), and excerpt, and selecting an entry opens its full readable content cleanly with keyboard-accessible close/back controls. |
| `AC-09` | **Given** the visitor is browsing the website in Kazakh (KZ) or Russian (RU), **When** the visitor views the Blog & Notes section, **Then** all UI controls, headings, and an explicit *"Posts & notes are written in English"* notice display in KZ or RU, while the post title and body remain in English inside a semantic container marked with `lang="en"`. |

---

### `US-04`: Switch Seamlessly Between Kazakh (KZ), Russian (RU), and English (EN)
- **Story:** As a multilingual visitor, I want to switch the portfolio UI and core content between Kazakh, Russian, and English at any time so that I can read comfortably in my preferred language.
- **Mapped FRs:** `FR-07`

| AC ID | Acceptance Criteria (Given / When / Then) |
| :--- | :--- |
| `AC-10` | **Given** the portfolio is currently displayed in its default language, **When** the visitor activates the language switcher and chooses KZ, RU, or EN, **Then** 100% of visible UI chrome, navigation links, core portfolio sections, privacy notice, and the page `<title>` translate immediately (`< 100ms`) without a page reload, and `html[lang]` updates to `kk`, `ru`, or `en`. |
| `AC-11` | **Given** a visitor selects Kazakh (KZ) or Russian (RU), **When** all text renders across the page, **Then** every Kazakh/Cyrillic character (including `Ә, Ғ, Қ, Ң, Ө, Ұ, Ү, Һ, І`) renders cleanly in the editorial typeface without missing-glyph boxes or layout overflow. |
| `AC-12` | **Given** a visitor has selected a non-default language (e.g., KZ), **When** the visitor reloads the browser tab, **Then** the saved language preference is restored from `localStorage` automatically so the portfolio remains in KZ. |

---

### `US-05`: Navigate Responsively & Verify Safe Contact / Privacy Notice
- **Story:** As a visitor on mobile or desktop, I want effortless navigation to every section (including Blog & Notes and ICPC) and transparent, privacy-safe contact information so that I can explore the portfolio and reach out confidently.
- **Mapped FRs:** `FR-08`, `FR-09`

| AC ID | Acceptance Criteria (Given / When / Then) |
| :--- | :--- |
| `AC-13` | **Given** a visitor opens the site on a mobile viewport (`< 768px`), **When** the visitor taps the mobile menu button, selects a section link, or presses `Escape`, **Then** the navigation drawer opens cleanly with accessible focus management, scrolls accurately to the target section, and closes automatically. |
| `AC-14` | **Given** a visitor navigates to the Contact section, **When** the visitor inspects or activates the contact links, **Then** only privacy-safe channels (such as professional email `mailto:` and public profile links) are displayed, with zero home address, phone number, grades, or official IDs anywhere on the site. |
| `AC-15` | **Given** a visitor scrolls to the footer / privacy notice area, **When** the visitor reads the Privacy Notice in any of the 3 languages, **Then** the notice explicitly confirms no sensitive PII is published and no tracking cookies are used. |

---

### `US-06`: Experience Smooth Editorial Animations Respecting Motion Preferences
- **Story:** As a visitor browsing the portfolio, I want fluid, modern editorial scroll animations by default—or calm, non-animated rendering if I prefer reduced motion—so that the experience feels polished and comfortable.
- **Mapped FRs:** `FR-10`

| AC ID | Acceptance Criteria (Given / When / Then) |
| :--- | :--- |
| `AC-16` | **Given** the visitor's OS/browser has standard motion enabled (`prefers-reduced-motion: no-preference`), **When** the visitor scrolls through the portfolio sections, **Then** Lenis smooth scrolling and GSAP scroll-triggered reveals animate smoothly at target 60fps without layout shift or unreadable hidden sections. |
| `AC-17` | **Given** the visitor's OS/browser has `prefers-reduced-motion: reduce` enabled, **When** the page loads and the visitor scrolls through all sections, **Then** Lenis smooth-scroll hijacking is disabled, native scrolling is preserved, and all section content renders immediately at full opacity without slide/reveal motion. |

---

## 5. Prioritized Agile Backlog & 2 Iterations

### 5.1 Prioritized Product Backlog

| Backlog ID | Iteration | Priority (MoSCoW) | Work Item | Linked US / FR / NFR | Deliverable / Definition of Done |
| :--- | :---: | :---: | :--- | :--- | :--- |
| `BL-01` | Iteration 1 | **Must** | **Data, i18n & Static Blog Schema Setup** | `US-01`..`US-04`, `FR-01`..`FR-07`, `NFR-04`, `NFR-07` | Structured, PII-free trilingual portfolio schema (including ICPC olympiads), static English Blog & Notes post schema, and documented future Job Experience extension point (unrendered in v1) populated from user's data file. |
| `BL-02` | Iteration 1 | **Must** | **Editorial Design System & Typography Foundation** | `US-01`, `US-04`, `NFR-01`, `NFR-03`, `NFR-07` | Clean illustrative/editorial visual hierarchy, CSS custom properties (color tokens with `>= 4.5:1` contrast), responsive grid, and Kazakh-capable `cyrillic-ext` typography loaded. |
| `BL-03` | Iteration 1 | **Must** | **Semantic Core Content Sections (Hero, Education & ICPC, Subjects, Projects, Hobbies & Plans)** | `US-01`, `US-02`, `US-03`, `FR-01`..`FR-05`, `NFR-01`, `NFR-05` | All core content sections—including KBTU, previous school, and ICPC olympiad achievements—implemented with semantic HTML landmarks and safe DOM rendering across mobile, tablet, and desktop. |
| `BL-04` | Iteration 1 | **Must** | **Static Blog & Notes Section (English-Only Posts + Localized UI Chrome)** | `US-03`, `FR-06`, `NFR-01`, `NFR-03`, `NFR-05` | Blog & Notes listing + readable full-post view (modal/drawer or expandable article) displaying English-only posts with `lang="en"`, safe rendering, and localized section headers/tags/English-only notice in KZ/RU. |
| `BL-05` | Iteration 1 | **Must** | **Trilingual Language Switcher & Persistence Engine** | `US-04`, `FR-07`, `NFR-02`, `NFR-03` | Interactive KZ/RU/EN switcher updating all UI chrome, core portfolio content, `html[lang]`, and page title in `< 100ms` without reload, persisted via `localStorage`, while preserving `lang="en"` on Blog/Notes posts. |
| `BL-06` | Iteration 1 | **Must** | **Responsive Navigation & Mobile Menu Drawer** | `US-05`, `FR-08`, `NFR-01`, `NFR-03` | Sticky desktop header nav and accessible mobile drawer linking all sections (including Education/ICPC and Blog & Notes) with `>= 44x44px` targets, keyboard support, and smooth section anchoring. |
| `BL-07` | Iteration 1 | **Must** | **Privacy-Safe Contact Section & Privacy Notice** | `US-05`, `FR-09`, `NFR-04`, `NFR-05` | Static contact links (`rel="noopener noreferrer"`), localized Privacy & Data Transparency notice, and initial PII check passed. |
| `BL-08` | Iteration 1 | **Should** | **Subject-to-Project Interactive Filtering & Blog/Note Type Filter** | `US-02`, `US-03`, `FR-04`, `FR-06`, `NFR-02` | Interactive subject filter chips for Projects ("All" + each subject) and optional *All / Blog / Notes* filter pills for the Blog & Notes section. |
| `BL-09` | Iteration 2 | **Must** | **GSAP + Lenis 60fps Editorial Scroll Choreography** | `US-06`, `FR-10`, `NFR-06` | Smooth scrolling (Lenis) synced with GSAP ScrollTrigger editorial reveals using GPU-composited properties (`transform`/`opacity`) only, properly pausing/syncing scroll when a Blog/Notes reader overlay is open, profiled at 60fps. |
| `BL-10` | Iteration 2 | **Must** | **`prefers-reduced-motion` Fallback & Safe Degradation** | `US-06`, `FR-10`, `NFR-03` | Automatic detection of `prefers-reduced-motion: reduce` disabling Lenis interpolation and GSAP motion while ensuring 100% content visibility. |
| `BL-11` | Iteration 2 | **Should** | **Custom Lightweight Editorial SVG Illustrations & Micro-Details** | `US-01`, `US-03`, `FR-01`, `NFR-03`, `NFR-06` | Clean editorial vector illustrations/dividers optimized for tiny byte size, properly marked with `alt` or `aria-hidden="true"`. |
| `BL-12` | Iteration 2 | **Should** | **Active Section Scroll-Spy Indicator** | `US-05`, `FR-08`, `NFR-02` | Navigation bar highlights the currently viewed section dynamically as the visitor scrolls. |
| `BL-13` | Iteration 2 | **Must** | **Accessibility (WCAG 2.1 AA), Cross-Viewport & Performance QA** | `NFR-01`..`NFR-06` | Full QA pass: Lighthouse Accessibility `>= 95`, Performance `>= 90` desktop / `>= 85` mobile, CLS `< 0.1`, WCAG 3.1.2 `lang="en"` check on Blog/Notes, 0px horizontal overflow across `320px`–`1440px` in KZ/RU/EN, and keyboard-only walkthrough. |
| `BL-14` | Iteration 2 | **Must** | **Security Hardening, PII Audit, Extensibility Docs & InfinityFree HTTPS Deployment** | `NFR-04`, `NFR-05`, `NFR-07` | Security hardening verified (0 unsafe DOM sinks / XSS-safe rendering, URL protocol allowlist, `.htaccess` headers: `CSP`, `X-Frame-Options`, `nosniff`, `Referrer-Policy`, `Permissions-Policy`, `Options -Indexes`, SRI/self-hosted libraries, SQLi/CSRF architectural zero-surface audit), PII audit clean, static upload to InfinityFree over Free SSL HTTPS, and `README.md` documenting deployment, Blog/Notes updates, and future Job Experience module. |
| `BL-15` | Iteration 2 | **Could** | **Browser Locale Auto-Detection on First Visit** | `US-04`, `FR-07`, `NFR-02` | On first visit (when no `localStorage` preference exists), default to matching `navigator.language` (`kk` -> KZ, `ru` -> RU, otherwise EN). |

### 5.2 Iteration Plan Summary

| Iteration | Theme & Goal | Included Backlog Items | Exit Gate / Milestone |
| :--- | :--- | :--- | :--- |
| **Iteration 1** | **Core MVP & 3-Language Content:** Deliver a complete, responsive, content-accurate, privacy-safe trilingual portfolio—including ICPC Olympiads and the English-only static Blog & Notes section—powered by the user's structured data file. | `BL-01`, `BL-02`, `BL-03`, `BL-04`, `BL-05`, `BL-06`, `BL-07`, `BL-08` | **Checkpoint 1:** All sections (including ICPC & Blog/Notes) populated from data files, 100% KZ/RU/EN UI & portfolio translation working with persistence, responsive across mobile/desktop, zero PII leaks, no empty Job Experience section. |
| **Iteration 2** | **Smooth Animations, Accessibility, Testing & InfinityFree Deployment:** Polish the editorial experience with 60fps GSAP/Lenis motion, WCAG 2.1 AA verification (including `lang="en"` for Blog/Notes), performance tuning, extensibility docs, and live HTTPS hosting. | `BL-09`, `BL-10`, `BL-11`, `BL-12`, `BL-13`, `BL-14`, `BL-15` | **Checkpoint 2 (Release):** Lighthouse targets met, `prefers-reduced-motion` verified, PII/HTTPS audit green, live on InfinityFree free HTTPS subdomain. |

### 5.3 Checkpoint / Review Change Log (Template)

| Log ID | Date | Checkpoint / Iteration | Reviewer / Stakeholder | Feedback / Change Requested | Impacted IDs (FR / NFR / US / BL) | Decision / Action Taken | Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `CL-00` | 2026-12-06 | Planning Baseline | Student (Product Owner) | Initial SRS, User Stories, and 2-Iteration Agile Backlog established prior to coding. | `FR-01`..`FR-10`, `NFR-01`..`NFR-07`, `US-01`..`US-06`, `BL-01`..`BL-14` | Baseline documented in `implementation_plan.md`. | **Completed** |
| `CL-01` | 2026-12-06 | Planning Review | Student (Product Owner) | Add a static English-only **Blog & Notes** section, include **ICPC Olympiads** achievements, and document **Job Experience** as a future planned feature (do not build/render yet since none exists). | `SCP-IN-01`, `SCP-IN-04`, `SCP-OUT-01`, `FR-02`, `FR-06`, `NFR-03`, `NFR-07`, `US-01`, `US-03`, `BL-01`, `BL-03`, `BL-04`, `BL-14` | Added English-only static Blog & Notes (`FR-06`, `BL-04`) with WCAG `lang="en"` + localized notice; integrated ICPC into Academic/Achievements (`FR-02`); documented Job Experience as out-of-scope v1 with a clean data extension point (`SCP-OUT-01`, `NFR-07`). | **Completed** |
| `CL-02` | 2026-12-06 | Planning Review (Security) | Student (Product Owner) | Strengthen security protections against attacks including XSS, SQL injection, and other common web vulnerabilities. | `RSK-08`, `NFR-05`, `Section 3.1`, `BL-14`, `Section 7` | Added `Section 3.1` Security Threat Model & Defense-in-Depth Controls covering DOM XSS prevention (no `innerHTML`/`eval`, URL allowlist, CSP), SQLi & CSRF elimination via static no-DB/no-auth architecture, clickjacking/MIME-sniffing/tabnabbing/directory-listing `.htaccess` hardening, and SRI/self-hosting verification. | **Completed** |
| `CL-03` | 2026-12-06 | Task 3 Design Review | Student (Product Owner) | Confirmed KZ auto-detect fallback, monochrome direction, 2 real projects, 2 Sample Notes, and fixed Mermaid semicolon syntax. | `FR-06`, `FR-07`, `NFR-02`, `NFR-03` | Documented design baseline in `docs/task3_design.md`, `AGENTS.md`, and fixed Mermaid label syntax in `sequence_i18n_blog.mmd`. | **Completed** |
| `CL-04` | 2026-12-06 | Task 4 Implementation | Student (Product Owner) | Move Blog & Notes to a dedicated separate page (`blog.html`) instead of embedding inside `index.html`; apply bespoke Swiss monochrome editorial palette (`#F6F5F0`, `#111111`, `#C84B31`). | `FR-06`, `FR-08`, `BL-04`, `BL-06`, `docs/task3_design.md` | Separated `blog.html` (sharing header, corner social icons, `KZ/RU/EN` persistence, EN-only notice, and modal reader) from single-page `index.html` with top-nav `Blog ↗` link and `← Back to Portfolio` navigation. | **Completed** |
| `CL-05` | `YYYY-MM-DD` | Checkpoint 1 (Iteration 1 Review) | _Instructor / Student_ | _[Record design, copy, translation, or content feedback]_ | _[e.g., FR-04, FR-06, BL-08]_ | _[Record accepted change or rationale if deferred]_ | _Pending_ |
| `CL-06` | `YYYY-MM-DD` | Checkpoint 2 (Iteration 2 Pre-Release) | _Instructor / Peer QA_ | _[Record animation, accessibility, or Lighthouse findings]_ | _[e.g., FR-10, NFR-03, BL-13]_ | _[Record fix applied & verification evidence]_ | _Pending_ |
| `CL-07` | `YYYY-MM-DD` | Post-Deployment Review | _Student / Evaluator_ | _[Record InfinityFree HTTPS / security headers / mobile check findings]_ | _[e.g., NFR-05, BL-14]_ | _[Record production adjustment or sign-off]_ | _Pending_ |

---

## 6. Recommended Structure for Your Upcoming Personal Data File

When you create your personal data file (e.g., `profile-data.md` or `profile-data.json` in the repository root), including the fields below will let us map your real content cleanly into Iteration 1 without exposing sensitive PII:

| Section | Recommended Fields to Include | Strictly Exclude (Privacy Guardrail) |
| :--- | :--- | :--- |
| **Identity** | First Name, Last Name, Short Tagline/Role (e.g., *KBTU Information Systems Student*), Brief Bio (2–3 sentences). | Home address, birth date, IIN, passport/student ID number. |
| **Education** | University (**KBTU**, Faculty/School, Major: **Information Systems**, year of study / expected graduation year); Previous School (school name, city, graduation year). | GPA, course grades, official transcripts, scanned diplomas/IDs. |
| **ICPC Olympiads & Competitive Programming** | Contest/Stage Name (e.g., *ICPC Regional / Quarterfinals / Semifinals*), Year/Season, Team Name (optional), Role/Highlight or Milestone, optional public Codeforces/ICPC profile link. | Scanned certificates containing ID numbers, private team member phone numbers. |
| **Key Subjects** | Subject Name, Short 1-sentence focus/topics learned, optional category (e.g., *Software Engineering*, *Databases*, *Algorithms*). | Instructor private contact details, exam scores. |
| **Projects (Linked to Subjects)** | Project Title, Linked Subject Name, 1–2 sentence summary, Technologies/Tools used, Role, optional public link (GitHub/Demo). | Private API keys, internal credentials, private team member phone numbers. |
| **Blog & Notes (English-Only)** | 1–3 starter entries (can expand anytime): Title (EN), Date, Type (*Blog* or *Note*), Tags, Short Excerpt (EN), Body text (EN). | Any personal/third-party PII or private university credentials. |
| **Hobbies & Future Plans** | 3–6 Hobbies/Interests with short notes; 2–4 Short-Term / Long-Term Academic or Career Goals. | Private personal/family details. |
| **Safe Contact** | Public/professional email, GitHub URL, LinkedIn URL, and/or Telegram username. | Personal phone number, home address. |
| **Job Experience *(Future Only)*** | *Leave omitted for now.* Our data model will simply document an optional future `experience` section so when you gain work/internship experience later, you can enable it cleanly with zero redesign. | N/A (not rendered in v1). |

> [!TIP]
> You may write your core portfolio details in **one language** (e.g., Russian or English) or all three — if you provide one language, I can draft accurate **KZ, RU, and EN** translations for your review during Iteration 1. Your **Blog & Notes** entries will stay in **English only** as requested.

---

## 7. Verification Plan (Post-Implementation)

Once approved and implemented across Iterations 1 and 2, verification will cover:

1. **Automated & Tool-Assisted Audits**
   - **Lighthouse (Chrome DevTools):** Run Desktop and Mobile audits targeting Performance (`>= 90` desktop / `>= 85` mobile), Accessibility (`>= 95`), Best Practices (`>= 95`), and SEO.
   - **HTML & i18n Parity Checks:** Validate semantic HTML structure, verify `lang="en"` on English-only Blog/Notes containers, and run a script check confirming 100% key parity across `KZ`, `RU`, and `EN` UI/portfolio dictionaries with zero empty strings.
   - **PII & Security Scan:** Search repository files (including Blog/Notes) for prohibited PII patterns (phone numbers, addresses, grades/GPA, IIN) and unsafe XSS sinks (`innerHTML`, `outerHTML`, `document.write`, `eval`, `javascript:` URLs); confirm `rel="noopener noreferrer"` on external links, SRI/self-hosted scripts, zero mixed-content URLs, and live `.htaccess` security headers (`CSP`, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, and HTTP 403 on directory listing).
2. **Manual Verification Checklist**
   - **Responsive Sweep:** Verify 0px horizontal overflow at `320px`, `375px`, `768px`, `1024px`, and `1440px` in all 3 languages (`KZ`, `RU`, `EN`), including reading a full Blog/Notes entry on mobile.
   - **Kazakh Typography & Language-of-Parts Check:** Confirm all Kazakh-specific characters (`Ә, Ғ, Қ, Ң, Ө, Ұ, Ү, Һ, І`) render cleanly in headings and body text, and confirm the localized *"English-only posts"* notice appears when viewing Blog & Notes in KZ or RU.
   - **Motion & Accessibility Check:** Profile scroll smoothness in Chrome DevTools Performance tab (~60fps), toggle `prefers-reduced-motion: reduce` to verify instant non-animated fallback, and traverse the entire site (including opening/closing a Blog/Notes entry) using keyboard only (`Tab`, `Shift+Tab`, `Enter`, `Escape`).
   - **Live Hosting Verification:** Verify the deployed InfinityFree free HTTPS URL loads cleanly over `https://` with valid SSL padlock, zero console errors, no empty Job Experience section, and working `localStorage` language persistence.

---

## 8. Open Questions / User Review Required

> [!IMPORTANT]
> Please review the updated specification (`CL-01`) and confirm your preferences before we begin **Iteration 1**:
> 1. **Personal Data File:** Once you create and add your data file to the workspace (including your ICPC olympiad details and any starter English Blog/Notes posts), let me know its filename and whether you'd like me to draft the KZ/RU/EN translations for the core portfolio sections.
> 2. **Default Initial Language:** Should first-time visitors land on **English (EN)**, **Russian (RU)**, **Kazakh (KZ)**, or auto-detect from their browser locale (with fallback to EN)?
> 3. **Editorial Aesthetic Direction:** Do you prefer a **light warm-paper editorial theme** (off-white/cream canvas, deep charcoal ink, subtle accent color) or a **high-contrast modern monochrome + single accent** palette?
> 4. **Safe Contact Channels:** Which public contact links would you like included (e.g., Email, GitHub, LinkedIn, Telegram, Codeforces)?
