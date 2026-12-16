// import type { Metadata } from "next";
// import { notFound } from "next/navigation";
// import { FaqStructuredData } from "@/components/faq-structured-data";
// import { createPageMetadata } from "@/lib/metadata";
// import { EditorialPage, type EditorialPageContent } from "@/components/editorial-page";
// import { isLocale, type Locale } from "@/lib/i18n";

// type PageProps = { params: Promise<{ locale: string }> };
// const copy = {
//   en: {
//     eyebrow: "Licensing",
//     title: "License Arabic content for your intended AI use",
//      highlightWord: "intended AI use",
//     description: "AlAinI offers non-exclusive licences scoped to specific titles and uses. Model training, retrieval, and evaluation are considered separately. Your agreement identifies the approved material, project, permitted uses, and applicable restrictions.",
//     primaryLabel: "Discuss Licensing",
//     sections: [
//       { title: "How licensing works", cards: [
//         { title: "Tell us what you’re building", body: "Share your organization, intended AI use, target disciplines, and technical requirements." },
//         { title: "Review a proposed collection", body: "We identify suitable titles, check rights and format availability, and arrange a sample under agreed terms where appropriate." },
//         { title: "Agree the licence", body: "We confirm approved titles and uses, authorized recipients, duration, territory, delivery terms, and pricing." },
//         { title: "Receive the licensed content", body: "We deliver the agreed material and metadata through the approved secure channel." },
//       ] },
//       { eyebrow: "FAQs", title: "Questions about licensing", tone: "soft", cards: [
//         { title: "Does a training licence also cover retrieval or evaluation?", body: "Each intended use must be expressly authorized in the agreement." },
//         { title: "Can our affiliates, vendors, or customers access the content?", body: "Access and onward use depend on the agreement. Tell us who will handle or use the content so we can assess the request." },
//         { title: "How is pricing determined?", body: "We prepare a proposal based on the selected collection, volume, intended uses, duration, and delivery requirements." },
//       ] },
//     ],
//     ctaTitle: "Need a licence for a specific project?",
//     ctaDescription: "We can review your intended use and identify a suitable collection and licensing scope.",
//     ctaLabel: "Discuss Licensing",
//   },
//   ar: {
//     eyebrow: "الترخيص",
//     title: "ترخيص المحتوى العربي للاستخدام المقصود في الذكاء الاصطناعي",
//     highlightWord: "الاستخدام المقصود",
//     description: "تقدم العيني تراخيص غير حصرية تحدد عناوين واستخدامات بعينها. تتم دراسة تدريب النماذج والاسترجاع والتقييم كلٌ على حدة. ويحدد الاتفاق المواد المعتمدة والمشروع والاستخدامات المسموح بها والقيود المطبقة.",
//     primaryLabel: "ناقش الترخيص",
//     sections: [
//       { title: "آلية الترخيص", cards: [
//         { title: "أخبرنا بما تعمل على بنائه", body: "شاركنا اسم مؤسستك والاستخدام المقصود ومجالات التخصص والمتطلبات التقنية." },
//         { title: "راجع مجموعة مقترحة", body: "نحدد العناوين المناسبة ونتحقق من الحقوق وتوفر الصيغ، ونرتب عينة وفق شروط متفق عليها عند الاقتضاء." },
//         { title: "اتفق على الترخيص", body: "نؤكد العناوين والاستخدامات المعتمدة والمستلمين المصرح لهم والمدة والنطاق الجغرافي وشروط التسليم والتسعير." },
//         { title: "استلم المحتوى المرخص", body: "نسلم المواد والبيانات الوصفية المتفق عليها عبر قناة آمنة ومعتمدة." },
//       ] },
//       { eyebrow: "الأسئلة الشائعة", title: "أسئلة حول الترخيص", tone: "soft", cards: [
//         { title: "هل يشمل ترخيص التدريب الاسترجاع أو التقييم أيضاً؟", body: "يجب أن يصرح الاتفاق صراحةً بكل استخدام مقصود." },
//         { title: "هل يمكن للشركات التابعة أو الموردين أو العملاء الوصول إلى المحتوى؟", body: "يعتمد الوصول والاستخدام اللاحق على الاتفاق. أخبرنا بمن سيتعامل مع المحتوى أو يستخدمه حتى نتمكن من تقييم الطلب." },
//         { title: "كيف يتم تحديد السعر؟", body: "نعد عرضاً بناءً على المجموعة المختارة والحجم والاستخدامات المقصودة والمدة ومتطلبات التسليم." },
//       ] },
//     ],
//     ctaTitle: "هل تحتاج إلى ترخيص لمشروع محدد؟",
//     ctaDescription: "يمكننا مراجعة الاستخدام المقصود وتحديد المجموعة ونطاق الترخيص المناسبين.",
//     ctaLabel: "ناقش الترخيص",
//   },
// } satisfies Record<Locale, EditorialPageContent>;

