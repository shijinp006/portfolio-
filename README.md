# Shijin P — Portfolio

Neon-sunset, comic-poster portfolio built with **Next.js 16**, **GSAP (ScrollTrigger + SplitText)** and **Lenis** smooth scroll.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Edit content

Everything — summary, skills, experience, projects, contact — is in [`src/data/profile.ts`](src/data/profile.ts).

- Hero poster: `public/poster-shijin.webp`. To swap it, add the new image and update `POSTER` (file name, size, face position) at the top of [`src/components/Hero.tsx`](src/components/Hero.tsx), plus the background `url()` in `globals.css` and the preload in `Loader.tsx`. Use a new file name so old cached versions are not served.
- Resume download: `public/Shijin_P_Resume.pdf`

## Scroll story

| Section | Effect |
| --- | --- |
| Loader | Loading-screen tips + progress, wipes up |
| Hero | Pinned: poster zooms in → name appears with the city inside its letters → fly through the "I" into the next scene |
| Profile | Card swing-in, scroll-scrubbed word highlight, count-ups, stat bars |
| Arsenal | Interactive skill wheel (hover / auto-cycle) |
| Missions | Pinned horizontal scroll through work experience |
| Heists | Sticky stacked project cards that sink back as the next slides over |
| Marquee | Speed + skew react to scroll velocity |
| Contact | Wanted poster drop-in |

## Deploy

Push to GitHub and import the repo on [Vercel](https://vercel.com/new) — no config needed.
