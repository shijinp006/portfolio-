// Page-change wipe, shared between <TransitionLink> (asks for it) and <PageTransition> (draws it).
type Overlay = { cover: (label: string) => Promise<void> };

let overlay: Overlay | null = null;
let busy = false;
let scrollTarget: string | null = null;
const revealWaiters = new Set<() => void>();

export function registerOverlay(o: Overlay | null) {
  overlay = o;
}

/** Cover the screen; resolves once it is fully covered and the route can change. */
export function coverScreen(label: string) {
  if (!overlay) return Promise.resolve();
  busy = true;
  return overlay.cover(label);
}

/** Called by the overlay as it starts to uncover the new page. */
export function revealStarted() {
  busy = false;
  revealWaiters.forEach((cb) => cb());
  revealWaiters.clear();
}

/** Run `cb` once the page is visible: now, or when the wipe starts to lift. */
export function whenRevealed(cb: () => void) {
  if (!busy) {
    cb();
    return () => {};
  }
  revealWaiters.add(cb);
  return () => {
    revealWaiters.delete(cb);
  };
}

/** Where the next page should start scrolled to (a CSS selector), e.g. "#heists". */
export function setScrollTarget(target: string | null) {
  scrollTarget = target;
}

export function takeScrollTarget() {
  const t = scrollTarget;
  scrollTarget = null;
  return t;
}
