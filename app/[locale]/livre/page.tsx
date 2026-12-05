import type { Metadata } from "next";
import { Footer } from "@/components/layout/Footer";
import { BookPage } from "@/components/sections/BookPage";
import { bookContent } from "@/lib/content/livre";
import { routing } from "@/i18n/routing";

const SITE_URL = "https://riadh-mnasri.pro";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const content = bookContent[locale === "en" ? "en" : "fr"];
  const path = locale === routing.defaultLocale ? "/livre" : `/${locale}/livre`;
  const url = `${SITE_URL}${path}`;

  return {
    title: content.metaTitle,
    description: content.metaDescription,
    keywords: ["livre IA", "Claude", "Claude Code", "agents IA", "MCP", "skills", "hooks", "déléguer à l'IA"],
    alternates: {
      canonical: url,
      languages: {
        fr: `${SITE_URL}/livre`,
        en: `${SITE_URL}/en/livre`,
        "x-default": `${SITE_URL}/livre`,
      },
    },
    openGraph: {
      title: content.metaTitle,
      description: content.metaDescription,
      url,
      siteName: "Riadh MNASRI",
      locale: locale === "fr" ? "fr_FR" : "en_US",
      type: "book",
      images: [{ url: "/livre/couverture.jpg", width: 1200, height: 1800 }],
    },
  };
}

export default async function LivrePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const content = bookContent[locale === "en" ? "en" : "fr"];

  return (
    <>
      <BookPage content={content} locale={locale} />
      <Footer />
    </>
  );
}
