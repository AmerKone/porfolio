"use client";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ui, type Case, type Lang } from "@/content/site";
import { t } from "@/lib/i18n";
import TubeSvg from "./TubeSvg";
import { Arrow } from "./icons";

gsap.registerPlugin(ScrollTrigger);

/** The architecture plate with its call-outs. Every numbered bureau has a
 *  ruled line below saying why that piece is there; pointing at a line lights
 *  its bureau. The plate drifts against the text as you scroll. */
export default function Architecture({ c, lang }: { c: Case; lang: Lang }) {
  const [hl, setHl] = useState<string | null>(null);
  const plate = useRef<HTMLDivElement>(null);
  const withWhy = c.map.nodes.filter((n) => n.why);

  useEffect(() => {
    const el = plate.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const tw = gsap.fromTo(el, { y: 26 }, { y: -26, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
    return () => {
      tw.scrollTrigger?.kill();
      tw.kill();
    };
  }, []);

  return (
    <figure className="arch">
      <div ref={plate} className="plate">
        <div className="head">
          <span>N° {c.n}</span>
          <span className="swipe">
            {t(ui.swipe, lang)}
            <Arrow />
          </span>
          <span>{t(ui.mapAria, lang)}</span>
        </div>
        <TubeSvg map={c.map} lang={lang} title={`${t(ui.mapAria, lang)}, ${t(c.title, lang)}`} markers highlight={hl} />
      </div>
      <figcaption>
        <h3 className="sr-only">{t(ui.whyTitle, lang)}</h3>
        <ol className="callouts">
          {withWhy.map((n, i) => (
            <li
              key={n.id}
              tabIndex={0}
              className={hl === n.id ? "hl" : undefined}
              onPointerEnter={() => setHl(n.id)}
              onPointerLeave={() => setHl(null)}
              onFocus={() => setHl(n.id)}
              onBlur={() => setHl(null)}
            >
              <span className="k" aria-hidden="true">
                {i + 1}
              </span>
              <b>{t(n.label, lang)}</b>
              <p>{t(n.why, lang)}</p>
            </li>
          ))}
        </ol>
      </figcaption>
    </figure>
  );
}
