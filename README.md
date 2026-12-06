# Personal Portfolio Website — Adilet Sergazyuly

Static, trilingual (**KZ / RU / EN**) editorial portfolio website for **Adilet Sergazyuly** (Kazakh-British Technical University — KBTU, BSc Computer Science in Information Systems, 2024–2028), paired with a dedicated English-only **Blog & Notes** page (`blog.html`).

---

## Architecture & File Structure

```text
.
├── index.html                  # Primary single-page editorial portfolio
├── blog.html                   # Dedicated English-only Blog & Notes page
├── .htaccess                   # InfinityFree HTTPS redirect & HTTP security headers
├── assets/
│   ├── css/
│   │   ├── tokens.css          # Monochrome palette, typography & spacing tokens
│   │   ├── base.css            # Accessibility reset, focus styles, reduced-motion defaults
│   │   └── layout.css          # Editorial grids, header, mobile drawer, blog modal
│   ├── js/
│   │   ├── data/
│   │   │   ├── i18n.js         # KZ / RU / EN UI chrome & Privacy Notice
│   │   │   ├── profile.js      # Factual portfolio data (KZ/RU/EN) + future `experience` hook
│   │   │   └── posts.js        # English-only Blog & Technical Notes
│   │   ├── security.js         # URL protocol allowlist (https:/mailto:) & safe DOM helpers
│   │   ├── renderer.js         # Safe DOM rendering (textContent / createElement only)
│   │   ├── i18n-engine.js      # Browser locale detection + KZ fallback + localStorage sync
│   │   ├── blog-modal.js       # Accessible English-only post reader dialog (lang="en")
│   │   ├── motion.js           # GSAP + Lenis 60fps controller + prefers-reduced-motion gate
│   │   └── main.js             # App bootstrap, mobile drawer, filters & scroll-spy
│   └── vendor/                 # Self-hosted minified GSAP 3.12.7, ScrollTrigger & Lenis 1.1.20
├── docs/                       # SRS, Task 2 Privacy/Ethics, Task 3 Design & Mermaid UML
├── profile-data.md             # Factual source data
└── AGENTS.md                   # Engineering, security & verification rules
```

---

## Local Preview (Zero Build Step)

Run any static HTTP server from the repository root (ES modules require HTTP rather than `file://`):

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000/index.html` and `http://localhost:8000/blog.html`.

---

## Updating Content (5-Minute Maintenance)

1. **Add or Edit Portfolio Projects / Subjects / ICPC Results:**
   Edit `assets/js/data/profile.js`. Provide `kz`, `ru`, and `en` fields for localized items and ensure external links use `https:` or `mailto:` only.
2. **Add or Edit Blog Posts & Technical Notes (`blog.html`):**
   Edit `assets/js/data/posts.js`. Add structured `{ heading, paragraphs }` entries in English (`isSample: false` once you replace the starter Sample Notes).
3. **Enabling Future Job Experience (`v2+`):**
   `PROFILE.experience` in `assets/js/data/profile.js` is intentionally kept empty and unrendered in `v1`. When you add internships or work experience later, populate `PROFILE.experience` and add a corresponding section renderer block in `assets/js/renderer.js` and `index.html`.

---

## Deploying to InfinityFree (Free HTTPS Subdomain)

1. Create a free InfinityFree account, website subdomain, and provision **Free SSL** in the InfinityFree Client Area.
2. Connect via FTP (or File Manager) to the site's `htdocs/` directory.
3. Upload **only** the runtime static files into `htdocs/`:
   - `index.html`
   - `blog.html`
   - `.htaccess`
   - `assets/` (all subdirectories: `css/`, `js/`, `vendor/`)
   *(Do **not** upload `docs/`, `profile-data.md`, `AGENTS.md`, or `.git/`.)*
4. Visit `https://<your-subdomain>` and verify the HTTPS padlock, zero console/CSP errors, and security headers via `curl -I https://<your-subdomain>`.

---

## Verification & Security Checks

```bash
# 1. Zero XSS sinks scan
grep -rnE "innerHTML|outerHTML|insertAdjacentHTML|document\.write|eval\(|new Function|javascript:" index.html blog.html assets/js/

# 2. Safe external links check
grep -rn 'target="_blank"' index.html blog.html assets/js/

# 3. PII & secrets guard scan
grep -rniE "(\+7|8\s?\(7[0-9]{2}\)|IIN|ИИН|ЖСН|GPA|transcript|password|ftp_pass)" index.html blog.html assets/
```

---

## Third-Party Licenses

- **Site Code & Original Inline SVGs:** MIT License (`LICENSE`)
- **GSAP Core & ScrollTrigger (v3.12.7):** GSAP Standard "No Charge" License
- **Lenis Smooth Scroll (v1.1.20):** MIT License
- **Lucide-Inspired UI Icons:** ISC / MIT License
- **Google Fonts (`Noto Serif`, `Manrope`, `JetBrains Mono`):** SIL Open Font License 1.1
