"use client";

import { gsap, SplitText, useGSAP } from "@/lib/gsap";

/** Site-wide scroll reveals: [data-split] headings rise line by line, [data-fade] blocks fade up. */
export default function Reveals() {
  useGSAP((_, contextSafe) => {
    let cancelled = false;
    const run = contextSafe!(() => {
      if (cancelled) return;
      document.querySelectorAll<HTMLElement>("[data-split]").forEach((el) => {
        SplitText.create(el, {
          type: "lines",
          mask: "lines",
          autoSplit: true,
          onSplit: (self) =>
            gsap.from(self.lines, {
              yPercent: 110,
              duration: 1.15,
              stagger: 0.1,
              ease: "expo.out",
              scrollTrigger: { trigger: el, start: "top 88%", toggleActions: "play none none reverse" },
            }),
        });
      });

      document.querySelectorAll<HTMLElement>("[data-fade]").forEach((el) => {
        gsap.from(el, {
          y: 50,
          autoAlpha: 0,
          duration: 1.1,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 92%", toggleActions: "play none none reverse" },
        });
      });
    });

    (document.fonts ? document.fonts.ready : Promise.resolve()).then(run);
    return () => {
      cancelled = true;
    };
  });

  return null;
}
