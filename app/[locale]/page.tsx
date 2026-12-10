// // import type { Metadata } from "next";
// // import { ActionLink, ContentHero, InfoCard, PageCTA, Section } from "@/components/content-page";
// // import { isLocale, type Locale } from "@/lib/i18n";
// // import { notFound } from "next/navigation";
// // import { createPageMetadata } from "@/lib/metadata";

// // type PageProps = { params: Promise<{ locale: string }> };

// // const copy = {
// //   en: {
// //     eyebrow: "Arabic knowledge infrastructure · University Book House",
// //     title: "The Trusted Arabic Knowledge Infrastructure for AI",
// //     description: "AlAinI connects AI developers, enterprises, and research institutions with Arabic academic and specialist content sourced through publishers and rights holders. We help teams identify relevant material and secure permission to use it for model training, retrieval, or evaluation.",
// //     explore: "Explore Knowledge Collections",
// //     partner: "Partner With AlAinI",
// //     subjectEyebrow: "Knowledge collections",
// //     subjectTitle: "Arabic knowledge across disciplines",
// //     subjectText: "Explore Arabic academic books and professional publications across education, law, healthcare, engineering, business, Islamic studies, and Arabic language and literature. Browse the catalogue by subject and language, then request a sample tailored to your project.",
// //     browse: "Browse the catalogue",
// //     useEyebrow: "AI use cases",
// //     useTitle: "License content for your AI project",
// //     training: "Model training",
// //     trainingText: "Source Arabic content for model training and continued pretraining within an agreed scope.",
// //     retrieval: "RAG and retrieval",
// //     retrievalText: "Build Arabic search and retrieval systems using material licensed for your intended application.",
// //     evaluation: "Evaluation and benchmarking",
// //     evaluationText: "Select specialist Arabic material to assess how your AI system performs across subjects.",
// //     rightsEyebrow: "Rights & provenance",
// //     rightsTitle: "Know where your content comes from",
// //     rightsText: "We document the source of each title and verify which AI uses the rights holder can authorize. Your licence defines the content you receive and how your team may use it.",
// //     rightsLink: "Explore Rights & Provenance",
// //     experienceTitle: "Built on University Book House’s publishing experience",
// //     experienceText: "AlAinI is an initiative of University Book House, a UAE-based academic publisher and distributor serving the GCC since 1986.",
// //     ctaTitle: "Tell us what your AI project needs",
// //     ctaText: "Share your intended use, target disciplines, and technical requirements. We’ll help identify suitable material and the permissions required.",
// //     cta: "Request Access",
// //   },
// //   ar: {
// //     eyebrow: "بنية المعرفة العربية · دار الكتب الجامعية",
// //     title: "بنية المعرفة العربية الموثوقة للذكاء الاصطناعي",
// //     description: "تربط العيني مطوري الذكاء الاصطناعي والمؤسسات والشركات بالمحتوى الأكاديمي والمتخصص باللغة العربية، الذي يتم توفيره من خلال الناشرين وأصحاب الحقوق. نساعد الفرق على تحديد المواد المناسبة والحصول على إذن استخدامها في تدريب النماذج أو الاسترجاع أو التقييم.",
// //     explore: "استكشف مجموعات المعرفة",
// //     partner: "شارك مع العيني",
// //     subjectEyebrow: "مجموعات المعرفة",
// //     subjectTitle: "معرفة عربية عبر تخصصات متعددة",
// //     subjectText: "استكشف الكتب الأكاديمية والمنشورات المهنية باللغة العربية في مجالات التعليم والقانون والرعاية الصحية والهندسة والأعمال والدراسات الإسلامية واللغة العربية وآدابها. تصفح الكتالوج حسب الموضوع واللغة، ثم اطلب عينة تناسب مشروعك.",
// //     browse: "تصفح الكتالوج",
// //     useEyebrow: "استخدامات الذكاء الاصطناعي",
// //     useTitle: "ترخيص المحتوى لمشروعك في الذكاء الاصطناعي",
// //     training: "تدريب النماذج",
// //     trainingText: "توفير محتوى عربي لتدريب النماذج ومواصلة التدريب ضمن نطاق متفق عليه.",
// //     retrieval: "التوليد المعزز بالاسترجاع والبحث",
// //     retrievalText: "إنشاء أنظمة بحث واسترجاع باللغة العربية باستخدام مواد مرخصة للتطبيق المقصود.",
// //     evaluation: "التقييم والقياس المرجعي",
// //     evaluationText: "اختيار مواد عربية متخصصة لتقييم أداء نظام الذكاء الاصطناعي عبر مجالات مختلفة.",
// //     rightsEyebrow: "الحقوق ومصدر المحتوى",
// //     rightsTitle: "اعرف مصدر المحتوى وكيفية استخدامه",
// //     rightsText: "نوثق مصدر كل عنوان ونتحقق من استخدامات الذكاء الاصطناعي التي يمكن لصاحب الحقوق التصريح بها. ويحدد الترخيص المحتوى الذي تتلقاه وكيفية استخدام فريقك له.",
// //     rightsLink: "استكشف الحقوق ومصدر المحتوى",
// //     experienceTitle: "خبرة نشر تستند إلى دار الكتب الجامعية",
// //     experienceText: "العيني مبادرة من دار الكتب الجامعية، وهي دار نشر وموزع للكتب الأكاديمية في دولة الإمارات تخدم دول مجلس التعاون الخليجي منذ عام 1986.",
// //     ctaTitle: "أخبرنا بما يحتاجه مشروعك في الذكاء الاصطناعي",
// //     ctaText: "شاركنا الاستخدام المقصود والتخصصات والمتطلبات التقنية. سنساعدك في تحديد المواد المناسبة والأذونات المطلوبة.",
// //     cta: "طلب الوصول",
// //   },
// // } satisfies Record<Locale, Record<string, string>>;

// // export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
// //   const { locale: localeParam } = await params;
// //   if (!isLocale(localeParam)) return {};
// //   const locale = localeParam as Locale;
// //   const t = copy[locale];
// //   return createPageMetadata({ locale, path: "", title: t.title, description: t.description, imageAlt: t.title });
// // }

// // export default async function HomePage({ params }: PageProps) {
// //   const { locale: localeParam } = await params;
// //   if (!isLocale(localeParam)) notFound();
// //   const locale = localeParam as Locale;
// //   const t = copy[locale];
// //   const base = `/${locale}`;

// //   return (
// //     <main id="main-content">
// //       <ContentHero eyebrow={t.eyebrow} title={t.title} description={t.description} actions={<><ActionLink href={`${base}/collections`}>{t.explore}</ActionLink><ActionLink href={`${base}/publishers`} secondary>{t.partner}</ActionLink></>} />
// //       <Section eyebrow={t.subjectEyebrow} title={t.subjectTitle}>
// //         <p className="max-w-3xl text-base leading-8 text-slate-600">{t.subjectText}</p>
// //         <div className="mt-7"><ActionLink href={`${base}/collections`}>{t.browse}</ActionLink></div>
// //       </Section>
// //       <Section tone="soft" eyebrow={t.useEyebrow} title={t.useTitle}>
// //         <div className="grid gap-4 md:grid-cols-3">
// //           <InfoCard title={t.training}>{t.trainingText}</InfoCard>
// //           <InfoCard title={t.retrieval}>{t.retrievalText}</InfoCard>
// //           <InfoCard title={t.evaluation}>{t.evaluationText}</InfoCard>
// //         </div>
// //       </Section>
// //       <Section eyebrow={t.rightsEyebrow} title={t.rightsTitle}>
// //         <p className="max-w-3xl text-base leading-8 text-slate-600">{t.rightsText}</p>
// //         <div className="mt-7"><ActionLink href={`${base}/rights-provenance`} secondary>{t.rightsLink}</ActionLink></div>
// //       </Section>
// //       <Section tone="soft" title={t.experienceTitle}>
// //         <p className="max-w-3xl text-base leading-8 text-slate-600">{t.experienceText}</p>
// //       </Section>
// //       <PageCTA title={t.ctaTitle} description={t.ctaText} label={t.cta} href={`${base}/contact`} />
// //     </main>
// //   );
// // }

// import type { Metadata } from "next";
// import type { ReactNode } from "react";
// import Link from "next/link";
// import {
//   ArrowDownIcon,
//   ArrowUpRightIcon,
//   BookOpenIcon,
//   BrainIcon,
//   BuildingsIcon,
//   DatabaseIcon,
//   FileTextIcon,
//   GlobeIcon,
//   GraduationCapIcon,
//   StackIcon,
//   GraphIcon,
//   ScalesIcon,
//   ShieldCheckIcon,
//   SparkleIcon,
//   StethoscopeIcon,
// } from "@phosphor-icons/react/ssr";

// import { isLocale, type Locale } from "@/lib/i18n";
// import { notFound } from "next/navigation";
// import { createPageMetadata } from "@/lib/metadata";

// type PageProps = { params: Promise<{ locale: string }> };

