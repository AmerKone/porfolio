"use client";
import { useEffect, useState } from "react";

const hms = new Intl.DateTimeFormat("fr-FR", { timeZone: "Europe/Paris", hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23" });
const ymd = new Intl.DateTimeFormat("fr-FR", { timeZone: "Europe/Paris", day: "2-digit", month: "2-digit", year: "2-digit" });

export type ParisTime = { hms: string; hm: string; date: string };

/** Live Paris time. Renders a fixed-width placeholder on the server so the
 *  first paint never shifts and never mismatches. */
export function nowInParis(): ParisTime {
  const d = new Date();
  const s = hms.format(d);
  return { hms: s, hm: s.slice(0, 5), date: ymd.format(d).replace(/\//g, "·") };
}

export function useParisTime(): ParisTime {
  const [time, setTime] = useState<ParisTime>({ hms: "--:--:--", hm: "--:--", date: "--·--·--" });
  useEffect(() => {
    const tick = () => setTime(nowInParis());
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  return time;
}

export function ParisClock({ seconds = true }: { seconds?: boolean }) {
  const t = useParisTime();
  return <span className="mono">{seconds ? t.hms : t.hm}</span>;
}
