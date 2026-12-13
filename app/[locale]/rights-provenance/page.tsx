import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { createPageMetadata } from "@/lib/metadata";
import { EditorialPage, type EditorialPageContent } from "@/components/editorial-page";
import { isLocale, type Locale } from "@/lib/i18n";

type PageProps = { params: Promise<{ locale: string }> };
const copy = {
  en: {
    eyebrow: "Rights & Provenance",
    title: "Know where the content comes from and how you can use it",
    highlightWord: "where",
    description: "AlAinI sources content through publishers and rights holders. Before licensing a title, we verify the permissions relevant to the proposed AI use and document the source and conditions that apply.",
    primaryLabel: "Ask About Rights & Provenance",
    sections: [
      { title: "How we verify content rights", cards: [
        { title: "Verify ownership", body: "Identify the rights holder and confirm the title and edition covered." },
        { title: "Confirm AI-use authorization", body: "Check the permissions granted for training, retrieval, evaluation, or another proposed use." },
        { title: "Review third-party material", body: "Check whether included material carries separate rights or restrictions." },
        { title: "Record provenance", body: "Document the publisher, source edition, rights holder, and applicable permissions." },
        { title: "Manage changes over time", body: "Track authorized uses, restrictions, expiry, renewal, and any agreed retention or deletion obligations." },
      ] },
      { title: "What buyers receive", tone: "soft", description: "For an approved collection, we agree which catalogue metadata, provenance information, and usage conditions accompany delivery. Confidential contracts and supporting rights records are handled through controlled channels." },
    ],
    ctaTitle: "Need to understand the rights behind a collection?",
    ctaDescription: "Ask us about source records, permissions, restrictions, and the provenance information available for your proposed titles.",
    ctaLabel: "Ask About Rights & Provenance",
  },
  ar: {
    eyebrow: "الحقوق ومصدر المحتوى",
    title: "اعرف مصدر المحتوى وكيفية استخدامه",
     highlightWord: "مصدر المحتوى",
    description: "توفر العيني المحتوى من خلال الناشرين وأصحاب الحقوق. وقبل ترخيص أي عنوان، نتحقق من الأذونات المرتبطة باستخدام الذكاء الاصطناعي المقترح ونوثق المصدر والشروط المطبقة.",
    primaryLabel: "استفسر عن الحقوق ومصدر المحتوى",
    sections: [
      { title: "كيف نتحقق من حقوق المحتوى", cards: [
        { title: "التحقق من الملكية", body: "تحديد صاحب الحقوق والتأكد من العنوان والطبعة المشمولين." },
        { title: "تأكيد الإذن باستخدام الذكاء الاصطناعي", body: "التحقق من الأذونات الممنوحة للتدريب أو الاسترجاع أو التقييم أو أي استخدام مقترح آخر." },
        { title: "مراجعة المواد التابعة لأطراف أخرى", body: "التحقق مما إذا كانت المواد المضمنة تخضع لحقوق أو قيود منفصلة." },
        { title: "توثيق مصدر المحتوى", body: "تسجيل الناشر والطبعة المصدر وصاحب الحقوق والأذونات المطبقة." },
        { title: "إدارة التغييرات بمرور الوقت", body: "متابعة الاستخدامات المصرح بها والقيود والانتهاء والتجديد وأي التزامات متفق عليها للاحتفاظ أو الحذف." },
      ] },
      { title: "ما الذي يحصل عليه المشترون", tone: "soft", description: "نتفق على البيانات الوصفية ومعلومات المصدر وشروط الاستخدام التي ترافق المجموعة المعتمدة عند التسليم. وتتم إدارة العقود السرية وسجلات الحقوق الداعمة عبر قنوات خاضعة للضوابط." },
    ],
    ctaTitle: "هل تريد فهم الحقوق المرتبطة بمجموعة ما؟",
    ctaDescription: "استفسر عن سجلات المصدر والأذونات والقيود ومعلومات مصدر المحتوى المتاحة للعناوين المقترحة.",
    ctaLabel: "استفسر عن الحقوق ومصدر المحتوى",
  },
} satisfies Record<Locale, EditorialPageContent>;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale: localeParam } = await params;
  if (!isLocale(localeParam)) return {};
  const page = copy[localeParam as Locale];
  return createPageMetadata({
    locale: localeParam as Locale,
    path: "/rights-provenance",
    title: page.title,
    description: page.description,
    imageAlt: page.title,
  });
}

export default async function RightsPage({ params }: PageProps) {
  const { locale: localeParam } = await params;
  if (!isLocale(localeParam)) notFound();
  const locale = localeParam as Locale;
  return <EditorialPage locale={locale} content={copy[locale]} heroVariant="rights" />;
}