// const copy = {
//   en: {
//     eyebrow: "ARABIC KNOWLEDGE INFRASTRUCTURE · UNIVERSITY BOOK HOUSE",
//     title: "The Trusted Arabic Knowledge Infrastructure for AI",
//     description:
//       "AlAinI connects AI developers, enterprises, and research institutions with Arabic academic and specialist content sourced through publishers and rights holders. We help teams identify relevant material and secure permission to use it for model training, retrieval, or evaluation.",
//     explore: "Explore knowledge collections",
//     partner: "Partner with AlAinI",
//     scroll: "Discover the platform",
//     signal: "A clearer path to Arabic knowledge",
//     signalText: "Discover content. Understand rights. Build with confidence.",
//     subjectEyebrow: "A growing knowledge landscape",
//     subjectTitle: "Arabic knowledge, across disciplines",
//     subjectText:
//       "Explore academic books and professional publications across the subjects that matter to research, education, and applied AI. Find relevant material by discipline and language, then request a sample shaped around your project.",
//     browse: "Browse knowledge collections",
//     subjects: [
//       ["Education", "Academic learning and educational resources"],
//       ["Law", "Legal scholarship and professional references"],
//       ["Healthcare", "Medical and health-related publications"],
//       ["Engineering", "Technical and applied engineering knowledge"],
//       ["Business", "Business, management, and economics"],
//       ["Arabic studies", "Islamic studies, language, and literature"],
//     ],
//     useEyebrow: "Designed for real AI workflows",
//     useTitle: "Content licensing for every stage of your AI journey",
//     useText:
//       "Whether you are building a foundation model or a specialist retrieval experience, start with content that fits your intended use.",
//     training: "Model training",
//     trainingText:
//       "Source Arabic content for model training and continued pretraining within an agreed scope.",
//     retrieval: "RAG and retrieval",
//     retrievalText:
//       "Build Arabic search and retrieval systems using material licensed for your intended application.",
//     evaluation: "Evaluation and benchmarking",
//     evaluationText:
//       "Select specialist Arabic material to assess how your AI system performs across subjects.",
//     workflowEyebrow: "From discovery to permission",
//     workflowTitle: "A more considered way to source content",
//     workflowText:
//       "A clear process helps your team move from a content requirement to a defined, rights-aware licensing conversation.",
//     stepOne: "Define your need",
//     stepOneText:
//       "Share your use case, subject areas, language requirements, and technical scope.",
//     stepTwo: "Identify relevant material",
//     stepTwoText:
//       "Explore suitable collections and identify content that aligns with your project.",
//     stepThree: "Clarify rights and scope",
//     stepThreeText:
//       "Review provenance and confirm which uses the relevant rights holder can authorize.",
//     rightsEyebrow: "Rights & provenance",
//     rightsTitle: "Know the source. Understand the permission.",
//     rightsText:
//       "We document the source of each title and verify which AI uses the rights holder can authorize. Your licence defines the content you receive and how your team may use it.",
//     rightsPoints: [
//       "Title-level source information",
//       "Rights-holder authorization checks",
//       "A defined content and usage scope",
//     ],
//     rightsLink: "Explore rights & provenance",
//     experienceEyebrow: "A publishing foundation",
//     experienceTitle: "Built on University Book House’s publishing experience",
//     experienceText:
//       "AlAinI is an initiative of University Book House, a UAE-based academic publisher and distributor serving the GCC since 1986. That publishing experience informs our approach to discovering, organizing, and licensing Arabic knowledge.",
//     experienceNote: "Publishing experience since 1986",
//     ctaEyebrow: "Start a conversation",
//     ctaTitle: "Tell us what your AI project needs",
//     ctaText:
//       "Share your intended use, target disciplines, and technical requirements. We’ll help identify suitable material and the permissions required.",
//     cta: "Request access",
//     footerNote: "Arabic knowledge, responsibly sourced for AI.",
//     networkCaption: "Knowledge infrastructure",
//     networkContent: "Content",
//     networkRights: "Rights",
//     networkAI: "AI",
//     networkArabic: "Arabic",
//     rightsBadge: "Rights-aware sourcing",
//     sourceLabel: "Source",
//     sourceValue: "Documented",
//     usageLabel: "Usage",
//     usageValue: "Defined scope",
//     provenanceNote: "Content provenance and licensing are established with the relevant rights holder.",
//   },
//   ar: {
//     eyebrow: "بنية المعرفة العربية · دار الكتب الجامعية",
//     title: "بنية المعرفة العربية الموثوقة للذكاء الاصطناعي",
//     description:
//       "تربط العيني مطوري الذكاء الاصطناعي والمؤسسات والشركات بالمحتوى الأكاديمي والمتخصص باللغة العربية، الذي يتم توفيره من خلال الناشرين وأصحاب الحقوق. نساعد الفرق على تحديد المواد المناسبة والحصول على إذن استخدامها في تدريب النماذج أو الاسترجاع أو التقييم.",
//     explore: "استكشف مجموعات المعرفة",
//     partner: "شارك مع العيني",
//     scroll: "اكتشف المنصة",
//     signal: "طريق أوضح للوصول إلى المعرفة العربية",
//     signalText: "اكتشف المحتوى. تعرّف على الحقوق. ابنِ بثقة.",
//     subjectEyebrow: "مشهد معرفي متنامٍ",
//     subjectTitle: "معرفة عربية عبر تخصصات متعددة",
//     subjectText:
//       "استكشف الكتب الأكاديمية والمنشورات المهنية في المجالات المهمة للبحث والتعليم وتطبيقات الذكاء الاصطناعي. اعثر على المواد المناسبة حسب التخصص واللغة، ثم اطلب عينة تلائم مشروعك.",
//     browse: "تصفح مجموعات المعرفة",
//     subjects: [
//       ["التعليم", "الموارد الأكاديمية والتعليمية"],
//       ["القانون", "الدراسات والمراجع القانونية والمهنية"],
//       ["الرعاية الصحية", "المنشورات الطبية والصحية"],
//       ["الهندسة", "المعرفة الهندسية والتطبيقية"],
//       ["الأعمال", "الأعمال والإدارة والاقتصاد"],
//       ["الدراسات العربية", "الدراسات الإسلامية واللغة والأدب"],
//     ],
//     useEyebrow: "مصممة لسير عمل الذكاء الاصطناعي",
//     useTitle: "ترخيص المحتوى لكل مرحلة من رحلتك في الذكاء الاصطناعي",
//     useText:
//       "سواء كنت تطور نموذجاً أساسياً أو تجربة متخصصة للاسترجاع، ابدأ بمحتوى يتوافق مع الاستخدام الذي تخطط له.",
//     training: "تدريب النماذج",
//     trainingText:
//       "توفير محتوى عربي لتدريب النماذج ومواصلة التدريب ضمن نطاق متفق عليه.",
//     retrieval: "التوليد المعزز بالاسترجاع والبحث",
//     retrievalText:
//       "إنشاء أنظمة بحث واسترجاع باللغة العربية باستخدام مواد مرخصة للتطبيق المقصود.",
//     evaluation: "التقييم والقياس المرجعي",
//     evaluationText:
//       "اختيار مواد عربية متخصصة لتقييم أداء نظام الذكاء الاصطناعي عبر مجالات مختلفة.",
//     workflowEyebrow: "من الاكتشاف إلى التصريح",
//     workflowTitle: "نهج أكثر وضوحاً لتوفير المحتوى",
//     workflowText:
//       "تساعد العملية الواضحة فريقك على الانتقال من تحديد احتياجات المحتوى إلى مناقشة ترخيص محددة تراعي الحقوق.",
//     stepOne: "حدد احتياجاتك",
//     stepOneText:
//       "شاركنا حالة الاستخدام والتخصصات واللغة والمتطلبات التقنية.",
//     stepTwo: "حدد المواد المناسبة",
//     stepTwoText:
//       "استكشف المجموعات وحدد المحتوى المتوافق مع مشروعك.",
//     stepThree: "تحقق من الحقوق والنطاق",
//     stepThreeText:
//       "راجع مصدر المحتوى وتأكد من الاستخدامات التي يمكن لصاحب الحقوق التصريح بها.",
//     rightsEyebrow: "الحقوق ومصدر المحتوى",
//     rightsTitle: "اعرف المصدر. وافهم التصريح.",
//     rightsText:
//       "نوثق مصدر كل عنوان ونتحقق من استخدامات الذكاء الاصطناعي التي يمكن لصاحب الحقوق التصريح بها. ويحدد الترخيص المحتوى الذي تتلقاه وكيفية استخدام فريقك له.",
//     rightsPoints: [
//       "معلومات مصدر لكل عنوان",
//       "التحقق من موافقات أصحاب الحقوق",
//       "نطاق واضح للمحتوى والاستخدام",
//     ],
//     rightsLink: "استكشف الحقوق ومصدر المحتوى",
//     experienceEyebrow: "خبرة في مجال النشر",
//     experienceTitle: "خبرة نشر تستند إلى دار الكتب الجامعية",
//     experienceText:
//       "العيني مبادرة من دار الكتب الجامعية، وهي دار نشر وموزع للكتب الأكاديمية في دولة الإمارات تخدم دول مجلس التعاون الخليجي منذ عام 1986. وتدعم هذه الخبرة نهجنا في اكتشاف المعرفة العربية وتنظيمها وترخيصها.",
//     experienceNote: "خبرة في النشر منذ عام 1986",
//     ctaEyebrow: "ابدأ الحوار",
//     ctaTitle: "أخبرنا بما يحتاجه مشروعك في الذكاء الاصطناعي",
//     ctaText:
//       "شاركنا الاستخدام المقصود والتخصصات والمتطلبات التقنية. سنساعدك في تحديد المواد المناسبة والأذونات المطلوبة.",
//     cta: "طلب الوصول",
//     footerNote: "معرفة عربية موثوقة المصدر لاستخدامها في الذكاء الاصطناعي.",
//     networkCaption: "بنية المعرفة",
//     networkContent: "المحتوى",
//     networkRights: "الحقوق",
//     networkAI: "الذكاء الاصطناعي",
//     networkArabic: "العربية",
//     rightsBadge: "توفير يراعي حقوق الملكية",
//     sourceLabel: "المصدر",
//     sourceValue: "موثق",
//     usageLabel: "الاستخدام",
//     usageValue: "نطاق محدد",
//     provenanceNote: "يتم توثيق مصدر المحتوى وترخيصه بالتنسيق مع صاحب الحقوق المعني.",
//   },
// } satisfies Record<Locale, Record<string, string | string[] | string[][]>>;

