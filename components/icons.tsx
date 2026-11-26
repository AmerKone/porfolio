/* Drawn icons, one stroke weight (1.75) on a 16px grid. */

export function Arrow({ dir = "right", size = 16 }: { dir?: "right" | "left" | "down"; size?: number }) {
  const rot = dir === "left" ? 180 : dir === "down" ? 90 : 0;
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" aria-hidden="true" style={{ transform: `rotate(${rot}deg)` }}>
      <path d="M2 8h11M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="square" />
    </svg>
  );
}

export function Download({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" aria-hidden="true">
      <path d="M8 2v9M4 7l4 4 4-4M2.5 14h11" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="square" />
    </svg>
  );
}

/** Legend glyphs drawn in the map's own vocabulary. */
export function LegendTube() {
  return (
    <svg width="34" height="12" viewBox="0 0 34 12" aria-hidden="true">
      <path d="M2 6h30" stroke="var(--color-ink)" strokeWidth="9" strokeLinecap="round" />
      <path d="M2 6h30" stroke="var(--color-card)" strokeWidth="4.5" strokeLinecap="round" />
    </svg>
  );
}
export function LegendCapsule() {
  return (
    <svg width="26" height="14" viewBox="0 0 26 14" aria-hidden="true">
      <rect x="1" y="1" width="24" height="12" rx="6" fill="var(--color-ink)" />
      <rect x="15" y="1" width="2" height="12" fill="var(--color-form)" />
    </svg>
  );
}
export function LegendStamp() {
  return (
    <svg width="26" height="16" viewBox="0 0 26 16" aria-hidden="true">
      <rect x="2" y="2" width="22" height="12" rx="2" fill="none" stroke="var(--color-stamp)" strokeWidth="2" transform="rotate(-6 13 8)" />
    </svg>
  );
}
