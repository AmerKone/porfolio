import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Zilla_Slab, Schibsted_Grotesk, Courier_Prime } from "next/font/google";
import { notFound } from "next/navigation";
import { LANGS, meta, ui } from "@/content/site";
import { isLang, t } from "@/lib/i18n";
import Providers from "@/components/Providers";
import "../globals.css";

const zilla = Zilla_Slab({ subsets: ["latin"], weight: ["700"], variable: "--font-zilla", display: "swap" });
const schibsted = Schibsted_Grotesk({ subsets: ["latin"], variable: "--font-schibsted", display: "swap" });
const courier = Courier_Prime({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-courier", display: "swap" });

export const dynamicParams = false;
export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }));
}

export const viewport: Viewport = { themeColor: "#cfdae6", colorScheme: "light", viewportFit: "cover" };

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  return {
    metadataBase: new URL(meta.url),
    title: t(meta.title, lang),
    description: t(meta.description, lang),
    alternates: { canonical: lang === "fr" ? "/" : "/en", languages: { fr: "/", en: "/en" } },
    openGraph: { type: "website", locale: lang === "fr" ? "fr_FR" : "en_GB", siteName: "Ameur Kaouane" },
    icons: { icon: [{ url: "/favicon.ico", sizes: "48x48" }, { url: "/icon-192.png", type: "image/png", sizes: "192x192" }], apple: "/apple-touch-icon.png" },
  };
}

export default async function RootLayout({ children, params }: { children: ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return (
    <html lang={lang} className={`${zilla.variable} ${schibsted.variable} ${courier.variable}`}>
      <body>
        <a className="skip" href="#main">
          {t(ui.skip, lang)}
        </a>
        {/* one ink for every stamp on the site: bled edges, uneven pressure */}
        <svg width="0" height="0" aria-hidden="true" focusable="false" style={{ position: "absolute" }}>
          <filter id="ink" x="-8%" y="-8%" width="116%" height="116%" colorInterpolationFilters="sRGB">
            <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="4" result="grain" />
            <feDisplacementMap in="SourceGraphic" in2="grain" scale="2.2" xChannelSelector="R" yChannelSelector="G" result="bled" />
            <feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves="2" seed="9" result="press" />
            <feColorMatrix in="press" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  3 0 0 0 0.05" result="pressure" />
            <feComposite in="bled" in2="pressure" operator="in" />
          </filter>
        </svg>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
