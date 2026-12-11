"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { arsenal, gear, safehouses } from "@/data/profile";

const C = 200; // wheel centre in the 400x400 viewBox
const R_OUT = 192;
const R_IN = 92;
const GAP = 1.8; // degrees between segments

const rad = (d: number) => (d * Math.PI) / 180;
const pt = (r: number, a: number) => [+(C + r * Math.cos(rad(a))).toFixed(2), +(C + r * Math.sin(rad(a))).toFixed(2)];

function sectorPath(a0: number, a1: number) {
  const [x0, y0] = pt(R_OUT, a0);
  const [x1, y1] = pt(R_OUT, a1);
  const [x2, y2] = pt(R_IN, a1);
  const [x3, y3] = pt(R_IN, a0);
  return `M${x0} ${y0} A${R_OUT} ${R_OUT} 0 0 1 ${x1} ${y1} L${x2} ${y2} A${R_IN} ${R_IN} 0 0 0 ${x3} ${y3} Z`;
}

export default function Arsenal() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const hovering = useRef(false);
  const inView = useRef(false);
  const step = 360 / arsenal.length;

  // Auto-cycle the wheel while it's on screen and not being hovered
  useEffect(() => {
    const id = window.setInterval(() => {
      if (inView.current && !hovering.current) setActive((a) => (a + 1) % arsenal.length);
    }, 2200);
    return () => window.clearInterval(id);
  }, []);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      ScrollTrigger.create({
        trigger: root.current,
        start: "top 70%",
        end: "bottom 30%",
        onToggle: (self) => (inView.current = self.isActive),
      });

      gsap.from(q(".js-seg"), {
        scale: 0.3,
        rotate: -60,
        autoAlpha: 0,
        svgOrigin: `${C} ${C}`,
        duration: 1.1,
        stagger: 0.06,
        ease: "back.out(1.4)",
        scrollTrigger: { trigger: q(".js-wheel")[0], start: "top 78%", toggleActions: "play none none reverse" },
      });
      gsap.from(q(".js-core"), {
        scale: 0,
        duration: 1,
        ease: "expo.out",
        delay: 0.3,
        scrollTrigger: { trigger: q(".js-wheel")[0], start: "top 78%", toggleActions: "play none none reverse" },
      });
    },
    { scope: root }
  );

  const current = arsenal[active];

  return (
    <section ref={root} id="arsenal" className="section arsenal">
      <div className="container arsenal__grid">
        <div className="arsenal__copy">
          <header className="sec-head">
            <span className="sec-num">02</span>
            <h2 className="sec-title" data-split>
              The <span className="grad-text">Arsenal</span>
            </h2>
          </header>
          <p className="arsenal__lead" data-fade>
            Pick your weapon. Everything I bring to a job — from pixel-perfect frontends to the APIs and databases that
            power them.
          </p>

          <div className="loadout" data-fade>
            <h3>Gear</h3>
            <ul className="chips">
              {gear.map((g) => (
                <li key={g}>{g}</li>
              ))}
            </ul>
          </div>
          <div className="loadout" data-fade>
            <h3>Safehouses · Hosting</h3>
            <ul className="chips chips--alt">
              {safehouses.map((g) => (
                <li key={g}>{g}</li>
              ))}
            </ul>
          </div>
          <p className="arsenal__hint" data-fade>
            Hover or tap a slot to select
          </p>
        </div>

        <div
          className="wheel js-wheel"
          onMouseLeave={() => {
            hovering.current = false;
          }}
        >
          <svg viewBox="0 0 400 400" className="wheel__svg" role="list" aria-label="Skills">
            <defs>
              <linearGradient id="segActive" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#ffb547" />
                <stop offset="50%" stopColor="#ff2e88" />
                <stop offset="100%" stopColor="#8b2cf5" />
              </linearGradient>
            </defs>
            {arsenal.map((s, i) => {
              const mid = -90 + i * step;
              const a0 = mid - step / 2 + GAP / 2;
              const a1 = mid + step / 2 - GAP / 2;
              const [lx, ly] = pt((R_IN + R_OUT) / 2, mid);
              const [dx, dy] = [Math.cos(rad(mid)) * 10, Math.sin(rad(mid)) * 10];
              const on = i === active;
              return (
                <g
                  key={s.name}
                  className={`js-seg wheel__seg${on ? " is-on" : ""}`}
                  role="listitem"
                  tabIndex={0}
                  aria-label={`${s.name}, ${s.tag}`}
                  onMouseEnter={() => {
                    hovering.current = true;
                    setActive(i);
                  }}
                  onFocus={() => setActive(i)}
                  onClick={() => setActive(i)}
                >
                  <g className="wheel__move" style={{ transform: on ? `translate(${dx}px, ${dy}px)` : undefined }}>
                    <path d={sectorPath(a0, a1)} className="wheel__path" />
                    <text x={lx} y={ly} className="wheel__label" textAnchor="middle" dominantBaseline="middle">
                      {s.name}
                    </text>
                  </g>
                </g>
              );
            })}
          </svg>
          <div className="wheel__core js-core">
            <span className="wheel__tag">{current.tag}</span>
            <strong className="wheel__name" key={current.name}>
              {current.name}
            </strong>
            <p className="wheel__blurb">{current.blurb}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
