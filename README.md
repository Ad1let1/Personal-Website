# Personal Portfolio Website — Adilet Sergazyuly

Static, trilingual (**KZ / RU / EN**) editorial portfolio website for **Adilet Sergazyuly** (Kazakh-British Technical University — KBTU, BSc Computer Science in Information Systems, 2024–2028), paired with a dedicated English-only **Blog & Notes** page (`blog.html`).
https://24b032017.freedev.app/
---

## Architecture & File Structure

```text
.
├── index.html                  # Primary single-page editorial portfolio
├── blog.html                   # Dedicated English-only Blog & Notes page
├── .htaccess                   # InfinityFree HTTPS redirect & HTTP security headers
├── .gitignore                  # Ignores OS junk (.DS_Store) and local secrets/logs
├── assets/
│   ├── css/
│   │   ├── tokens.css          # Monochrome & nocturnal palette, typography & spacing tokens
│   │   ├── base.css            # Accessibility reset, focus styles, reduced-motion defaults
│   │   └── layout.css          # Editorial grids, header, drawer, hover preview, modals
│   ├── img/
│   │   └── favicon.svg         # Monochrome SVG favicon
│   ├── js/
│   │   ├── data/
│   │   │   ├── i18n.js         # KZ / RU / EN UI chrome & Privacy Notice
│   │   │   ├── profile.js      # Factual portfolio data (KZ/RU/EN) + future `experience` hook
│   │   │   └── posts.js        # English-only Blog & Technical Notes
│   │   ├── security.js         # URL allowlist, safe DOM helpers & shared dialog focus trap
│   │   ├── renderer.js         # Safe DOM rendering (textContent / createElement only)
│   │   ├── i18n-engine.js      # Browser locale detection + KZ fallback + localStorage sync
│   │   ├── blog-modal.js       # Accessible English-only post reader dialog (lang="en")
│   │   ├── privacy-modal.js    # Accessible localized Privacy Notice modal dialog
│   │   ├── ambient-canvas.js   # Scroll-driven ambient constellation canvas (reduced-motion gated)
│   │   ├── hover-preview.js    # Desktop floating hover preview frame (local media / inline SVG)
│   │   ├── interactions.js     # Live Almaty clock, magnetic buttons & Hero graph parallax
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

## Verification & Security Checks

```bash
# 1. Zero XSS sinks scan
grep -rnE "innerHTML|outerHTML|insertAdjacentHTML|document\.write|eval\(|new Function|javascript:" index.html blog.html assets/js/

# 2. Safe external links check
grep -rn 'target="_blank"' index.html blog.html assets/js/

# 3. PII & secrets guard scan (excluding minified third-party vendor bundles)
grep -rniE "(\+7|8\s?\(7[0-9]{2}\)|\bIIN\b|\bИИН\b|\bЖСН\b|\bGPA\b|\btranscript\b|\bpassword\b|\bftp_pass\b)" index.html blog.html assets/css/ assets/js/
```

---

## Third-Party Licenses

- **Site Code & Original Inline SVGs:** MIT License (`LICENSE`)
- **GSAP Core & ScrollTrigger (v3.12.7):** GSAP Standard "No Charge" License
- **Lenis Smooth Scroll (v1.1.20):** MIT License
- **Lucide-Inspired UI Icons:** ISC / MIT License
- **Google Fonts (`Noto Serif`, `Manrope`, `JetBrains Mono`):** SIL Open Font License 1.1
