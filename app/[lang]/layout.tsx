import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Zilla_Slab, Schibsted_Grotesk, Courier_Prime } from "next/font/google";
import { notFound } from "next/navigation";
import { LANGS, meta, ui } from "@/content/site";
import { isLang, t } from "@/lib/i18n";
import Providers from "@/components/Providers";
import "../globals.css";

const zilla = Zilla_Slab({ subsets: ["latin"], weight: ["500", "700"], variable: "--font-zilla", display: "swap" });
const schibsted = Schibsted_Grotesk({ subsets: ["latin"], variable: "--font-schibsted", display: "swap" });
const courier = Courier_Prime({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-courier", display: "swap" });

export const dynamicParams = false;
export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }));
}

export const viewport: Viewport = { themeColor: "#cfdae6", colorScheme: "light" };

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
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
