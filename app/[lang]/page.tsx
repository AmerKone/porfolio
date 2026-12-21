import { existsSync } from "node:fs";
import { join } from "node:path";
import Link from "next/link";
import { also, contact, cvHref, experience, hero, principles, sections, stack, ui, work, type Lang } from "@/content/site";
import { href, t } from "@/lib/i18n";
import Nav from "@/components/Nav";
import HeroNetwork from "@/components/HeroNetwork";
import WorkIndex from "@/components/WorkIndex";
import Magnetic from "@/components/Magnetic";
import { Cancel } from "@/components/Stamps";
import Reveals from "@/components/Reveals";
import { ParisClock } from "@/components/useParisTime";
import { Arrow, Download, LegendCapsule, LegendStamp, LegendTube } from "@/components/icons";

const num = (id: string) => sections.find((s) => s.id === id)!.n;

function Head({ id, title, intro, lang, minor }: { id: string; title: { fr: string; en: string }; intro?: { fr: string; en: string }; lang: Lang; minor?: boolean }) {
  return (
    <div className={minor ? "sec-head minor" : "sec-head"}>
      <span className="num" aria-hidden="true">
        {num(id)}
      </span>
      <h2 id={`${id}-title`} data-reveal="rise">
        {t(title, lang)}
      </h2>
      {intro && <p>{t(intro, lang)}</p>}
    </div>
  );
}

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const lang = (await params).lang as Lang;
  const other: Lang = lang === "fr" ? "en" : "fr";
  // Until the CV file exists, the CV actions ask for it by email instead of 404ing.
  const hasCv = existsSync(join(process.cwd(), "public", cvHref[lang].slice(1)));
  const cvAskHref = `mailto:${contact.email}?subject=${encodeURIComponent(t(contact.cvSubject, lang))}`;

  return (
    <>
      <Nav lang={lang} home altHref={href(other, "/")} />
      <main id="main">
        {/* 01 — the network and the message card */}
        <section id="accueil" className="hero" aria-labelledby="name">
          <div className="hero-map">
            <div className="head mono">
              <b>{t(hero.mapTitle, lang).toUpperCase()}</b>
              <span>{t(hero.mapCaption, lang)}</span>
              <span className="keys">{t(ui.keysHint, lang)}</span>
            </div>
            <HeroNetwork lang={lang} />
            <div className="legend mono">
              <span>
                <LegendTube />
                {t(hero.legend.tube, lang)}
              </span>
              <span>
                <LegendCapsule />
                {t(hero.legend.capsule, lang)}
              </span>
              <span className="red">
                <LegendStamp />
                {t(hero.legend.stamp, lang)}
              </span>
            </div>
          </div>

          <div className="letter">
            <Cancel />
            <h1 id="name">
              {hero.name.map((w) => (
                <span className="line" key={w}>
                  <span>{w}</span>
                </span>
              ))}
            </h1>
            <div className="ruled">
            <p className="pos">{t(hero.positioning, lang)}</p>
            <div className="who">
              <b>{t(hero.role, lang)}</b>
              <span className="mono block">{t(hero.company, lang)}</span>
              <span className="status mono">
                <i aria-hidden="true" />
                {t(hero.status, lang)}
              </span>
            </div>
            <div className="cta">
              {hasCv ? (
                <>
                  <Magnetic href={cvHref[lang]} className="btn primary" download>
                    <Download />
                    {t(hero.cv, lang)}
                  </Magnetic>
                  <Magnetic href="#contact" className="btn">
                    {t(hero.write, lang)}
                    <Arrow />
                  </Magnetic>
                </>
              ) : (
                <>
                  <Magnetic href="#contact" className="btn primary">
                    {t(hero.write, lang)}
                    <Arrow />
                  </Magnetic>
                  <Magnetic href={cvAskHref} className="btn">
                    {t(contact.cvAsk, lang)}
                  </Magnetic>
                </>
              )}
            </div>
            {/* the card's last ruled lines route straight to the three case studies */}
            <ol className="dispatches" aria-label={t(work.title, lang)}>
              {work.cases.map((c) => (
                <li key={c.slug}>
                  <Link href={href(lang, `/work/${c.slug}`)}>
                    <span className="mono">N° {c.n}</span>
                    <span className="t">{t(c.title, lang)}</span>
                    <Arrow />
                  </Link>
                </li>
              ))}
            </ol>
            </div>
            <div className="foot mono">
              <span>{t(hero.form, lang)}</span>
              <span>{t(hero.since, lang)}</span>
            </div>
          </div>
        </section>

        {/* 02 — selected work */}
        <section id="travaux" className="sec" aria-labelledby="travaux-title">
          <div className="wrap py-24 md:py-32">
            <Head id="travaux" title={work.title} intro={work.intro} lang={lang} />
            <WorkIndex lang={lang} />
          </div>
        </section>

        {/* 03 — experience, in order */}
        <section id="parcours" className="sec" aria-labelledby="parcours-title">
          <div className="wrap py-20 md:py-28">
            <Head id="parcours" title={experience.title} intro={experience.intro} lang={lang} />
            <ol className="log list-none p-0">
              {experience.items.map((x) => (
                <li key={x.company}>
                  <span className="date" data-reveal="press">
                    {t(x.dates, lang)}
                    <b>{t(x.where, lang).split(",")[0].toUpperCase()}</b>
                  </span>
                  <div>
                    <h3>{x.company}</h3>
                    <p className="meta">
                      {t(x.role, lang)}
                      <br />
                      {[t(x.where, lang), t(x.type, lang)].filter(Boolean).join(" · ")}
                    </p>
                  </div>
                  <div className="txt">
                    <p>{t(x.text, lang)}</p>
                    {x.slug && (
                      <Link href={href(lang, `/work/${x.slug}`)}>
                        {t(ui.readCase, lang)}
                        <Arrow />
                      </Link>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 04 — how I work */}
        <section id="methode" className="sec" aria-labelledby="methode-title">
          <div className="wrap py-24 md:py-36">
            <Head id="methode" title={principles.title} lang={lang} />
            <ol className="rules list-none p-0">
              {principles.items.map((p) => (
                <li key={p.title.fr}>
                  <h3>{t(p.title, lang)}</h3>
                  <div>
                    <p>{t(p.text, lang)}</p>
                    <div className="slip">
                      <span className="ref mono">
                        {lang === "fr" ? "Exemple" : "Example"}
                        {p.ref && (
                          <Link href={href(lang, `/work/${p.ref}`)}>
                            N° {work.cases.find((c) => c.slug === p.ref)!.n}
                            <Arrow />
                          </Link>
                        )}
                      </span>
                      <p>{t(p.example, lang)}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 05 — stack, as plain text */}
        <section id="stack" className="sec" aria-labelledby="stack-title">
          <div className="wrap py-20 md:py-24">
            <Head id="stack" title={stack.title} lang={lang} minor />
            <dl className="tariff">
              {stack.groups.map((g) => (
                <div key={g.name.en}>
                  <dt>{t(g.name, lang)}</dt>
                  <dd>
                    <ul>
                      {t(g.items, lang)
                        .split(/, (?![^()]*\))/)
                        .map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                    </ul>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* 06 — also built */}
        <section id="aussi" className="sec" aria-labelledby="aussi-title">
          <div className="wrap py-20 md:py-24">
            <Head id="aussi" title={also.title} lang={lang} minor />
            <div className="also">
              {also.items.map((a) => (
                <article key={a.name}>
                  <h3>{a.name}</h3>
                  <p>{t(a.text, lang)}</p>
                  <span className="mono">{a.stack}</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 07 — contact */}
        <section id="contact" className="sec contact" aria-labelledby="contact-title">
          <div className="wrap pt-24 pb-20 md:pt-36 md:pb-28">
            <Head id="contact" title={contact.title} intro={contact.text} lang={lang} />
            <a className="big" href={`mailto:${contact.email}`}>
              {contact.email.split("@")[0]}
              <wbr />@{contact.email.split("@")[1]}
            </a>
            <div className="envelope">
              <dl>
                {contact.links.map((l) => (
                  <div key={l.href}>
                    <dt>{t(l.label, lang)}</dt>
                    <dd>
                      <a href={l.href} target="_blank" rel="noreferrer">
                        {l.value}
                      </a>
                    </dd>
                  </div>
                ))}
                <div>
                  <dt>{t(contact.cvLabel, lang)}</dt>
                  <dd>
                    {hasCv ? (
                      <a href={cvHref[lang]} download>
                        {t(contact.cvValue, lang)}
                      </a>
                    ) : (
                      <a href={cvAskHref}>{t(contact.cvAsk, lang)}</a>
                    )}
                  </dd>
                </div>
                <div>
                  <dt>{t(ui.parisTime, lang)}</dt>
                  <dd>
                    <ParisClock />
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </section>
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
