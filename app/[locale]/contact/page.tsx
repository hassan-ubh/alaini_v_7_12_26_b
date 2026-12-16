// import type { Metadata } from "next";
// import { notFound } from "next/navigation";
// import { createPageMetadata } from "@/lib/metadata";
// import { Section } from "@/components/content-page";
// import { EnquiryForm } from "@/components/forms/enquiry-form";
// import { ScrollReveal } from "@/components/scroll-reveal";
// import { isLocale, type Locale } from "@/lib/i18n";
// import { ContentHero } from "@/components/content-hero";

// type PageProps = { params: Promise<{ locale: string }> };
// const copy = {
//   en: {
//     eyebrow: "Contact AlAinI",
//     title: "Tell us what content you need",
//   highlightWord: "what content",
//     description: "If you’re sourcing material for an AI project or would like to make your publications available for licensing, tell us what you’re working on. We’ll review it and follow up on the next step.",
//     buyerTitle: "AI content and sample enquiries",
//     buyerText: "Share your organization, intended AI use, subjects of interest, preferred file format, estimated volume, and project timeline. We’ll review the request and identify potentially suitable material.",
//     publisherTitle: "Publisher and rights-holder enquiries",
//     publisherText: "Tell us about your organization, catalogue, main disciplines, available formats, and the AI uses you are interested in discussing.",
//     directTitle: "Contact us directly",
//     founder: "Founder, AlAinI",
//     buyerLabel: "FOR AI TEAMS",
// publisherLabel: "FOR PUBLISHERS & RIGHTS HOLDERS",
// formHeading: "Tell us about your requirements",
// directDescription: "Prefer a direct conversation? Contact our team.",
//   },
//   ar: {
//     eyebrow: "تواصل مع العيني",
//    title: "أخبرنا عن المحتوى الذي تحتاج إليه",
//   highlightWord: "المحتوى",
//     description: "إذا كنت تبحث عن مواد لمشروع ذكاء اصطناعي أو ترغب في إتاحة منشوراتك للترخيص، أخبرنا عن مشروعك. سنراجع الطلب ونتابع معك الخطوة التالية.",
//     buyerTitle: "استفسارات محتوى الذكاء الاصطناعي والعينات",
//     buyerText: "شاركنا مؤسستك والاستخدام المقصود والمجالات المطلوبة وصيغة الملف المفضلة والحجم التقديري والجدول الزمني للمشروع. سنراجع الطلب ونحدد المواد التي قد تناسبه.",
//     publisherTitle: "استفسارات الناشرين وأصحاب الحقوق",
//     publisherText: "أخبرنا عن مؤسستك وكتالوجك والتخصصات الرئيسية والصيغ المتاحة واستخدامات الذكاء الاصطناعي التي ترغب في مناقشتها.",
//     directTitle: "تواصل معنا مباشرة",
//     founder: "المؤسس، العيني",
//     buyerLabel: "لفرق الذكاء الاصطناعي",
// publisherLabel: "للناشرين وأصحاب الحقوق",
// formHeading: "أخبرنا عن متطلباتك",
// directDescription: "تفضل التواصل مباشرة؟ يسعدنا استقبال استفسارك.",
//   },
// } satisfies Record<Locale, Record<string, string>>;

// export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
//   const { locale: localeParam } = await params;
//   if (!isLocale(localeParam)) return {};
//   const page = copy[localeParam as Locale];
//   return createPageMetadata({
//     locale: localeParam as Locale,
//     path: "/contact",
//     title: page.title,
//     description: page.description,
//     imageAlt: page.title,
//   });
// }

// export default async function ContactPage({ params }: PageProps) {
//   const { locale: localeParam } = await params;
//   if (!isLocale(localeParam)) notFound();
//   const locale = localeParam as Locale;
//   const t = copy[locale];

// return (
//   <main id="main-content" className="bg-[#FBFAFC]">
//       <ContentHero
//     eyebrow={t.eyebrow}
//     title={t.title}
//     description={t.description}
//     highlightWord={t.highlightWord}
//     variant="contact"
//     locale={locale}
//   />

//     <section className="py-14 sm:py-20 lg:py-24">
//       <div className="container-shell">

//         <div className="grid items-start gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">

//           {/* Left: Contact introduction */}
//           <ScrollReveal variant="up">
//             <aside className="lg:sticky lg:top-28">

//               <p className="eyebrow">
//                 {t.formHeading}
//               </p>

