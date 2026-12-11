"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { scrollToTarget } from "@/lib/lenis";
import { profile } from "@/data/profile";
import { Stars } from "./Art";

export default function Contact() {
  const root = useRef<HTMLElement>(null);
  // Read the year in the browser after hydration: the page is pre-rendered at build time,
  // so a server-side year would go stale (and mismatch) once the calendar flips.
  const [year, setYear] = useState<number | null>(null);
  useEffect(() => setYear(new Date().getFullYear()), []);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      gsap
        .timeline({
          scrollTrigger: { trigger: q(".js-wanted")[0], start: "top 80%", toggleActions: "play none none reverse" },
        })
        .from(q(".js-wanted"), { y: -160, rotate: -24, autoAlpha: 0, duration: 1.2, ease: "bounce.out" })
        .from(q(".js-wanted .star"), { scale: 0, rotate: -90, duration: 0.45, stagger: 0.12, ease: "back.out(3)" }, "-=0.3");

      gsap.from(q(".js-contact-item"), {
        x: 60,
        autoAlpha: 0,
        stagger: 0.08,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: { trigger: q(".js-contact-list")[0], start: "top 88%", toggleActions: "play none none reverse" },
      });
    },
    { scope: root }
  );

  const links = [
    { label: "Email", value: profile.email, href: `mailto:${profile.email}` },
    { label: "Phone", value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, "")}` },
    { label: "LinkedIn", value: "in/shijin-p", href: profile.linkedin },
    { label: "GitHub", value: "shijinp006", href: profile.github },
    { label: "Base", value: profile.location, href: "" },
  ];

  return (
    <section ref={root} id="contact" className="section contact">
      <div className="contact__glow" />
      <div className="container contact__grid">
        <div className="wanted js-wanted">
          <p className="wanted__head">Wanted</p>
          <p className="wanted__sub">By great product teams</p>
          <div className="wanted__photo" role="img" aria-label={`Portrait of ${profile.name}`} />
          <p className="wanted__name">{profile.name}</p>
          <p className="wanted__for">For shipping full-stack apps end to end</p>
          <Stars filled={5} className="wanted__stars" />
          <p className="wanted__reward">
            <span>Reward</span>
            Your next great product
          </p>
        </div>

        <div className="contact__info">
          <span className="sec-num">05</span>
          <h2 className="contact__title" data-split>
            Let&apos;s pull off the <span className="grad-text">next job.</span>
          </h2>
          <p className="contact__lead" data-fade>
            Open to full-time roles and freelance work. Send a message and I&apos;ll get back to you quickly.
          </p>
          <div className="contact__btns" data-fade>
            <a className="btn btn--primary" href={`mailto:${profile.email}`}>
              Send an email
            </a>
            <a className="btn btn--ghost" href={profile.resume} download>
              Download resume
            </a>
          </div>
          <ul className="contact__list js-contact-list">
            {links.map((l) => (
              <li key={l.label} className="js-contact-item">
                <span className="contact__label">{l.label}</span>
                {l.href ? (
                  <a
                    href={l.href}
                    target={l.href.startsWith("http") ? "_blank" : undefined}
                    rel={l.href.startsWith("http") ? "noreferrer" : undefined}
                  >
                    {l.value} <span aria-hidden="true">↗</span>
                  </a>
                ) : (
                  <span>{l.value}</span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <footer className="footer container">
        <span>
          ©{year ? ` ${year}` : ""} {profile.name}. Built with Next.js, GSAP &amp; Lenis.
        </span>
        <button className="footer__top" onClick={() => scrollToTarget(0)}>
          Back to top ↑
        </button>
      </footer>
    </section>
  );
}
