# Task 2: Content, Privacy, and Ethical Review

**Project:** Personal Portfolio Website — Adilet Sergazyuly (KBTU, Information Systems)  
**Aligned Sources:** `implementation_plan.md` (`CL-00`–`CL-02`) & `profile-data.md`  
**Date:** 2026-12-06  
**Status:** Pre-Implementation Review (No website HTML/CSS/JS generated yet)

---

## 1. Trilingual Content & Media Inventory

### 1.1 Trilingual Website Content Inventory (KZ / RU / EN)

All core UI chrome and portfolio sections will maintain full parity across **Kazakh (KZ)**, **Russian (RU)**, and **English (EN)**. Per `FR-06` and `CON-05`, **Blog & Notes** post bodies remain **English-only** (`lang="en"`) wrapped in localized KZ/RU/EN interface controls and a visible language notice.

| Sec ID | Website Section | Linked FRs | Content Source (`profile-data.md`) | EN (English) | RU (Русский) | KZ (Қазақша) | Notes / Scope Guardrails |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `CNT-01` | **Hero & Personal Profile** | `FR-01` | Name (`Adilet Sergazyuly`), Role (`Future AI/ML Engineer, KBTU 2028`), Bio (`Aspiring CS student interested in AI, ICPC, and Math`) | Full UI + Content | Full UI + Content | Full UI + Content | Minor typo in source bio (`and l Math` → `and Math`) normalized without altering meaning. |
| `CNT-02` | **Education & ICPC Olympiads** | `FR-02` | KBTU BSc CS in Information Systems (2024–2028); Shaltay Smagulov Specialized Lyceum, Almaty, Kazakhstan (2021–2024); 2024–2026 ICPC Kazakhstan Regional & Northern Eurasia Finals results (`O(DA^2)`, `TORNADO++`, `KAY`) | Full UI + Content | Full UI + Content | Full UI + Content | Public ICPC team names & standings only; zero grades/GPA, zero scanned certificates with IDs, zero teammates' personal data. |
| `CNT-03` | **Key Subjects & Languages** | `FR-03` | Math (4 subjects), CS Basics (7 subjects), Programming (7 subjects), Spoken Languages (KZ C2, RU B2, EN B1, ZH A1), Next-Year AI/ML Focus (DL, ML, RL, CV) | Full UI + Content | Full UI + Content | Full UI + Content | Subjects grouped cleanly by category for editorial scannability. |
| `CNT-04` | **Subject-Linked Projects** | `FR-04` | *Intro to ML*: Telco Customer Churn Prediction; *OOP in Java*: University Subject Registration System (extensible via data file) | Full UI + Content | Full UI + Content | Full UI + Content | Strictly anchored to real student projects; placeholder `....` in `profile-data.md` will **not** be filled with AI-fabricated projects. |
| `CNT-05` | **Blog & Notes (English-Only)** | `FR-06` | Static student-authored articles and technical/study notes (e.g., algorithms/ICPC, ML, Math) | Full UI + EN Posts | Localized UI Chrome + EN-only Notice; **EN Post Body (`lang="en"`)** | Localized UI Chrome + EN-only Notice; **EN Post Body (`lang="en"`)** | Follows WCAG 3.1.2 (`lang="en"` on article containers); only real student-authored posts published. |
| `CNT-06` | **Hobbies & Future Plans** | `FR-05` | Goal: AI/ML Engineer (next-year focus: DL, ML, RL, CV); Hobbies: Solving problems, Learning languages, Hiking | Full UI + Content | Full UI + Content | Full UI + Content | No real-time location/GPS trails or private personal schedules published. |
| `CNT-07` | **Navigation, Contact & Privacy Notice** | `FR-07`, `FR-08`, `FR-09` | Public Email (`4d1let0@gmail.com`), GitHub (`Ad1let1`), LinkedIn (`adilet-sergazyuly`), Codeforces (`adl`); Footer Privacy Statement | Full UI + Links + Privacy Notice | Full UI + Links + Privacy Notice | Full UI + Links + Privacy Notice | External links use `rel="noopener noreferrer"` and strict `https:`/`mailto:` allowlist. |
| `CNT-08` | **Job Experience *(Deferred)*** | `SCP-OUT-01`, `NFR-07` | None currently exists | **Not Rendered (v1)** | **Not Rendered (v1)** | **Not Rendered (v1)** | Documented strictly as a future schema extension point; no empty placeholder shown in UI. |

