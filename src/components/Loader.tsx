"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { isReady, setReady } from "@/lib/ready";
import { loadingTips } from "@/data/profile";
import { NeonCode, Palm, Skyline } from "@/components/Art";
import { POSTER, THEME } from "@/lib/theme";

const MIN_TIME = 2600;
const POSTER_SRC = POSTER.src;

/** The intro "file" shown in the loader's code panel (IT theme). */
function CodeFile() {
  return (
    <pre className="lcode" aria-hidden="true">
      <span className="lcode__tab">shijin.ts</span>
      <code>
        <b className="k">const</b> <b className="v">shijin</b> = {"{"}
        {"\n"}  role: <b className="s">&quot;Full Stack Developer&quot;</b>,
        {"\n"}  stack: [<b className="s">&quot;React&quot;</b>, <b className="s">&quot;Next.js&quot;</b>, <b className="s">&quot;Node&quot;</b>, <b className="s">&quot;MongoDB&quot;</b>],
        {"\n"}  home: <b className="s">&quot;Malappuram, Kerala&quot;</b>,
        {"\n"}  coffee: <b className="n">Infinity</b>,
        {"\n"}{"}"};
        {"\n"}
        {"\n"}<b className="k">await</b> <b className="f">build</b>(shijin);
        {"\n"}<b className="f">ship</b>(<b className="s">&quot;portfolio&quot;</b>); <i className="c">{"// loading..."}</i>
      </code>
    </pre>
  );
}