// const subjectIcons = [
//   GraduationCapIcon,
//   ScalesIcon,
//   StethoscopeIcon,
//   StackIcon,
//   BuildingsIcon,
//   BookOpenIcon,
// ];

// const useCaseIcons = [BrainIcon, GraphIcon, FileTextIcon];

// function PrimaryLink({
//   href,
//   children,
//   secondary = false,
// }: {
//   href: string;
//   children: ReactNode;
//   secondary?: boolean;
// }) {
//   return (
//     <Link
//       href={href}
//       className={
//         secondary
//           ? "group inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/[0.04] px-5 py-3 text-sm font-semibold text-white transition hover:border-white/40 hover:bg-white/[0.09]"
//           : "group inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[var(--color-gold)] px-5 py-3 text-sm font-semibold text-[var(--color-ink)] shadow-[0_8px_24px_rgb(154_99_238/22%)] transition hover:-translate-y-0.5 hover:bg-[var(--color-gold-hover)]"
//       }
//     >
//       {children}
//       <ArrowUpRightIcon
//         size={16}
//         aria-hidden="true"
//         className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
//       />
//     </Link>
//   );
// }

// function SectionHeading({
//   eyebrow,
//   title,
//   description,
//   light = false,
// }: {
//   eyebrow: string;
//   title: string;
//   description?: string;
//   light?: boolean;
// }) {
//   return (
//     <div className="max-w-2xl">
//       <p
//         className={`text-[10px] font-bold uppercase tracking-[0.2em] ${
//           light ? "text-[#C7A5FF]" : "text-[var(--color-gold-hover)]"
//         }`}
//       >
//         {eyebrow}
//       </p>
//       <h2
//         className={`mt-4 text-3xl font-semibold tracking-tight sm:text-4xl ${
//           light ? "text-white" : "text-[var(--color-ink)]"
//         }`}
//       >
//         {title}
//       </h2>
//       {description && (
//         <p
//           className={`mt-4 text-sm leading-7 sm:text-base sm:leading-8 ${
//             light ? "text-white/65" : "text-[var(--color-ink-soft)]"
//           }`}
//         >
//           {description}
//         </p>
//       )}
//     </div>
//   );
// }

// export async function generateMetadata({
//   params,
// }: PageProps): Promise<Metadata> {
//   const { locale: localeParam } = await params;
//   if (!isLocale(localeParam)) return {};

//   const locale = localeParam as Locale;
//   const t = copy[locale];

//   return createPageMetadata({
//     locale,
//     path: "",
//     title: t.title as string,
//     description: t.description as string,
//     imageAlt: t.title as string,
//   });
// }

// export default async function HomePage({ params }: PageProps) {
//   const { locale: localeParam } = await params;
//   if (!isLocale(localeParam)) notFound();

//   const locale = localeParam as Locale;
//   const t = copy[locale];
//   const base = `/${locale}`;
//   const isArabic = locale === "ar";

//   return (
//     <main id="main-content" dir={isArabic ? "rtl" : "ltr"}>
//       {/* Hero */}
//       <section className="relative isolate overflow-hidden bg-[#1B1228] text-white">
//         <div
//           aria-hidden="true"
//           className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_75%_20%,rgba(154,99,238,0.24),transparent_38%),radial-gradient(ellipse_at_10%_90%,rgba(117,66,200,0.18),transparent_34%)]"
//         />
//         <div
//           aria-hidden="true"
//           className="absolute inset-0 -z-10 opacity-[0.12] [background-image:linear-gradient(rgba(255,255,255,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.12)_1px,transparent_1px)] [background-size:56px_56px]"
//         />
//         <div
//           aria-hidden="true"
//           className="absolute -right-40 top-[-14rem] -z-10 h-[34rem] w-[34rem] rounded-full border border-white/[0.08]"
//         />
//         <div
//           aria-hidden="true"
//           className="absolute -right-20 top-[-8rem] -z-10 h-[24rem] w-[24rem] rounded-full border border-white/[0.08]"
//         />

//         <div className="container-shell relative grid min-h-[650px] items-center gap-14 py-24 lg:grid-cols-[1.1fr_0.9fr] lg:py-28">
//           <div className="max-w-3xl">
//             <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-2 backdrop-blur">
//               <span className="h-1.5 w-1.5 rounded-full bg-[#B995F8] shadow-[0_0_12px_rgba(185,149,248,0.9)]" />
//               <span className="text-[9px] font-semibold uppercase tracking-[0.16em] text-white/75 sm:text-[10px]">
//                 {t.eyebrow}
//               </span>
//             </div>

//             <h1 className="mt-7 max-w-3xl text-4xl font-semibold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[4.25rem]">
//               {t.title}
//             </h1>

//             <p className="mt-7 max-w-2xl text-sm leading-7 text-white/65 sm:text-base sm:leading-8">
//               {t.description}
//             </p>

//             <div className="mt-9 flex flex-col gap-3 sm:flex-row">
//               <PrimaryLink href={`${base}/collections`}>
//                 {t.explore}
//               </PrimaryLink>
//               <PrimaryLink href={`${base}/publishers`} secondary>
//                 {t.partner}
//               </PrimaryLink>
//             </div>

//             <a
//               href="#platform"
//               className="mt-12 inline-flex items-center gap-3 text-xs font-medium text-white/55 transition hover:text-white"
//             >
//               <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20">
//                 <ArrowDownIcon size={14} />
//               </span>
//               {t.scroll}
//             </a>
//           </div>

//           {/* Abstract knowledge network visual */}
//           <div className="relative mx-auto hidden aspect-square w-full max-w-[440px] items-center justify-center lg:flex">
//             <div className="absolute inset-[8%] rounded-full border border-white/[0.12]" />
//             <div className="absolute inset-[19%] rounded-full border border-dashed border-white/[0.16]" />
//             <div className="absolute inset-[30%] rounded-full border border-white/[0.12]" />
//             <div className="absolute h-[72%] w-px rotate-45 bg-gradient-to-b from-transparent via-white/20 to-transparent" />
//             <div className="absolute h-[72%] w-px -rotate-45 bg-gradient-to-b from-transparent via-white/20 to-transparent" />
//             <div className="absolute h-px w-[78%] bg-gradient-to-r from-transparent via-white/20 to-transparent" />
//             <div className="absolute h-[78%] w-px bg-gradient-to-b from-transparent via-white/20 to-transparent" />

//             <div className="relative z-10 flex h-36 w-36 flex-col items-center justify-center rounded-[2rem] border border-[#C7A5FF]/40 bg-[#392452]/80 shadow-[0_0_80px_rgba(154,99,238,0.22)] backdrop-blur-xl">
//               <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#9A63EE]/20 text-[#D8C2FF]">
//                 <DatabaseIcon size={25} weight="light" />
//               </div>
//               <span className="mt-3 text-xs font-semibold tracking-wide text-white">
//                 AlAinI
//               </span>
//               <span className="mt-1 text-[9px] text-white/50">
//                 {t.networkCaption}
//               </span>
//             </div>

//             {[
//               { icon: BookOpenIcon, label: t.networkContent, position: "left-2 top-[18%]" },
//               { icon: ShieldCheckIcon, label: t.networkRights, position: "right-0 top-[25%]" },
//               { icon: BrainIcon, label: t.networkAI, position: "bottom-[12%] left-[14%]" },
//               { icon: GlobeIcon, label: t.networkArabic, position: "bottom-[9%] right-[12%]" },
//             ].map(({ icon: Icon, label, position }) => (
//               <div
//                 key={label}
//                 className={`absolute ${position} flex items-center gap-2 rounded-xl border border-white/15 bg-[#2B1D3B]/85 px-3 py-2.5 shadow-xl backdrop-blur`}
//               >
//                 <Icon size={15} className="text-[#C7A5FF]" />
//                 <span className="text-[10px] font-medium text-white/80">
//                   {label}
//                 </span>
//               </div>
//             ))}

//             <div className="absolute right-[19%] top-[4%] h-2 w-2 rounded-full bg-[#C7A5FF] shadow-[0_0_18px_#C7A5FF]" />
//             <div className="absolute bottom-[24%] left-[3%] h-1.5 w-1.5 rounded-full bg-white/70" />
//             <div className="absolute bottom-[8%] right-[38%] h-1.5 w-1.5 rounded-full bg-[#9A63EE] shadow-[0_0_12px_#9A63EE]" />
//           </div>
//         </div>