---

### 1.2 Media, Icon, Font & Third-Party Library Asset Inventory

Every asset used in the static bundle must be free (\$0 budget per `CON-01`), legally licensed, and verified free of hidden metadata or copyright encumbrances.

| Asset ID | Asset / Component | Type | Source | Owner / Rights Holder | License | Usage & Privacy / Attribution Notes |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `MED-01` | **Personal Photographs** | Raster Image | _None currently used_ | Adilet Sergazyuly (if added later) | Original / All Rights Reserved | **No personal photos in v1.** If a self-owned portrait is added later, all EXIF metadata (GPS coordinates, camera/device ID) must be stripped prior to committing. |
| `MED-02` | **Editorial Geometric / Illustrative Graphics** | Custom Inline SVG | Created specifically for this project | Adilet Sergazyuly | MIT License (repo `LICENSE`) | Lightweight decorative/editorial SVGs; purely decorative elements marked `aria-hidden="true"`, informative graphics given localized `alt`/accessible labels. |
| `MED-03` | **UI Icons (Nav, External Links, Language, Blog, Social)** | SVG Icon Library | Lucide Icons (`https://lucide.dev`) | Lucide Contributors (portions © Feather Icons) | ISC License (with MIT portions) | Free open-source icon set; inline SVG usage avoids external icon font tracking requests. |
| `MED-04` | **Editorial Typography (`cyrillic-ext` Web Fonts)** | Web Fonts (WOFF2) | Google Fonts (`https://fonts.google.com`) — verified Kazakh Cyrillic coverage (`Ә, Ғ, Қ, Ң, Ө, Ұ, Ү, Һ, І`) | Google Fonts / Respective Font Foundries | SIL Open Font License (OFL) 1.1 | Selected pairing (e.g., Inter / Manrope + Playfair Display / Noto Serif) verified for Kazakh, Russian, and English glyphs; may be self-hosted or loaded over HTTPS. |
| `MED-05` | **GSAP Core & ScrollTrigger** | JavaScript Animation Library | GreenSock / Webflow (`https://gsap.com`) | GreenSock / Webflow | GSAP Standard "No Charge" License | Free core + ScrollTrigger only (no paid/restricted plugins); pinned version with SRI hash or self-hosted minified build. |
| `MED-06` | **Lenis Smooth Scroll** | JavaScript Smooth Scroll Library | Darkroom Engineering (`https://github.com/darkroomengineering/lenis`) | Darkroom Engineering | MIT License | Pinned version with SRI hash or self-hosted minified build; automatically disabled when `prefers-reduced-motion: reduce` is active. |
| `MED-07` | **Site Source Code & Written Copy** | Static Web Bundle & Text | Authored for this repository | Adilet Sergazyuly | MIT License (repo `LICENSE`) | Portfolio copy authored/reviewed by Adilet; zero copied third-party templates or unattributed text. |

---

## 2. Personal Data Classification Table

Each personal attribute from `profile-data.md` and surrounding academic context is classified into one of three strict tiers:
- **`Public`**: Approved for publication on the live portfolio website and public GitHub repository.
- **`Private`**: Strictly prohibited from appearing in the website UI, source files, metadata, or Git commit history.
- **`Omitted`**: Not published in v1 (either unavailable, unnecessary, or deferred to a future version).

