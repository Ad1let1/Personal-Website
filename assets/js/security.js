/* ==========================================================================
   Security & Safe DOM Helpers
   - Strict https: / mailto: URL allowlist
   - Pure programmatic DOM node creation (textContent & createElementNS only)
   - Enforces rel="noopener noreferrer" on all external _blank links
   ========================================================================== */

const SAFE_EXTERNAL_PROTOCOLS = new Set(["https:", "mailto:"]);
const SAFE_RELATIVE_TARGETS = new Set(["index.html", "blog.html"]);
const SAFE_MEDIA_PREFIX = /^assets\/(img|media)\/[A-Za-z0-9._/-]+\.(png|jpe?g|webp|svg|mp4|webm)$/i;
const SVG_NS = "http://www.w3.org/2000/svg";

/**
 * Validate a URL string before assigning it to an anchor href or media src.
 */
export function sanitizeUrl(rawUrl, { allowRelative = false, allowMedia = false } = {}) {
  if (typeof rawUrl !== "string") {
    return null;
  }

  const trimmed = rawUrl.trim();
  if (!trimmed) {
    return null;
  }

  if (allowMedia) {
    return SAFE_MEDIA_PREFIX.test(trimmed) && !trimmed.includes("..") ? trimmed : null;
  }

  if (allowRelative) {
    if (trimmed.startsWith("#") && /^#[A-Za-z0-9_-]+$/.test(trimmed)) {
      return trimmed;
    }
    const [base, hash = ""] = trimmed.split("#");
    if (
      SAFE_RELATIVE_TARGETS.has(base) &&
      (hash === "" || /^[A-Za-z0-9_-]+$/.test(hash))
    ) {
      return trimmed;
    }
  }

  try {
    const parsed = new URL(trimmed);
    if (SAFE_EXTERNAL_PROTOCOLS.has(parsed.protocol)) {
      return parsed.href;
    }
  } catch {
    return null;
  }

  return null;
}

/**
 * Clear all children of a container node safely.
 */
export function clearNode(node) {
  if (node) {
    node.replaceChildren();
  }
}

/**
 * Create a DOM element safely using properties, attributes, and textContent.
 */
export function el(tag, options = {}, children = []) {
  const node = document.createElement(tag);

  if (options.className) {
    node.className = options.className;
  }

  if (typeof options.text === "string") {
    node.textContent = options.text;
  }

  if (options.attrs && typeof options.attrs === "object") {
    for (const [key, value] of Object.entries(options.attrs)) {
      if (value !== null && value !== undefined && !key.toLowerCase().startsWith("on")) {
        node.setAttribute(key, String(value));
      }
    }
  }

  if (options.dataset && typeof options.dataset === "object") {
    for (const [key, value] of Object.entries(options.dataset)) {
      if (value !== null && value !== undefined) {
        node.dataset[key] = String(value);
      }
    }
  }

  const childList = Array.isArray(children) ? children : [children];
  for (const child of childList) {
    if (child === null || child === undefined || child === false) {
      continue;
    }
    if (typeof child === "string" || typeof child === "number") {
      node.appendChild(document.createTextNode(String(child)));
    } else {
      node.appendChild(child);
    }
  }

  return node;
}

/**
 * Build a validated anchor element with safe target/rel attributes.
 */
export function createSafeLink(rawUrl, options = {}, children = []) {
  const { external = true, allowRelative = !external, ...rest } = options;
  const safeHref = sanitizeUrl(rawUrl, { allowRelative });

  if (!safeHref) {
    return el("span", { className: rest.className || "", text: rest.text || "" }, children);
  }

  const attrs = {
    ...(rest.attrs || {}),
    href: safeHref,
  };

  if (external && !safeHref.startsWith("mailto:") && !safeHref.startsWith("#")) {
    attrs.target = "_blank";
    attrs.rel = "noopener noreferrer";
  }

  return el("a", { ...rest, attrs }, children);
}

/**
 * Lucide-inspired minimal 1.5px stroke monochrome SVG icon factory.
 * Uses createElementNS strictly (zero raw markup string parsing).
 */
