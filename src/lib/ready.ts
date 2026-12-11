// Tiny "app is ready" signal: the loader fires it once, sections wait on it.
let ready = false;
const callbacks = new Set<() => void>();

export const isReady = () => ready;

export function setReady() {
  if (ready) return;
  ready = true;
  callbacks.forEach((cb) => cb());
  callbacks.clear();
}

export function onReady(cb: () => void) {
  if (ready) {
    cb();
    return () => {};
  }
  callbacks.add(cb);
  return () => {
    callbacks.delete(cb);
  };
}
