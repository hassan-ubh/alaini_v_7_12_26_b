import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { createPageMetadata } from "@/lib/metadata";
import { ContentHero, Section } from "@/components/content-page";
import { EnquiryForm } from "@/components/forms/enquiry-form";
import { isLocale, type Locale } from "@/lib/i18n";

type PageProps = { params: Promise<{ locale: string }> };
const copy = {
  en: {
    eyebrow: "Contact AlAinI",
    title: "Tell us what Arabic content you need",
    description: "If you’re sourcing material for an AI project or would like to make your publications available for licensing, tell us what you’re working on. We’ll review it and follow up on the next step.",
    buyerTitle: "AI content and sample enquiries",
    buyerText: "Share your organization, intended AI use, subjects of interest, preferred file format, estimated volume, and project timeline. We’ll review the request and identify potentially suitable material.",
    publisherTitle: "Publisher and rights-holder enquiries",
    publisherText: "Tell us about your organization, catalogue, main disciplines, available formats, and the AI uses you are interested in discussing.",
    directTitle: "Contact us directly",
    founder: "Founder, AlAinI",
  },
  ar: {
    eyebrow: "تواصل مع العيني",
    title: "أخبرنا عن المحتوى العربي الذي تحتاج إليه",
    description: "إذا كنت تبحث عن مواد لمشروع ذكاء اصطناعي أو ترغب في إتاحة منشوراتك للترخيص، أخبرنا عن مشروعك. سنراجع الطلب ونتابع معك الخطوة التالية.",
    buyerTitle: "استفسارات محتوى الذكاء الاصطناعي والعينات",
    buyerText: "شاركنا مؤسستك والاستخدام المقصود والمجالات المطلوبة وصيغة الملف المفضلة والحجم التقديري والجدول الزمني للمشروع. سنراجع الطلب ونحدد المواد التي قد تناسبه.",
    publisherTitle: "استفسارات الناشرين وأصحاب الحقوق",
    publisherText: "أخبرنا عن مؤسستك وكتالوجك والتخصصات الرئيسية والصيغ المتاحة واستخدامات الذكاء الاصطناعي التي ترغب في مناقشتها.",
    directTitle: "تواصل معنا مباشرة",
    founder: "المؤسس، العيني",
  },
} satisfies Record<Locale, Record<string, string>>;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale: localeParam } = await params;
  if (!isLocale(localeParam)) return {};
  const page = copy[localeParam as Locale];
  return createPageMetadata({
    locale: localeParam as Locale,
    path: "/contact",
    title: page.title,
    description: page.description,
    imageAlt: page.title,
  });
}

export default async function ContactPage({ params }: PageProps) {
  const { locale: localeParam } = await params;
  if (!isLocale(localeParam)) notFound();
  const locale = localeParam as Locale;
  const t = copy[locale];
  const isArabic = locale === "ar";

  return (
    <main id="main-content">
      <ContentHero eyebrow={t.eyebrow} title={t.title} description={t.description} />
      <Section title={t.buyerTitle}>
        <div className="grid items-start gap-8 lg:grid-cols-[.8fr_1.2fr]">
          <p className="max-w-xl text-base leading-8 text-slate-600">{t.buyerText}</p>
          <EnquiryForm kind="buyer" locale={locale} />
        </div>
      </Section>
      <Section tone="soft" title={t.publisherTitle}>
        <div className="grid items-start gap-8 lg:grid-cols-[.8fr_1.2fr]">
          <p className="max-w-xl text-base leading-8 text-slate-600">{t.publisherText}</p>
          <EnquiryForm kind="publisher" locale={locale} />
        </div>
      </Section>
      <Section title={t.directTitle}>
        <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
          <h3 className="text-xl font-semibold text-slate-900">Mohamed Abu Taha</h3>
          <p className="mt-1 text-sm text-slate-600">{t.founder}</p>
          <a className="mt-4 inline-block text-sm font-semibold text-[#6C3BB6] underline underline-offset-4" href="mailto:cs@alaini.ae">cs@alaini.ae</a>
        </div>
      </Section>
    </main>
  );
}