const ICON_PATHS = {
  github: [
    ["path", { d: "M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" }],
    ["path", { d: "M9 18c-4.51 2-5-2-7-2" }],
  ],
  linkedin: [
    ["path", { d: "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" }],
    ["rect", { width: "4", height: "12", x: "2", y: "9" }],
    ["circle", { cx: "4", cy: "4", r: "2" }],
  ],
  codeforces: [
    ["rect", { x: "3", y: "10", width: "4", height: "11", rx: "1" }],
    ["rect", { x: "10", y: "4", width: "4", height: "17", rx: "1" }],
    ["rect", { x: "17", y: "8", width: "4", height: "13", rx: "1" }],
  ],
  mail: [
    ["rect", { width: "20", height: "16", x: "2", y: "4", rx: "2" }],
    ["path", { d: "m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" }],
  ],
  "arrow-up-right": [
    ["path", { d: "M7 7h10v10" }],
    ["path", { d: "M7 17 17 7" }],
  ],
  "arrow-left": [
    ["path", { d: "m12 19-7-7 7-7" }],
    ["path", { d: "M19 12H5" }],
  ],
  "arrow-down": [
    ["path", { d: "M12 5v14" }],
    ["path", { d: "m19 12-7 7-7-7" }],
  ],
  menu: [
    ["line", { x1: "4", x2: "20", y1: "8", y2: "8" }],
    ["line", { x1: "4", x2: "20", y1: "16", y2: "16" }],
  ],
  x: [
    ["path", { d: "M18 6 6 18" }],
    ["path", { d: "m6 6 12 12" }],
  ],
  info: [
    ["circle", { cx: "12", cy: "12", r: "10" }],
    ["path", { d: "M12 16v-4" }],
    ["path", { d: "M12 8h.01" }],
  ],
  copy: [
    ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2" }],
    ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" }],
  ],
  check: [
    ["path", { d: "M20 6 9 17l-5-5" }],
  ],
};

export function createIconSvg(name, { className = "", ariaLabel = null } = {}) {
  const svg = document.createElementNS(SVG_NS, "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", "1.65");
  svg.setAttribute("stroke-linecap", "round");
  svg.setAttribute("stroke-linejoin", "round");

  if (className) {
    svg.setAttribute("class", className);
  }

  if (ariaLabel) {
    svg.setAttribute("role", "img");
    svg.setAttribute("aria-label", ariaLabel);
  } else {
    svg.setAttribute("aria-hidden", "true");
  }

  const shapes = ICON_PATHS[name] || [];
  for (const [shapeTag, attrs] of shapes) {
    const shape = document.createElementNS(SVG_NS, shapeTag);
    for (const [k, v] of Object.entries(attrs)) {
      shape.setAttribute(k, v);
    }
    svg.appendChild(shape);
  }

  return svg;
}

/**
 * Dual-layer kinetic rolling text node (slides up cleanly on hover/focus).
 */
export function createKineticText(label) {
  return el("span", { className: "kinetic-text" }, [
    el("span", { className: "kinetic-text-layer kinetic-text-primary", text: label }),
    el("span", {
      className: "kinetic-text-layer kinetic-text-clone",
      text: label,
      attrs: { "aria-hidden": "true" },
    }),
  ]);
}

/**
 * Programmatic animated wavy SVG underline (zero raw markup parsing).
 */
export function createWavyUnderline() {
  const svg = document.createElementNS(SVG_NS, "svg");
  svg.setAttribute("class", "wavy-underline-svg");
  svg.setAttribute("viewBox", "0 0 120 6");
  svg.setAttribute("preserveAspectRatio", "none");
  svg.setAttribute("fill", "none");
  svg.setAttribute("aria-hidden", "true");

  const path = document.createElementNS(SVG_NS, "path");
  path.setAttribute(
    "d",
    "M0 3 Q 5 0.5, 10 3 T 20 3 T 30 3 T 40 3 T 50 3 T 60 3 T 70 3 T 80 3 T 90 3 T 100 3 T 110 3 T 120 3"
  );
  path.setAttribute("stroke", "currentColor");
  path.setAttribute("stroke-width", "1.35");
  path.setAttribute("stroke-linecap", "round");

  svg.appendChild(path);
  return el("span", { className: "wavy-underline-wrap", attrs: { "aria-hidden": "true" } }, [svg]);
}

/**
 * Trap Tab / Shift+Tab keyboard focus inside an open modal or drawer dialog.
 */
export function trapDialogFocus(dialog, event) {
  if (!dialog || event.key !== "Tab") return;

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

