"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { scrollToTarget } from "@/lib/lenis";
import { onReady } from "@/lib/ready";
import { Stars } from "./Art";

const NAV = [
  { id: "profile", label: "Profile" },
  { id: "arsenal", label: "Arsenal" },
  { id: "missions", label: "Missions" },
  { id: "heists", label: "Heists" },
  { id: "contact", label: "Contact" },
];

const money = new Intl.NumberFormat("en-US", { minimumIntegerDigits: 7 });

export default function Hud() {
  const root = useRef<HTMLElement>(null);
  const cash = useRef<HTMLSpanElement>(null);
  const [level, setLevel] = useState(0);
  const [activeId, setActiveId] = useState("");
  const [open, setOpen] = useState(false);

  // Close the mobile menu on Escape or when the screen gets wide again
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const mq = window.matchMedia("(min-width: 1101px)");
    const onMq = () => mq.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, [open]);

  useGSAP(
    () => {
      gsap.set(root.current, { autoAlpha: 0, y: -30 });
      const off = onReady(() => gsap.to(root.current, { autoAlpha: 1, y: 0, duration: 1, delay: 1.2, ease: "expo.out" }));

      const sections = NAV.map((n) => document.getElementById(n.id));

      // Cash counter = how far through the site you are.
      // Wanted level = how many sections you've reached (read straight from the layout).
      const update = (progress: number) => {
        if (cash.current) cash.current.textContent = money.format(Math.round(progress * 2_500_000));
        const line = window.innerHeight * 0.55;
        let idx = -1;
        sections.forEach((el, i) => {
          if (el && el.getBoundingClientRect().top <= line) idx = i;
        });
        setLevel(idx + 1);
        setActiveId(idx >= 0 ? NAV[idx].id : "");
      };

      ScrollTrigger.create({
        start: 0,
        end: "max",
        refreshPriority: -1,
        onUpdate: (self) => update(self.progress),
        onRefresh: (self) => update(self.progress),
      });
      return () => off();
    },
    { scope: root }
  );

  return (
    <header ref={root} className="hud">
      <button className="hud__brand" onClick={() => scrollToTarget(0)} aria-label="Back to top">
        <span className="hud__mark">SP</span>
        <span className="hud__name">
          Shijin P<small>Full Stack Dev</small>
        </span>
      </button>

      <nav className="hud__nav" aria-label="Sections">
        {NAV.map((n) => (
          <button
            key={n.id}
            className={activeId === n.id ? "is-active" : ""}
            onClick={() => scrollToTarget(`#${n.id}`)}
          >
            {n.label}
          </button>
        ))}
      </nav>

      <div className="hud__right">
        <div className="hud__stats">
          <span className="hud__cash">
            $<span ref={cash}>0,000,000</span>
          </span>
          <Stars count={5} filled={level} className="hud__stars" />
        </div>
        <button
          className={`hud__menu-btn${open ? " is-open" : ""}`}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="hud-drawer"
          onClick={() => setOpen((o) => !o)}
        >
          <span />
          <span />
        </button>
      </div>

      <nav id="hud-drawer" className={`hud__drawer${open ? " is-open" : ""}`} aria-label="Sections menu">
        {NAV.map((n, i) => (
          <button
            key={n.id}
            className={activeId === n.id ? "is-active" : ""}
            tabIndex={open ? 0 : -1}
            onClick={() => {
              setOpen(false);
              scrollToTarget(`#${n.id}`);
            }}
          >
            {n.label}
            <span>0{i + 1}</span>
          </button>
        ))}
      </nav>
    </header>
  );
}
