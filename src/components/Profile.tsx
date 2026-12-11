"use client";

import { useRef } from "react";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { counters, missions, profile, stats } from "@/data/profile";
import { Stars } from "./Art";

export default function Profile() {
  const root = useRef<HTMLElement>(null);
  const current = missions.find((m) => m.status === "active");

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);

      // Summary words light up as you scroll past them
      const words = q(".js-words")[0] as HTMLElement;
      const split = SplitText.create(words, { type: "words", wordsClass: "word" });
      gsap.fromTo(
        split.words,
        { opacity: 0.12 },
        {
          opacity: 1,
          stagger: 0.1,
          ease: "none",
          scrollTrigger: { trigger: words, start: "top 82%", end: "bottom 50%", scrub: true },
        }
      );

      // Profile card swings in
      gsap.from(q(".js-card"), {
        rotate: -10,
        yPercent: 18,
        autoAlpha: 0,
        duration: 1.5,
        ease: "expo.out",
        scrollTrigger: { trigger: q(".js-card")[0], start: "top 82%", toggleActions: "play none none reverse" },
      });

      // Count-up numbers
      q(".js-count").forEach((el: HTMLElement) => {
        gsap.from(el, {
          textContent: 0,
          duration: 1.8,
          ease: "power2.out",
          snap: { textContent: 1 },
          scrollTrigger: { trigger: el, start: "top 92%", toggleActions: "play none none reverse" },
        });
      });

      // Stat bars fill like a game skill screen
      q(".js-bar").forEach((el: HTMLElement) => {
        gsap.fromTo(
          el,
          { scaleX: 0 },
          {
            scaleX: Number(el.dataset.value) / 100,
            duration: 1.6,
            ease: "expo.out",
            scrollTrigger: { trigger: el, start: "top 92%", toggleActions: "play none none reverse" },
          }
        );
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} id="profile" className="section profile">
      <div className="container">
        <header className="sec-head">
          <span className="sec-num">01</span>
          <h2 className="sec-title" data-split>
            Character <span className="grad-text">Profile</span>
          </h2>
        </header>

        <div className="profile__grid">
          <article className="profile-card js-card">
            <div className="profile-card__tape" />
            <div className="profile-card__photo" role="img" aria-label={`Portrait of ${profile.name}`} />
            <div className="profile-card__body">
              <h3 className="profile-card__name">{profile.name}</h3>
              <dl className="profile-card__meta">
                <div>
                  <dt>Class</dt>
                  <dd>{profile.role}</dd>
                </div>
                <div>
                  <dt>Base</dt>
                  <dd>Malappuram, Kerala</dd>
                </div>
                <div>
                  <dt>Crew</dt>
                  <dd>{current ? current.company : "Freelance"}</dd>
                </div>
                <div>
                  <dt>Status</dt>
                  <dd className="ok">
                    <i className="dot" /> Available
                  </dd>
                </div>
              </dl>
              <Stars filled={5} className="profile-card__stars" />
            </div>
          </article>

          <div className="profile__right">
            <p className="profile__summary js-words">{profile.summary}</p>

            <div className="counters">
              {counters.map((c) => (
                <div className="counter" key={c.label}>
                  <strong>
                    <span className="js-count">{c.value}</span>
                    {c.suffix}
                  </strong>
                  <span>{c.label}</span>
                </div>
              ))}
            </div>

            <div className="statbars">
              {stats.map((s) => (
                <div className="statbar" key={s.label}>
                  <div className="statbar__label">
                    <span>{s.label}</span>
                    <span>{s.value}</span>
                  </div>
                  <div className="statbar__track">
                    <div className="statbar__fill js-bar" data-value={s.value} />
                    <div className="statbar__ticks" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
