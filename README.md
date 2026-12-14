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

- Projects live in `heists` there. `featured: true` puts one in the stacked cards on the home page; every project is on the Heist Board page (`/projects`). `mock` picks its fake app window (`orders`, `dispatch`, `store`, `yacht`).
- Links between pages use `TransitionLink` (in `src/components`) so they get the full-screen wipe.
- Look: [`src/lib/theme.ts`](src/lib/theme.ts) switches the whole site with one line. `"it"` = developer theme (desk photos, code loader, LED-lit wall behind every section; styles in `src/app/theme-it.css`), `"gta"` = the original comic-poster look. Both use the neon-sunset colours in `globals.css`.
- Hero poster: `public/poster-shijin-dev.webp` (IT) or `public/poster-shijin.webp` (GTA). To swap one, add the new image and update its entry in `POSTERS` (file name, size, face position) in `theme.ts`; the loader, hero, profile card and wanted poster all follow. Use a new file name so old cached versions are not served.
- Scene behind "Full Stack Web Developer": your desk photo `public/scene-dev-desk.webp`.
- Resume download: `public/Shijin_P_Resume.pdf`

## Scroll story

| Section | Effect |
| --- | --- |
| Loader | Comic-panel loading screen (poster plus a code editor and neon sign, or sunset and city in the GTA look) with tips, spinner + progress; wipes up. First visit only |
| Hero | Pinned: poster zooms in → name appears with the next scene inside its letters → fly through the "I" into the scene from `SCENE_THEME` in `Hero.tsx`: `"desk"` (desk photo, IT default), `"room"` (drawn neon room), `"city"` (teal comic-poster city, GTA default) or `"spider"` (red-blue web-slinger night) |
| Profile | Card swing-in, scroll-scrubbed word highlight, count-ups, stat bars |
| Arsenal | Interactive skill wheel (hover / auto-cycle) |
| Missions | Pinned horizontal scroll through work experience |
| Heists | Sticky stacked project cards that sink back as the next slides over; "View more heists" wipes to the Heist Board (`/projects`) |
| Marquee | Speed + skew react to scroll velocity |
| Contact | Wanted poster drop-in |

## Deploy

Push to GitHub and import the repo on [Vercel](https://vercel.com/new) — no config needed.