//               <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight text-[#241A32] sm:text-4xl">
//                 {locale === "ar"
//                   ? "لنبنِ معاً فرصاً جديدة للمحتوى العربي."
//                   : "Let's create new opportunities for Arabic content."}
//               </h2>

//               <p className="mt-5 text-base leading-8 text-slate-600">
//                 {locale === "ar"
//                   ? "سواء كنت تعمل على تطوير تقنيات الذكاء الاصطناعي أو تمثل دار نشر، يسعدنا التعرف على احتياجاتك ومناقشة فرص التعاون."
//                   : "Whether you are developing AI technologies or representing a publishing organization, we welcome the opportunity to understand your requirements and explore potential collaboration."}
//               </p>

//               <div className="mt-10 border-t border-slate-200 pt-7">
//                 <p className="text-xs font-semibold tracking-[0.14em] text-[#7045A1]">
//                   {t.directTitle}
//                 </p>

//                 <h3 className="mt-4 text-xl font-semibold text-[#241A32]">
//                   Mohamed Abu Taha
//                 </h3>

//                 <p className="mt-1 text-sm text-slate-500">
//                   {t.founder}
//                 </p>

//                 <a
//                   href="mailto:cs@alaini.ae"
//                   className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#7045A1] transition-colors hover:text-[#4E287D]"
//                 >
//                   cs@alaini.ae
//                   <span aria-hidden="true">↗</span>
//                 </a>
//               </div>

//               <div className="mt-9 border-s-2 border-[#7045A1]/40 ps-5">
//                 <p className="text-sm leading-7 text-slate-500">
//                   {locale === "ar"
//                     ? "نراجع كل استفسار بعناية لتحديد الخطوة التالية المناسبة."
//                     : "Every enquiry is reviewed carefully to identify the most appropriate next step."}
//                 </p>
//               </div>

//             </aside>
//           </ScrollReveal>

//           {/* Right: Enquiry workspace */}
//           <ScrollReveal variant="up">
//             <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_12px_45px_rgba(36,26,50,0.045)]">

//               {/* Buyer enquiry */}
//               <div className="p-6 sm:p-9">

//                 <div className="mb-7 flex items-start gap-4">
//                   <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#F3EFF8] text-sm font-semibold text-[#7045A1]">
//                     01
//                   </span>

//                   <div>
//                     <p className="text-[11px] font-semibold tracking-[0.14em] text-[#7045A1]">
//                       {t.buyerLabel}
//                     </p>

//                     <h3 className="mt-2 text-xl font-semibold tracking-tight text-[#241A32] sm:text-2xl">
//                       {t.buyerTitle}
//                     </h3>

//                     <p className="mt-2 text-sm leading-7 text-slate-500">
//                       {t.buyerText}
//                     </p>
//                   </div>
//                 </div>

//                 <EnquiryForm kind="buyer" locale={locale} />

//               </div>

//               <div className="mx-6 border-t border-slate-200 sm:mx-9" />

//               {/* Publisher enquiry */}
//               <div className="p-6 sm:p-9">

//                 <div className="mb-7 flex items-start gap-4">
//                   <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#F3EFF8] text-sm font-semibold text-[#7045A1]">
//                     02
//                   </span>

//                   <div>
//                     <p className="text-[11px] font-semibold tracking-[0.14em] text-[#7045A1]">
//                       {t.publisherLabel}
//                     </p>

//                     <h3 className="mt-2 text-xl font-semibold tracking-tight text-[#241A32] sm:text-2xl">
//                       {t.publisherTitle}
//                     </h3>

//                     <p className="mt-2 text-sm leading-7 text-slate-500">
//                       {t.publisherText}
//                     </p>
//                   </div>
//                 </div>

//                 <EnquiryForm kind="publisher" locale={locale} />

//               </div>

//             </div>
//           </ScrollReveal>

//         </div>
//       </div>
//     </section>
//   </main>
// );

// }

import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ContentHero } from "@/components/content-hero";
import { ContactEnquiryTabs } from "@/components/forms/ContactEnquiryTabs";
import { ScrollReveal } from "@/components/scroll-reveal";
import { createPageMetadata } from "@/lib/metadata";
import { isLocale, type Locale } from "@/lib/i18n";

type PageProps = {
  params: Promise<{ locale: string }>;
};

