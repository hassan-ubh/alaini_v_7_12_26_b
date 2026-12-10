import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Inter, Noto_Sans_Arabic } from "next/font/google";
import { notFound } from "next/navigation";

import "../globals.css";

import { Footer } from "@/components/footer";
import { SiteStructuredData } from "@/components/site-structured-data";
import { Header } from "@/components/header";
import {
  getDictionary,
  getDirection,
  isLocale,
  locales,
  type Locale,
} from "@/lib/i18n";
import { siteConfig } from "@/lib/site";
import { BackToTop } from "@/components/back-to-top";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const notoSansArabic = Noto_Sans_Arabic({
  subsets: ["arabic"],
  display: "swap",
  variable: "--font-arabic",
  weight: ["400", "500", "600", "700", "800"],
});

type LayoutProps = Readonly<{
  children: ReactNode;
  params: Promise<{
    locale: string;
  }>;
}>;

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({
    locale,
  }));
}

export async function generateMetadata({
  params,
}: LayoutProps): Promise<Metadata> {
  const { locale: localeParam } = await params;

  if (!isLocale(localeParam)) {
    notFound();
  }

  const locale: Locale = localeParam;
  const dictionary = getDictionary(locale);
  const canonical = `/${locale}`;

  return {
    metadataBase: new URL(siteConfig.url),

    title: dictionary.meta.title,
    description: dictionary.meta.description,
    applicationName: dictionary.brand.name,

    alternates: {
      canonical,
      languages: {
        en: "/en",
        ar: "/ar",
        "x-default": "/en",
      },
    },

    openGraph: {
      type: "website",
      url: canonical,
      title: dictionary.meta.title,
      description: dictionary.meta.description,
      siteName: dictionary.brand.name,
      locale: locale === "ar" ? "ar_AE" : "en_US",
      alternateLocale: locale === "ar" ? ["en_US"] : ["ar_AE"],
      images: [
        {
          url: "/images/og-image.jpg",
          width: 1200,
          height: 630,
          alt: dictionary.hero.artAlt,
        },
      ],
    },

    twitter: {
      card: "summary_large_image",
      title: dictionary.meta.title,
      description: dictionary.meta.description,
      images: ["/images/og-image.jpg"],
    },

    robots: {
      index: true,
      follow: true,
    },
  };
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0b2231",
  colorScheme: "dark light",
};

export default async function LocaleLayout({
  children,
  params,
}: LayoutProps) {
  const { locale: localeParam } = await params;

  if (!isLocale(localeParam)) {
    notFound();
  }

  const locale: Locale = localeParam;
  const dictionary = getDictionary(locale);

  return (
    <html
      className={`${inter.variable} ${notoSansArabic.variable}`}
      data-scroll-behavior="smooth"
      dir={getDirection(locale)}
      lang={locale}
    >
      <body>
        <div dir={getDirection(locale)} lang={locale}>
          <a
            className="fixed start-4 top-3 z-[100] -translate-y-24 rounded-md bg-white px-4 py-2 text-sm font-bold text-amber-900 shadow-lg transition focus:translate-y-0"
            href="#main-content"
          >
            {dictionary.common.skipToContent}
          </a>
          <SiteStructuredData />
          <Header dictionary={dictionary} locale={locale} />
          {children}
          <Footer dictionary={dictionary} locale={locale} />
        </div>
        <BackToTop />
      </body>
    </html>
  );
}