//         <div className="border-t border-white/10 bg-white/[0.035]">
//           <div className="container-shell flex flex-col gap-2 py-5 sm:flex-row sm:items-center sm:justify-between">
//             <p className="text-xs font-semibold text-white/85">{t.signal}</p>
//             <p className="text-xs text-white/50">{t.signalText}</p>
//           </div>
//         </div>
//       </section>

//       {/* Knowledge subjects */}
//       <section
//         id="platform"
//         className="relative overflow-hidden bg-white py-20 sm:py-28"
//       >
//         <div className="container-shell">
//           <SectionHeading
//             eyebrow={t.subjectEyebrow}
//             title={t.subjectTitle}
//             description={t.subjectText}
//           />

//           <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
//             {t.subjects.map(([title, description], index) => {
//               const Icon = subjectIcons[index] ?? BookOpenIcon;

//               return (
//                 <div
//                   key={title}
//                   className="group relative overflow-hidden rounded-2xl border border-[var(--color-line)] bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--color-gold)]/40 hover:shadow-[var(--shadow-card)]"
//                 >
//                   <div className="flex items-start justify-between">
//                     <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--color-paper)] text-[var(--color-gold-hover)] transition-colors group-hover:bg-[var(--color-gold)]/10">
//                       <Icon size={21} weight="light" />
//                     </div>
//                     <ArrowUpRightIcon
//                       size={17}
//                       className="text-[var(--color-muted)] opacity-0 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
//                     />
//                   </div>

//                   <h3 className="mt-7 text-base font-semibold text-[var(--color-ink)]">
//                     {title}
//                   </h3>
//                   <p className="mt-2 text-sm leading-6 text-[var(--color-ink-soft)]">
//                     {description}
//                   </p>
//                   <div className="absolute inset-x-6 bottom-0 h-px origin-left scale-x-0 bg-gradient-to-r from-[var(--color-gold)] to-transparent transition-transform duration-300 group-hover:scale-x-100" />
//                 </div>
//               );
//             })}
//           </div>

//           <div className="mt-9">
//             <PrimaryLink href={`${base}/collections`}>
//               {t.browse}
//             </PrimaryLink>
//           </div>
//         </div>
//       </section>

//       {/* AI use cases */}
//       <section className="relative overflow-hidden bg-[var(--color-paper)] py-20 sm:py-28">
//         <div
//           aria-hidden="true"
//           className="pointer-events-none absolute -left-40 top-10 h-96 w-96 rounded-full bg-[var(--color-gold)]/[0.06] blur-3xl"
//         />
//         <div className="container-shell relative">
//           <SectionHeading
//             eyebrow={t.useEyebrow}
//             title={t.useTitle}
//             description={t.useText}
//           />

//           <div className="mt-12 grid gap-4 lg:grid-cols-3">
//             {[
//               {
//                 title: t.training,
//                 description: t.trainingText,
//                 icon: useCaseIcons[0],
//                 number: "01",
//               },
//               {
//                 title: t.retrieval,
//                 description: t.retrievalText,
//                 icon: useCaseIcons[1],
//                 number: "02",
//               },
//               {
//                 title: t.evaluation,
//                 description: t.evaluationText,
//                 icon: useCaseIcons[2],
//                 number: "03",
//               },
//             ].map(({ title, description, icon: Icon, number }) => (
//               <article
//                 key={number}
//                 className="relative overflow-hidden rounded-2xl border border-[var(--color-line)] bg-white p-7 shadow-[var(--shadow-soft)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-card)]"
//               >
//                 <div className="flex items-center justify-between">
//                   <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--color-gold)]/10 text-[var(--color-gold-hover)]">
//                     <Icon size={23} weight="light" />
//                   </div>
//                   <span className="text-xs font-semibold tabular-nums tracking-widest text-[var(--color-muted)]">
//                     {number}
//                   </span>
//                 </div>

//                 <h3 className="mt-9 text-lg font-semibold tracking-tight text-[var(--color-ink)]">
//                   {title}
//                 </h3>
//                 <p className="mt-3 text-sm leading-7 text-[var(--color-ink-soft)]">
//                   {description}
//                 </p>
//                 <div className="mt-7 h-px w-full bg-gradient-to-r from-[var(--color-gold)]/50 via-[var(--color-line)] to-transparent" />
//               </article>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Process */}
//       <section className="bg-[#21152F] py-20 text-white sm:py-28">
//         <div className="container-shell">
//           <SectionHeading
//             eyebrow={t.workflowEyebrow}
//             title={t.workflowTitle}
//             description={t.workflowText}
//             light
//           />

//           <div className="mt-14 grid gap-8 md:grid-cols-3 md:gap-6">
//             {[
//               {
//                 title: t.stepOne,
//                 description: t.stepOneText,
//                 icon: SparkleIcon,
//                 number: "01",
//               },
//               {
//                 title: t.stepTwo,
//                 description: t.stepTwoText,
//                 icon: BookOpenIcon,
//                 number: "02",
//               },
//               {
//                 title: t.stepThree,
//                 description: t.stepThreeText,
//                 icon: ShieldCheckIcon,
//                 number: "03",
//               },
//             ].map(({ title, description, icon: Icon, number }, index) => (
//               <article key={number} className="relative">
//                 {index !== 2 && (
//                   <div
//                     aria-hidden="true"
//                     className="absolute left-[4.25rem] top-6 hidden h-px w-[calc(100%-2rem)] bg-gradient-to-r from-[#9A63EE]/60 to-white/10 md:block"
//                   />
//                 )}
//                 <div className="relative flex h-12 w-12 items-center justify-center rounded-xl border border-[#C7A5FF]/30 bg-[#9A63EE]/15 text-[#D8C2FF]">
//                   <Icon size={21} weight="light" />
//                 </div>
//                 <p className="mt-6 text-[10px] font-bold tracking-[0.18em] text-[#B995F8]">
//                   {number}
//                 </p>
//                 <h3 className="mt-2 text-lg font-semibold text-white">
//                   {title}
//                 </h3>
//                 <p className="mt-3 max-w-sm text-sm leading-7 text-white/60">
//                   {description}
//                 </p>
//               </article>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Rights and provenance */}
//       <section className="bg-white py-20 sm:py-28">
//         <div className="container-shell grid items-center gap-12 lg:grid-cols-[1fr_0.85fr] lg:gap-20">
//           <div>
//             <SectionHeading
//               eyebrow={t.rightsEyebrow}
//               title={t.rightsTitle}
//               description={t.rightsText}
//             />

//             <ul className="mt-8 space-y-4">
//               {t.rightsPoints.map((point) => (
//                 <li key={point} className="flex items-start gap-3">
//                   <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#E9DDFB] text-[#7542C8]">
//                     <ShieldCheckIcon size={13} />
//                   </span>
//                   <span className="text-sm leading-6 text-[var(--color-ink-soft)]">
//                     {point}
//                   </span>
//                 </li>
//               ))}
//             </ul>

//             <div className="mt-9">
//               <PrimaryLink href={`${base}/rights-provenance`}>
//                 {t.rightsLink}
//               </PrimaryLink>
//             </div>
//           </div>

//           <div className="relative">
//             <div className="absolute -inset-4 rounded-[2rem] bg-[radial-gradient(circle_at_70%_20%,rgba(154,99,238,0.16),transparent_55%)]" />
//             <div className="relative overflow-hidden rounded-2xl border border-[var(--color-line)] bg-[var(--color-paper)] p-7 sm:p-9">
//               <div className="flex items-center justify-between">
//                 <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E9DDFB] text-[#7542C8]">
//                   <FileTextIcon size={23} weight="light" />
//                 </div>
//                 <span className="rounded-full border border-[#9A63EE]/20 bg-[#9A63EE]/[0.07] px-3 py-1 text-[9px] font-semibold tracking-wider text-[#7542C8]">
//                   {t.rightsBadge}
//                 </span>
//               </div>

//               <div className="mt-10 space-y-3">
//                 <div className="h-2 w-1/3 rounded-full bg-[#DCCAF8]" />
//                 <div className="h-2 w-full rounded-full bg-[#E8E2F1]" />
//                 <div className="h-2 w-4/5 rounded-full bg-[#E8E2F1]" />
//               </div>

//               <div className="mt-8 rounded-xl border border-[var(--color-line)] bg-white p-5">
//                 <div className="flex items-center gap-3">
//                   <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#F5F0FE] text-[#7542C8]">
//                     <BookOpenIcon size={17} />
//                   </div>
//                   <div className="min-w-0 flex-1">
//                     <div className="h-2 w-28 rounded-full bg-[#D8D0E2]" />
//                     <div className="mt-2 h-1.5 w-20 rounded-full bg-[#F1EDF7]" />
//                   </div>
//                   <ShieldCheckIcon size={18} className="text-[#16845B]" />
//                 </div>
//                 <div className="mt-5 grid grid-cols-2 gap-3">
//                   <div className="rounded-lg bg-[var(--color-paper)] p-3">
//                     <p className="text-[9px] uppercase tracking-wider text-[var(--color-muted)]">
//                       {t.sourceLabel}
//                     </p>
//                     <p className="mt-1 text-xs font-semibold text-[var(--color-ink)]">
//                       {t.sourceValue}
//                     </p>
//                   </div>
//                   <div className="rounded-lg bg-[var(--color-paper)] p-3">
//                     <p className="text-[9px] uppercase tracking-wider text-[var(--color-muted)]">
//                       {t.usageLabel}
//                     </p>
//                     <p className="mt-1 text-xs font-semibold text-[var(--color-ink)]">
//                       {t.usageValue}
//                     </p>
//                   </div>
//                 </div>
//               </div>
//               <p className="mt-5 text-center text-[10px] leading-5 text-[var(--color-muted)]">
//                 {t.provenanceNote}
//               </p>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* University Book House */}
//       <section className="border-y border-[var(--color-line)] bg-[var(--color-paper)] py-16 sm:py-20">
//         <div className="container-shell grid items-center gap-8 md:grid-cols-[1fr_auto]">
//           <div className="max-w-3xl">
//             <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--color-gold-hover)]">
//               {t.experienceEyebrow}
//             </p>
//             <h2 className="mt-4 text-2xl font-semibold tracking-tight text-[var(--color-ink)] sm:text-3xl">
//               {t.experienceTitle}
//             </h2>
//             <p className="mt-4 text-sm leading-7 text-[var(--color-ink-soft)] sm:text-base sm:leading-8">
//               {t.experienceText}
//             </p>
//           </div>

