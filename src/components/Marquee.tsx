"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { getLenis } from "@/lib/lenis";

const ROW_A = ["Available for hire", "Full Stack", "React.js", "Next.js", "Node.js"];
const ROW_B = ["Express", "MongoDB", "MySQL", "REST APIs", "Ships to prod"];

function Row({ words, className }: { words: string[]; className: string }) {
  const chunk = (
    <span className="marquee__chunk">
      {words.map((w) => (
        <span key={w} className="marquee__item">
          {w}
          <span className="marquee__star">★</span>
        </span>
      ))}
    </span>
  );
  return (
    <div className={`marquee__row ${className}`}>
      {chunk}
      {chunk}
    </div>
  );
}

export default function Marquee() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const rows = [q(".js-row-a")[0], q(".js-row-b")[0]] as HTMLElement[];
      const pos = [0, 0];
      const dirs = [-1, 1];
      let speed = 1;
      let skew = 0;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      // Base drift + boost from scroll velocity (and it flips with scroll direction)
      const tick = () => {
        const v = getLenis()?.velocity ?? 0;
        const target = 1 + Math.min(Math.abs(v) * 0.35, 14);
        speed += (target - speed) * 0.08;
        skew += (gsap.utils.clamp(-12, 12, v * 0.6) - skew) * 0.1;
        const flip = v < -0.5 ? -1 : 1;
        rows.forEach((row, i) => {
          const half = row.scrollWidth / 2;
          if (!half) return;
          pos[i] += dirs[i] * flip * (reduced ? 0 : 0.7 * speed);
          pos[i] = gsap.utils.wrap(-half, 0, pos[i]);
          row.style.transform = `translate3d(${pos[i]}px,0,0) skewX(${(-skew * dirs[i]).toFixed(2)}deg)`;
        });
      };
      gsap.ticker.add(tick);
      return () => gsap.ticker.remove(tick);
    },
    { scope: root }
  );

  return (
    <div ref={root} className="marquee" aria-hidden="true">
      <div className="marquee__band marquee__band--a">
        <Row words={ROW_A} className="js-row-a" />
      </div>
      <div className="marquee__band marquee__band--b">
        <Row words={ROW_B} className="js-row-b" />
      </div>
    </div>
  );
}
