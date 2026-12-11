"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { scrollToTarget } from "@/lib/lenis";
import { missions } from "@/data/profile";

export default function Missions() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const track = q(".js-track")[0] as HTMLElement;
      const bar = q(".js-progress")[0] as HTMLElement;
      const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);

      // Vertical scroll drives a horizontal ride through the mission log
      const ride = gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            bar.style.transform = `scaleX(${self.progress})`;
          },
        },
      });

      // Per-card animations, timed against the horizontal movement
      q(".js-mission").forEach((card: HTMLElement) => {
        const items = card.querySelectorAll(".js-obj");
        const stamp = card.querySelector(".js-stamp");
        const big = card.querySelector(".js-bignum");
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: card,
            containerAnimation: ride,
            start: "left 75%",
            toggleActions: "play none none reverse",
          },
        });
        tl.from(items, { x: 40, autoAlpha: 0, duration: 0.6, stagger: 0.07, ease: "power3.out" })
          .from(stamp, { scale: 2.6, rotate: -40, autoAlpha: 0, duration: 0.55, ease: "back.out(2)" }, "-=0.2");

        gsap.fromTo(
          big,
          { xPercent: 30 },
          {
            xPercent: -30,
            ease: "none",
            scrollTrigger: { trigger: card, containerAnimation: ride, start: "left right", end: "right left", scrub: true },
          }
        );
      });

      gsap.from(q(".js-intro-title .line > span"), {
        yPercent: 110,
        duration: 1.2,
        stagger: 0.12,
        ease: "expo.out",
        scrollTrigger: { trigger: root.current, start: "top 70%", toggleActions: "play none none reverse" },
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} id="missions" className="missions">
      <div className="missions__track js-track">
        <div className="mission-intro">
          <span className="sec-num">03</span>
          <h2 className="mission-intro__title js-intro-title">
            <span className="line">
              <span>Mission</span>
            </span>
            <span className="line">
              <span className="grad-text">Log</span>
            </span>
          </h2>
          <p className="mission-intro__text">
            Three crews. Every objective cleared.
            <br />
            Keep scrolling <span aria-hidden="true">→</span>
          </p>
        </div>

        {missions.map((m) => (
          <article key={m.no} className={`mission js-mission mission--${m.status}`}>
            <span className="mission__bignum js-bignum" aria-hidden="true">
              {m.no}
            </span>
            <div className="mission__top">
              <span className="mission__no">Mission {m.no}</span>
              <span className="mission__period">{m.period}</span>
            </div>
            <h3 className="mission__company">{m.company}</h3>
            <p className="mission__role">{m.role}</p>
            <h4 className="mission__objh">Objectives</h4>
            <ul className="mission__obj">
              {m.objectives.map((o) => (
                <li key={o} className="js-obj">
                  <span className="tick" aria-hidden="true">
                    {m.status === "complete" ? "✓" : "◉"}
                  </span>
                  {o}
                </li>
              ))}
            </ul>
            <div className="mission__stamp js-stamp">{m.status === "complete" ? "Mission complete" : "In progress"}</div>
          </article>
        ))}

        <div className="mission-outro">
          <p className="mission-outro__kicker">Mission 04</p>
          <p className="mission-outro__title">
            Your team<span className="grad-text">?</span>
          </p>
          <button className="btn btn--primary" onClick={() => scrollToTarget("#contact")}>
            Start the mission
          </button>
        </div>
      </div>

      <div className="missions__progress" aria-hidden="true">
        <div className="missions__bar js-progress" />
      </div>
    </section>
  );
}