//           <div className="flex items-center gap-4 rounded-2xl border border-[var(--color-line)] bg-white p-5 shadow-[var(--shadow-soft)]">
//             <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#E9DDFB] text-[#7542C8]">
//               <BuildingsIcon size={22} weight="light" />
//             </div>
//             <div>
//               <p className="text-2xl font-semibold tracking-tight text-[var(--color-ink)]">
//                 1986
//               </p>
//               <p className="mt-1 max-w-[150px] text-xs leading-5 text-[var(--color-muted)]">
//                 {t.experienceNote}
//               </p>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Final CTA */}
//       <section className="relative isolate overflow-hidden bg-[#1B1228] py-20 text-white sm:py-28">
//         <div
//           aria-hidden="true"
//           className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_120%,rgba(154,99,238,0.32),transparent_60%)]"
//         />
//         <div
//           aria-hidden="true"
//           className="absolute -right-28 -top-40 -z-10 h-96 w-96 rounded-full border border-white/[0.08]"
//         />
//         <div className="container-shell relative text-center">
//           <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#C7A5FF]">
//             {t.ctaEyebrow}
//           </p>
//           <h2 className="mx-auto mt-4 max-w-3xl text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
//             {t.ctaTitle}
//           </h2>
//           <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-white/65 sm:text-base sm:leading-8">
//             {t.ctaText}
//           </p>
//           <div className="mt-9 flex justify-center">
//             <PrimaryLink href={`${base}/contact`}>{t.cta}</PrimaryLink>
//           </div>
//           <p className="mt-8 text-xs text-white/40">{t.footerNote}</p>
//         </div>
//       </section>
//     </main>
//   );
// }

import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import {
  ArrowDownIcon,
  ArrowUpRightIcon,
  BookOpenIcon,
  BrainIcon,
  BuildingsIcon,
  DatabaseIcon,
  FileTextIcon,
  GlobeIcon,
  GraduationCapIcon,
  StackIcon,
  GraphIcon,
  ScalesIcon,
  ShieldCheckIcon,
  SparkleIcon,
  StethoscopeIcon,
} from "@phosphor-icons/react/ssr";

import { isLocale, type Locale } from "@/lib/i18n";
import { notFound } from "next/navigation";
import { createPageMetadata } from "@/lib/metadata";
import { ScrollReveal } from "@/components/scroll-reveal";

type PageProps = {
  params: Promise<{ locale: string }>;
};

const copy = {
  en: {
    eyebrow: "ARABIC KNOWLEDGE INFRASTRUCTURE · UNIVERSITY BOOK HOUSE",
    title: "The Trusted Arabic Knowledge Infrastructure for AI",
    description:
      "AlAinI connects AI developers, enterprises, and research institutions with Arabic academic and specialist content sourced through publishers and rights holders. We help teams identify relevant material and secure permission to use it for model training, retrieval, or evaluation.",
    explore: "Explore knowledge collections",
    partner: "Partner with AlAinI",
    scroll: "Discover the platform",
    signal: "A clearer path to Arabic knowledge",
    signalText: "Discover content. Understand rights. Build with confidence.",
    subjectEyebrow: "A growing knowledge landscape",
    subjectTitle: "Arabic knowledge, across disciplines",
    subjectText:
      "Explore academic books and professional publications across the subjects that matter to research, education, and applied AI. Find relevant material by discipline and language, then request a sample shaped around your project.",
    browse: "Browse knowledge collections",
    subjects: [
      ["Education", "Academic learning and educational resources"],
      ["Law", "Legal scholarship and professional references"],
      ["Healthcare", "Medical and health-related publications"],
      ["Engineering", "Technical and applied engineering knowledge"],
      ["Business", "Business, management, and economics"],
      ["Arabic studies", "Islamic studies, language, and literature"],
    ],
    useEyebrow: "Designed for real AI workflows",
    useTitle: "Content licensing for every stage of your AI journey",
    useText:
      "Whether you are building a foundation model or a specialist retrieval experience, start with content that fits your intended use.",
    training: "Model training",
    trainingText:
      "Source Arabic content for model training and continued pretraining within an agreed scope.",
    retrieval: "RAG and retrieval",
    retrievalText:
      "Build Arabic search and retrieval systems using material licensed for your intended application.",
    evaluation: "Evaluation and benchmarking",
    evaluationText:
      "Select specialist Arabic material to assess how your AI system performs across subjects.",
    workflowEyebrow: "From discovery to permission",
    workflowTitle: "A more considered way to source content",
    workflowText:
      "A clear process helps your team move from a content requirement to a defined, rights-aware licensing conversation.",
    stepOne: "Define your need",
    stepOneText:
      "Share your use case, subject areas, language requirements, and technical scope.",
    stepTwo: "Identify relevant material",
    stepTwoText:
      "Explore suitable collections and identify content that aligns with your project.",
    stepThree: "Clarify rights and scope",
    stepThreeText:
      "Review provenance and confirm which uses the relevant rights holder can authorize.",
    rightsEyebrow: "Rights & provenance",
    rightsTitle: "Know the source. Understand the permission.",
    rightsText:
      "We document the source of each title and verify which AI uses the rights holder can authorize. Your licence defines the content you receive and how your team may use it.",
    rightsPoints: [
      "Title-level source information",
      "Rights-holder authorization checks",
      "A defined content and usage scope",
    ],
    rightsLink: "Explore rights & provenance",
    experienceEyebrow: "A publishing foundation",
    experienceTitle: "Built on University Book House’s publishing experience",
    experienceText:
      "AlAinI is an initiative of University Book House, a UAE-based academic publisher and distributor serving the GCC since 1986. That publishing experience informs our approach to discovering, organizing, and licensing Arabic knowledge.",
    experienceNote: "Publishing experience since 1986",
    ctaEyebrow: "Start a conversation",
    ctaTitle: "Tell us what your AI project needs",
    ctaText:
      "Share your intended use, target disciplines, and technical requirements. We’ll help identify suitable material and the permissions required.",
    cta: "Request access",
    footerNote: "Arabic knowledge, responsibly sourced for AI.",
    networkCaption: "Knowledge infrastructure",
    networkContent: "Content",
    networkRights: "Rights",
    networkAI: "AI",
    networkArabic: "Arabic",
    rightsBadge: "Rights-aware sourcing",
    sourceLabel: "Source",
    sourceValue: "Documented",
    usageLabel: "Usage",
    usageValue: "Defined scope",
    provenanceNote:
      "Content provenance and licensing are established with the relevant rights holder.",
  },

  ar: {
    eyebrow: "بنية المعرفة العربية · دار الكتب الجامعية",
    title: "بنية المعرفة العربية الموثوقة للذكاء الاصطناعي",
    description:
      "تربط العيني مطوري الذكاء الاصطناعي والمؤسسات والشركات بالمحتوى الأكاديمي والمتخصص باللغة العربية، الذي يتم توفيره من خلال الناشرين وأصحاب الحقوق. نساعد الفرق على تحديد المواد المناسبة والحصول على إذن استخدامها في تدريب النماذج أو الاسترجاع أو التقييم.",
    explore: "استكشف مجموعات المعرفة",
    partner: "شارك مع العيني",
    scroll: "اكتشف المنصة",
    signal: "طريق أوضح للوصول إلى المعرفة العربية",
    signalText: "اكتشف المحتوى. تعرّف على الحقوق. ابنِ بثقة.",
    subjectEyebrow: "مشهد معرفي متنامٍ",
    subjectTitle: "معرفة عربية عبر تخصصات متعددة",
    subjectText:
      "استكشف الكتب الأكاديمية والمنشورات المهنية في المجالات المهمة للبحث والتعليم وتطبيقات الذكاء الاصطناعي. اعثر على المواد المناسبة حسب التخصص واللغة، ثم اطلب عينة تلائم مشروعك.",
    browse: "تصفح مجموعات المعرفة",
    subjects: [
      ["التعليم", "الموارد الأكاديمية والتعليمية"],
      ["القانون", "الدراسات والمراجع القانونية والمهنية"],
      ["الرعاية الصحية", "المنشورات الطبية والصحية"],
      ["الهندسة", "المعرفة الهندسية والتطبيقية"],
      ["الأعمال", "الأعمال والإدارة والاقتصاد"],
      ["الدراسات العربية", "الدراسات الإسلامية واللغة والأدب"],
    ],
    useEyebrow: "مصممة لسير عمل الذكاء الاصطناعي",
    useTitle: "ترخيص المحتوى لكل مرحلة من رحلتك في الذكاء الاصطناعي",
    useText:
      "سواء كنت تطور نموذجاً أساسياً أو تجربة متخصصة للاسترجاع، ابدأ بمحتوى يتوافق مع الاستخدام الذي تخطط له.",
    training: "تدريب النماذج",
    trainingText:
      "توفير محتوى عربي لتدريب النماذج ومواصلة التدريب ضمن نطاق متفق عليه.",
    retrieval: "التوليد المعزز بالاسترجاع والبحث",
    retrievalText:
      "إنشاء أنظمة بحث واسترجاع باللغة العربية باستخدام مواد مرخصة للتطبيق المقصود.",
    evaluation: "التقييم والقياس المرجعي",
    evaluationText:
      "اختيار مواد عربية متخصصة لتقييم أداء نظام الذكاء الاصطناعي عبر مجالات مختلفة.",
    workflowEyebrow: "من الاكتشاف إلى التصريح",
    workflowTitle: "نهج أكثر وضوحاً لتوفير المحتوى",
    workflowText:
      "تساعد العملية الواضحة فريقك على الانتقال من تحديد احتياجات المحتوى إلى مناقشة ترخيص محددة تراعي الحقوق.",
    stepOne: "حدد احتياجاتك",
    stepOneText:
      "شاركنا حالة الاستخدام والتخصصات واللغة والمتطلبات التقنية.",
    stepTwo: "حدد المواد المناسبة",
    stepTwoText:
      "استكشف المجموعات وحدد المحتوى المتوافق مع مشروعك.",
    stepThree: "تحقق من الحقوق والنطاق",
    stepThreeText:
      "راجع مصدر المحتوى وتأكد من الاستخدامات التي يمكن لصاحب الحقوق التصريح بها.",
    rightsEyebrow: "الحقوق ومصدر المحتوى",
    rightsTitle: "اعرف المصدر. وافهم التصريح.",
    rightsText:
      "نوثق مصدر كل عنوان ونتحقق من استخدامات الذكاء الاصطناعي التي يمكن لصاحب الحقوق التصريح بها. ويحدد الترخيص المحتوى الذي تتلقاه وكيفية استخدام فريقك له.",
    rightsPoints: [
      "معلومات مصدر لكل عنوان",
      "التحقق من موافقات أصحاب الحقوق",
      "نطاق واضح للمحتوى والاستخدام",
    ],
    rightsLink: "استكشف الحقوق ومصدر المحتوى",
    experienceEyebrow: "خبرة في مجال النشر",
    experienceTitle: "خبرة نشر تستند إلى دار الكتب الجامعية",
    experienceText:
      "العيني مبادرة من دار الكتب الجامعية، وهي دار نشر وموزع للكتب الأكاديمية في دولة الإمارات تخدم دول مجلس التعاون الخليجي منذ عام 1986. وتدعم هذه الخبرة نهجنا في اكتشاف المعرفة العربية وتنظيمها وترخيصها.",
    experienceNote: "خبرة في النشر منذ عام 1986",
    ctaEyebrow: "ابدأ الحوار",
    ctaTitle: "أخبرنا بما يحتاجه مشروعك في الذكاء الاصطناعي",
    ctaText:
      "شاركنا الاستخدام المقصود والتخصصات والمتطلبات التقنية. سنساعدك في تحديد المواد المناسبة والأذونات المطلوبة.",
    cta: "طلب الوصول",
    footerNote: "معرفة عربية موثوقة المصدر لاستخدامها في الذكاء الاصطناعي.",
    networkCaption: "بنية المعرفة",
    networkContent: "المحتوى",
    networkRights: "الحقوق",
    networkAI: "الذكاء الاصطناعي",
    networkArabic: "العربية",
    rightsBadge: "توفير يراعي حقوق الملكية",
    sourceLabel: "المصدر",
    sourceValue: "موثق",
    usageLabel: "الاستخدام",
    usageValue: "نطاق محدد",
    provenanceNote:
      "يتم توثيق مصدر المحتوى وترخيصه بالتنسيق مع صاحب الحقوق المعني.",
  },
} satisfies Record<Locale, Record<string, string | string[] | string[][]>>;

