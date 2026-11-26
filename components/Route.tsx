"use client";
import { useEffect, useState } from "react";
import { scrollToId } from "./Providers";

type Stop = { id: string; title: string };

/** The case study's route: one line per stop (each h2), the current one
 *  marked, numbers matching the keys 1 to 7. */
export default function Route({ label }: { label: string }) {
  const [stops, setStops] = useState<Stop[]>([]);
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const hs = [...document.querySelectorAll<HTMLHeadingElement>(".prose > h2[id]")];
    setStops(hs.map((h) => ({ id: h.id, title: h.textContent ?? "" })));
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-20% 0px -70% 0px" },
    );
    hs.forEach((h) => io.observe(h));
    return () => io.disconnect();
  }, []);

  return (
    <nav className="route" aria-label={label}>
      <span className="mono">{label}</span>
      <ol>
        {stops.map((s, i) => (
          <li key={s.id}>
            <a
              href={`#${s.id}`}
              aria-current={active === s.id ? "true" : undefined}
              onClick={(e) => {
                e.preventDefault();
                scrollToId(s.id);
              }}
            >
              <b>{String(i + 1).padStart(2, "0")}</b>
              {s.title}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
