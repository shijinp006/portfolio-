"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { setReady } from "@/lib/ready";
import { loadingTips } from "@/data/profile";

const MIN_TIME = 2200;

export default function Loader() {
  const root = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const pct = useRef<HTMLSpanElement>(null);
  const [tip, setTip] = useState(0);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const start = performance.now();
    const progress = { v: 0 };

    const tipTimer = window.setInterval(() => setTip((t) => (t + 1) % loadingTips.length), 1100);

    const loaded = new Promise<void>((resolve) => {
      if (document.readyState === "complete") resolve();
      else window.addEventListener("load", () => resolve(), { once: true });
    });
    const fonts = document.fonts ? document.fonts.ready.then(() => undefined) : Promise.resolve();
    const poster = new Promise<void>((resolve) => {
      const img = new Image();
      img.onload = img.onerror = () => resolve();
      img.src = "/poster-shijin.webp";
    });

    // Fake-but-honest progress: crawls to 85% then completes when assets are in.
    const crawl = gsap.to(progress, {
      v: 85,
      duration: MIN_TIME / 1000,
      ease: "power2.out",
      onUpdate: () => {
        if (bar.current) bar.current.style.transform = `scaleX(${progress.v / 100})`;
        if (pct.current) pct.current.textContent = String(Math.round(progress.v)).padStart(2, "0");
      },
    });

    let cancelled = false;
    Promise.all([loaded, fonts, poster]).then(() => {
      const wait = Math.max(0, MIN_TIME - (performance.now() - start));
      window.setTimeout(() => {
        if (cancelled) return;
        crawl.kill();
        gsap
          .timeline({
            onComplete: () => {
              setGone(true);
            },
          })
          .to(progress, {
            v: 100,
            duration: 0.4,
            ease: "power1.inOut",
            onUpdate: () => {
              if (bar.current) bar.current.style.transform = `scaleX(${progress.v / 100})`;
              if (pct.current) pct.current.textContent = String(Math.round(progress.v));
            },
          })
          .add(() => setReady(), "+=0.05")
          .to(root.current, { clipPath: "inset(0 0 100% 0)", duration: 1.1, ease: "expo.inOut" }, "<");
      }, wait);
    });

    return () => {
      cancelled = true;
      window.clearInterval(tipTimer);
      crawl.kill();
    };
  }, []);

  if (gone) return null;

  return (
    <div ref={root} className="loader" aria-hidden="true">
      <div className="loader__sky" />
      <div className="loader__sun" />
      <div className="loader__center">
        <div className="loader__logo">
          <span className="grad-text">SHIJIN</span>
          <span className="loader__badge">P</span>
        </div>
        <p className="loader__role">Full Stack Web Developer</p>
      </div>
      <div className="loader__bottom">
        <p className="loader__tip" key={tip}>
          {loadingTips[tip]}
        </p>
        <div className="loader__meter">
          <div className="loader__track">
            <div ref={bar} className="loader__bar" />
          </div>
          <span className="loader__pct">
            <span ref={pct}>00</span>%
          </span>
        </div>
      </div>
    </div>
  );
}
