"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { THEME } from "@/lib/theme";

// Neon LED strips, like the shelf lights in the poster.
// [left %, top in vh of a 150vh-tall layer, width %, colour]. Fixed, so server and browser match.
const LEDS: [number, number, number, "pink" | "purple" | "orange"][] = [
  [0, 16, 34, "pink"],
  [66, 33, 34, "purple"],
  [0, 61, 26, "orange"],
  [72, 86, 28, "pink"],
  [0, 112, 30, "purple"],
  [64, 130, 36, "orange"],
];

/** Fixed neon-sunset wall behind the whole page (IT theme only). Drifts slowly as you scroll. */
export default function SiteBg() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (THEME !== "it") return;
      const q = gsap.utils.selector(root);
      const scrub = { start: 0, end: "max", scrub: 1.2, invalidateOnRefresh: true };
      // two depths: the glow moves a little, the LED strips more
      gsap.to(q(".js-sbg-glow"), { yPercent: -18, ease: "none", scrollTrigger: { ...scrub } });
      gsap.to(q(".js-sbg-near"), { yPercent: -45, ease: "none", scrollTrigger: { ...scrub } });
    },
    { scope: root }
  );

  if (THEME !== "it") return null;

  return (
    <div ref={root} className="sitebg" aria-hidden="true">
      <div className="sitebg__glow js-sbg-glow" />
      <div className="sitebg__grid" />
      <div className="sitebg__layer js-sbg-near">
        {LEDS.map(([left, top, width, tone], i) => (
          <span
            key={i}
            className={`sitebg__led sitebg__led--${tone}`}
            style={{ left: `${left}%`, top: `${top / 1.5}%`, width: `${width}%` }}
          />
        ))}
      </div>
      <div className="sitebg__scan" />
    </div>
  );
}