export default function Loader() {
  const root = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const pct = useRef<HTMLSpanElement>(null);
  const poster = useRef<HTMLDivElement>(null);
  const [tip, setTip] = useState(0);
  // Only the first visit gets the loading screen; coming back from another page skips it.
  const [gone, setGone] = useState(isReady);

  useEffect(() => {
    if (isReady()) return;
    const el = root.current!;
    const q = gsap.utils.selector(el);
    const start = performance.now();
    const progress = { v: 0 };
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const tipTimer = window.setInterval(() => setTip((t) => (t + 1) % loadingTips.length), 1700);

    // Comic panels slide in one by one, then slowly push in while loading.
    // In a context so a cleanup (e.g. React dev double-run) restores the elements instead of leaving them hidden.
    const ctx = gsap.context(() => {
      if (reduced) return;
      gsap
        .timeline()
        .from(q(".js-lpanel"), {
          autoAlpha: 0,
          xPercent: (i) => [-6, 6, 6][i] ?? 0,
          yPercent: (i) => [0, -8, 8][i] ?? 0,
          duration: 1.1,
          ease: "expo.out",
          stagger: 0.16,
        })
        .fromTo(
          q(".js-lpanel-img"),
          { scale: 1.3 },
          { scale: 1, duration: 7, ease: "power2.out", stagger: 0.16 },
          0
        )
        .from(q(".js-lbrand"), { yPercent: 60, autoAlpha: 0, duration: 0.9, ease: "back.out(1.6)" }, 0.45)
        .from(q(".js-lcap"), { scale: 0, rotate: -20, duration: 0.5, ease: "back.out(2.4)", stagger: 0.12 }, 0.7)
        .from(q(".js-lfoot"), { y: 20, autoAlpha: 0, duration: 0.6, ease: "power3.out", stagger: 0.08 }, 0.6);
    }, el);

    const loaded = new Promise<void>((resolve) => {
      if (document.readyState === "complete") resolve();
      else window.addEventListener("load", () => resolve(), { once: true });
    });
    const fonts = document.fonts ? document.fonts.ready.then(() => undefined) : Promise.resolve();
    const posterReady = new Promise<void>((resolve) => {
      const img = new Image();
      img.onload = img.onerror = () => {
        poster.current?.classList.add("is-loaded");
        resolve();
      };
      img.src = POSTER_SRC;
    });

    const draw = () => {
      if (bar.current) bar.current.style.transform = `scaleX(${progress.v / 100})`;
      if (pct.current) pct.current.textContent = String(Math.round(progress.v)).padStart(2, "0");
    };

    // Fake-but-honest progress: crawls to 85% then completes when assets are in.
    const crawl = gsap.to(progress, { v: 85, duration: MIN_TIME / 1000, ease: "power2.out", onUpdate: draw });

    let cancelled = false;
    Promise.all([loaded, fonts, posterReady]).then(() => {
      const wait = Math.max(0, MIN_TIME - (performance.now() - start));
      window.setTimeout(() => {
        if (cancelled) return;
        crawl.kill();
        gsap
          .timeline({ onComplete: () => setGone(true) })
          .to(progress, { v: 100, duration: 0.4, ease: "power1.inOut", onUpdate: draw })
          .add(() => setReady(), "+=0.05")
          // panels push towards the camera as the screen wipes away
          .to(q(".js-lpanel"), { scale: 1.12, duration: 1.1, ease: "expo.inOut" }, "<")
          .to(el, { clipPath: "inset(0 0 100% 0)", duration: 1.1, ease: "expo.inOut" }, "<");
      }, wait);
    });

    return () => {
      cancelled = true;
      window.clearInterval(tipTimer);
      crawl.kill();
      ctx.revert();
    };
  }, []);

  if (gone) return null;

  return (
    <div ref={root} className="loader" aria-hidden="true">
      <div className="loader__art">
        {/* 1: you */}
        <div className="lpanel lpanel--poster js-lpanel">
          <div ref={poster} className="lpanel__img lpanel__img--poster js-lpanel-img" />
        </div>

        {THEME === "it" ? (
          <>
            {/* 2: code editor */}
            <div className="lpanel lpanel--sunset js-lpanel">
              <div className="lpanel__img lpanel__img--code js-lpanel-img">
                <CodeFile />
              </div>
              <span className="lpanel__cap js-lcap">MERN · Next.js</span>
            </div>

            {/* 3: neon sign on the wall */}
            <div className="lpanel lpanel--city js-lpanel">
              <div className="lpanel__img lpanel__img--neon js-lpanel-img">
                <NeonCode className="lpanel__neon" />
                <span className="lpanel__neon-text">Developer</span>
              </div>
              <span className="lpanel__cap lpanel__cap--city js-lcap">Malappuram, Kerala</span>
            </div>
          </>
        ) : (
          <>
            {/* 2: sunset beach */}
            <div className="lpanel lpanel--sunset js-lpanel">
              <div className="lpanel__img lpanel__img--sunset js-lpanel-img">
                <div className="lpanel__sun" />
                <div className="lpanel__sea" />
                <Palm className="lpanel__palm" />
                <Palm className="lpanel__palm lpanel__palm--2" flip />
              </div>
              <span className="lpanel__cap js-lcap">MERN · Next.js</span>
            </div>

            {/* 3: neon city */}
            <div className="lpanel lpanel--city js-lpanel">
              <div className="lpanel__img lpanel__img--city js-lpanel-img">
                <div className="lpanel__moon" />
                <Skyline className="lpanel__skyline" />
              </div>
              <span className="lpanel__cap lpanel__cap--city js-lcap">Malappuram, Kerala</span>
            </div>
          </>
        )}
      </div>

      <div className="loader__foot">
        <div className="loader__brand js-lbrand">
          <div className="loader__logo">
            <span className="grad-text">SHIJIN</span>
            <span className="loader__badge">P</span>
          </div>
          <p className="loader__role">Full Stack Web Developer</p>
        </div>

        <div className="loader__status js-lfoot">
          <span className="loader__spinner" />
          <span className="loader__word">Loading</span>
          <span className="loader__pct">
            <span ref={pct}>00</span>%
          </span>
        </div>

        <p className="loader__tip js-lfoot" key={tip}>
          <b>Tip</b>
          <span>{loadingTips[tip].replace(/^TIP:\s*/i, "")}</span>
        </p>
      </div>

      <div className="loader__track">
        <div ref={bar} className="loader__bar" />
      </div>
    </div>
  );
}
