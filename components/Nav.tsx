"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { sections, ui, type Lang } from "@/content/site";
import { href, t } from "@/lib/i18n";
import { scrollToId } from "./Providers";

type Props = { lang: Lang; home: boolean; altHref: string };

/** Ruled top bar. Section numbers double as keyboard addresses: 1 to 7. */
export default function Nav({ lang, home, altHref }: Props) {
  const [active, setActive] = useState<string>("accueil");
  const [tuck, setTuck] = useState(false);

  // Phones: the brand row slides away on scroll-down, the numbered strip stays.
  useEffect(() => {
    const small = matchMedia("(max-width: 860px)");
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (!small.matches) return setTuck(false);
      if (Math.abs(y - last) < 24) return;
      setTuck(y > last && y > 120);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!home) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [home]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.repeat) return;
      const el = e.target as HTMLElement;
      if (el.closest("input, textarea, select, [contenteditable='true']")) return;
      const n = Number(e.key);
      if (!Number.isInteger(n) || n < 1) return;
      if (home) {
        const s = sections[n - 1];
        if (s) {
          e.preventDefault();
          scrollToId(s.id);
        }
      } else {
        // case studies: keys address the stops of the route
        const stops = document.querySelectorAll<HTMLElement>(".prose > h2[id]");
        const stop = stops[n - 1];
        if (stop) {
          e.preventDefault();
          scrollToId(stop.id);
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [home]);

  const base = href(lang, "/");
  return (
    <header className={tuck ? "nav tuck" : "nav"}>
      <div className="wrap">
        <Link className="brand" href={base}>
          {ui.brand}
        </Link>
        <nav aria-label="Sections">
          <ol title={t(ui.keysHint, lang)}>
            {sections.map((s) => (
              <li key={s.id}>
                <a
                  href={home ? `#${s.id}` : `${base}#${s.id}`}
                  aria-current={home && active === s.id ? "true" : undefined}
                  aria-keyshortcuts={home ? s.n.replace(/^0/, "") : undefined}
                  onClick={(e) => {
                    if (!home) return;
                    e.preventDefault();
                    scrollToId(s.id);
                    history.replaceState(null, "", `#${s.id}`);
                  }}
                >
                  <b>{s.n}</b>
                  {t(s.label, lang)}
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <div className="lang" role="group" aria-label={t(ui.langLabel, lang)}>
          {lang === "fr" ? (
            <>
              <span aria-current="page" className="cur">FR</span>
              <Link href={altHref} hrefLang="en" lang="en">EN</Link>
            </>
          ) : (
            <>
              <Link href={altHref} hrefLang="fr" lang="fr">FR</Link>
              <span aria-current="page" className="cur">EN</span>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
