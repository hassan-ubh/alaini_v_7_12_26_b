import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/collections", "/solutions", "/licensing", "/rights-provenance", "/publishers", "/about", "/contact"].flatMap((path) =>
    (["en", "ar"] as const).map((locale) => ({
      url: `${siteConfig.url}/${locale}${path}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: path ? 0.8 : 1,
      alternates: {
        languages: {
          en: `${siteConfig.url}/en${path}`,
          ar: `${siteConfig.url}/ar${path}`,
        },
      },
    })),
  );
}
