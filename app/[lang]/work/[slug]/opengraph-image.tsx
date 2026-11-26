import { work, type Lang } from "@/content/site";
import { t } from "@/lib/i18n";
import { ogCard, ogSize } from "@/lib/og";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "Case study by Ameur Kaouane";

export default async function Image({ params }: { params: Promise<{ lang: string; slug: string }> }) {
  const { lang, slug } = await params;
  const c = work.cases.find((x) => x.slug === slug) ?? work.cases[0];
  return ogCard({ title: t(c.title, lang as Lang), line: t(c.summary, lang as Lang), number: c.n });
}
