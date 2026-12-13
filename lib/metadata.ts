import type { Metadata } from "next";

import type { Locale } from "@/lib/i18n";
import { siteConfig } from "@/lib/site";

type PageMetadataOptions = {
  locale: Locale;
  path: string;
  title: string;
  description: string;
  imageAlt: string;
};

export function createPageMetadata({
  locale,
  path,
  title,
  description,
  imageAlt,
}: PageMetadataOptions): Metadata {
  const localizedPath = `/${locale}${path}`;
  const englishPath = `/en${path}`;
  const arabicPath = `/ar${path}`;

  return {
    metadataBase: new URL(siteConfig.url),
    title,
    description,
    alternates: {
      canonical: localizedPath,
      languages: { en: englishPath, ar: arabicPath, "x-default": englishPath },
    },
    openGraph: {
      type: "website",
      url: localizedPath,
      title,
      description,
      siteName: siteConfig.name,
      locale: locale === "ar" ? "ar_AE" : "en_US",
      alternateLocale: locale === "ar" ? ["en_US"] : ["ar_AE"],
      images: [{ url: "/images/og-image.jpg", width: 1200, height: 630, alt: imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/images/og-image.jpg"],
    },
  };
}
