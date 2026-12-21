"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, m, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { work, type Lang } from "@/content/site";
import { href, t } from "@/lib/i18n";
import TubeSvg from "./TubeSvg";

/** The hover index: rows of dispatches. On a desktop pointer, a petit-bleu
 *  preview with the project's own network follows the cursor; on touch and
 *  narrow screens each row carries its map inline instead. */
export default function WorkIndex({ lang }: { lang: Lang }) {
  const [hover, setHover] = useState<number | null>(null);
  const [fine, setFine] = useState(false);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 320, damping: 30, mass: 0.5 });
  const sy = useSpring(y, { stiffness: 320, damping: 30, mass: 0.5 });
  // reduced motion: the card sits at the cursor, no spring trailing behind it
  const calm = useReducedMotion();

  useEffect(() => {
    const mq = matchMedia("(hover: hover) and (pointer: fine) and (min-width: 861px)");
    const sync = () => setFine(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const c = hover != null ? work.cases[hover] : null;

  return (
    <div
      className="index"
      onPointerMove={(e) => {
        if (!fine) return;
        // keep the card on screen: it flips to the left of the cursor near the edge
        const w = 380;
        const left = e.clientX + 28 + w > window.innerWidth ? e.clientX - w - 28 : e.clientX + 28;
        const top = Math.min(e.clientY - 60, window.innerHeight - 340);
        x.set(left);
        y.set(top);
        // the first time the card appears it lands at the cursor; it only springs while following
        if (hover == null) {
          sx.jump(left);
          sy.jump(top);
        }
      }}
      onPointerLeave={() => setHover(null)}
    >
      {work.cases.map((c, i) => (
        <Link
          key={c.slug}
          href={href(lang, `/work/${c.slug}`)}
          className="row"
          data-reveal="row"
          style={{ ["--i" as string]: i }}
          onPointerEnter={() => fine && setHover(i)}
          onFocus={() => setHover(null)}
        >
          <span className="n">N° {c.n}</span>
          <h3>{t(c.title, lang)}</h3>
          <span className="short">{t(c.short, lang)}</span>
          <span className="yr">{c.year}</span>
          <span className="inline-map" aria-hidden="true">
            <TubeSvg map={c.map} lang={lang} title="" compact />
          </span>
        </Link>
      ))}

      <AnimatePresence>
        {fine && c && (
          <m.div
            className="preview"
            style={calm ? { x, y } : { x: sx, y: sy }}
            initial={{ opacity: 0, scale: 0.94, rotate: -2 }}
            animate={{ opacity: 1, scale: 1, rotate: -1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            aria-hidden="true"
          >
            {/* keyed per project: the network redraws on every switch */}
            <div key={c.slug} className="preview-body">
              <span className="mono">
                <span>N° {c.n}</span>
                <span>{t(c.period, lang)}</span>
              </span>
              <TubeSvg map={c.map} lang={lang} title="" compact />
              <p>{t(c.summary, lang)}</p>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}
