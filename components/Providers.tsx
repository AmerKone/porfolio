"use client";
import { useEffect, type ReactNode } from "react";
import { LazyMotion, MotionConfig } from "motion/react";
import Lenis from "lenis";

// Motion's animation features load after first paint instead of blocking it.
const loadFeatures = () => import("@/lib/motion-features").then((m) => m.default);

/** Motion (lazy), and Lenis smooth scroll on its own frame loop. Lenis moves
 *  the real window scroll, so GSAP's ScrollTrigger (loaded only on case-study
 *  routes) still hears native scroll events. Both stand down for reduced motion. */
export default function Providers({ children }: { children: ReactNode }) {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ autoRaf: true, duration: 1.05, easing: (x) => 1 - Math.pow(1 - x, 4), anchors: { offset: -72 } });
    (window as unknown as { __lenis?: Lenis }).__lenis = lenis;
    return () => {
      lenis.destroy();
      delete (window as unknown as { __lenis?: Lenis }).__lenis;
    };
  }, []);

  return (
    <LazyMotion features={loadFeatures} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}

/** Scroll to an element, through Lenis when it runs. */
export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const lenis = (window as unknown as { __lenis?: Lenis }).__lenis;
  if (lenis) lenis.scrollTo(el, { offset: -72 });
  else el.scrollIntoView({ block: "start" });
}
