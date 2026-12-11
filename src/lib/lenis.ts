import type Lenis from "lenis";

let instance: Lenis | null = null;

export const setLenis = (l: Lenis | null) => {
  instance = l;
};

export const getLenis = () => instance;

export const scrollToTarget = (target: string | number | HTMLElement) => {
  if (instance) instance.scrollTo(target, { duration: 1.6 });
  else if (typeof target === "string") document.querySelector(target)?.scrollIntoView({ behavior: "smooth" });
};
