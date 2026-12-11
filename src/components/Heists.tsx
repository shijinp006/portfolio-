"use client";

import { useRef } from "react";
import type { CSSProperties } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { heists } from "@/data/profile";

function MockUI({ variant }: { variant: number }) {
  if (variant === 0) {
    // Purchase orders table
    return (
      <div className="mock">
        <div className="mock__bar">
          <i />
          <i />
          <i />
          <span>admin.fawri.in</span>
        </div>
        <div className="mock__body">
          <div className="mock__row mock__row--head">
            <span>PO #</span>
            <span>Items</span>
            <span>Status</span>
          </div>
          {["PO-1042", "PO-1041", "PO-1040", "PO-1039", "PO-1038"].map((po, i) => (
            <div className="mock__row" key={po}>
              <span>{po}</span>
              <span className="mock__line" style={{ width: `${70 - i * 9}%` }} />
              <span className={`mock__pill ${i % 3 === 0 ? "is-warn" : "is-ok"}`}>{i % 3 === 0 ? "Pending" : "Approved"}</span>
            </div>
          ))}
          <div className="mock__upload">⬆ Drop documents here</div>
        </div>
      </div>
    );
  }
  if (variant === 1) {
    // Trip tracking
    return (
      <div className="mock">
        <div className="mock__bar">
          <i />
          <i />
          <i />
          <span>dispatch · live trips</span>
        </div>
        <div className="mock__body mock__body--map">
          <svg viewBox="0 0 300 160" className="mock__map" aria-hidden="true">
            <path d="M20 130 C 70 120, 80 60, 140 70 S 230 30, 280 40" className="mock__route" />
            <circle cx="20" cy="130" r="6" className="mock__node" />
            <circle cx="140" cy="70" r="6" className="mock__node" />
            <circle cx="280" cy="40" r="6" className="mock__node mock__node--end" />
            <circle r="5" className="mock__truck">
              <animateMotion dur="5s" repeatCount="indefinite" path="M20 130 C 70 120, 80 60, 140 70 S 230 30, 280 40" />
            </circle>
          </svg>
          {["Trip #208 · Driver A", "Trip #207 · Driver K", "Trip #206 · Driver R"].map((t, i) => (
            <div className="mock__row" key={t}>
              <span>{t}</span>
              <span className={`mock__pill ${i === 0 ? "is-warn" : "is-ok"}`}>{i === 0 ? "En route" : "Delivered"}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }
  // Storefront
  return (
    <div className="mock">
      <div className="mock__bar">
        <i />
        <i />
        <i />
        <span>e-cart · shop</span>
      </div>
      <div className="mock__body mock__grid">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <div className="mock__product" key={i}>
            <div className="mock__thumb" />
            <span className="mock__line" style={{ width: "80%" }} />
            <span className="mock__price">₹{(i + 2) * 249}</span>
          </div>
        ))}
        <div className="mock__cart">🛒 3 in cart · Checkout</div>
      </div>
    </div>
  );
}

export default function Heists() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const cards = q(".js-heist") as HTMLElement[];

      // Each card sinks back into the pile when the next one slides over it.
      // Only when the screen is tall enough for sticky stacking (see CSS, max-height: 600px).
      const mm = gsap.matchMedia();
      mm.add("(min-height: 601px)", () => {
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
          {heists.map((h, i) => (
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
                <MockUI variant={i} />
              </div>
              <div className="heist__shade js-shade" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