| Data ID | Data Attribute | Value / Reference (`profile-data.md`) | Classification | Rationale & Handling Rule |
| :--- | :--- | :--- | :---: | :--- |
| `DAT-01` | **Full Name** | Adilet Sergazyuly | **Public** | Core professional portfolio identity needed by recruiters and KBTU evaluators (`FR-01`). |
| `DAT-02` | **Role & Short Bio** | Future AI/ML Engineer, KBTU 2028; Aspiring CS student interested in AI, ICPC, and Math | **Public** | Professional academic positioning without sensitive personal disclosures (`FR-01`). |
| `DAT-03` | **University, Major & Expected Graduation** | KBTU, BSc CS in Information Systems, 2024–2028 | **Public** | Standard public academic background required by `FR-02`. |
| `DAT-04` | **Previous School & City** | Shaltay Smagulov Specialized Lyceum, Almaty, Kazakhstan (2021–2024) | **Public** | City-level educational history is safe and required by `FR-02` (no street address). |
| `DAT-05` | **ICPC Olympiad Results & Public Team Names** | 2024–2026 Kazakhstan Regional & Northern Eurasia Finals ranks/diploma tiers; team names `O(DA^2)`, `TORNADO++`, `KAY` | **Public** | Competitive programming achievements from public scoreboards; teammates' private info excluded (`FR-02`). |
| `DAT-06` | **Key Subjects, Language Levels & Learning Focus** | Math, CS Basics, Programming lists; KZ C2, RU B2, EN B1, ZH A1; DL/ML/RL/CV focus | **Public** | Demonstrates curriculum coverage and technical direction without revealing grades (`FR-03`). |
| `DAT-07` | **Subject-Linked Academic Projects** | Telco Customer Churn Prediction (Intro to ML); University Subject Registration System (OOP in Java) | **Public** | Core portfolio evidence (`FR-04`); only public descriptions and sanitized code links published. |
| `DAT-08` | **Hobbies & Career Goal** | Solving problems, learning languages, hiking; goal to become AI/ML Engineer | **Public** | High-level interests safe for public visibility (`FR-05`). |
| `DAT-09` | **Public Contact & Developer Profiles** | `4d1let0@gmail.com`, GitHub (`Ad1let1`), LinkedIn (`adilet-sergazyuly`), Codeforces (`adl`) | **Public** | Intentional public professional contact channels (`FR-09`). |
| `DAT-10` | **Home / Street Address** | _Not provided_ | **Private** | High physical-safety risk; strictly forbidden under `CON-04` and `NFR-04`. |
| `DAT-11` | **Personal Phone Number** | _Not provided_ | **Private** | High spam, SIM-swap, and doxxing risk; strictly forbidden under `CON-04` and `NFR-04`. |
| `DAT-12` | **Academic Grades, GPA & Official Transcripts** | _Not provided_ | **Private** | Protected academic record; explicitly excluded by privacy constraints (`CON-04`, `NFR-04`). |
| `DAT-13` | **Official IDs & Documents (IIN, Passport, Student ID, Signed Diplomas)** | _Not provided_ | **Private** | Identity-theft vector; zero ID numbers or scanned official documents may be uploaded (`NFR-04`). |
| `DAT-14` | **Teammates' / Third-Party Personal Information** | ICPC teammates' names, photos, emails, or handles | **Private** | Must not publish personal data of other individuals without explicit documented consent. |
| `DAT-15` | **Hosting / GitHub Credentials & API Keys** | InfinityFree FTP/cPanel passwords, GitHub tokens | **Private** | Account takeover risk; never stored in repo or client-side code (`NFR-05`). |
| `DAT-16` | **Job Experience** | _None yet_ | **Omitted** | Explicitly deferred per `SCP-OUT-01`; no empty section or fabricated experience rendered in v1. |
| `DAT-17` | **Date of Birth / Exact Age** | _Not provided_ | **Omitted** | Unnecessary for a student portfolio and increases identity-correlation risk. |
| `DAT-18` | **Personal Portrait / Photos** | _None used in v1_ | **Omitted** | Not required for the editorial/illustrative layout; avoids biometric/image-scraping exposure. |
| `DAT-19` | **Additional Unfinished Projects (`....`) & Telegram** | Placeholder `....` in `profile-data.md`; Telegram not listed | **Omitted** | Left out until explicitly supplied and verified by Adilet. |

### 2.1 Third-Party Permissions & Consent Confirmation

- **No Third-Party Photos or Personal Profiles:** Zero photographs, personal names, contact details, or identifiable images of classmates, instructors, or family members are included in the website or repository.
- **ICPC Team Representation:** Only official public team names (`O(DA^2)`, `TORNADO++`, `KAY`) as published on public ICPC contest scoreboards are referenced. No teammates' personal names, handles, or images are published without written consent.
- **Institutional Names & Trademarks:** **KBTU (Kazakh-British Technical University)**, **Shaltay Smagulov Specialized Lyceum**, and **ICPC** are cited solely as factual text references to educational and contest history; no proprietary institutional logos or trademarked brand graphics are copied without permission.

