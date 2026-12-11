"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { setLenis } from "@/lib/lenis";
import { isReady, onReady } from "@/lib/ready";
import { takeScrollTarget } from "@/lib/transition";

export default function SmoothScroll() {
  useEffect(() => {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    window.scrollTo(0, 0);

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lenis = new Lenis({
      lerp: reduced ? 1 : 0.085,
      wheelMultiplier: 0.9,
      smoothWheel: !reduced,
    });
    setLenis(lenis);
    if (process.env.NODE_ENV !== "production") (window as unknown as { lenis: Lenis }).lenis = lenis;

    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Hold the page still until the loading screen is gone.
    if (!isReady()) lenis.stop();
    let jump = 0;
    const off = onReady(() => {
      lenis.start();
      ScrollTrigger.refresh();
      // Coming from another page with a target (e.g. "Back to heists"): start right there.
      // Next frame, so it lands after the router's own scroll-to-top.
      jump = requestAnimationFrame(() => {
        const target = takeScrollTarget();
        const el = target ? document.querySelector<HTMLElement>(target) : null;
        if (el) lenis.scrollTo(el, { immediate: true, force: true });
      });
    });

    // Fonts change layout -> recalc trigger positions once they land.
    document.fonts?.ready.then(() => ScrollTrigger.refresh());

    return () => {
      cancelAnimationFrame(jump);
      off();
      gsap.ticker.remove(tick);
      lenis.destroy();
      setLenis(null);
    };
  }, []);

  return null;
}
