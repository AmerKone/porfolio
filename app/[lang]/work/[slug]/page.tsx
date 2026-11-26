import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ui, work, type Case, type Lang } from "@/content/site";
import { href, isLang, t } from "@/lib/i18n";
import Nav from "@/components/Nav";
import CaseHeader from "@/components/CaseHeader";
import TubeSvg from "@/components/TubeSvg";
import Route from "@/components/Route";
import Architecture from "@/components/Architecture";
import { Metrics, WhyTable } from "@/components/CaseBlocks";
import { Arrow } from "@/components/icons";
import Reveals from "@/components/Reveals";

type Params = Promise<{ lang: string; slug: string }>;

export const dynamicParams = false;
export function generateStaticParams() {
  return work.cases.map((c) => ({ slug: c.slug }));
}

function find(slug: string): Case | undefined {
  return work.cases.find((c) => c.slug === slug);
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { lang, slug } = await params;
  const c = find(slug);
  if (!c || !isLang(lang)) return {};
  return {
    title: `${t(c.title, lang)} · Ameur Kaouane`,
    description: t(c.summary, lang),
    alternates: { canonical: href(lang, `/work/${slug}`), languages: { fr: `/work/${slug}`, en: `/en/work/${slug}` } },
  };
}

const metricHead: Record<Lang, [string, string, string]> = {
  fr: ["Mesure", "Valeur", "Ce qu'elle vérifie"],
  en: ["Metric", "Value", "What it checks"],
};

export default async function CaseStudy({ params }: { params: Params }) {
  const { lang: l, slug } = await params;
  const c = find(slug);
  if (!c || !isLang(l)) notFound();
  const lang: Lang = l;
  const other: Lang = lang === "fr" ? "en" : "fr";
  const i = work.cases.indexOf(c);
  const prev = work.cases[(i - 1 + work.cases.length) % work.cases.length];
  const next = work.cases[(i + 1) % work.cases.length];
  const { default: Content } = await import(`@/content/work/${slug}/${lang}.mdx`);

  return (
    <>
      <Nav lang={lang} home={false} altHref={href(other, `/work/${slug}`)} />
      <main id="main">
        <CaseHeader route={c.map.route}>
          <div className="letter">
            <h1>{t(c.title, lang)}</h1>
            <div className="ruled">
            <p className="summary">{t(c.summary, lang)}</p>
            <dl className="facts">
              <div>
                <dt>Dates</dt>
                <dd>{t(c.period, lang)}</dd>
              </div>
              <div>
                <dt>{lang === "fr" ? "Rôle" : "Role"}</dt>
                <dd>{t(c.role, lang)}</dd>
              </div>
              <div>
                <dt>{lang === "fr" ? "Mission" : "Engagement"}</dt>
                <dd>
                  {t(c.where, lang)} · {t(c.contract, lang)}
                </dd>
              </div>
              <div>
                <dt>Stack</dt>
                <dd className="mono">{c.stack.join(" · ")}</dd>
              </div>
            </dl>
            </div>
            <div className="foot mono">
              <span>
                {lang === "fr" ? "Petit bleu · N°" : "Petit bleu · No."} {c.n}
              </span>
              <Link href={`${href(lang, "/")}#travaux`}>{t(ui.back, lang)}</Link>
            </div>
          </div>
          <div className="plate">
            <div className="head">
              <span>N° {c.n}</span>
              <span className="swipe">
                {t(ui.swipe, lang)}
                <Arrow />
              </span>
              <span>{t(ui.mapAria, lang)}</span>
            </div>
            <TubeSvg map={c.map} lang={lang} title={`${t(ui.mapAria, lang)}, ${t(c.title, lang)}`} />
          </div>
        </CaseHeader>

        <div className="wrap">
          <div className="casebody">
            <Route label={t(ui.route, lang)} />
            <article className="prose">
              <Content
                components={{
                  Architecture: () => <Architecture c={c} lang={lang} />,
                  Metrics: ({ rows }: { rows: [string, string, string][] }) => <Metrics rows={rows} lang={lang} head={metricHead[lang]} />,
                  WhyTable,
                }}
              />
            </article>
          </div>

          <nav className="nextprev" aria-label={lang === "fr" ? "Autres études" : "Other case studies"}>
            <Link href={href(lang, `/work/${prev.slug}`)}>
              <span className="mono">
                <Arrow dir="left" />
                {t(ui.prev, lang)} · N° {prev.n}
              </span>
              <h3>{t(prev.title, lang)}</h3>
            </Link>
            <Link href={href(lang, `/work/${next.slug}`)}>
              <span className="mono">
                {t(ui.next, lang)} · N° {next.n}
                <Arrow />
              </span>
              <h3>{t(next.title, lang)}</h3>
            </Link>
          </nav>
        </div>
      </main>
      <Reveals />
      <footer className="footer">
        <div className="wrap">
          <span>{t(ui.signed, lang)}</span>
          <span>{t(ui.updated, lang)}</span>
        </div>
      </footer>
    </>
  );
}
