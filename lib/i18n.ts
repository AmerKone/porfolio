import type { Lang, T } from "@/content/site";

/** French sets a non-breaking space before : ; ? ! and inside « », so the
 *  mark never wraps onto a line of its own. */
export function frSpaces(s: string): string {
  return s.replace(/ ([:;?!»])/g, " $1").replace(/« /g, "« ");
}

/** Pick the right language from a { fr, en } pair or a plain string. */
export function t(x: T | string | undefined, lang: Lang): string {
  if (x == null) return "";
  const s = typeof x === "string" ? x : x[lang];
  return lang === "fr" ? frSpaces(s) : s;
}

/** French lives at the root, English under /en. */
export function href(lang: Lang, path = "/"): string {
  if (lang === "fr") return path;
  return path === "/" ? "/en" : `/en${path}`;
}

export function isLang(x: string): x is Lang {
  return x === "fr" || x === "en";
}

/** "TODO" values in content render as a visible stamp, never as a number. */
export function isTodo(s: string): boolean {
  return /\bTODO\b/.test(s);
}
