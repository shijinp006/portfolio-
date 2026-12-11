"use client";

import { useEffect, useRef } from "react";
import type { CSSProperties } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { heists } from "@/data/profile";
import { setReady } from "@/lib/ready";
import { whenRevealed } from "@/lib/transition";
import MockUI from "@/components/MockUI";
import TransitionLink from "@/components/TransitionLink";

const live = heists.filter((h) => h.status === "Live").length;
const tools = new Set(heists.flatMap((h) => h.crew)).size;

export default function ProjectsBoard() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    (_ctx, contextSafe) => {
      const q = gsap.utils.selector(root);
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      gsap.set(q(".js-board-in"), { autoAlpha: 0, y: 40 });
      gsap.set(q(".js-job"), { autoAlpha: 0, y: 90, rotate: 1.5 });

      // Start once the page wipe lifts (or right away on a direct visit).
      const start = contextSafe!(() => {
        gsap.to(q(".js-board-in"), { autoAlpha: 1, y: 0, duration: 1.1, ease: "expo.out", stagger: 0.08, delay: 0.15 });
        ScrollTrigger.batch(q(".js-job"), {
          start: "top 92%",
          once: true,
          onEnter: (els) =>
            gsap.to(els, {
              autoAlpha: 1,
              y: 0,
              rotate: 0,
              duration: 1.2,
              ease: "expo.out",
              stagger: 0.12,
              delay: 0.25,
              clearProps: "transform",
            }),
        });
      });
      const off = whenRevealed(start);
      return () => off();
    },
    { scope: root }
  );

  // No loading screen on this page: let smooth scrolling start straight away.
  useEffect(() => setReady(), []);

  return (
    <div ref={root} className="board">
      <header className="hud board__hud">
        <TransitionLink href="/" label="Back to base" className="hud__brand" aria-label="Shijin P, home">
          <span className="hud__mark">SP</span>
          <span className="hud__name">
            Shijin P<small>Full Stack Dev</small>
          </span>
        </TransitionLink>
        <TransitionLink href="/" scrollTo="#heists" label="Back to base" className="btn btn--ghost btn--sm board__back">
          <span aria-hidden="true">←</span> Back
        </TransitionLink>
      </header>

      <main className="container board__main">
        <header className="board__head">
          <span className="sec-num js-board-in">04</span>
          <h1 className="board__title js-board-in">
            The heist <span className="grad-text">board</span>
          </h1>
          <p className="board__lead js-board-in">
            Every job I&apos;ve planned, built and shipped: live client apps, products, and the projects I learned on.
          </p>
          <ul className="board__stats js-board-in">
            <li>
              <b>{heists.length}</b> jobs
            </li>
            <li>
              <b>{live}</b> live
            </li>
            <li>
              <b>{tools}</b> tools used
            </li>
          </ul>
        </header>

        <div className="board__grid">
          {heists.map((h, i) => (
            <article key={h.title} className="job js-job" style={{ "--accent": h.accent } as CSSProperties}>
              <div className="job__visual" aria-hidden="true">
                <MockUI kind={h.mock} />
              </div>
              <div className="job__body">
                <span className="heist__code">
                  {String(i + 1).padStart(2, "0")} — {h.codename}
                </span>
                <h2 className="job__title">{h.title}</h2>
                <p className="heist__sub">{h.subtitle}</p>
                <ul className="heist__loot">
                  {h.loot.map((l) => (
                    <li key={l}>{l}</li>
                  ))}
                </ul>
                <div className="heist__crew">
                  {h.crew.map((c) => (
                    <span key={c}>{c}</span>
                  ))}
                </div>
                <div className="heist__actions">
                  <span className={`heist__status${h.status === "Live" ? " is-live" : ""}`}>
                    <i className="dot" /> {h.status}
                  </span>
                  {h.link && (
                    <a className="btn btn--primary btn--sm" href={h.link} target="_blank" rel="noreferrer">
                      Visit app ↗
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        <section className="board__cta js-job">
          <div>
            <h2>Got a job for me?</h2>
            <p>Full-time roles and freelance work. I reply quickly.</p>
          </div>
          <TransitionLink href="/" scrollTo="#contact" label="Contact" className="btn btn--primary">
            Let&apos;s talk <span aria-hidden="true">→</span>
          </TransitionLink>
        </section>
      </main>
    </div>
  );
}