const copy = {
  en: {
    eyebrow: "CONTACT ALAINI",
    title: "Tell us what content you need",
    highlightWord: "what content",
    description:
      "Whether you are sourcing content for an AI project or exploring licensing opportunities for your publications, tell us about your requirements. Our team will review your enquiry and follow up with the appropriate next steps.",

    introductionEyebrow: "START A CONVERSATION",
    introductionTitle: "Let's create new opportunities for Arabic knowledge.",
    introductionDescription:
      "AlAinI connects AI developers, enterprises and research institutions with licensed specialist content from publishers and rights holders. Tell us what you are looking for, and let's explore how we can work together.",

    buyerTitle: "For AI teams",
    buyerDescription:
      "Looking for high-quality Arabic and specialist content for model training or other AI applications? Tell us about your project and content requirements.",

    publisherTitle: "For publishers",
    publisherDescription:
      "Interested in making your publications available for licensed AI use? Introduce your catalogue and the opportunities you would like to explore.",

    contactEyebrow: "DIRECT CONTACT",
    contactTitle: "Prefer a direct conversation?",
    contactDescription:
      "You can also reach our team directly by email.",
    emailLabel: "Email our team",

    founder: "Founder, AlAinI",
    responseNote:
      "Every enquiry is reviewed carefully so we can understand your requirements and identify a suitable next step.",

    workspaceEyebrow: "ENQUIRY WORKSPACE",
    workspaceTitle: "How can we help?",
    workspaceDescription:
      "Choose the type of enquiry that best describes your requirements.",
  },

  ar: {
    eyebrow: "تواصل مع العيني",
    title: "أخبرنا عن المحتوى الذي تحتاج إليه",
    highlightWord: "المحتوى",
    description:
      "سواء كنت تبحث عن محتوى لمشروع ذكاء اصطناعي أو تستكشف فرص ترخيص منشوراتك، أخبرنا عن متطلباتك. سيراجع فريقنا استفسارك ويتابع معك الخطوات المناسبة.",

    introductionEyebrow: "لنبدأ الحوار",
    introductionTitle: "لنفتح آفاقاً جديدة للمعرفة العربية.",
    introductionDescription:
      "تربط العيني مطوري الذكاء الاصطناعي والمؤسسات ومراكز الأبحاث بالمحتوى التخصصي المرخص من الناشرين وأصحاب الحقوق. أخبرنا عما تبحث عنه، ولنستكشف فرص التعاون.",

    buyerTitle: "لفرق الذكاء الاصطناعي",
    buyerDescription:
      "هل تبحث عن محتوى عربي وتخصصي عالي الجودة لتدريب النماذج أو تطبيقات الذكاء الاصطناعي الأخرى؟ أخبرنا عن مشروعك ومتطلبات المحتوى.",

    publisherTitle: "للناشرين",
    publisherDescription:
      "هل ترغب في إتاحة منشوراتك لاستخدامات الذكاء الاصطناعي المرخصة؟ عرّفنا بكتالوجك والفرص التي تود استكشافها.",

    contactEyebrow: "تواصل مباشر",
    contactTitle: "هل تفضل التواصل مباشرة؟",
    contactDescription:
      "يمكنك أيضاً التواصل مع فريقنا مباشرة عبر البريد الإلكتروني.",
    emailLabel: "راسل فريقنا",

    founder: "المؤسس، العيني",
    responseNote:
      "نراجع كل استفسار بعناية لفهم متطلباتك وتحديد الخطوة التالية المناسبة.",

    workspaceEyebrow: "نموذج الاستفسار",
    workspaceTitle: "كيف يمكننا مساعدتك؟",
    workspaceDescription:
      "اختر نوع الاستفسار الذي يناسب متطلباتك.",
  },
} satisfies Record<Locale, Record<string, string>>;

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { locale: localeParam } = await params;

  if (!isLocale(localeParam)) return {};

  const locale = localeParam as Locale;
  const page = copy[locale];

  return createPageMetadata({
    locale,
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
    <main
      id="main-content"
      dir={isArabic ? "rtl" : "ltr"}
      className="
        [--contact-accent:#9A63EE]
        [--contact-accent-hover:#8547DD]
        [--contact-ink:#1B1228]
        [--contact-muted:#716A7C]
        [--contact-soft:#F5F0FB]
        [--contact-border:#E9E3EF]
        bg-[#FCFAFE]
      "
    >
      <ContentHero
        eyebrow={t.eyebrow}
        title={t.title}
        description={t.description}
        highlightWord={t.highlightWord}
        variant="contact"
        locale={locale}
      />

      <section className="relative overflow-hidden py-16 sm:py-20 lg:py-28">
        {/* Subtle background decoration */}
        <div
          aria-hidden="true"
          className="
            pointer-events-none absolute -top-40
            start-[-10rem] h-96 w-96 rounded-full
            bg-[var(--contact-accent)]/8 blur-3xl
          "
        />

        <div className="container-shell relative">
          <div className="grid items-start gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16 xl:gap-24">

            {/* Contact introduction */}
            <ScrollReveal variant="up">
              <aside className="lg:sticky lg:top-28">
                <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-[var(--contact-accent)]">
                  <span className="h-px w-7 bg-[var(--contact-accent)]" />
                  {t.introductionEyebrow}
                </p>

                <h2 className="mt-6 max-w-xl text-3xl font-semibold leading-[1.2] tracking-tight text-[var(--contact-ink)] sm:text-4xl lg:text-[2.75rem]">
                  {t.introductionTitle}
                </h2>

                <p className="mt-6 max-w-lg text-base leading-8 text-[var(--contact-muted)]">
                  {t.introductionDescription}
                </p>

                {/* Direct contact */}
                <div className="mt-10 rounded-2xl border border-[var(--contact-border)] bg-white p-6 shadow-[0_12px_40px_rgba(27,18,40,0.035)] sm:p-7">
                  <p className="text-xs font-semibold tracking-[0.16em] text-[var(--contact-accent)]">
                    {t.contactEyebrow}
                  </p>

                  <h3 className="mt-4 text-xl font-semibold text-[var(--contact-ink)]">
                    {t.contactTitle}
                  </h3>

                  <p className="mt-2 text-sm leading-7 text-[var(--contact-muted)]">
                    {t.contactDescription}
                  </p>

                  <div className="mt-6 border-t border-[var(--contact-border)] pt-5">
                    <p className="text-base font-semibold text-[var(--contact-ink)]">
                      Mohamed Abu Taha
                    </p>

                    <p className="mt-1 text-sm text-[var(--contact-muted)]">
                      {t.founder}
                    </p>

                    <a
                      href="mailto:cs@alaini.ae"
                      dir="ltr"
                      className="
                        mt-5 inline-flex items-center gap-2
                        text-sm font-semibold text-[var(--contact-accent)]
                        transition-colors duration-200
                        hover:text-[var(--contact-accent-hover)]
                        focus-visible:outline-2
                        focus-visible:outline-offset-4
                        focus-visible:outline-[var(--contact-accent)]
                      "
                    >
                      cs@alaini.ae
                      <span aria-hidden="true">↗</span>
                    </a>
                  </div>
                </div>

                {/* Trust note */}
                <div className="mt-7 flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="
                      mt-1 flex h-7 w-7 shrink-0 items-center
                      justify-center rounded-full bg-[var(--contact-soft)]
                      text-sm font-semibold text-[var(--contact-accent)]
                    "
                  >
                    ✓
                  </span>

                  <p className="max-w-md text-sm leading-7 text-[var(--contact-muted)]">
                    {t.responseNote}
                  </p>
                </div>
              </aside>
            </ScrollReveal>

            {/* Enquiry workspace */}
            <ScrollReveal variant="up">
              <div
                className="
                  overflow-hidden rounded-2xl
                  border border-[var(--contact-border)]
                  bg-white
                  shadow-[0_20px_65px_rgba(27,18,40,0.055)]
                "
              >
                <div className="border-b border-[var(--contact-border)] px-6 py-7 sm:px-9 sm:py-9">
                  <p className="text-xs font-semibold tracking-[0.17em] text-[var(--contact-accent)]">
                    {t.workspaceEyebrow}
                  </p>

                  <h2 className="mt-3 text-2xl font-semibold tracking-tight text-[var(--contact-ink)] sm:text-3xl">
                    {t.workspaceTitle}
                  </h2>

                  <p className="mt-3 text-sm leading-7 text-[var(--contact-muted)]">
                    {t.workspaceDescription}
                  </p>
                </div>

                <div className="p-6 sm:p-9">
                  <ContactEnquiryTabs locale={locale} />
                </div>
              </div>
            </ScrollReveal>

          </div>
        </div>
      </section>
    </main>
  );
}