// export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
//   const { locale: localeParam } = await params;
//   if (!isLocale(localeParam)) return {};
//   const page = copy[localeParam as Locale];
//   return createPageMetadata({
//     locale: localeParam as Locale,
//     path: "/licensing",
//     title: page.title,
//     description: page.description,
//     imageAlt: page.title,
//   });
// }

// export default async function LicensingPage({ params }: PageProps) {
//   const { locale: localeParam } = await params;
//   if (!isLocale(localeParam)) notFound();
//   const locale = localeParam as Locale;
//   const isArabic = locale === "ar";
//   const questions = isArabic
//     ? [
//         { question: "هل يشمل ترخيص التدريب الاسترجاع أو التقييم أيضاً؟", answer: "يجب أن يصرح الاتفاق صراحةً بكل استخدام مقصود." },
//         { question: "هل يمكن للشركات التابعة أو الموردين أو العملاء الوصول إلى المحتوى؟", answer: "يعتمد الوصول والاستخدام اللاحق على الاتفاق. أخبرنا بمن سيتعامل مع المحتوى أو يستخدمه حتى نتمكن من تقييم الطلب." },
//         { question: "كيف يتم تحديد السعر؟", answer: "نعد عرضاً بناءً على المجموعة المختارة والحجم والاستخدامات المقصودة والمدة ومتطلبات التسليم." },
//       ]
//     : [
//         { question: "Does a training licence also cover retrieval or evaluation?", answer: "Each intended use must be expressly authorized in the agreement." },
//         { question: "Can our affiliates, vendors, or customers access the content?", answer: "Access and onward use depend on the agreement. Tell us who will handle or use the content so we can assess the request." },
//         { question: "How is pricing determined?", answer: "We prepare a proposal based on the selected collection, volume, intended uses, duration, and delivery requirements." },
//       ];
//   return <><EditorialPage locale={locale} content={copy[locale]} heroVariant="licensing" /><FaqStructuredData questions={questions} /></>;
// }

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FaqStructuredData } from "@/components/faq-structured-data";
import {
  EditorialPage,
  type EditorialPageContent,
} from "@/components/editorial-page";
import { createPageMetadata } from "@/lib/metadata";
import { isLocale, type Locale } from "@/lib/i18n";

type PageProps = {
  params: Promise<{ locale: string }>;
};

