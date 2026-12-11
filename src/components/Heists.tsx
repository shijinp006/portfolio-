"use client";

import { useRef } from "react";
import type { CSSProperties } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { heists } from "@/data/profile";
import MockUI from "@/components/MockUI";
import TransitionLink from "@/components/TransitionLink";

const featured = heists.filter((h) => h.featured);

export default function Heists() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const cards = q(".js-heist") as HTMLElement[];

      // Each card sinks back into the pile when the next one slides over it.
      // Only when the screen is tall enough for sticky stacking (see CSS, max-height: 450px).
      const mm = gsap.matchMedia();
      mm.add("(min-height: 451px)", () => {
        cards.forEach((card, i) => {
          const next = cards[i + 1];
          if (!next) return;
          gsap
            .timeline({
              scrollTrigger: { trigger: next, start: "top bottom", end: "top 20%", scrub: true },
            })
            .to(card, { scale: 0.9, rotateX: 8, yPercent: -4, ease: "none" }, 0)
            .to(card.querySelector(".js-shade"), { opacity: 0.65, ease: "none" }, 0);
        });
      });

      cards.forEach((card) => {
        const visual = card.querySelector(".js-visual");
        if (!visual || getComputedStyle(visual).display === "none") return;
        gsap.from(visual, {
          yPercent: 20,
          rotate: 4,
          autoAlpha: 0,
          duration: 1.4,
          ease: "expo.out",
          scrollTrigger: { trigger: card, start: "top 75%", toggleActions: "play none none reverse" },
        });
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <section ref={root} id="heists" className="section heists">
      <div className="container">
        <header className="sec-head">
          <span className="sec-num">04</span>
          <h2 className="sec-title" data-split>
            The <span className="grad-text">Heists</span>
          </h2>
          <p className="sec-lead" data-fade>
            Projects planned, executed and delivered to production.
          </p>
        </header>

        <div className="heists__stack">
          {featured.map((h, i) => (
            <article
              key={h.title}
              className="heist js-heist"
              style={{ "--accent": h.accent, "--i": i } as CSSProperties}
            >
              <div className="heist__info">
                <span className="heist__code">
                  0{i + 1} — {h.codename}
                </span>
                <h3 className="heist__title">{h.title}</h3>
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
              <div className="heist__visual js-visual">
                <MockUI kind={h.mock} />
              </div>
              <div className="heist__shade js-shade" />
            </article>
          ))}
        </div>

        <div className="heists__more" data-fade>
          <p>
            {heists.length} jobs on the board · {heists.filter((h) => h.status === "Live").length} live
          </p>
          <TransitionLink href="/projects" label="Heist board" className="btn btn--primary">
            View more heists <span aria-hidden="true">→</span>
          </TransitionLink>
        </div>
      </div>
    </section>
  );
}
