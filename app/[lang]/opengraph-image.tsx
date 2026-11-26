import { hero, type Lang } from "@/content/site";
import { t } from "@/lib/i18n";
import { ogCard, ogSize } from "@/lib/og";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "Ameur Kaouane, AI Engineer";

export default async function Image({ params }: { params: Promise<{ lang: string }> }) {
  const lang = (await params).lang as Lang;
  return ogCard({ title: "Ameur Kaouane", line: t(hero.positioning, lang), number: "001" });
}
