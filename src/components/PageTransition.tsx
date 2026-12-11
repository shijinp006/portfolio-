"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { gsap } from "@/lib/gsap";
import { registerOverlay, revealStarted } from "@/lib/transition";

/**
 * Full-screen "mission loading" wipe between pages.
 * Lives in the root layout, so it stays on screen while the route changes underneath it.
 */
export default function PageTransition() {
  const root = useRef<HTMLDivElement>(null);
  const title = useRef<HTMLSpanElement>(null);
  const pathname = usePathname();
  // Settles once the cover animation (incl. its title + meter) has fully played.
  const pending = useRef<Promise<void> | null>(null);
  const safety = useRef<gsap.core.Tween | null>(null);

  const reveal = useRef<() => void>(() => {});

  useEffect(() => {
    const el = root.current!;
    const q = gsap.utils.selector(el);
    const sheets = q(".pt__bar, .pt__panel");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const reset = () => {
      gsap.set(el, { autoAlpha: 0, pointerEvents: "none" });
      gsap.set(sheets, { xPercent: 115, skewX: -14 });
      gsap.set(q(".pt__content"), { autoAlpha: 1, y: 0 });
      gsap.set(q(".pt__title-inner"), { yPercent: 110 });
      gsap.set(q(".pt__kicker, .pt__star"), { autoAlpha: 0, y: 14 });
      gsap.set(q(".pt__meter i"), { scaleX: 0 });
    };
    reset();

    registerOverlay({
      cover: (label) => {
        if (title.current) title.current.textContent = label;
        safety.current?.kill();
        gsap.killTweensOf([el, ...sheets]);
        reset();
        gsap.set(el, { autoAlpha: 1, pointerEvents: "auto" });

        let covered!: () => void;
        const isCovered = new Promise<void>((res) => (covered = res));

        const tl = gsap.timeline();
        if (reduced) {
          gsap.set(sheets, { xPercent: 0 });
          gsap.set(q(".pt__title-inner, .pt__kicker, .pt__star"), { yPercent: 0, y: 0, autoAlpha: 1 });
          gsap.set(q(".pt__meter i"), { scaleX: 1 });
          tl.from(el, { autoAlpha: 0, duration: 0.25 }).add(covered);
        } else {
          tl.to(sheets, { xPercent: 0, duration: 0.8, ease: "expo.inOut", stagger: 0.08 })
            .add(covered)
            .to(q(".pt__kicker"), { autoAlpha: 1, y: 0, duration: 0.4, ease: "power3.out" }, "-=0.3")
            .to(q(".pt__title-inner"), { yPercent: 0, duration: 0.7, ease: "expo.out" }, "<")
            .to(q(".pt__star"), { autoAlpha: 1, y: 0, duration: 0.3, ease: "back.out(3)", stagger: 0.06 }, "-=0.45")
            .to(q(".pt__meter i"), { scaleX: 1, duration: 0.75, ease: "power2.inOut" }, "<");
        }

        pending.current = new Promise<void>((res) => tl.eventCallback("onComplete", () => res()));
        // If the route never changes (offline, error), don't leave the screen covered.
        safety.current = gsap.delayedCall(8, () => reveal.current());
        return isCovered;
      },
    });

    reveal.current = () => {
      safety.current?.kill();
      pending.current = null;
      revealStarted();
      const tl = gsap.timeline({ onComplete: reset });
      if (reduced) {
        tl.to(el, { autoAlpha: 0, duration: 0.3 });
        return;
      }
      tl.to(q(".pt__content"), { autoAlpha: 0, y: -40, duration: 0.35, ease: "power2.in" }).to(
        [...sheets].reverse(),
        { xPercent: -115, duration: 0.85, ease: "expo.inOut", stagger: 0.07 },
        "-=0.1"
      );
    };

    return () => registerOverlay(null);
  }, []);

  // The new page has rendered under the cover: lift it once the cover has finished playing.
  useEffect(() => {
    const waiting = pending.current;
    if (!waiting) return;
    let live = true;
    waiting.then(() => {
      if (live) requestAnimationFrame(() => reveal.current());
    });
    return () => {
      live = false;
    };
  }, [pathname]);

  return (
    <div ref={root} className="pt" aria-hidden="true">
      <div className="pt__bar pt__bar--1" />
      <div className="pt__bar pt__bar--2" />
      <div className="pt__bar pt__bar--3" />
      <div className="pt__panel" />
      <div className="pt__content">
        <span className="pt__kicker">Now entering</span>
        <strong className="pt__title">
          <span ref={title} className="pt__title-inner">
            Heist board
          </span>
        </strong>
        <span className="pt__stars">
          {[0, 1, 2, 3, 4].map((i) => (
            <span key={i} className="pt__star">
              ★
            </span>
          ))}
        </span>
        <span className="pt__meter">
          <i />
        </span>
      </div>
    </div>
  );
}
