/* ==========================================================================
   Floating Architectural Hover Preview Window (inspired by Siman Li)
   - Desktop fine pointer only; disabled on touch & prefers-reduced-motion
   - Crisp 1px border + 4 tiny architectural corner brackets
   - Supports optional `previewMedia` ({ type: "image" | "video", src, alt })
   - Renders bespoke programmatic inline SVG artworks (createElementNS only)
     when `previewMedia` is null — zero broken images, zero raw markup sinks
   ========================================================================== */

import { clearNode, el, sanitizeUrl } from "./security.js";
import { PROFILE } from "./data/profile.js";

const SVG_NS = "http://www.w3.org/2000/svg";
const finePointerQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

function svgNode(tag, attrs = {}, children = []) {
  const n = document.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) {
    n.setAttribute(k, String(v));
  }
  for (const c of children) {
    if (typeof c === "string") n.appendChild(document.createTextNode(c));
    else if (c) n.appendChild(c);
  }
  return n;
}

function buildBespokeArtwork(kind) {
  const svg = svgNode("svg", {
    class: "preview-art-svg",
    viewBox: "0 0 280 156",
    fill: "none",
    "aria-hidden": "true",
  });

  // Subtle architectural grid backdrop
  svg.appendChild(
    svgNode("rect", {
      x: 10,
      y: 10,
      width: 260,
      height: 136,
      stroke: "currentColor",
      "stroke-opacity": "0.14",
      "stroke-width": "1",
    })
  );
  svg.appendChild(
    svgNode("line", {
      x1: 10,
      y1: 78,
      x2: 270,
      y2: 78,
      stroke: "currentColor",
      "stroke-opacity": "0.08",
      "stroke-width": "1",
    })
  );
  svg.appendChild(
    svgNode("line", {
      x1: 140,
      y1: 10,
      x2: 140,
      y2: 146,
      stroke: "currentColor",
      "stroke-opacity": "0.08",
      "stroke-width": "1",
    })
  );

  switch (kind) {
    case "ml-churn": {
      // ROC / Sigmoid classification curve with decision threshold
      svg.appendChild(
        svgNode("path", {
          d: "M 32 128 L 248 128 M 32 128 L 32 26",
          stroke: "currentColor",
          "stroke-opacity": "0.45",
          "stroke-width": "1.2",
        })
      );
      svg.appendChild(
        svgNode("line", {
          x1: 32,
          y1: 128,
          x2: 244,
          y2: 28,
          stroke: "currentColor",
          "stroke-opacity": "0.24",
          "stroke-dasharray": "4 4",
        })
      );
      svg.appendChild(
        svgNode("path", {
          d: "M 32 128 C 52 54, 114 34, 244 28",
          stroke: "#5EEAD4",
          "stroke-width": "2.2",
        })
      );
      svg.appendChild(
        svgNode("line", {
          x1: 112,
          y1: 48,
          x2: 112,
          y2: 128,
          stroke: "#E8745B",
          "stroke-opacity": "0.65",
          "stroke-dasharray": "3 3",
        })
      );
      svg.appendChild(svgNode("circle", { cx: 112, cy: 48, r: 4.5, fill: "#E8745B" }));
      svg.appendChild(svgNode("circle", { cx: 68, cy: 76, r: 3, fill: "#5EEAD4" }));
      svg.appendChild(svgNode("circle", { cx: 176, cy: 34, r: 3, fill: "#5EEAD4" }));
      break;
    }

    case "oop-uml": {
      // OOP UML class & enrollment relationship graph
      const boxes = [
        [28, 28, 72, 34],
        [180, 28, 72, 34],
        [104, 96, 72, 34],
      ];
      for (const [x, y, w, h] of boxes) {
        svg.appendChild(
          svgNode("rect", {
            x,
            y,
            width: w,
            height: h,
            stroke: "currentColor",
            "stroke-opacity": "0.6",
            "stroke-width": "1.2",
          })
        );
        svg.appendChild(
          svgNode("line", {
            x1: x,
            y1: y + 12,
            x2: x + w,
            y2: y + 12,
            stroke: "currentColor",
            "stroke-opacity": "0.3",
          })
        );
      }
      svg.appendChild(
        svgNode("path", {
          d: "M 100 45 L 180 45 M 64 62 L 122 96 M 216 62 L 158 96",
          stroke: "#5EEAD4",
          "stroke-width": "1.4",
        })
      );
      svg.appendChild(svgNode("circle", { cx: 140, cy: 45, r: 4, fill: "#E8745B" }));
      svg.appendChild(svgNode("circle", { cx: 140, cy: 96, r: 4, fill: "#5EEAD4" }));
      break;
    }

    case "icpc-regional-top7":
    case "icpc-nerc":
    case "icpc-regional-47": {
      // Algorithmic shortest-path graph & ranking bar constellation
      const bars =
        kind === "icpc-regional-top7"
          ? [18, 34, 52, 74, 96]
          : kind === "icpc-nerc"
            ? [24, 48, 66, 82, 60]
            : [20, 38, 56, 44, 68];

      bars.forEach((h, idx) => {
        const x = 34 + idx * 44;
        const isPeak = idx === (kind === "icpc-regional-top7" ? 4 : 3);
        svg.appendChild(
          svgNode("rect", {
            x,
            y: 128 - h,
            width: 24,
            height: h,
            fill: isPeak ? "#C84B31" : "currentColor",
            "fill-opacity": isPeak ? "0.85" : "0.14",
            stroke: isPeak ? "#C84B31" : "currentColor",
            "stroke-opacity": isPeak ? "1" : "0.45",
          })
        );
      });
      svg.appendChild(
        svgNode("polyline", {
          points: "46,98 90,82 134,64 178,42 222,28",
          stroke: "#C84B31",
          "stroke-width": "1.5",
          "stroke-dasharray": "4 3",
        })
      );
      svg.appendChild(svgNode("circle", { cx: 222, cy: 28, r: 4.5, fill: "#C84B31" }));
      break;
    }

    case "hobby-problems": {
      // Binary tree / DP state graph
      svg.appendChild(
        svgNode("path", {
          d: "M 140 30 L 84 76 L 54 122 M 84 76 L 114 122 M 140 30 L 196 76 L 166 122 M 196 76 L 226 122",
          stroke: "currentColor",
          "stroke-opacity": "0.45",
          "stroke-width": "1.35",
        })
      );
      const pts = [
        [140, 30, true],
        [84, 76, false],
        [196, 76, true],
        [54, 122, false],
        [114, 122, false],
        [166, 122, true],
        [226, 122, false],
      ];
      for (const [cx, cy, hi] of pts) {
        svg.appendChild(
          svgNode("circle", {
            cx,
            cy,
            r: hi ? 5.5 : 4.5,
            fill: hi ? "#C84B31" : "#F6F5F0",
            stroke: hi ? "#C84B31" : "currentColor",
            "stroke-width": "1.5",
          })
        );
      }
      break;
    }

    case "hobby-languages": {
      // Concentric 4-language orbital diagram
      svg.appendChild(
        svgNode("circle", {
          cx: 140,
          cy: 78,
          r: 52,
          stroke: "currentColor",
          "stroke-opacity": "0.28",
          "stroke-dasharray": "4 4",
        })
      );
      svg.appendChild(
        svgNode("circle", {
          cx: 140,
          cy: 78,
          r: 28,
          stroke: "currentColor",
          "stroke-opacity": "0.5",
        })
      );
      svg.appendChild(svgNode("circle", { cx: 140, cy: 78, r: 5, fill: "#C84B31" }));
      svg.appendChild(svgNode("circle", { cx: 192, cy: 78, r: 4, fill: "currentColor" }));
      svg.appendChild(svgNode("circle", { cx: 88, cy: 78, r: 4, fill: "currentColor" }));
      svg.appendChild(svgNode("circle", { cx: 140, cy: 26, r: 4, fill: "currentColor" }));
      svg.appendChild(svgNode("circle", { cx: 140, cy: 130, r: 4, fill: "#C84B31" }));
      break;
    }

    case "hobby-hiking":
    default: {
      // Almaty Zailiyskiy Alatau mountain contour ridges
      svg.appendChild(
        svgNode("path", {
          d: "M 18 130 L 62 84 L 96 102 L 142 36 L 184 82 L 216 54 L 262 130",
          stroke: "currentColor",
          "stroke-opacity": "0.7",
          "stroke-width": "1.6",
        })
      );
      svg.appendChild(
        svgNode("path", {
          d: "M 18 136 L 82 104 L 128 114 L 166 74 L 210 100 L 262 136",
          stroke: "currentColor",
          "stroke-opacity": "0.28",
          "stroke-width": "1.1",
        })
      );
      svg.appendChild(
        svgNode("path", {
          d: "M 42 126 Q 112 96, 142 36",
          stroke: "#C84B31",
          "stroke-width": "1.5",
          "stroke-dasharray": "4 3",
        })
      );
      svg.appendChild(svgNode("circle", { cx: 142, cy: 36, r: 4.5, fill: "#C84B31" }));
      break;
    }
  }

  return svg;
}

