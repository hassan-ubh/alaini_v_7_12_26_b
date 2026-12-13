import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { createPageMetadata } from "@/lib/metadata";
import { EditorialPage, type EditorialPageContent } from "@/components/editorial-page";
import { isLocale, type Locale } from "@/lib/i18n";

type PageProps = { params: Promise<{ locale: string }> };
const copy = {
  en: {
    eyebrow: "Solutions",
    title: "Arabic content for the AI systems you’re building",
    highlightWord: "AI",
    description: "Bring Arabic academic and specialist knowledge into your models, search tools, evaluations, and enterprise applications. We help you identify suitable content and define the permissions your project requires.",
    primaryLabel: "Discuss Your AI Project",
    sections: [{ title: "Choose content for your intended AI use", cards: [
      { title: "Model training and continued pretraining", body: "Select Arabic content by discipline and technical requirements. Agree which models, environments, and training uses the licence covers." },
      { title: "RAG, semantic search, and enterprise knowledge", body: "Source reference material for Arabic search, knowledge assistants, and retrieval-augmented generation. Define permissions for indexing, storage, display, and citation." },
      { title: "Evaluation and benchmarking", body: "Select Arabic material to assess performance in specific disciplines. Agree how your team can use and retain the evaluation material." },
      { title: "Sovereign and on-premises AI", body: "Discuss collections for controlled deployments, including delivery, security, and data-residency requirements." },
    ] }],
    ctaTitle: "Discuss your AI project",
    ctaDescription: "Tell us about your model, application, technical environment, and content requirements.",
    ctaLabel: "Discuss Your AI Project",
  },
  ar: {
    eyebrow: "الحلول",
    title: "محتوى عربي لأنظمة الذكاء الاصطناعي التي تطورها",
    highlightWord: "الذكاء الاصطناعي",
    description: "أدخل المعرفة الأكاديمية والمتخصصة باللغة العربية في نماذجك وأدوات البحث والتقييم وتطبيقات المؤسسات. نساعدك في تحديد المحتوى المناسب والأذونات التي يتطلبها مشروعك.",
    primaryLabel: "ناقش مشروعك",
    sections: [{ title: "اختر المحتوى وفق الاستخدام المقصود", cards: [
      { title: "تدريب النماذج ومواصلة التدريب", body: "اختر المحتوى العربي حسب التخصص والمتطلبات التقنية. واتفق على النماذج والبيئات واستخدامات التدريب التي يغطيها الترخيص." },
      { title: "التوليد المعزز بالاسترجاع والبحث الدلالي", body: "وفّر مواد مرجعية للبحث العربي ومساعدي المعرفة وأنظمة التوليد المعزز بالاسترجاع. وحدد أذونات الفهرسة والتخزين والعرض والاستشهاد." },
      { title: "التقييم والقياس المرجعي", body: "اختر مواد عربية لتقييم الأداء في تخصصات محددة، واتفق على كيفية استخدام فريقك لمواد التقييم والاحتفاظ بها." },
      { title: "الذكاء الاصطناعي السيادي والمحلي", body: "ناقش مجموعات مناسبة لبيئات النشر الخاضعة للضوابط، بما يشمل التسليم والأمن ومتطلبات إقامة البيانات." },
    ] }],
    ctaTitle: "ناقش مشروعك في الذكاء الاصطناعي",
    ctaDescription: "أخبرنا عن النموذج والتطبيق والبيئة التقنية ومتطلبات المحتوى لديك.",
    ctaLabel: "ناقش مشروعك",
  },
} satisfies Record<Locale, EditorialPageContent>;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale: localeParam } = await params;
  if (!isLocale(localeParam)) return {};
  const page = copy[localeParam as Locale];
  return createPageMetadata({
    locale: localeParam as Locale,
    path: "/solutions",
    title: page.title,
    description: page.description,
    imageAlt: page.title,
  });
}

export default async function SolutionsPage({ params }: PageProps) {
  const { locale: localeParam } = await params;
  if (!isLocale(localeParam)) notFound();
  const locale = localeParam as Locale;
  return <EditorialPage locale={locale} content={copy[locale]} heroVariant="solutions" />;
}
