/* ==========================================================================
   Awwwards Interactive Layer — Pure GPU Transform / Opacity Micro-Interactions
   1. Magnetic Kinetic Buttons & Social Icons (GSAP quickTo + elastic snapback)
   2. Interactive Hero Algorithmic Graph Parallax (FIG. 01)
   3. Live Ticking Almaty Local Clock (Asia/Almaty, UTC+5)
   Uses the native OS cursor by default; pointer effects disabled on touch
   devices and when `prefers-reduced-motion: reduce` is active.
   ========================================================================== */

const finePointerQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

export function createInteractionController() {
  let heroGraphBound = false;
  let clockInterval = null;
  const boundMagneticNodes = new WeakSet();

  const canUseRichPointer = () =>
    finePointerQuery.matches && !reducedMotionQuery.matches && Boolean(window.gsap);

  // ------------------------------------------------------------------------
  // 1. Live Almaty Local Clock (Asia/Almaty, UTC+5)
  // ------------------------------------------------------------------------
  function startAlmatyClock() {
    const timeEl = document.getElementById("hud-almaty-time");
    if (!timeEl) return;

    const formatter = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Almaty",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });

    const tick = () => {
      timeEl.textContent = formatter.format(new Date());
    };

    tick();
    if (clockInterval) {
      window.clearInterval(clockInterval);
    }
    clockInterval = window.setInterval(tick, 1000);
  }

  function teardownPointerEffects() {
    const magnetics = document.querySelectorAll("[data-magnetic]");
    for (const node of magnetics) {
      node.style.transform = "";
    }
  }

  // ------------------------------------------------------------------------
  // 2. Magnetic Kinetic Pull on Primary Buttons & Corner Social Icons
  // ------------------------------------------------------------------------
  function bindMagneticElements() {
    if (!canUseRichPointer()) return;
    const gsap = window.gsap;
    const nodes = document.querySelectorAll("[data-magnetic]");

    for (const node of nodes) {
      if (boundMagneticNodes.has(node)) continue;
      boundMagneticNodes.add(node);

      const strength = parseFloat(node.dataset.magneticStrength || "0.24");
      const maxOffset = parseFloat(node.dataset.magneticMax || "8");
      const xTo = gsap.quickTo(node, "x", { duration: 0.3, ease: "power3.out" });
      const yTo = gsap.quickTo(node, "y", { duration: 0.3, ease: "power3.out" });

      node.addEventListener("pointermove", (event) => {
        if (!canUseRichPointer()) return;
        const rect = node.getBoundingClientRect();
        const relX = (event.clientX - (rect.left + rect.width / 2)) * strength;
        const relY = (event.clientY - (rect.top + rect.height / 2)) * strength;
        const clampedX = Math.max(-maxOffset, Math.min(maxOffset, relX));
        const clampedY = Math.max(-maxOffset, Math.min(maxOffset, relY));
        xTo(clampedX);
        yTo(clampedY);
      });

      node.addEventListener("pointerleave", () => {
        gsap.to(node, {
          x: 0,
          y: 0,
          duration: 0.6,
          ease: "elastic.out(1, 0.45)",
          clearProps: "transform",
        });
      });
    }
  }

  // ------------------------------------------------------------------------
  // 3. Interactive Hero Algorithmic Graph Parallax (FIG. 01)
  // ------------------------------------------------------------------------
  function bindHeroGraph() {
    if (!canUseRichPointer() || heroGraphBound) return;
    const frame = document.getElementById("hero-svg-frame");
    const nodesLayer = document.getElementById("hero-graph-nodes");
    const ringsLayer = document.getElementById("hero-graph-rings");
    if (!frame || !nodesLayer || !ringsLayer) return;

    const gsap = window.gsap;
    const moveNodesX = gsap.quickTo(nodesLayer, "x", { duration: 0.4, ease: "power3.out" });
    const moveNodesY = gsap.quickTo(nodesLayer, "y", { duration: 0.4, ease: "power3.out" });
    const moveRingsX = gsap.quickTo(ringsLayer, "x", { duration: 0.55, ease: "power3.out" });
    const moveRingsY = gsap.quickTo(ringsLayer, "y", { duration: 0.55, ease: "power3.out" });

    frame.addEventListener("pointermove", (event) => {
      if (!canUseRichPointer()) return;
      const rect = frame.getBoundingClientRect();
      const normX = (event.clientX - rect.left) / rect.width - 0.5;
      const normY = (event.clientY - rect.top) / rect.height - 0.5;
      moveNodesX(normX * 14);
      moveNodesY(normY * 14);
      moveRingsX(normX * -7);
      moveRingsY(normY * -7);
    });

    frame.addEventListener("pointerleave", () => {
      gsap.to([nodesLayer, ringsLayer], {
        x: 0,
        y: 0,
        duration: 0.65,
        ease: "power3.out",
        clearProps: "transform",
      });
    });

    heroGraphBound = true;
  }

  function init() {
    startAlmatyClock();
    bindMagneticElements();
    bindHeroGraph();
  }

  function refresh() {
    bindMagneticElements();
  }

  if (typeof reducedMotionQuery.addEventListener === "function") {
    reducedMotionQuery.addEventListener("change", () => {
      if (reducedMotionQuery.matches) {
        teardownPointerEffects();
      } else {
        bindMagneticElements();
        bindHeroGraph();
      }
    });
  }

  return {
    init,
    refresh,
  };
}