---

## 3. Privacy & Ethical Risk Assessment

| Risk ID | Risk Area | Concrete Risk Description | Severity | Actionable Mitigations |
| :--- | :--- | :--- | :---: | :--- |
| `ETH-01` | **(a) Oversharing** | Accidentally disclosing sensitive data—such as exact home address, phone number, GPA/grades, IIN/student ID, scanned diploma serial numbers, or GPS coordinates hidden in hiking/portrait photo EXIF data—could enable doxxing, phishing, or identity theft. | **High** | 1. Enforce the Section 2 `Public`/`Private`/`Omitted` classification strictly.<br>2. Publish city-level location (`Almaty, Kazakhstan`) only.<br>3. Use custom inline SVGs instead of personal/location photos (and mandate EXIF scrubbing if any photo is ever added).<br>4. Run an automated repository PII grep scan before deployment (`BL-14`). |
| `ETH-02` | **(b) Copyright & Licensing** | Incorporating unlicensed stock illustrations, paid fonts, proprietary university/ICPC logos, or violating JavaScript library licenses could infringe third-party intellectual property rights. | **Medium** | 1. Use 100% original inline SVGs authored for this project (covered under repo MIT `LICENSE`).<br>2. Restrict external assets strictly to verified free licenses: **SIL OFL 1.1** (Google Fonts), **ISC/MIT** (Lucide Icons), **MIT** (Lenis), and **GSAP Standard "No Charge" License** (core + ScrollTrigger only).<br>3. Maintain attribution and license notices in `README.md` and never copy proprietary logos. |
| `ETH-03` | **(c) False / Fabricated AI Claims** | AI assistance during drafting could hallucinate extra projects (to fill the `....` placeholder in `profile-data.md`), fabricate work/internship history, invent blog posts, or overstate competition rankings (notably: `profile-data.md` lists 2025 Northern Eurasia Finals rank `166 out of 317` as `"Globally"`, whereas Northern Eurasia Finals / NERC is a super-regional final rather than the global World Finals). | **High** | 1. Treat `profile-data.md` as the strict factual single source of truth; forbid AI from inventing projects, metrics, skills, or job experience.<br>2. Require manual verification of all ICPC contest titles, years, and scope labels (e.g., verify and clarify `"166 of 317 overall in Northern Eurasia Finals"` against the official ICPC scoreboard before publishing).<br>3. Publish only student-authored English Blog & Notes entries. |
| `ETH-04` | **(d) Bias & Distortion in AI-Generated Text** | AI-generated portfolio copy or KZ/RU/EN translations can introduce exaggerated promotional clichés, Western-centric career framing, gender/cultural assumptions, or awkward/inaccurate Kazakh/Russian calques for technical terms (*Information Systems*, *Machine Learning*, *Regional Contest*). | **Medium** | 1. Keep copy concise, factual, and grounded in verifiable academic work rather than hype.<br>2. Have Adilet natively review all **KZ (C2)**, **RU (B2)**, and **EN (B1)** strings side-by-side against a consistent technical terminology glossary.<br>3. Keep **Blog & Notes** strictly in Adilet's authentic English writing rather than machine-translating personal essays into KZ/RU. |
| `ETH-05` | **(e) Account & Hosting Security (InfinityFree & GitHub)** | Weak credentials, committing InfinityFree FTP passwords to a public GitHub repo, open Apache directory browsing, HTTP downgrade/mixed content, or client-side DOM XSS via unsafe rendering could lead to site defacement or visitor compromise. | **High** | 1. Enable **2FA** on GitHub and use strong unique passwords for InfinityFree cPanel/FTP (never committed to Git; protected via `.gitignore`).<br>2. Enforce **HTTPS-only** delivery with InfinityFree Free SSL + `.htaccess` hardening (`Content-Security-Policy`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, `Options -Indexes`).<br>3. Ban unsafe DOM sinks (`innerHTML`, `eval`, inline handlers), allowlist `https:`/`mailto:` URLs, use SRI/self-hosted scripts, and note SQLi/CSRF are eliminated by the static no-DB/no-auth architecture (`NFR-05`). |

