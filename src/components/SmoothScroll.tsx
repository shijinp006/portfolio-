"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { setLenis } from "@/lib/lenis";
import { isReady, onReady } from "@/lib/ready";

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
    const off = onReady(() => {
      lenis.start();
      ScrollTrigger.refresh();
    });

    // Fonts change layout -> recalc trigger positions once they land.
    document.fonts?.ready.then(() => ScrollTrigger.refresh());

    return () => {
      off();
      gsap.ticker.remove(tick);
      lenis.destroy();
      setLenis(null);
    };
  }, []);

  return null;
}