export function createHoverPreviewController() {
  let frame = null;
  let mediaSlot = null;
  let tagEl = null;
  let captionEl = null;
  let moveX = null;
  let moveY = null;
  let activeId = null;
  let currentLocale = "kz";
  let lastClientX = -1;
  let lastClientY = -1;
  let initialized = false;

  const canPreview = () =>
    finePointerQuery.matches && !reducedMotionQuery.matches && Boolean(window.gsap);

  function lookupItem(previewId) {
    return (
      PROFILE.projects.find((p) => p.id === previewId) ||
      PROFILE.icpc.find((c) => c.id === previewId) ||
      PROFILE.hobbies.find((h) => h.id === previewId) ||
      null
    );
  }

  function buildFrame() {
    if (frame) return;
    tagEl = el("span", { className: "preview-tag" });
    mediaSlot = el("div", { className: "preview-media-slot" });
    captionEl = el("p", { className: "preview-caption" });

    frame = el(
      "aside",
      {
        className: "hover-preview",
        attrs: { id: "hover-preview", "aria-hidden": "true" },
      },
      [
        el("span", { className: "preview-corner preview-corner--tl" }),
        el("span", { className: "preview-corner preview-corner--tr" }),
        el("span", { className: "preview-corner preview-corner--bl" }),
        el("span", { className: "preview-corner preview-corner--br" }),
        el("div", { className: "preview-header" }, [
          el("span", { className: "preview-dot" }),
          tagEl,
        ]),
        mediaSlot,
        captionEl,
      ]
    );

    document.body.appendChild(frame);

    const gsap = window.gsap;
    gsap.set(frame, { opacity: 0, scale: 0.92, x: -400, y: -400 });
    moveX = gsap.quickTo(frame, "x", { duration: 0.28, ease: "power3.out" });
    moveY = gsap.quickTo(frame, "y", { duration: 0.28, ease: "power3.out" });
  }

  function renderPreviewContent(item) {
    if (!item || !mediaSlot || !tagEl || !captionEl) return;

    const tag = item.previewTag;
    tagEl.textContent =
      tag && typeof tag === "object"
        ? tag[currentLocale] || tag.en || tag.kz || "PREVIEW"
        : String(tag || "PREVIEW");

    const cap = item.previewCaption;
    captionEl.textContent =
      cap && typeof cap === "object"
        ? cap[currentLocale] || cap.en || cap.kz || ""
        : String(cap || "");

    clearNode(mediaSlot);

    if (item.previewMedia && item.previewMedia.src) {
      const safeSrc = sanitizeUrl(item.previewMedia.src, { allowMedia: true });
      if (safeSrc) {
        if (item.previewMedia.type === "video") {
          const video = el("video", {
            className: "preview-real-media",
            attrs: {
              src: safeSrc,
              autoplay: "",
              loop: "",
              muted: "",
              playsinline: "",
            },
          });
          mediaSlot.appendChild(video);
          return;
        }
        const img = el("img", {
          className: "preview-real-media",
          attrs: {
            src: safeSrc,
            alt: item.previewMedia.alt || "",
            loading: "lazy",
          },
        });
        mediaSlot.appendChild(img);
        return;
      }
    }

    mediaSlot.appendChild(buildBespokeArtwork(item.previewKind));
  }

  function positionNearPointer(clientX, clientY) {
    if (!moveX || !moveY) return;
    const cardW = 300;
    const cardH = 224;
    const pad = 20;

    let x = clientX + 28;
    if (x + cardW + pad > window.innerWidth) {
      x = clientX - cardW - 28;
    }
    x = Math.max(pad, Math.min(window.innerWidth - cardW - pad, x));

    let y = clientY - cardH * 0.5;
    y = Math.max(pad + 60, Math.min(window.innerHeight - cardH - pad, y));

    moveX(x);
    moveY(y);
  }

  function hidePreview() {
    if (!frame || activeId === null) return;
    activeId = null;
    if (window.gsap) {
      window.gsap.to(frame, {
        opacity: 0,
        scale: 0.92,
        duration: 0.2,
        ease: "power2.out",
        overwrite: "auto",
      });
    }
  }

  function init() {
    if (!canPreview() || initialized) return;
    buildFrame();

    window.addEventListener(
      "pointermove",
      (event) => {
        if (!canPreview() || !frame) return;
        lastClientX = event.clientX;
        lastClientY = event.clientY;

        const target = event.target instanceof Element ? event.target : null;
        const trigger = target ? target.closest("[data-preview-id]") : null;

        if (!trigger) {
          hidePreview();
          return;
        }

        const previewId = trigger.getAttribute("data-preview-id");
        const onDark = Boolean(trigger.closest(".chapter-nocturnal, .finale-dark"));
        frame.classList.toggle("is-dark", onDark);

        positionNearPointer(event.clientX, event.clientY);

        if (previewId && previewId !== activeId) {
          const item = lookupItem(previewId);
          if (!item) {
            hidePreview();
            return;
          }
          activeId = previewId;
          renderPreviewContent(item);
          window.gsap.to(frame, {
            opacity: 1,
            scale: 1,
            duration: 0.24,
            ease: "power3.out",
            overwrite: "auto",
          });
        }
      },
      { passive: true }
    );

    window.addEventListener(
      "scroll",
      () => {
        if (!activeId || lastClientX < 0 || lastClientY < 0) return;
        const under = document.elementFromPoint(lastClientX, lastClientY);
        const stillOnTrigger = under && under.closest("[data-preview-id]");
        if (!stillOnTrigger) {
          hidePreview();
        }
      },
      { passive: true }
    );
    document.documentElement.addEventListener("pointerleave", hidePreview);

    if (typeof reducedMotionQuery.addEventListener === "function") {
      reducedMotionQuery.addEventListener("change", () => {
        if (reducedMotionQuery.matches) {
          hidePreview();
        }
      });
    }

    initialized = true;
  }

  function syncLocale(locale) {
    currentLocale = locale;
    if (activeId) {
      const item = lookupItem(activeId);
      if (item) renderPreviewContent(item);
    }
  }

  return {
    init,
    syncLocale,
    hide: hidePreview,
  };
}