---

## 4. Safe Contact Justification & Trilingual Privacy Statement

### 4.1 Safe Contact Method Justification

The portfolio exposes **four strictly curated, public-facing channels** from `profile-data.md` — **public email (`4d1let0@gmail.com`)**, **GitHub (`Ad1let1`)**, **LinkedIn (`adilet-sergazyuly`)**, and **Codeforces (`adl`)** — while intentionally omitting phone numbers, street addresses, and server-side contact forms:

1. **Minimal PII Exposure:** Recruiters, instructors, and peers can reach Adilet and verify his coding/ICPC track record without revealing a personal phone number (preventing telemarketing, phishing SMS, and SIM-swap vectors) or residential location. Using `4d1let0@gmail.com` as a dedicated public contact address further separates public outreach from private personal or university recovery emails.
2. **Zero Visitor Data Collection:** Avoiding custom backend contact forms or third-party form SaaS embeds ensures the site never collects, transmits, or stores visitors' names, emails, or IP addresses in a database—staying 100% aligned with the static, cookie-free architecture (`CON-03`, `NFR-04`).
3. **Reduced Security Attack Surface:** Static `mailto:` and `https:` external links (`rel="noopener noreferrer"`) eliminate form-spam abuse, server-side injection, and CSRF endpoints altogether (`NFR-05`).

---

### 4.2 Ready-to-Use Footer Privacy Statement (EN / RU / KZ)

These strings are verified for factual alignment with `FR-09` and `NFR-04` and are ready to drop directly into the Iteration 1 trilingual UI dictionary:

#### English (`EN`)
> **Privacy Notice:** This static portfolio publishes only intentional public academic, project, and contact information. No home address, phone number, academic grades, or official IDs/documents are shared here. This website uses no analytics, advertising trackers, or tracking cookies—only your browser's local storage (`localStorage`) is used to remember your selected language preference.

#### Russian (`RU`)
> **Уведомление о конфиденциальности:** Данный статический сайт-портфолио содержит исключительно публичную учебную, проектную и контактную информацию. Домашний адрес, номер телефона, оценки/GPA и официальные документы или идентификаторы здесь не публикуются. Сайт не использует системы аналитики, рекламные трекеры и tracking-файлы cookie — локальное хранилище браузера (`localStorage`) применяется только для сохранения выбранного языка интерфейса.

#### Kazakh (`KZ`)
> **Құпиялылық туралы хабарлама:** Бұл статикалық портфолио сайтында тек көпшілікке ашық оқу, жоба және байланыс ақпараты жарияланады. Мұнда үй мекенжайы, телефон нөмірі, оқу бағалары/GPA және ресми құжаттар мен жеке сәйкестендіру нөмірлері жарияланбайды. Сайт аналитиканы, жарнамалық трекерлерді немесе бақылау cookie файлдарын қолданбайды — браузердің жергілікті жады (`localStorage`) тек таңдалған интерфейс тілін сақтау үшін пайдаланылады.

---

## 5. Pre-Iteration 1 Action Items for Owner Sign-Off

Before starting **Iteration 1** implementation, please confirm these three small factual items spotted during the Task 2 review of `profile-data.md`:

1. **ICPC 2025 Northern Eurasia Finals Wording (`ETH-03`):** In `profile-data.md` line 27, `"Globally: 166 out of 317"` appears under *The 2025 ICPC Northern Eurasia Finals*. Confirm whether this should be phrased accurately as **"Overall (Northern Eurasia Finals): 166 of 317 teams"** so evaluators do not read it as an ICPC World Finals claim.
2. **Additional Projects / Starter English Blog Note (`CNT-04`, `CNT-05`):** Decide whether to launch Iteration 1 with the 2 listed projects (*Telco Customer Churn Prediction*, *University Subject Registration System*) or add more projects + 1–2 short English starter Blog/Notes entries to `profile-data.md` before coding starts.
3. **Bio Typo Check (`CNT-01`):** Confirm normalizing `"interested in AI, ICPC and l Math"` to `"interested in AI, ICPC, and Math"`.
