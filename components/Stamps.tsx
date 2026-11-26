"use client";
import { useParisTime } from "./useParisTime";

/** The round cancel on the hero card: PARIS, the live time, today's date. */
export function Cancel() {
  const now = useParisTime();
  return (
    <div className="cancel" aria-hidden="true">
      <span>PARIS</span>
      <span className="t">{now.hm}</span>
      <span>{now.date}</span>
    </div>
  );
}
