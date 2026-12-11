"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { onReady } from "@/lib/ready";
import { scrollToTarget } from "@/lib/lenis";
import { Palm, Stars, Towers } from "./Art";
import { profile } from "@/data/profile";

/** Sum offsetLeft/Top up to `stop` — layout values, unaffected by transforms. */
function offsetWithin(el: HTMLElement, stop: HTMLElement) {
  let x = 0;
  let y = 0;
  let node: HTMLElement | null = el;
  while (node && node !== stop) {
    x += node.offsetLeft;
    y += node.offsetTop;
    node = node.offsetParent as HTMLElement | null;
  }
  return { x, y };
}

// Hero poster + where the face sits in it (as a fraction of the image). Update both if you swap the poster.
const POSTER = { src: "/poster-shijin.webp", w: 1107, h: 1421, faceX: 0.53, faceY: 0.205 };

/** Face position inside the poster box, matching CSS object-fit: cover + object-position: 50% 0%. */
function faceOrigin(box: HTMLElement) {
  const w = box.offsetWidth;
  const h = box.offsetHeight;
  const s = Math.max(w / POSTER.w, h / POSTER.h);
  const iw = POSTER.w * s;
  const ih = POSTER.h * s;
  const left = (w - iw) / 2;
  return `${left + POSTER.faceX * iw}px ${POSTER.faceY * ih}px`;
}

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);

      /* ---------- 1. Intro, plays once the loading screen lifts ---------- */
      gsap.set(q(".js-intro-poster"), { scale: 1.15, autoAlpha: 0 });
      gsap.set(q(".js-intro-panel"), { autoAlpha: 0, y: 60 });
      gsap.set(q(".js-intro-logo"), { yPercent: 115 });
      gsap.set(q(".js-intro-tag"), { autoAlpha: 0, y: 24 });
      gsap.set(q(".js-intro-hint"), { autoAlpha: 0, y: 10 });

      const offReady = onReady(() => {
        gsap
          .timeline({ defaults: { ease: "expo.out" } })
          .to(q(".js-intro-poster"), { scale: 1, autoAlpha: 1, duration: 1.8 })
          .to(q(".js-intro-panel"), { autoAlpha: 1, y: 0, duration: 1.3, stagger: 0.09 }, "-=1.4")
          .to(q(".js-intro-logo"), { yPercent: 0, duration: 1.3, stagger: 0.08 }, "-=1.2")
          .to(q(".js-intro-tag"), { autoAlpha: 1, y: 0, duration: 0.9 }, "-=0.9")
          .to(q(".js-intro-hint"), { autoAlpha: 1, y: 0, duration: 0.8 }, "-=0.5");
      });

      /* ---------- 2. Scroll: zoom into the poster, through the name ---------- */
      const inner = q(".js-mask-inner")[0] as HTMLElement;
      const letterI = q(".js-mask-i")[0] as HTMLElement;
      const origin = () => {
        const { x, y } = offsetWithin(letterI, inner);
        return `${x + letterI.offsetWidth / 2}px ${y + letterI.offsetHeight * 0.52}px`;
      };

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "+=330%",
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      tl
        // poster scene breaks apart and dives in
        .to(q(".js-hint"), { autoAlpha: 0, duration: 0.5 }, 0)
        .to(q(".js-logo-wrap"), { yPercent: 70, autoAlpha: 0, duration: 2 }, 0)
        .to(q(".js-col-left"), { xPercent: -130, rotate: -6, autoAlpha: 0, duration: 2.6, ease: "power2.in" }, 0)
        .to(q(".js-col-right"), { xPercent: 130, rotate: 6, autoAlpha: 0, duration: 2.6, ease: "power2.in" }, 0)
        // zoom straight into the face, wherever the crop puts it on this screen
        .fromTo(
          q(".js-poster-wrap"),
          { scale: 1, transformOrigin: () => faceOrigin(q(".js-poster-wrap")[0] as HTMLElement) },
          { scale: 3, duration: 4.6, ease: "power2.in" },
          0
        )
        .to(q(".js-bg"), { scale: 1.7, duration: 4.6 }, 0)
        .to(q(".js-poster-layer"), { autoAlpha: 0, duration: 1.6 }, 2.8)
        // the name appears, with the next world visible inside its letters
        .fromTo(q(".js-mask-text"), { scale: 0.8 }, { scale: 1, duration: 1.8, ease: "power2.out" }, 2.8)
        // fly through the "I"
        .fromTo(
          inner,
          { scale: 1, transformOrigin: origin },
          { scale: 95, duration: 4.4, ease: "power3.in", force3D: false },
          4.8
        )
        .fromTo(q(".js-scene"), { scale: 1.5 }, { scale: 1, duration: 5, ease: "power2.out" }, 4.8)
        .set(q(".js-mask"), { autoAlpha: 0 }, 9.2)
        // the new scene introduces itself
        .from(q(".js-scene-line"), { yPercent: 115, duration: 1.4, stagger: 0.25, ease: "power3.out" }, 8.9)
        .from(q(".js-scene-fade"), { autoAlpha: 0, y: 40, duration: 1.2, stagger: 0.18, ease: "power2.out" }, 9.3)
        .to({}, { duration: 1 });

      /* ---------- 3. Subtle mouse parallax on the poster world ---------- */
      if (window.matchMedia("(pointer: fine)").matches) {
        const bgX = gsap.quickTo(q(".js-par-bg"), "x", { duration: 1.2, ease: "power3" });
        const bgY = gsap.quickTo(q(".js-par-bg"), "y", { duration: 1.2, ease: "power3" });
        const pX = gsap.quickTo(q(".js-par-poster"), "x", { duration: 1, ease: "power3" });
        const pY = gsap.quickTo(q(".js-par-poster"), "y", { duration: 1, ease: "power3" });
        const onMove = (e: PointerEvent) => {
          const nx = e.clientX / window.innerWidth - 0.5;
          const ny = e.clientY / window.innerHeight - 0.5;
          bgX(nx * -40);
          bgY(ny * -30);
          pX(nx * 14);
          pY(ny * 10);
        };
        window.addEventListener("pointermove", onMove);
        return () => {
          window.removeEventListener("pointermove", onMove);
          offReady();
        };
      }
      return () => offReady();
    },
    { scope: root }
  );

  return (
    <section ref={root} id="top" className="hero">
      {/* Layer 1 — the world behind the name */}
      <div className="scene js-scene">
        {/* Comic-poster city like the poster's teal panel, framed by slanted side panels */}
        <div className="scene__sky" />
        <Towers className="scene__towers" />
        <div className="scene__ground" />
        <div className="scene__dots" />
        <div className="scene__side scene__side--l" aria-hidden="true">
          <div className="scene__side-fill">
            <Palm className="scene__palm" />
          </div>
        </div>
        <div className="scene__side scene__side--r" aria-hidden="true">
          <div className="scene__side-fill">
            <Palm className="scene__palm" flip />
          </div>
        </div>
        <div className="scene__content">
          <p className="scene__kicker js-scene-fade">Malappuram, Kerala · Shipping since 2024</p>
          <h2 className="scene__title">
            <span className="line">
              <span className="js-scene-line">Full Stack</span>
            </span>
            <span className="line">
              <span className="js-scene-line grad-text">Web Developer</span>
            </span>
          </h2>
          <p className="scene__sub js-scene-fade">
            2+ years building MERN apps end to end — React &amp; Next.js up front, Node &amp; Express behind, MongoDB
            &amp; MySQL underneath.
          </p>
          <div className="scene__cta js-scene-fade">
            <button className="btn btn--primary" onClick={() => scrollToTarget("#missions")}>
              View missions
            </button>
            <button className="btn btn--ghost" onClick={() => scrollToTarget("#contact")}>
              Hire me
            </button>
          </div>
        </div>
      </div>

      {/* Layer 2 — dark sheet with the name punched out (multiply blend) */}
      <div className="mask js-mask" aria-hidden="true">
        <div className="mask__inner js-mask-inner">
          <p className="mask__text js-mask-text">
            SH<span className="js-mask-i">I</span>JIN
          </p>
        </div>
      </div>

      {/* Layer 3 — the poster */}
      <div className="poster-layer js-poster-layer">
        <div className="hero__bg js-bg">
          <div className="hero__bg-img js-par-bg" />
        </div>
        <div className="hero__grid">
          <div className="hero__col hero__col--left js-col-left">
            <div className="panel panel--a js-intro-panel">
              <span className="panel__kicker">Class</span>
              <strong className="panel__big">
                Full
                <br />
                Stack
              </strong>
              <span className="panel__small">MERN · Next.js</span>
            </div>
            <div className="panel panel--b js-intro-panel">
              <strong className="panel__num">2+</strong>
              <span className="panel__kicker">Years in the game</span>
            </div>
          </div>

          <div className="poster js-poster-wrap">
            <div className="poster__inner js-intro-poster">
              <div className="poster__par js-par-poster">
                <Image
                  src={POSTER.src}
                  alt={`Illustrated poster of ${profile.name}`}
                  fill
                  priority
                  sizes="(max-width: 900px) 100vw, 70vh"
                  className="poster__img"
                />
              </div>
              <div className="poster__fade" />
            </div>
          </div>

          <div className="hero__col hero__col--right js-col-right">
            <div className="panel panel--c js-intro-panel">
              <span className="panel__kicker">Location</span>
              <strong className="panel__big">Malappuram</strong>
              <span className="panel__small">Kerala, India</span>
              <Palm className="panel__palm" />
            </div>
            <div className="panel panel--d js-intro-panel">
              <span className="panel__kicker">
                <i className="dot" /> Status
              </span>
              <strong className="panel__mid">Available for hire</strong>
              <Stars filled={5} className="panel__stars" />
            </div>
          </div>
        </div>
        <div className="hero__vignette" />

        <div className="hero__logo js-logo-wrap">
          <h1 className="logo">
            <span className="logo__clip">
              <span className="logo__word grad-text js-intro-logo">Shijin</span>
            </span>
            <span className="logo__clip">
              <span className="logo__p js-intro-logo">P</span>
            </span>
          </h1>
          <p className="logo__tag js-intro-tag">{profile.role}</p>
        </div>

        <div className="hero__hint js-hint">
          <span className="js-intro-hint">
            <span className="hero__mouse" />
            Scroll to enter
          </span>
        </div>
      </div>
    </section>
  );
}
