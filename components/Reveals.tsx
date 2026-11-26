"use client";
import { useEffect } from "react";

/** Scroll cues for [data-reveal] elements: headings rise out of a mask,
 *  stamps press, list rows rise in a short capped stagger. Content is visible
 *  by default; the hidden state only applies once this script has added
 *  .motion to <html>, and never under reduced motion. */
export default function Reveals() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || navigator.webdriver) return;
    const root = document.documentElement;
    const els = [...document.querySelectorAll<HTMLElement>("[data-reveal]")];
    // anything already on screen is shown at once, never animated in from hidden
    const fold = window.innerHeight;
    els.forEach((el) => el.getBoundingClientRect().top < fold * 0.92 && el.classList.add("in"));
    root.classList.add("motion");
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add("in");
          io.unobserve(e.target);
        }),
      { rootMargin: "0px 0px -12% 0px" },
    );
    els.forEach((el) => !el.classList.contains("in") && io.observe(el));
    return () => {
      io.disconnect();
      root.classList.remove("motion");
    };
  }, []);
  return null;
}
