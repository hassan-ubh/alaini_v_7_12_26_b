import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { createPageMetadata } from "@/lib/metadata";
import { EditorialPage, type EditorialPageContent } from "@/components/editorial-page";
import { isLocale, type Locale } from "@/lib/i18n";

type PageProps = { params: Promise<{ locale: string }> };
const copy = {
  en: {
    eyebrow: "About AlAinI",
    title: "Building trusted Arabic knowledge infrastructure for AI",
    highlightWord: "trusted",
    description: "AlAinI was created by University Book House, a UAE-based academic publisher and distributor serving the GCC since 1986. Our publishing relationships give us a direct way to connect Arabic knowledge owners with the teams building AI systems.",
    primaryLabel: "Contact AlAinI",
    sections: [
      { title: "Why AlAinI exists", description: "Arabic AI needs access to dependable material across disciplines, with identifiable sources and clear permission to use it. AlAinI brings together publisher relationships, structured metadata, and title-level licensing so buyers can understand what they receive and rights holders can define how their works are used." },
      { title: "Our mission and vision", tone: "soft", cards: [
        { title: "Our mission", body: "Connect publishers, universities, research institutions, and AI developers through a framework for responsible Arabic content licensing." },
        { title: "Our vision", body: "Make trusted Arabic knowledge a foundation for AI research, products, and services." },
      ] },
      { title: "How we work", cards: [
        { title: "Source", body: "Work with publishers and rights holders to identify relevant material." },
        { title: "Verify", body: "Confirm provenance and the permissions available for each title." },
        { title: "Structure", body: "Organize content and metadata around buyer requirements." },
        { title: "License", body: "Agree permitted uses and deliver the approved collection securely." },
      ] },
      { title: "Built on University Book House", tone: "soft", description: "University Book House is a UAE-based academic publisher and distributor serving the GCC since 1986. AlAinI builds on that publishing experience to connect knowledge owners with responsible AI projects." },
    ],
    ctaTitle: "Let’s build trusted Arabic AI together",
    ctaDescription: "Whether you are developing an AI system or stewarding valuable Arabic intellectual property, we welcome a conversation.",
    ctaLabel: "Contact AlAinI",
  },
  ar: {
    eyebrow: "عن العيني",
    title: "بناء بنية موثوقة للمعرفة العربية في مجال الذكاء الاصطناعي",
    highlightWord: "موثوقة",
    description: "أنشأت دار الكتب الجامعية العيني، وهي دار نشر وموزع للكتب الأكاديمية في دولة الإمارات تخدم دول مجلس التعاون الخليجي منذ عام 1986. وتتيح علاقاتنا في مجال النشر ربط مالكي المعرفة العربية مباشرة بالفرق التي تطور أنظمة الذكاء الاصطناعي.",
    primaryLabel: "تواصل مع العيني",
    sections: [
      { title: "لماذا تأسست العيني", description: "يحتاج الذكاء الاصطناعي العربي إلى مواد موثوقة عبر تخصصات متعددة، بمصادر محددة وأذونات واضحة للاستخدام. تجمع العيني علاقات الناشرين والبيانات الوصفية المنظمة والترخيص على مستوى العنوان، ليعرف المشترون ما يتلقونه ويتمكن أصحاب الحقوق من تحديد كيفية استخدام أعمالهم." },
      { title: "رسالتنا ورؤيتنا", tone: "soft", cards: [
        { title: "رسالتنا", body: "ربط الناشرين والجامعات والمؤسسات البحثية ومطوري الذكاء الاصطناعي من خلال إطار مسؤول لترخيص المحتوى العربي." },
        { title: "رؤيتنا", body: "جعل المعرفة العربية الموثوقة أساساً لأبحاث الذكاء الاصطناعي ومنتجاته وخدماته." },
      ] },
      { title: "منهج عملنا", cards: [
        { title: "المصدر", body: "التعاون مع الناشرين وأصحاب الحقوق لتحديد المواد المناسبة." },
        { title: "التحقق", body: "تأكيد مصدر المحتوى والأذونات المتاحة لكل عنوان." },
        { title: "التنظيم", body: "تنظيم المحتوى والبيانات الوصفية وفق متطلبات المشترين." },
        { title: "الترخيص", body: "الاتفاق على الاستخدامات المسموح بها وتسليم المجموعة المعتمدة بأمان." },
      ] },
      { title: "خبرة دار الكتب الجامعية", tone: "soft", description: "دار الكتب الجامعية دار نشر وموزع للكتب الأكاديمية في دولة الإمارات تخدم دول مجلس التعاون الخليجي منذ عام 1986. وتستند العيني إلى هذه الخبرة لربط مالكي المعرفة بمشروعات الذكاء الاصطناعي المسؤولة." },
    ],
    ctaTitle: "لنبنِ معاً ذكاءً اصطناعياً عربياً موثوقاً",
    ctaDescription: "سواء كنت تطور نظام ذكاء اصطناعي أو تدير ملكية فكرية عربية قيّمة، يسعدنا التواصل معك.",
    ctaLabel: "تواصل مع العيني",
  },
} satisfies Record<Locale, EditorialPageContent>;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale: localeParam } = await params;
  if (!isLocale(localeParam)) return {};
  const page = copy[localeParam as Locale];
  return createPageMetadata({
    locale: localeParam as Locale,
    path: "/about",
    title: page.title,
    description: page.description,
    imageAlt: page.title,
  });
}

export default async function AboutPage({ params }: PageProps) {
  const { locale: localeParam } = await params;
  if (!isLocale(localeParam)) notFound();
  const locale = localeParam as Locale;
  return <EditorialPage locale={locale} content={copy[locale]} heroVariant="about" />;
}
