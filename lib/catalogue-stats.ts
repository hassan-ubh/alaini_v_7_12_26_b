import summaryData from "@/data/generated/catalogue-summary.json";
import { getCurrentCatalogueSummary } from "@/lib/catalogue/repository";
import type { Dictionary, Locale } from "@/lib/i18n";

type CatalogueSummary = {
  totalBooks: number;
  totalPublishers: number;
  totalCategories: number;
  totalDomains: number;
  totalLanguages: number;
  totalFormats: number;
  totalPages: number;
  totalWords: number;
};

function formatCompactNumber(value: number, locale: Locale) {
  return new Intl.NumberFormat(
    locale === "ar" ? "ar-AE" : "en-GB",
    {
      notation: "compact",
      maximumFractionDigits: 1,
    },
  ).format(value);
}

export async function getCatalogueStats(
  locale: Locale,
): Promise<Dictionary["stats"]> {
  const summary =
    (await getCurrentCatalogueSummary()) ??
    (summaryData as CatalogueSummary);

  return [
    {
      value: formatCompactNumber(summary.totalBooks, locale),
      label: locale === "ar" ? "كتاب" : "Books",
      note:
        locale === "ar"
          ? "ضمن الكتالوج الرقمي"
          : "in the digital catalogue",
      icon: "book",
    },
    {
      value: formatCompactNumber(
        summary.totalPublishers,
        locale,
      ),
      label:
        locale === "ar"
          ? "شريك نشر"
          : "Publishing Partners",
      note:
        locale === "ar"
          ? "من دور النشر المشاركة"
          : "across participating publishers",
      icon: "partners",
    },
    {
      value: formatCompactNumber(summary.totalDomains, locale),
      label:
        locale === "ar"
          ? "مجال معرفي"
          : "Knowledge Domains",
      note:
        locale === "ar"
          ? "تغطي تخصصات متنوعة"
          : "across diverse disciplines",
      icon: "brain",
    },
    {
      value: formatCompactNumber(
        summary.totalLanguages,
        locale,
      ),
      label: locale === "ar" ? "لغات" : "Languages",
      note:
        locale === "ar"
          ? "ممثلة في الكتالوج"
          : "represented in the catalogue",
      icon: "search",
    },
    {
      value: formatCompactNumber(summary.totalPages, locale),
      label: locale === "ar" ? "صفحة" : "Pages",
      note:
        locale === "ar"
          ? "إجمالي الصفحات المسجلة"
          : "total recorded pages",
      icon: "chart",
    },
  ];
}