const subjectIcons = [
  GraduationCapIcon,
  ScalesIcon,
  StethoscopeIcon,
  StackIcon,
  BuildingsIcon,
  BookOpenIcon,
];

const useCaseIcons = [BrainIcon, GraphIcon, FileTextIcon];

function PrimaryLink({
  href,
  children,
  secondary = false,
}: {
  href: string;
  children: ReactNode;
  secondary?: boolean;
}) {
  return (
    <Link
      href={href}
      className={
        secondary
          ? "group inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/[0.04] px-5 py-3 text-sm font-semibold text-white transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-white/40 hover:bg-white/[0.09] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-gold)] focus-visible:ring-offset-2 focus-visible:ring-offset-[#171321] motion-reduce:transform-none"
          : "group inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[var(--color-gold)] px-5 py-3 text-sm font-semibold text-[var(--color-ink)] shadow-[0_8px_24px_rgb(154_99_238/12%)] transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-[var(--color-gold-hover)] hover:shadow-[0_12px_28px_rgb(154_99_238/18%)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-gold)] focus-visible:ring-offset-2 motion-reduce:transform-none"
      }
    >
      {children}
      <ArrowUpRightIcon
        size={16}
        aria-hidden="true"
        className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
      />
    </Link>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
  light = false,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  light?: boolean;
}) {
  return (
    <div className="max-w-2xl">
      <p
        className={`text-[10px] font-bold uppercase tracking-[0.2em] ${
          light ? "text-[#C7A5FF]" : "text-[var(--color-gold-hover)]"
        }`}
      >
        {eyebrow}
      </p>

      <h2
        className={`mt-4 text-3xl font-semibold tracking-tight sm:text-4xl ${
          light ? "text-white" : "text-[var(--color-ink)]"
        }`}
      >
        {title}
      </h2>

      {description && (
        <p
          className={`mt-4 text-sm leading-7 sm:text-base sm:leading-8 ${
            light ? "text-white/65" : "text-[var(--color-ink-soft)]"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { locale: localeParam } = await params;

  if (!isLocale(localeParam)) return {};

  const locale = localeParam as Locale;
  const t = copy[locale];

  return createPageMetadata({
    locale,
    path: "",
    title: t.title as string,
    description: t.description as string,
    imageAlt: t.title as string,
  });
}

export default async function HomePage({ params }: PageProps) {
  const { locale: localeParam } = await params;

  if (!isLocale(localeParam)) notFound();

  const locale = localeParam as Locale;
  const t = copy[locale];
  const base = `/${locale}`;
  const isArabic = locale === "ar";

  const subjects = t.subjects as string[][];
  const rightsPoints = t.rightsPoints as string[];

  return (
    <main id="main-content" dir={isArabic ? "rtl" : "ltr"}>
      {/* =========================================
          HERO
      ========================================= */}

      <section className="relative isolate overflow-hidden bg-[#171321] text-white">
        {/* Background atmosphere */}

        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_78%_18%,rgba(154,99,238,0.19),transparent_38%),radial-gradient(ellipse_at_8%_88%,rgba(117,66,200,0.13),transparent_34%)]"
        />

        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 opacity-[0.055] [background-image:linear-gradient(rgba(255,255,255,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.12)_1px,transparent_1px)] [background-size:64px_64px]"
        />

        {/* Orbital background */}

        <div
          aria-hidden="true"
          className="absolute -right-40 -top-56 -z-10 h-[36rem] w-[36rem] rounded-full border border-white/[0.07] motion-safe:animate-[spin_75s_linear_infinite] motion-reduce:animate-none"
        />

        <div
          aria-hidden="true"
          className="absolute -right-24 -top-40 -z-10 h-[28rem] w-[28rem] rounded-full border border-dashed border-white/[0.08] motion-safe:animate-[spin_55s_linear_infinite_reverse] motion-reduce:animate-none"
        />

        <div className="container-shell relative grid min-h-[620px] items-center gap-12 py-20 sm:py-24 lg:min-h-[680px] lg:grid-cols-[1.08fr_0.92fr] lg:gap-8 lg:py-28">
          {/* Hero content */}

          <div className="max-w-3xl">
            <div className="hero-enter inline-flex max-w-full items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.045] px-3.5 py-2 transition-colors duration-500 hover:border-white/30 hover:bg-white/[0.08]">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#C7A5FF] shadow-[0_0_12px_rgba(199,165,255,0.7)]" />

              <span className="text-[9px] font-semibold uppercase tracking-[0.14em] text-white/75 sm:text-[10px] sm:tracking-[0.16em]">
                {t.eyebrow}
              </span>
            </div>

            <h1 className="hero-enter hero-delay-1 mt-7 max-w-3xl text-4xl font-semibold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[4.25rem]">
              {t.title}
            </h1>

            <p className="hero-enter hero-delay-2 mt-6 max-w-2xl text-sm leading-7 text-white/65 sm:mt-7 sm:text-base sm:leading-8">
              {t.description}
            </p>

            <div className="hero-enter hero-delay-3 mt-8 flex flex-col gap-3 sm:mt-9 sm:flex-row">
              <PrimaryLink href={`${base}/collections`}>
                {t.explore}
              </PrimaryLink>

              <PrimaryLink href={`${base}/publishers`} secondary>
                {t.partner}
              </PrimaryLink>
            </div>

            <a
              href="#platform"
              className="hero-enter hero-delay-4 mt-10 inline-flex items-center gap-3 rounded-lg text-xs font-medium text-white/55 transition-colors duration-300 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-gold)] sm:mt-12"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 transition-transform duration-300 hover:translate-y-1">
                <ArrowDownIcon size={14} aria-hidden="true" />
              </span>

              {t.scroll}
            </a>
          </div>

          {/* Animated knowledge network */}

          <div className="relative mx-auto hidden aspect-square w-full max-w-[460px] items-center justify-center lg:flex hero-enter hero-delay-2">
            {/* Outer orbital rings */}

            <div
              aria-hidden="true"
              className="absolute inset-[7%] rounded-full border border-white/[0.12] motion-safe:animate-[spin_75s_linear_infinite] motion-reduce:animate-none"
            />

            <div
              aria-hidden="true"
              className="absolute inset-[19%] rounded-full border border-dashed border-white/[0.15] motion-safe:animate-[spin_55s_linear_infinite_reverse] motion-reduce:animate-none"
            />

            <div
              aria-hidden="true"
              className="absolute h-[72%] w-px rotate-45 bg-gradient-to-b from-transparent via-white/15 to-transparent"
            />

            <div
              aria-hidden="true"
              className="absolute h-[72%] w-px -rotate-45 bg-gradient-to-b from-transparent via-white/15 to-transparent"
            />

            <div
              aria-hidden="true"
              className="absolute h-px w-[78%] bg-gradient-to-r from-transparent via-white/15 to-transparent"
            />

            <div
              aria-hidden="true"
              className="absolute h-[78%] w-px bg-gradient-to-b from-transparent via-white/15 to-transparent"
            />

            {/* Central identity */}

            <div className="group relative z-10 flex h-36 w-36 flex-col items-center justify-center rounded-[2rem] border border-[#C7A5FF]/30 bg-[#2A2139]/95 shadow-[0_0_65px_rgba(154,99,238,0.16)] backdrop-blur-xl transition-transform duration-700 hover:scale-[1.04] motion-reduce:transform-none">
              <div
                aria-hidden="true"
                className="absolute inset-0 -z-10 rounded-[2rem] bg-[#9A63EE]/[0.08] ambient-glow"
              />

              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#9A63EE]/20 text-[#D8C2FF] transition-transform duration-500 group-hover:rotate-6">
                <DatabaseIcon size={25} weight="light" aria-hidden="true" />
              </div>

              <span className="mt-3 text-xs font-semibold tracking-wide text-white">
                AlAinI
              </span>

              <span className="mt-1 text-[9px] text-white/50">
                {t.networkCaption}
              </span>
            </div>

            {/* Floating network nodes */}

            {[
              {
                icon: BookOpenIcon,
                label: t.networkContent,
                position: "left-2 top-[18%]",
              },
              {
                icon: ShieldCheckIcon,
                label: t.networkRights,
                position: "right-0 top-[25%]",
              },
              {
                icon: BrainIcon,
                label: t.networkAI,
                position: "bottom-[12%] left-[14%]",
              },
              {
                icon: GlobeIcon,
                label: t.networkArabic,
                position: "bottom-[9%] right-[12%]",
              },
            ].map(({ icon: Icon, label, position }, index) => (
              <div
                key={label}
                className={`ambient-float absolute ${position} flex items-center gap-2 rounded-xl border border-white/15 bg-[#252033]/95 px-3 py-2.5 shadow-xl backdrop-blur-xl transition-all duration-500 hover:scale-105 hover:border-[#C7A5FF]/40`}
                style={{
                  animationDelay: `${index * 700}ms`,
                  animationDuration: `${8 + index * 1.2}s`,
                }}
              >
                <Icon
                  size={15}
                  className="text-[#C7A5FF]"
                  aria-hidden="true"
                />

                <span className="text-[10px] font-medium text-white/80">
                  {label}
                </span>
              </div>
            ))}

            {/* Ambient particles */}

            <div
              aria-hidden="true"
              className="absolute right-[19%] top-[4%] h-2 w-2 rounded-full bg-[#C7A5FF] shadow-[0_0_18px_#C7A5FF] motion-safe:animate-pulse motion-reduce:animate-none"
            />

            <div
              aria-hidden="true"
              className="absolute bottom-[24%] left-[3%] h-1.5 w-1.5 rounded-full bg-white/70 motion-safe:animate-pulse motion-reduce:animate-none"
            />

            <div
              aria-hidden="true"
              className="absolute bottom-[8%] right-[38%] h-1.5 w-1.5 rounded-full bg-[#9A63EE] shadow-[0_0_12px_#9A63EE] motion-safe:animate-pulse motion-reduce:animate-none"
            />
          </div>
        </div>

        {/* Hero bottom statement */}

        <div className="border-t border-white/10 bg-white/[0.025]">
          <div className="container-shell flex flex-col gap-2 py-5 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
            <p className="text-xs font-semibold text-white/85">
              {t.signal}
            </p>

            <p className="text-xs leading-5 text-white/50">
              {t.signalText}
            </p>
          </div>
        </div>
      </section>

      {/* =========================================
          KNOWLEDGE SUBJECTS
      ========================================= */}

      <section
        id="platform"
        className="relative overflow-hidden bg-white py-20 sm:py-28"
      >
        <div className="container-shell">
          <ScrollReveal>
            <SectionHeading
              eyebrow={t.subjectEyebrow}
              title={t.subjectTitle}
              description={t.subjectText}
            />
          </ScrollReveal>

          <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {subjects.map(([title, description], index) => {
              const Icon = subjectIcons[index] ?? BookOpenIcon;

              return (
                <ScrollReveal key={title}>
                  <article className="group premium-card relative h-full overflow-hidden rounded-2xl border border-[var(--color-line)] bg-white p-6 transition-all duration-500 ease-out hover:border-[var(--color-gold)]/40 hover:shadow-[var(--shadow-card)] focus-within:border-[var(--color-gold)]/50">
                    <div className="flex items-start justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--color-paper)] text-[var(--color-gold-hover)] transition-all duration-500 group-hover:rotate-[-6deg] group-hover:scale-110 group-hover:bg-[var(--color-gold)]/10">
                        <Icon
                          size={21}
                          weight="light"
                          aria-hidden="true"
                        />
                      </div>

                      <ArrowUpRightIcon
                        size={17}
                        aria-hidden="true"
                        className="text-[var(--color-muted)] opacity-0 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
                      />
                    </div>

                    <h3 className="mt-7 text-base font-semibold text-[var(--color-ink)]">
                      {title}
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-[var(--color-ink-soft)]">
                      {description}
                    </p>

                    <div className="absolute inset-x-6 bottom-0 h-px origin-left scale-x-0 bg-gradient-to-r from-[var(--color-gold)] to-transparent transition-transform duration-500 group-hover:scale-x-100" />
                  </article>
                </ScrollReveal>
              );
            })}
          </div>

          <ScrollReveal>
            <div className="mt-9">
              <PrimaryLink href={`${base}/collections`}>
                {t.browse}
              </PrimaryLink>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* =========================================
          AI USE CASES
      ========================================= */}

      <section className="relative overflow-hidden bg-[var(--color-paper)] py-20 sm:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-40 top-10 h-96 w-96 rounded-full bg-[var(--color-gold)]/[0.055] blur-3xl"
        />

        <div className="container-shell relative">
          <ScrollReveal>
            <SectionHeading
              eyebrow={t.useEyebrow}
              title={t.useTitle}
              description={t.useText}
            />
          </ScrollReveal>

          <div className="mt-12 grid gap-4 lg:grid-cols-3">
            {[
              {
                title: t.training,
                description: t.trainingText,
                icon: useCaseIcons[0],
                number: "01",
              },
              {
                title: t.retrieval,
                description: t.retrievalText,
                icon: useCaseIcons[1],
                number: "02",
              },
              {
                title: t.evaluation,
                description: t.evaluationText,
                icon: useCaseIcons[2],
                number: "03",
              },
            ].map(({ title, description, icon: Icon, number }) => (
              <ScrollReveal key={number}>
                <article className="group premium-card relative h-full overflow-hidden rounded-2xl border border-[var(--color-line)] bg-white p-7 shadow-[var(--shadow-soft)] transition-all duration-500 ease-out hover:border-[var(--color-gold)]/35 hover:shadow-[var(--shadow-card)]">
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--color-gold)]/10 text-[var(--color-gold-hover)] transition-transform duration-500 group-hover:rotate-[-6deg] group-hover:scale-110">
                      <Icon
                        size={23}
                        weight="light"
                        aria-hidden="true"
                      />
                    </div>

                    <span className="text-xs font-semibold tabular-nums tracking-widest text-[var(--color-muted)]">
                      {number}
                    </span>
                  </div>

                  <h3 className="mt-9 text-lg font-semibold tracking-tight text-[var(--color-ink)]">
                    {title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-[var(--color-ink-soft)]">
                    {description}
                  </p>

                  <div className="mt-7 h-px w-full origin-left scale-x-50 bg-gradient-to-r from-[var(--color-gold)]/50 via-[var(--color-line)] to-transparent transition-transform duration-500 group-hover:scale-x-100" />
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================
          PROCESS
      ========================================= */}

      <section className="relative overflow-hidden bg-[#211A2B] py-20 text-white sm:py-28">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_90%_10%,rgba(154,99,238,0.12),transparent_45%)]"
        />

        <div className="container-shell relative">
          <ScrollReveal>
            <SectionHeading
              eyebrow={t.workflowEyebrow}
              title={t.workflowTitle}
              description={t.workflowText}
              light
            />
          </ScrollReveal>

          <div className="mt-14 grid gap-8 md:grid-cols-3 md:gap-6">
            {[
              {
                title: t.stepOne,
                description: t.stepOneText,
                icon: SparkleIcon,
                number: "01",
              },
              {
                title: t.stepTwo,
                description: t.stepTwoText,
                icon: BookOpenIcon,
                number: "02",
              },
              {
                title: t.stepThree,
                description: t.stepThreeText,
                icon: ShieldCheckIcon,
                number: "03",
              },
            ].map(({ title, description, icon: Icon, number }, index) => (
              <ScrollReveal key={number}>
                <article className="group relative h-full transition-transform duration-500 hover:-translate-y-1">
                  {index !== 2 && (
                    <div
                      aria-hidden="true"
                      className="absolute left-[4.25rem] top-6 hidden h-px w-[calc(100%-2rem)] bg-gradient-to-r from-[#9A63EE]/50 to-white/10 md:block"
                    />
                  )}

                  <div className="relative flex h-12 w-12 items-center justify-center rounded-xl border border-[#C7A5FF]/30 bg-[#9A63EE]/15 text-[#D8C2FF] transition-all duration-500 group-hover:scale-110 group-hover:border-[#C7A5FF]/60 group-hover:bg-[#9A63EE]/25">
                    <Icon
                      size={21}
                      weight="light"
                      aria-hidden="true"
                    />
                  </div>

                  <p className="mt-6 text-[10px] font-bold tracking-[0.18em] text-[#B995F8]">
                    {number}
                  </p>

                  <h3 className="mt-2 text-lg font-semibold text-white">
                    {title}
                  </h3>

                  <p className="mt-3 max-w-sm text-sm leading-7 text-white/60">
                    {description}
                  </p>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================
          RIGHTS AND PROVENANCE
      ========================================= */}

      <section className="bg-white py-20 sm:py-28">
        <div className="container-shell grid items-center gap-12 lg:grid-cols-[1fr_0.85fr] lg:gap-20">
          <ScrollReveal variant="left">
            <div>
              <SectionHeading
                eyebrow={t.rightsEyebrow}
                title={t.rightsTitle}
                description={t.rightsText}
              />

              <ul className="mt-8 space-y-4">
                {rightsPoints.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#E9DDFB] text-[#7542C8] transition-transform duration-300 hover:scale-110">
                      <ShieldCheckIcon size={13} aria-hidden="true" />
                    </span>

                    <span className="text-sm leading-6 text-[var(--color-ink-soft)]">
                      {point}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-9">
                <PrimaryLink href={`${base}/rights-provenance`}>
                  {t.rightsLink}
                </PrimaryLink>
              </div>
            </div>
          </ScrollReveal>

          {/* Rights visual */}

          <ScrollReveal variant="right">
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute -inset-4 rounded-[2rem] bg-[radial-gradient(circle_at_70%_20%,rgba(154,99,238,0.12),transparent_55%)]"
              />

              <div className="group relative overflow-hidden rounded-2xl border border-[var(--color-line)] bg-[var(--color-paper)] p-7 transition-shadow duration-500 hover:shadow-[var(--shadow-card)] sm:p-9">
                {/* Subtle hover light */}

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -left-1/2 top-0 h-full w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/60 to-transparent opacity-0 transition-all duration-1000 group-hover:left-[120%] group-hover:opacity-100 motion-reduce:transition-none"
                />

                <div className="relative flex items-center justify-between gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E9DDFB] text-[#7542C8] transition-transform duration-500 group-hover:rotate-[-6deg] group-hover:scale-105">
                    <FileTextIcon
                      size={23}
                      weight="light"
                      aria-hidden="true"
                    />
                  </div>

                  <span className="rounded-full border border-[#9A63EE]/20 bg-[#9A63EE]/[0.07] px-3 py-1 text-[9px] font-semibold tracking-wider text-[#7542C8]">
                    {t.rightsBadge}
                  </span>
                </div>

                {/* Document representation */}

                <div
                  className="relative mt-10 space-y-3"
                  aria-hidden="true"
                >
                  <div className="h-2 w-1/3 rounded-full bg-[#DCCAF8]" />
                  <div className="h-2 w-full rounded-full bg-[#E8E2F1]" />
                  <div className="h-2 w-4/5 rounded-full bg-[#E8E2F1]" />
                </div>

                {/* Document details */}

                <div className="relative mt-8 rounded-xl border border-[var(--color-line)] bg-white p-5 transition-transform duration-500 group-hover:-translate-y-1">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#F5F0FE] text-[#7542C8]">
                      <BookOpenIcon size={17} aria-hidden="true" />
                    </div>

                    <div
                      className="min-w-0 flex-1"
                      aria-hidden="true"
                    >
                      <div className="h-2 w-28 rounded-full bg-[#D8D0E2]" />
                      <div className="mt-2 h-1.5 w-20 rounded-full bg-[#F1EDF7]" />
                    </div>

                    <ShieldCheckIcon
                      size={18}
                      className="text-[#16845B]"
                      aria-hidden="true"
                    />
                  </div>

                  <div className="mt-5 grid grid-cols-2 gap-3">
                    <div className="rounded-lg bg-[var(--color-paper)] p-3">
                      <p className="text-[9px] uppercase tracking-wider text-[var(--color-muted)]">
                        {t.sourceLabel}
                      </p>

                      <p className="mt-1 text-xs font-semibold text-[var(--color-ink)]">
                        {t.sourceValue}
                      </p>
                    </div>

                    <div className="rounded-lg bg-[var(--color-paper)] p-3">
                      <p className="text-[9px] uppercase tracking-wider text-[var(--color-muted)]">
                        {t.usageLabel}
                      </p>

                      <p className="mt-1 text-xs font-semibold text-[var(--color-ink)]">
                        {t.usageValue}
                      </p>
                    </div>
                  </div>
                </div>

                <p className="relative mt-5 text-center text-[10px] leading-5 text-[var(--color-muted)]">
                  {t.provenanceNote}
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* =========================================
          UNIVERSITY BOOK HOUSE
      ========================================= */}

      <section className="border-y border-[var(--color-line)] bg-[var(--color-paper)] py-16 sm:py-20">
        <div className="container-shell grid items-center gap-8 md:grid-cols-[1fr_auto]">
          <ScrollReveal variant="left">
            <div className="max-w-3xl">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--color-gold-hover)]">
                {t.experienceEyebrow}
              </p>

              <h2 className="mt-4 text-2xl font-semibold tracking-tight text-[var(--color-ink)] sm:text-3xl">
                {t.experienceTitle}
              </h2>

              <p className="mt-4 text-sm leading-7 text-[var(--color-ink-soft)] sm:text-base sm:leading-8">
                {t.experienceText}
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal variant="right">
            <div className="flex items-center gap-4 rounded-2xl border border-[var(--color-line)] bg-white p-5 shadow-[var(--shadow-soft)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[var(--shadow-card)]">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#E9DDFB] text-[#7542C8] transition-transform duration-500 hover:rotate-[-6deg] hover:scale-110">
                <BuildingsIcon
                  size={22}
                  weight="light"
                  aria-hidden="true"
                />
              </div>

              <div>
                <p className="text-2xl font-semibold tracking-tight text-[var(--color-ink)]">
                  1986
                </p>

                <p className="mt-1 max-w-[150px] text-xs leading-5 text-[var(--color-muted)]">
                  {t.experienceNote}
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* =========================================
          FINAL CTA
      ========================================= */}

      <section className="relative isolate overflow-hidden bg-[#171321] py-20 text-white sm:py-28">
        {/* Ambient background */}

        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_120%,rgba(154,99,238,0.22),transparent_60%)]"
        />

        <div
          aria-hidden="true"
          className="absolute -right-28 -top-40 -z-10 h-96 w-96 rounded-full border border-white/[0.07] motion-safe:animate-[spin_75s_linear_infinite] motion-reduce:animate-none"
        />

        <div
          aria-hidden="true"
          className="absolute -right-12 -top-24 -z-10 h-72 w-72 rounded-full border border-dashed border-white/[0.06] motion-safe:animate-[spin_55s_linear_infinite_reverse] motion-reduce:animate-none"
        />

        <div className="container-shell relative text-center">
          <ScrollReveal>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#C7A5FF]">
              {t.ctaEyebrow}
            </p>

            <h2 className="mx-auto mt-4 max-w-3xl text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
              {t.ctaTitle}
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-white/65 sm:text-base sm:leading-8">
              {t.ctaText}
            </p>

            <div className="mt-9 flex justify-center">
              <PrimaryLink href={`${base}/contact`}>
                {t.cta}
              </PrimaryLink>
            </div>

            <p className="mt-8 text-xs text-white/40">
              {t.footerNote}
            </p>
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
}
