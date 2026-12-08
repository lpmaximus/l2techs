import type { Metadata } from "next";
import { notFound } from "next/navigation";
import "../globals.css";
import { hasLocale, localeLabels, locales } from "@/src/i18n/config";
import { getDictionary } from "@/src/i18n/dictionaries";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = getDictionary(lang).meta;
  return {
    metadataBase: new URL("https://www.l2techs.com"),
    title: t.title,
    description: t.description,
    alternates: {
      canonical: `/${lang}`,
      languages: { "pt-BR": "/pt", en: "/en", es: "/es", "x-default": "/en" },
    },
    openGraph: {
      title: t.ogTitle,
      description: t.ogDescription,
      url: `/${lang}`,
      siteName: "L2techs",
      locale: localeLabels[lang].og,
      type: "website",
      images: ["/img/dp-ui.webp"],
    },
  };
}

export default async function LangLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return (
    <html lang={localeLabels[lang].html}>
      <body>{children}</body>
    </html>
  );
}
