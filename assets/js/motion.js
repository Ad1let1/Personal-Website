/* ==========================================================================
   Motion Controller — GSAP Core + ScrollTrigger + Lenis (60fps GPU-only)
   - Scroll-driven chapter atmosphere shifts (warm paper <-> nocturnal #0D0F14)
   - Staged chapter reveal pacing: hairline + chapter aside -> rows cascade
   - IntersectionObserver safety net + immediate visibility on re-renders
   - Strictly honors prefers-reduced-motion: reduce
   ========================================================================== */

const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
const finePointerQuery = window.matchMedia("(pointer: fine)");

export function createMotionController({ onAtmosphereChange } = {}) {
  let lenis = null;
  let tickerBound = false;
  let scrollBound = false;
  let initialized = false;
  let sectionTriggers = [];
  let coreTriggers = [];
  let revealObserver = null;
  const activeDarkChapters = new Set();
  const revealedSections = new WeakSet();

  const prefersReduced = () => reducedMotionQuery.matches;

  function emitAtmosphere() {
    if (onAtmosphereChange) {
      onAtmosphereChange(activeDarkChapters.size > 0 ? 1 : 0);
    }
  }

  function updateScrollPercentHud() {
    const hudPct = document.getElementById("hud-scroll-pct");
    if (!hudPct) return;
    const doc = document.documentElement;
    const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
    const pct = Math.min(100, Math.max(0, Math.round((window.scrollY / maxScroll) * 100)));
    hudPct.textContent = `${String(pct).padStart(2, "0")}%`;
  }

  function bindScrollHud() {
    if (scrollBound) return;
    let rafPending = false;
    window.addEventListener(
      "scroll",
      () => {
        if (rafPending) return;
        rafPending = true;
        requestAnimationFrame(() => {
          updateScrollPercentHud();
          rafPending = false;
        });
      },
      { passive: true }
    );
    window.addEventListener("resize", updateScrollPercentHud, { passive: true });
    scrollBound = true;
    updateScrollPercentHud();
  }

  function revealNodesImmediately(root = document) {
    const targets = root.querySelectorAll(
      ".hero-line-inner, .section-hairline, .section-aside, .reveal-row, .reveal-block, .hero-svg"
    );
    for (const node of targets) {
      node.style.opacity = "";
      node.style.transform = "";
    }
  }

  function killSectionTriggers() {
    for (const trigger of sectionTriggers) {
      trigger.kill();
    }
    sectionTriggers = [];
    if (revealObserver) {
      revealObserver.disconnect();
      revealObserver = null;
    }
  }

  function killAllTriggers() {
    killSectionTriggers();
    for (const trigger of coreTriggers) {
      trigger.kill();
    }
    coreTriggers = [];
    activeDarkChapters.clear();
  }

  function destroyMotion() {
    if (lenis) {
      lenis.destroy();
      lenis = null;
    }
    killAllTriggers();
    const progressEl = document.getElementById("scroll-progress");
    if (progressEl) {
      progressEl.style.transform = "scaleX(0)";
    }
    revealNodesImmediately(document);
    initialized = false;
  }

  function animateSectionIn(section) {
    if (!section || revealedSections.has(section)) return;
    revealedSections.add(section);

    const gsap = window.gsap;
    const hairline = section.querySelector(".section-hairline");
    const aside = section.querySelector(".section-aside");
    const items = section.querySelectorAll(".reveal-row, .reveal-block");

    if (!gsap || prefersReduced()) {
      revealNodesImmediately(section);
      return;
    }

    // Staged chapter pacing: 1) chapter header + hairline draw, 2) rows cascade
    if (aside) {
      gsap.to(aside, {
        y: 0,
        opacity: 1,
        duration: 0.55,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });
    }

    if (hairline) {
      gsap.to(hairline, {
        scaleX: 1,
        duration: 0.72,
        ease: "power3.out",
        clearProps: "transform",
      });
    }

    if (items.length > 0) {
      gsap.to(items, {
        y: 0,
        opacity: 1,
        duration: 0.58,
        delay: 0.08,
        stagger: 0.05,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });
    }
  }

  function bindAtmosphereChapters() {
    const ScrollTrigger = window.ScrollTrigger;
    if (!ScrollTrigger || prefersReduced()) return;

    const darkChapters = document.querySelectorAll(".chapter-nocturnal, .finale-dark");
    for (const chapter of darkChapters) {
      const st = ScrollTrigger.create({
        trigger: chapter,
        start: "top 62%",
        end: "bottom 38%",
        onEnter: () => {
          activeDarkChapters.add(chapter);
          emitAtmosphere();
        },
        onEnterBack: () => {
          activeDarkChapters.add(chapter);
          emitAtmosphere();
        },
        onLeave: () => {
          activeDarkChapters.delete(chapter);
          emitAtmosphere();
        },
        onLeaveBack: () => {
          activeDarkChapters.delete(chapter);
          emitAtmosphere();
        },
      });
      coreTriggers.push(st);
    }
  }

  function bindInitialSectionReveals() {
    killSectionTriggers();

    if (prefersReduced()) {
      revealNodesImmediately(document);
      return;
    }

    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;
    if (!gsap || !ScrollTrigger) {
      revealNodesImmediately(document);
      return;
    }

    const sections = document.querySelectorAll(".reveal-section");
    const viewportThreshold = window.innerHeight * 0.94;

    if ("IntersectionObserver" in window) {
      revealObserver = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              animateSectionIn(entry.target);
              if (revealObserver) revealObserver.unobserve(entry.target);
            }
          }
        },
        { rootMargin: "0px 0px -4% 0px", threshold: 0.01 }
      );
    }

    for (const section of sections) {
      const hairline = section.querySelector(".section-hairline");
      const aside = section.querySelector(".section-aside");
      const items = section.querySelectorAll(".reveal-row, .reveal-block");
      const rect = section.getBoundingClientRect();
      const isVisibleOrAbove = rect.top <= viewportThreshold;

      if (revealedSections.has(section) || isVisibleOrAbove) {
        revealedSections.add(section);
        revealNodesImmediately(section);
        continue;
      }

      if (hairline) {
        gsap.set(hairline, { scaleX: 0, transformOrigin: "left center" });
      }
      if (aside) {
        gsap.set(aside, { y: 16, opacity: 0 });
      }
      if (items.length > 0) {
        gsap.set(items, { y: 20, opacity: 0 });
      }

      const st = ScrollTrigger.create({
        trigger: section,
        start: "top 90%",
        once: true,
        onEnter: () => animateSectionIn(section),
        onEnterBack: () => animateSectionIn(section),
      });
      sectionTriggers.push(st);

      if (revealObserver) {
        revealObserver.observe(section);
      }
    }

    ScrollTrigger.refresh();
    updateScrollPercentHud();
  }

  function init() {
    bindScrollHud();

    if (prefersReduced()) {
      destroyMotion();
      return;
    }

    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;
    const LenisCtor = window.Lenis;

    if (!gsap || !ScrollTrigger) {
      revealNodesImmediately(document);
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    if (LenisCtor && !lenis && finePointerQuery.matches) {
      lenis = new LenisCtor({
        duration: 1.05,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        syncTouch: false,
      });

      lenis.on("scroll", () => {
        ScrollTrigger.update();
        updateScrollPercentHud();
      });

      if (!tickerBound) {
        gsap.ticker.add((time) => {
          if (lenis) {
            lenis.raf(time * 1000);
          }
        });
        gsap.ticker.lagSmoothing(0);
        tickerBound = true;
      }
    }

    // Core trigger 1: Top Scroll Progress Bar
    const progressEl = document.getElementById("scroll-progress");
    if (progressEl) {
      gsap.set(progressEl, { scaleX: 0, transformOrigin: "left center" });
      const progressTween = gsap.to(progressEl, {
        scaleX: 1,
        ease: "none",
        scrollTrigger: {
          trigger: document.documentElement,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
        },
      });
      if (progressTween.scrollTrigger) {
        coreTriggers.push(progressTween.scrollTrigger);
      }
    }

    // Core trigger 2: Hero Masked Split-Line Entrance
    const heroLines = document.querySelectorAll(".hero-line-inner");
    if (heroLines.length > 0) {
      gsap.fromTo(
        heroLines,
        { yPercent: 105 },
        {
          yPercent: 0,
          duration: 0.9,
          stagger: 0.09,
          ease: "power4.out",
          clearProps: "transform",
        }
      );
    }

    // Core trigger 3: Subtle Hero SVG Scroll Parallax
    const heroSvg = document.querySelector(".hero-svg");
    if (heroSvg) {
      const parallaxTween = gsap.fromTo(
        heroSvg,
        { yPercent: -2.5 },
        {
          yPercent: 4.5,
          ease: "none",
          scrollTrigger: {
            trigger: ".hero",
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        }
      );
      if (parallaxTween.scrollTrigger) {
        coreTriggers.push(parallaxTween.scrollTrigger);
      }
    }

    bindAtmosphereChapters();
    bindInitialSectionReveals();
    initialized = true;
  }

  function refreshAfterRerender() {
    killSectionTriggers();

    const sections = document.querySelectorAll(".reveal-section");
    for (const section of sections) {
      revealedSections.add(section);
    }
    revealNodesImmediately(document);

    if (window.ScrollTrigger && !prefersReduced()) {
      window.ScrollTrigger.refresh();
    }
    updateScrollPercentHud();
  }

  function revealUpTo(targetEl) {
    if (!targetEl) return;
    const sections = document.querySelectorAll(".reveal-section");
    for (const section of sections) {
      revealedSections.add(section);
      revealNodesImmediately(section);
      if (section === targetEl || section.contains(targetEl)) {
        break;
      }
    }
  }

  function scrollToTarget(targetOrHash) {
    const target =
      typeof targetOrHash === "string"
        ? document.querySelector(targetOrHash)
        : targetOrHash;

    if (!target) return;

    revealUpTo(target);

    if (lenis && !prefersReduced()) {
      lenis.scrollTo(target, { offset: -76 });
    } else {
      target.scrollIntoView({ behavior: prefersReduced() ? "auto" : "smooth" });
    }
  }

  function pause() {
    if (lenis) {
      lenis.stop();
    }
  }

  function resume() {
    if (lenis && !prefersReduced()) {
      lenis.start();
    }
    document.documentElement.classList.remove("lenis-stopped");
  }

  if (typeof reducedMotionQuery.addEventListener === "function") {
    reducedMotionQuery.addEventListener("change", () => {
      if (prefersReduced()) {
        destroyMotion();
      } else if (!initialized) {
        init();
      }
    });
  }

  return {
    init,
    refreshAfterRerender,
    scrollToTarget,
    pause,
    resume,
  };
}