const copy: Record<Locale, EditorialPageContent> = {
  en: {
    eyebrow: "Licensing",
    title: "License Arabic content for your intended AI use",
    highlightWord: "intended AI use",
    description:
      "AlAinI offers non-exclusive licences scoped to specific titles and uses. Model training, retrieval, and evaluation are considered separately. Your agreement identifies the approved material, project, permitted uses, and applicable restrictions.",
    primaryLabel: "Discuss Licensing",
    sections: [
      {
        title: "How licensing works",
        cards: [
          {
            title: "Tell us what you’re building",
            body: "Share your organization, intended AI use, target disciplines, and technical requirements.",
          },
          {
            title: "Review a proposed collection",
            body: "We identify suitable titles, check rights and format availability, and arrange a sample under agreed terms where appropriate.",
          },
          {
            title: "Agree the licence",
            body: "We confirm approved titles and uses, authorized recipients, duration, territory, delivery terms, and pricing.",
          },
          {
            title: "Receive the licensed content",
            body: "We deliver the agreed material and metadata through the approved secure channel.",
          },
        ],
      },
      {
        eyebrow: "FAQs",
        title: "Questions about licensing",
        tone: "soft",
        cards: [
          {
            title:
              "Does a training licence also cover retrieval or evaluation?",
            body: "Each intended use must be expressly authorized in the agreement.",
          },
          {
            title:
              "Can our affiliates, vendors, or customers access the content?",
            body: "Access and onward use depend on the agreement. Tell us who will handle or use the content so we can assess the request.",
          },
          {
            title: "How is pricing determined?",
            body: "We prepare a proposal based on the selected collection, volume, intended uses, duration, and delivery requirements.",
          },
        ],
      },
    ],
    ctaTitle: "Need a licence for a specific project?",
    ctaDescription:
      "We can review your intended use and identify a suitable collection and licensing scope.",
    ctaLabel: "Discuss Licensing",
  },

  ar: {
    eyebrow: "الترخيص",
    title: "ترخيص المحتوى العربي للاستخدام المقصود في الذكاء الاصطناعي",
    highlightWord: "الاستخدام المقصود",
    description:
      "تقدم العيني تراخيص غير حصرية تحدد عناوين واستخدامات بعينها. تتم دراسة تدريب النماذج والاسترجاع والتقييم كلٌ على حدة. ويحدد الاتفاق المواد المعتمدة والمشروع والاستخدامات المسموح بها والقيود المطبقة.",
    primaryLabel: "ناقش الترخيص",
    sections: [
      {
        title: "آلية الترخيص",
        cards: [
          {
            title: "أخبرنا بما تعمل على بنائه",
            body: "شاركنا اسم مؤسستك والاستخدام المقصود ومجالات التخصص والمتطلبات التقنية.",
          },
          {
            title: "راجع مجموعة مقترحة",
            body: "نحدد العناوين المناسبة ونتحقق من الحقوق وتوفر الصيغ، ونرتب عينة وفق شروط متفق عليها عند الاقتضاء.",
          },
          {
            title: "اتفق على الترخيص",
            body: "نؤكد العناوين والاستخدامات المعتمدة والمستلمين المصرح لهم والمدة والنطاق الجغرافي وشروط التسليم والتسعير.",
          },
          {
            title: "استلم المحتوى المرخص",
            body: "نسلم المواد والبيانات الوصفية المتفق عليها عبر قناة آمنة ومعتمدة.",
          },
        ],
      },
      {
        eyebrow: "الأسئلة الشائعة",
        title: "أسئلة حول الترخيص",
        tone: "soft",
        cards: [
          {
            title: "هل يشمل ترخيص التدريب الاسترجاع أو التقييم أيضاً؟",
            body: "يجب أن يصرح الاتفاق صراحةً بكل استخدام مقصود.",
          },
          {
            title:
              "هل يمكن للشركات التابعة أو الموردين أو العملاء الوصول إلى المحتوى؟",
            body: "يعتمد الوصول والاستخدام اللاحق على الاتفاق. أخبرنا بمن سيتعامل مع المحتوى أو يستخدمه حتى نتمكن من تقييم الطلب.",
          },
          {
            title: "كيف يتم تحديد السعر؟",
            body: "نعد عرضاً بناءً على المجموعة المختارة والحجم والاستخدامات المقصودة والمدة ومتطلبات التسليم.",
          },
        ],
      },
    ],
    ctaTitle: "هل تحتاج إلى ترخيص لمشروع محدد؟",
    ctaDescription:
      "يمكننا مراجعة الاستخدام المقصود وتحديد المجموعة ونطاق الترخيص المناسبين.",
    ctaLabel: "ناقش الترخيص",
  },
};

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { locale: localeParam } = await params;

  if (!isLocale(localeParam)) return {};

  const page = copy[localeParam];

  return createPageMetadata({
    locale: localeParam,
    path: "/licensing",
    title: page.title,
    description: page.description,
    imageAlt: page.title,
  });
}

export default async function LicensingPage({ params }: PageProps) {
  const { locale: localeParam } = await params;

  if (!isLocale(localeParam)) notFound();

  const locale = localeParam as Locale;
  const content = copy[locale];

  const faqSection = content.sections.find(
    (section) => section.eyebrow === "FAQs" ||
      section.eyebrow === "الأسئلة الشائعة",
  );

  const questions =
    faqSection?.cards?.map((card) => ({
      question: card.title,
      answer: card.body,
    })) ?? [];

  return (
    <>
      <EditorialPage
        locale={locale}
        content={content}
        heroVariant="licensing"
      />

      <FaqStructuredData questions={questions} />
    </>
  );
}
