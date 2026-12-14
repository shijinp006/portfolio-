/**
 * The site's look, in one place.
 * "it"  = developer theme: your desk photos, code loader, LED-lit wall, in the neon-sunset colours (theme-it.css).
 * "gta" = the original neon-sunset comic-poster look.
 * Change this one line to switch the whole site.
 */
export type Theme = "it" | "gta";
export const THEME = "it" as Theme;

// Hero poster + where the face sits in it (as a fraction of the image). Update both if you swap a poster.
const POSTERS = {
  it: { src: "/poster-shijin-dev.webp", w: 1107, h: 1421, faceX: 0.52, faceY: 0.205 },
  gta: { src: "/poster-shijin.webp", w: 1107, h: 1421, faceX: 0.53, faceY: 0.205 },
};
export const POSTER = POSTERS[THEME];

/** Browser UI colour (mobile address bar); both looks share the page background. */
export const THEME_COLOR = "#0a0614";
