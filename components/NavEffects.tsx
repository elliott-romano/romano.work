"use client";

import { useEffect } from "react";

// Page-level nav behavior from the old script.js:
// - keeps --nav-h in sync with the nav's height
// - on the Work page, hides the nav until the intro text has shrunk on scroll
// - on other pages, shows the nav straight away
export default function NavEffects({ hasHero }: { hasHero: boolean }) {
  useEffect(() => {
    const body = document.body;
    const root = document.documentElement;
    const navEl = document.querySelector<HTMLElement>("nav");
    const titleBlend = document.querySelector<HTMLElement>(".title-blend");

    const setNavHeight = () => {
      if (navEl) root.style.setProperty("--nav-h", navEl.offsetHeight + "px");
    };
    setNavHeight();
    const ro = navEl && "ResizeObserver" in window ? new ResizeObserver(setNavHeight) : null;
    if (ro && navEl) ro.observe(navEl);
    document.fonts?.ready.then(setNavHeight);
    window.addEventListener("resize", setNavHeight);

    const showNav = (show: boolean) => {
      body.classList.toggle("nav-active", show);
      if (navEl) {
        navEl.style.opacity = show ? "1" : "0";
        navEl.style.pointerEvents = show ? "auto" : "none";
      }
      if (titleBlend) titleBlend.style.opacity = show ? "1" : "0";
    };

    let rafId = 0;
    const heroSection = hasHero ? document.querySelector<HTMLElement>(".hero-section") : null;
    body.classList.toggle("has-hero", !!heroSection);

    if (!heroSection) {
      showNav(true);
    } else {
      const SHRINK_DISTANCE = 500;
      let lastP = -1;
      const updateHero = () => {
        const rect = heroSection.getBoundingClientRect();
        const p = Math.max(0, Math.min(1, -rect.top / SHRINK_DISTANCE));
        if (p !== lastP) {
          lastP = p;
          heroSection.style.setProperty("--p", String(p));
          root.style.setProperty("--p", String(p));
          showNav(p >= 0.95);
        }
        rafId = requestAnimationFrame(updateHero);
      };
      rafId = requestAnimationFrame(updateHero);
    }

    return () => {
      cancelAnimationFrame(rafId);
      ro?.disconnect();
      window.removeEventListener("resize", setNavHeight);
      body.classList.remove("has-hero", "nav-active");
      root.style.removeProperty("--p");
    };
  }, [hasHero]);

  return null;
}
