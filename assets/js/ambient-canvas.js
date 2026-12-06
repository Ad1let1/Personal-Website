/* ==========================================================================
   Scroll-Driven Atmospheric Ambient Canvas (~38 drifting constellation nodes)
   - Inspired by nocturnal/editorial generative layers
   - Pauses automatically when tab is hidden (`visibilitychange`)
   - Completely disabled when `prefers-reduced-motion: reduce` is active
   - Smoothly blends palette between warm archival paper (0) and
     deep nocturnal obsidian #0D0F14 with subtle cyan/terracotta pulses (1)
   ========================================================================== */

const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

export function createAmbientCanvasController() {
  const canvas = document.getElementById("ambient-canvas");
  if (!canvas) {
    return { init: () => {}, setAtmosphere: () => {}, destroy: () => {} };
  }

  const ctx = canvas.getContext("2d", { alpha: true });
  if (!ctx) {
    return { init: () => {}, setAtmosphere: () => {}, destroy: () => {} };
  }

  let rafId = null;
  let running = false;
  let width = 0;
  let height = 0;
  let nodes = [];
  let darkMix = 0;       // 0 = paper graphite, 1 = nocturnal cyan/terracotta
  let targetDarkMix = 0;

  const NODE_COUNT = 38;
  const LINK_DIST = 148;

  function seedNodes() {
    nodes = [];
    for (let i = 0; i < NODE_COUNT; i++) {
      const speed = 0.14 + (i % 5) * 0.045;
      const angle = (i * 2.39996) % (Math.PI * 2);
      nodes.push({
        x: Math.random() * Math.max(width, 1),
        y: Math.random() * Math.max(height, 1),
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        r: i % 7 === 0 ? 2.1 : 1.35,
        accent: i % 6 === 0,
      });
    }
  }

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    if (nodes.length === 0) {
      seedNodes();
    }
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function drawFrame() {
    if (!running) return;
    rafId = requestAnimationFrame(drawFrame);

    // Smoothly ease atmosphere tint toward ScrollTrigger target
    darkMix += (targetDarkMix - darkMix) * 0.08;

    ctx.clearRect(0, 0, width, height);

    // Faint ambient radial data plume (very restrained for high text legibility)
    const plumeX = width * (0.76 - darkMix * 0.14);
    const plumeY = height * (0.28 + darkMix * 0.22);
    const plumeRadius = Math.max(width, height) * 0.42;
    const grad = ctx.createRadialGradient(plumeX, plumeY, 0, plumeX, plumeY, plumeRadius);
    if (darkMix > 0.35) {
      grad.addColorStop(0, `rgba(94, 234, 212, ${(0.065 * darkMix).toFixed(3)})`);
      grad.addColorStop(0.5, `rgba(232, 116, 91, ${(0.03 * darkMix).toFixed(3)})`);
      grad.addColorStop(1, "rgba(13, 15, 20, 0)");
    } else {
      grad.addColorStop(0, `rgba(200, 75, 49, ${(0.035 * (1 - darkMix)).toFixed(3)})`);
      grad.addColorStop(1, "rgba(246, 245, 240, 0)");
    }
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    // Interpolated RGB colors for nodes & links
    const baseR = Math.round(lerp(24, 148, darkMix));
    const baseG = Math.round(lerp(24, 226, darkMix));
    const baseB = Math.round(lerp(22, 220, darkMix));
    const accR = Math.round(lerp(180, 232, darkMix));
    const accG = Math.round(lerp(66, 116, darkMix));
    const accB = Math.round(lerp(44, 91, darkMix));

    // Update positions
    for (const n of nodes) {
      n.x += n.vx;
      n.y += n.vy;
      if (n.x < -20) n.x = width + 20;
      else if (n.x > width + 20) n.x = -20;
      if (n.y < -20) n.y = height + 20;
      else if (n.y > height + 20) n.y = -20;
    }

    // Proximity constellation links
    ctx.lineWidth = 0.8;
    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const distSq = dx * dx + dy * dy;
        if (distSq < LINK_DIST * LINK_DIST) {
          const alpha = (1 - Math.sqrt(distSq) / LINK_DIST) * lerp(0.085, 0.15, darkMix);
          ctx.strokeStyle = `rgba(${baseR}, ${baseG}, ${baseB}, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
    }

    // Draw vertices
    for (const n of nodes) {
      const alpha = n.accent ? lerp(0.32, 0.55, darkMix) : lerp(0.18, 0.36, darkMix);
      ctx.fillStyle = n.accent
        ? `rgba(${accR}, ${accG}, ${accB}, ${alpha.toFixed(3)})`
        : `rgba(${baseR}, ${baseG}, ${baseB}, ${alpha.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function start() {
    if (reducedMotionQuery.matches || document.hidden || running) return;
    canvas.hidden = false;
    resize();
    running = true;
    rafId = requestAnimationFrame(drawFrame);
  }

  function stop({ hide = false } = {}) {
    running = false;
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    if (hide) {
      ctx.clearRect(0, 0, width, height);
      canvas.hidden = true;
    }
  }

  function setAtmosphere(value) {
    targetDarkMix = Math.max(0, Math.min(1, Number(value) || 0));
  }

  function init() {
    if (reducedMotionQuery.matches) {
      stop({ hide: true });
      return;
    }

    window.addEventListener("resize", resize, { passive: true });
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        stop({ hide: false });
      } else if (!reducedMotionQuery.matches) {
        start();
      }
    });

    if (typeof reducedMotionQuery.addEventListener === "function") {
      reducedMotionQuery.addEventListener("change", () => {
        if (reducedMotionQuery.matches) {
          stop({ hide: true });
        } else {
          start();
        }
      });
    }

    start();
  }

  return {
    init,
    setAtmosphere,
    destroy: () => stop({ hide: true }),
  };
}
