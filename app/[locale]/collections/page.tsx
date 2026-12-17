import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  BookOpenIcon,
  BuildingsIcon,
  CalendarDotsIcon,
  FileTextIcon,
  GlobeIcon,
  StackIcon,
  BooksIcon,
  GraphIcon,
  SparkleIcon,
  DatabaseIcon,
  ShieldCheckIcon,
  AtomIcon,
  FingerprintIcon,
  CpuIcon,
} from "@phosphor-icons/react/ssr";

import { notFound } from "next/navigation";
import CollectionsDistributionProvider from "@/components/collections/collections-distribution-provider";

import { CategoryOverview } from "@/components/catalogue/category-overview";
import { ScrollReveal } from "@/components/scroll-reveal";
import { getCurrentCatalogueSummary } from "@/lib/catalogue/repository";
import type { CatalogueSummary } from "@/lib/catalogue/parse-workbook";
import summaryData from "@/data/generated/catalogue-summary.json";
import { isLocale, type Locale } from "@/lib/i18n";
import { createPageMetadata } from "@/lib/metadata";
import { MetricCard } from "@/components/metric-card";
import DistributionList from "@/components/collections/DistriutionList";
// import CollectionsDistributionProvider from "@/components/collections/collections-distribution-provider";
import { DistributionViewToggle } from "@/components/collections/distribution-view-toggle";

type IconComponent = typeof BookOpenIcon;
export const dynamic = "force-dynamic";

type PageProps = {
  params: Promise<{ locale: string }>;
};

const copy = {
  en: {
    share: "Share",
    metaTitle: "Knowledge Collections | AlAini",
    metaDescription:
      "Explore AlAini's knowledge collections, publishing partners, subject coverage, languages and content formats.",
    eyebrow: "THE KNOWLEDGE INFRASTRUCTURE",
    title: "Discover the knowledge powering tomorrow's AI.",
    highlightWord: "tomorrow's AI",
    description:
      "Explore a growing ecosystem of Arabic academic and specialist content, connecting knowledge with the next generation of intelligent systems.",
    request: "Request a Sample",
    licensing: "Explore Licensing",
    scroll: "Explore the collection",
    liveLabel: "KNOWLEDGE ECOSYSTEM",
    overviewEyebrow: "THE COLLECTION AT A GLANCE",
    overviewTitle: "Knowledge, structured at scale.",
    overviewDescription:
      "An overview of the books, publishing partners and knowledge areas represented in our catalogue.",
    books: "Book records",
    publishers: "Publishing partners",
    domains: "Knowledge domains",
    languages: "Languages",
    pages: "Recorded pages",
    subjectsEyebrow: "KNOWLEDGE DISCOVERY",
    subjectsTitle: "Explore across disciplines.",
    subjectsDescription:
      "Discover the subject areas represented across the knowledge collection.",
    languageEyebrow: "MULTILINGUAL KNOWLEDGE",
    languageTitle: "Knowledge without language boundaries.",
    languageDescription: "Explore the languages represented in the catalogue.",
    publisherEyebrow: "CONNECTED KNOWLEDGE NETWORK",
    publisherTitle: "A growing publishing ecosystem.",
    publisherDescription:
      "Our catalogue brings together published works from participating publishers and rights holders.",
    formatsEyebrow: "CONTENT INTELLIGENCE",
    formatsTitle: "Content in multiple formats.",
    formatsDescription:
      "Explore the content formats represented across our knowledge ecosystem.",
    publicationTitle: "Publication timeline",
    publicationYear: "Publication year",
    publicationInfoEyebrow: "STRUCTURED KNOWLEDGE",
    publicationInfoTitle: "Beyond titles and descriptions.",
    publicationInfoDescription:
      "Explore the bibliographic information and publication types represented in the catalogue.",
    publicationTypes: "Publication types",
    metadataFields: "Structured metadata",
    metadataDescription:
      "Available fields may include ISBN, title, author, publisher, publication year, language, subject, delivery format and page count.",
    viewAll: "Explore all publication types",
    noData: "Information is not currently available.",
    sampleDataLabel: "SAMPLE CATALOGUE DATA · REPLACE WITH VERIFIED DATA",
    collectionFeaturesEyebrow: "BUILT FOR KNOWLEDGE DISCOVERY",
    collectionFeaturesTitle: "An organised knowledge ecosystem.",
    collectionFeaturesDescription:
      "Explore the dimensions that help make our collections discoverable and structured.",
    featureOne: "Subject intelligence",
    featureOneDescription:
      "Discover content through recorded subjects and knowledge domains.",
    featureTwo: "Multilingual content",
    featureTwoDescription:
      "Explore records across the languages represented in the catalogue.",
    featureThree: "Publishing relationships",
    featureThreeDescription:
      "Understand the publishers and rights holders represented in the collection.",
    featureFour: "Structured information",
    featureFourDescription:
      "Explore available bibliographic and publication information.",
    ctaEyebrow: "START A CONVERSATION",
    ctaTitle: "Knowledge for your next AI initiative.",
    ctaDescription:
      "Tell us about your research, AI or content requirements. Our team can help you explore relevant knowledge collections.",
    ctaButton: "Request a Sample",
    allCollections: "Discuss Licensing",
    network: "CONNECTED KNOWLEDGE",
    records: "CATALOGUE RECORDS",
    verified: "STRUCTURED INFORMATION",
    indexLabel: "COLLECTION INDEX",
    dataLabel: "CATALOGUE SNAPSHOT",
    metadataTags: [
      "ISBN",
      "Title",
      "Author",
      "Publisher",
      "Language",
      "Subject",
      "Year",
      "Format",
    ],
  },
  ar: {
    share: "النسبة",
    metaTitle: "مجموعات المعرفة | العيني",
    metaDescription:
      "استكشف مجموعات المعرفة لدى العيني وشركاء النشر والتخصصات واللغات وصيغ المحتوى.",
    eyebrow: "البنية التحتية للمعرفة",
    title: "اكتشف المعرفة التي تدعم ذكاء المستقبل.",
    highlightWord: "ذكاء المستقبل",
    description:
      "استكشف منظومة متنامية من المحتوى الأكاديمي والمتخصص باللغة العربية، تربط المعرفة بالجيل القادم من الأنظمة الذكية.",
    request: "طلب عينة",
    licensing: "استكشف التراخيص",
    scroll: "استكشف المجموعة",
    liveLabel: "منظومة المعرفة",
    overviewEyebrow: "نظرة عامة على المجموعة",
    overviewTitle: "معرفة منظمة على نطاق واسع.",
    overviewDescription:
      "نظرة عامة على الكتب وشركاء النشر والمجالات المعرفية الممثلة في الكتالوج.",
    books: "سجلات الكتب",
    publishers: "شركاء النشر",
    domains: "المجالات المعرفية",
    languages: "اللغات",
    pages: "الصفحات المسجلة",
    subjectsEyebrow: "اكتشاف المعرفة",
    subjectsTitle: "استكشف المعرفة عبر التخصصات.",
    subjectsDescription: "اكتشف المجالات الموضوعية الممثلة في مجموعات المعرفة.",
    languageEyebrow: "المعرفة متعددة اللغات",
    languageTitle: "معرفة تتجاوز الحدود اللغوية.",
    languageDescription: "استكشف اللغات الممثلة في الكتالوج.",
    publisherEyebrow: "شبكة معرفية مترابطة",
    publisherTitle: "منظومة نشر متنامية.",
    publisherDescription:
      "يجمع الكتالوج أعمالاً منشورة من دور النشر وأصحاب الحقوق المشاركين.",
    formatsEyebrow: "ذكاء المحتوى",
    formatsTitle: "محتوى بصيغ متعددة.",
    formatsDescription: "استكشف صيغ المحتوى الممثلة في منظومة المعرفة.",
    publicationTitle: "الجدول الزمني للنشر",
    publicationYear: "سنة النشر",
    publicationInfoEyebrow: "معرفة منظمة",
    publicationInfoTitle: "أكثر من مجرد عناوين وأوصاف.",
    publicationInfoDescription:
      "استكشف المعلومات الببليوغرافية وأنواع المنشورات الممثلة في الكتالوج.",
    publicationTypes: "أنواع المنشورات",
    metadataFields: "بيانات وصفية منظمة",
    metadataDescription:
      "قد تشمل الحقول المتاحة الرقم الدولي المعياري للكتاب والعنوان والمؤلف والناشر وسنة النشر واللغة والتخصص وصيغة التسليم وعدد الصفحات.",
    viewAll: "استكشف جميع أنواع المنشورات",
    noData: "لا توجد معلومات متاحة حالياً.",
    sampleDataLabel: "بيانات كتالوج تجريبية · تُستبدل ببيانات موثقة",
    collectionFeaturesEyebrow: "مصممة لاكتشاف المعرفة",
    collectionFeaturesTitle: "منظومة معرفية منظمة.",
    collectionFeaturesDescription:
      "استكشف الأبعاد التي تساعد على اكتشاف مجموعات المعرفة وتنظيمها.",
    featureOne: "الذكاء الموضوعي",
    featureOneDescription:
      "اكتشف المحتوى من خلال الموضوعات والمجالات المعرفية المسجلة.",
    featureTwo: "محتوى متعدد اللغات",
    featureTwoDescription: "استكشف السجلات عبر اللغات الممثلة في الكتالوج.",
    featureThree: "علاقات النشر",
    featureThreeDescription:
      "تعرّف على الناشرين وأصحاب الحقوق الممثلين في المجموعة.",
    featureFour: "معلومات منظمة",
    featureFourDescription:
      "استكشف المعلومات الببليوغرافية ومعلومات النشر المتاحة.",
    ctaEyebrow: "ابدأ حواراً معنا",
    ctaTitle: "المعرفة لمبادرتك القادمة في الذكاء الاصطناعي.",
    ctaDescription:
      "أخبرنا عن متطلبات البحث أو الذكاء الاصطناعي أو المحتوى لديك، وسيساعدك فريقنا في استكشاف مجموعات المعرفة المناسبة.",
    ctaButton: "طلب عينة",
    allCollections: "مناقشة الترخيص",
    network: "شبكة معرفية مترابطة",
    records: "سجلات الكتالوج",
    verified: "معلومات منظمة",
    indexLabel: "فهرس المجموعة",
    dataLabel: "ملخص الكتالوج",
    metadataTags: [
      "ISBN",
      "العنوان",
      "المؤلف",
      "الناشر",
      "اللغة",
      "الموضوع",
      "السنة",
      "الصيغة",
    ],
  },
} as const;

function formatNumber(value: number, locale: Locale) {
  return new Intl.NumberFormat(locale === "ar" ? "ar-AE" : "en-GB").format(
    value,
  );
}

function compactNumber(value: number, locale: Locale) {
  return new Intl.NumberFormat(locale === "ar" ? "ar-AE" : "en-GB", {
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(value);
}

function SectionHeading({
  eyebrow,
  title,
  description,
  light = false,
}: {
  eyebrow: string;
  title: string;
  description: string;
  light?: boolean;
}) {
  return (
    <div className="max-w-2xl">
      <div className="mb-5 flex items-center gap-3">
        <span
          className={`h-px w-9 ${light ? "bg-violet-300" : "bg-violet-600"}`}
        />
        <p
          className={`text-[10px] font-semibold uppercase tracking-[0.24em] ${
            light ? "text-violet-200" : "text-violet-700"
          }`}
        >
          {eyebrow}
        </p>
      </div>

      <h2
        className={`text-3xl font-semibold leading-[1.15] tracking-[-0.035em] sm:text-4xl lg:text-[46px] ${
          light ? "text-white" : "text-[#211D27]"
        }`}
      >
        {title}
      </h2>

      <p
        className={`mt-5 max-w-xl text-sm leading-8 sm:text-base ${
          light ? "text-white/60" : "text-[#5F5968]"
        }`}
      >
        {description}
      </p>
    </div>
  );
}

import { ContentHero } from "@/components/content-hero";
import { DistributionFloatingDock } from "@/components/collections/DistributionFloatingDock";
import { FloatingActions } from "@/components/ui/FloatingActions";

function FeatureCard({
  icon: Icon,
  title,
  description,
  index,
}: {
  icon: IconComponent;
  title: string;
  description: string;
  index: number;
}) {
  return (
    <article className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.035] p-6 transition duration-300 hover:-translate-y-1 hover:border-violet-300/35 hover:bg-white/[0.07]">
      <div className="flex items-center justify-between">
        <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-violet-300/20 bg-violet-300/10 text-violet-200 transition group-hover:bg-violet-300/20">
          <Icon size={21} weight="light" />
        </span>

        <span className="font-mono text-xs tracking-widest text-white/25">
          0{index + 1}
        </span>
      </div>

      <h3 className="mt-7 font-semibold text-white">{title}</h3>

      <p className="mt-3 text-sm leading-7 text-white/55">{description}</p>

      <div className="mt-7 h-px w-10 bg-violet-300/70 transition-all duration-300 group-hover:w-full" />
    </article>
  );
}

function PublicationTypes({
  items,
  locale,
}: {
  items: string[];
  locale: Locale;
}) {
  const t = copy[locale];
  const visibleItems = items.slice(0, 6);
  const remainingItems = items.slice(6);

  return (
    <article className="rounded-2xl border border-[#E8E2F1] bg-white p-6 shadow-[0_8px_26px_rgba(33,24,49,0.04)] sm:p-8">
      <div className="flex items-center gap-4">
        <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F5F0FE] text-[#8547DD]">
          <BooksIcon size={22} />
        </span>

        <div>
          <h3 className="font-semibold text-[#211D27]">{t.publicationTypes}</h3>

          <p className="mt-1 text-xs text-[#797182]">
            {formatNumber(items.length, locale)}
          </p>
        </div>
      </div>

      {items.length ? (
        <>
          <ul className="mt-7 flex flex-wrap gap-2">
            {visibleItems.map((item) => (
              <li
                key={item}
                className="rounded-lg border border-[#E8E2F1] bg-[#F8F6FC] px-3 py-2 text-sm text-[#403A49] transition hover:border-violet-300"
              >
                {item}
              </li>
            ))}
          </ul>

          {remainingItems.length > 0 && (
            <details className="mt-6 border-t border-[#E8E2F1] pt-5">
              <summary className="cursor-pointer text-sm font-semibold text-[#7542C8] transition hover:text-[#5C329E]">
                {t.viewAll}
              </summary>

              <ul className="mt-4 flex flex-wrap gap-2">
                {remainingItems.map((item) => (
                  <li
                    key={item}
                    className="rounded-lg border border-[#E8E2F1] bg-[#F8F6FC] px-3 py-2 text-sm text-[#403A49]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </details>
          )}
        </>
      ) : (
        <p className="mt-6 text-sm text-[#5F5968]">{t.noData}</p>
      )}
    </article>
  );
}

function KnowledgeHero({ locale }: { locale: Locale }) {
  const t = copy[locale];

  return (
    <section className="relative isolate overflow-hidden bg-[#1B1228] text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.16) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.16) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage: "linear-gradient(to bottom, black, transparent 92%)",
        }}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-48 h-[620px] w-[620px] rounded-full bg-[#7542C8]/30 blur-[130px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-64 left-[18%] h-[520px] w-[520px] rounded-full bg-[#9A63EE]/15 blur-[130px]"
      />

      <div
        aria-hidden="true"
        className="absolute left-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-violet-300/60 to-transparent"
      />

      <div className="container-shell relative grid min-h-[620px] min-w-0 items-center gap-10 py-20 sm:py-24 lg:grid-cols-[1.08fr_0.92fr] lg:gap-8 lg:py-28">
        <div className="relative z-10 min-w-0">
          <div
            className="mb-8 inline-flex animate-[heroFadeUp_700ms_ease-out_both] items-center gap-3 rounded-full border border-violet-200/20 bg-white/[0.055] px-4 py-2 backdrop-blur"
            style={{ animationDelay: "100ms" }}
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-violet-300 opacity-60 motion-reduce:animate-none" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-violet-300" />
            </span>

            <span className="text-[10px] font-semibold tracking-[0.2em] text-violet-100/80">
              {t.eyebrow}
            </span>
          </div>

          <h1
            className="max-w-3xl animate-[heroFadeUp_800ms_ease-out_both] text-4xl font-semibold leading-[1.12] tracking-[-0.045em] sm:text-5xl lg:text-[64px]"
            style={{ animationDelay: "220ms" }}
          >
            {t.title}
          </h1>

          <p
            className="mt-7 max-w-xl animate-[heroFadeUp_800ms_ease-out_both] text-base leading-8 text-white/60 sm:text-lg"
            style={{ animationDelay: "360ms" }}
          >
            {t.description}
          </p>

          <div
            className="mt-9 flex animate-[heroFadeUp_800ms_ease-out_both] flex-wrap gap-3"
            style={{ animationDelay: "480ms" }}
          >
            <Link
              href={`/${locale}/contact`}
              className="inline-flex min-h-12 items-center justify-center gap-3 rounded-lg bg-[#9A63EE] px-6 py-3 text-sm font-semibold text-[var(--color-ink)] shadow-[0_8px_28px_rgba(154,99,238,0.24)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#8547DD] hover:shadow-[0_12px_35px_rgba(154,99,238,0.32)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-300"
            >
              {t.request}
              <ArrowUpRightIcon size={17} />
            </Link>

            <Link
              href={`/${locale}/licensing`}
              className="inline-flex min-h-12 items-center justify-center gap-3 rounded-lg border border-white/20 bg-white/[0.035] px-6 py-3 text-sm font-semibold text-white transition duration-300 hover:-translate-y-0.5 hover:border-violet-200/50 hover:bg-white/10"
            >
              {t.licensing}
              <ArrowRightIcon
                size={16}
                className={locale === "ar" ? "rotate-180" : ""}
              />
            </Link>
          </div>

          <div
            className="mt-12 flex animate-[heroFadeUp_800ms_ease-out_both] items-center gap-3 text-xs font-medium tracking-wide text-white/40"
            style={{ animationDelay: "600ms" }}
          >
            <span className="h-px w-8 bg-violet-300" />
            {t.scroll}
          </div>
        </div>

        <div
          aria-hidden="true"
          className="relative mx-auto flex aspect-square w-full max-w-[480px] animate-[heroVisualIn_1200ms_cubic-bezier(0.16,1,0.3,1)_both] items-center justify-center motion-reduce:animate-none"
          style={{ animationDelay: "200ms" }}
        >
          <div className="absolute inset-[5%] rounded-full border border-violet-200/10" />
          <div className="absolute inset-[14%] rounded-full border border-dashed border-violet-300/25" />
          <div className="absolute inset-[24%] rounded-full border border-white/10" />

          <div className="absolute inset-[5%] animate-[spin_38s_linear_infinite] rounded-full border-t border-violet-300/50 motion-reduce:animate-none" />

          <div className="absolute inset-[17%] animate-[spin_54s_linear_infinite_reverse] rounded-full border-b border-fuchsia-200/30 motion-reduce:animate-none" />

          <div className="absolute h-[70%] w-[70%] animate-[pulse_7s_ease-in-out_infinite] rounded-full bg-violet-500/20 blur-3xl motion-reduce:animate-none" />

          <div className="relative z-10 flex h-32 w-32 items-center justify-center rounded-full border border-violet-200/40 bg-[#2B1D3B]/90 shadow-[0_0_80px_rgba(154,99,238,0.2)] sm:h-40 sm:w-40">
            <div className="absolute inset-3 rounded-full border border-white/10" />

            <GraphIcon size={54} weight="light" className="text-violet-200" />
          </div>

          {[
            { pos: "left-[13%] top-[24%]", icon: BookOpenIcon },
            { pos: "right-[11%] top-[23%]", icon: GlobeIcon },
            { pos: "bottom-[14%] left-[17%]", icon: DatabaseIcon },
            { pos: "bottom-[14%] right-[17%]", icon: StackIcon },
            { pos: "left-[47%] top-[1%]", icon: CpuIcon },
            { pos: "bottom-[1%] right-[47%]", icon: FingerprintIcon },
          ].map(({ pos, icon: Icon }, index) => (
            <span
              key={index}
              className={`absolute ${pos} flex h-11 w-11 animate-[heroFloat_5s_ease-in-out_infinite] items-center justify-center rounded-xl border border-violet-200/20 bg-[#2B1D3B]/90 text-violet-200 shadow-[0_12px_35px_rgba(0,0,0,0.25)] backdrop-blur motion-reduce:animate-none`}
              style={{ animationDelay: `${index * -0.65}s` }}
            >
              <Icon size={19} weight="light" />
            </span>
          ))}

          <div className="absolute bottom-[-1%] left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-white/10 bg-white/[0.045] px-4 py-2 text-[9px] font-semibold tracking-[0.2em] text-white/50 backdrop-blur">
            ALAINI · {t.network}
          </div>
        </div>
      </div>

      <div className="relative h-px bg-gradient-to-r from-transparent via-violet-300/50 to-transparent" />
    </section>
  );
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { locale: localeParam } = await params;

  if (!isLocale(localeParam)) notFound();

  const locale = localeParam as Locale;
  const t = copy[locale];

  return createPageMetadata({
    locale,
    path: "/collections",
    title: t.metaTitle,
    description: t.metaDescription,
    imageAlt: t.title,
  });
}

export default async function CollectionsPage({ params }: PageProps) {
  const { locale: localeParam } = await params;

  if (!isLocale(localeParam)) notFound();

  const locale = localeParam as Locale;
  const t = copy[locale];
  const isArabic = locale === "ar";
  const base = `/${locale}`;

  const liveSummary = await getCurrentCatalogueSummary();
  const isSampleData = !liveSummary;
  const summary = liveSummary ?? (summaryData as CatalogueSummary);

  // Domains
  const allDomains = Object.entries(summary.booksByDomain ?? {})
    .filter(([, count]) => count > 0)
    .sort((a, b) => b[1] - a[1]) as [string, number][];

  const domainTotal = allDomains.reduce((total, [, count]) => total + count, 0);

  const domains = allDomains.slice(0, 8);

  // Publishers
  const allPublishers = Object.entries(summary.booksByPublisher ?? {})
    .filter(([, count]) => count > 0)
    .sort((a, b) => b[1] - a[1]) as [string, number][];

  const publisherTotal = allPublishers.reduce(
    (total, [, count]) => total + count,
    0,
  );

  const publishers = allPublishers.slice(0, 6);

  // Formats
  const allFormats = Object.entries(summary.booksByFormat ?? {})
    .filter(([, count]) => count > 0)
    .sort((a, b) => b[1] - a[1]) as [string, number][];

  const formatTotal = allFormats.reduce((total, [, count]) => total + count, 0);

  const formats = allFormats;

  // Publication years
  const allYears = Object.entries(summary.booksByPublicationYear ?? {})
    .filter(([, count]) => count > 0)
    .sort((a, b) => Number(a[0]) - Number(b[0])) as [string, number][];

  const yearTotal = allYears.reduce((total, [, count]) => total + count, 0);

  const years = allYears.slice(-8);

  // Languages
  const languages = Object.entries(summary.booksByLanguage ?? {})
    .filter(([, count]) => count > 0)
    .sort((a, b) => b[1] - a[1])
    .map(
      ([name, count]) =>
        [
          name.toLowerCase() === "english"
            ? "English"
            : name.toLowerCase() === "arabic"
              ? "Arabic"
              : name,
          count,
        ] as [string, number],
    )
    .reduce<[string, number][]>((result, [name, count]) => {
      const existing = result.find((item) => item[0] === name);

      if (existing) {
        existing[1] += count;
      } else {
        result.push([name, count]);
      }

      return result;
    }, []);

  const languageTotal = languages.reduce(
    (total, [, count]) => total + count,
    0,
  );

  // Categories
  const categories = Object.entries(summary.booksByCategory ?? {})
    .filter(([, count]) => count > 0)
    .sort((a, b) => b[1] - a[1])
    .map(([name, count]) => ({ name, count }));

  // Content types
  const contentTypes = Array.from(
    new Map(
      (summary.contentTypes ?? [])
        .map((item) => item.trim())
        .filter(Boolean)
        .map((item) => [item.toLowerCase(), item]),
    ).values(),
  ).sort((a, b) => a.localeCompare(b));

  // Catalogue metrics
  const metrics: {
    icon: IconComponent;
    value: string;
    label: string;
  }[] = [
    {
      icon: BookOpenIcon,
      value: compactNumber(summary.totalBooks, locale),
      label: t.books,
    },
    {
      icon: BuildingsIcon,
      value: compactNumber(summary.totalPublishers, locale),
      label: t.publishers,
    },
    {
      icon: GraphIcon,
      value: compactNumber(summary.totalDomains, locale),
      label: t.domains,
    },
    {
      icon: GlobeIcon,
      value: compactNumber(summary.totalLanguages, locale),
      label: t.languages,
    },
    {
      icon: FileTextIcon,
      value: compactNumber(summary.totalPages, locale),
      label: t.pages,
    },
  ];

  // Collection features
  const features = [
    {
      icon: StackIcon,
      title: t.featureOne,
      description: t.featureOneDescription,
    },
    {
      icon: GlobeIcon,
      title: t.featureTwo,
      description: t.featureTwoDescription,
    },
    {
      icon: BuildingsIcon,
      title: t.featureThree,
      description: t.featureThreeDescription,
    },
    {
      icon: BooksIcon,
      title: t.featureFour,
      description: t.featureFourDescription,
    },
  ];

  return (
    <main
      id="main-content"
      dir={isArabic ? "rtl" : "ltr"}
      className="overflow-hidden bg-white"
    >
      <ContentHero
        locale={locale}
        variant="platform"
        eyebrow={t.eyebrow}
        title={t.title}
        description={t.description}
        highlightWord={t.highlightWord}
        actions={
          <>
            <Link
              href={`${base}/contact`}
              className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[var(--color-primary)] px-5 py-3 text-sm font-semibold text-white shadow-[var(--shadow-purple)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[var(--color-primary-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] motion-reduce:transform-none"
            >
              {t.request}
              <ArrowUpRightIcon
                size={16}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>

            <Link
              href={`${base}/licensing`}
              className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/[0.04] px-5 py-3 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-white/40 hover:bg-white/[0.09] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] motion-reduce:transform-none"
            >
              {t.licensing}
              <ArrowUpRightIcon
                size={16}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>
          </>
        }
      />

      <section
        id="collection-overview"
        className="relative isolate overflow-hidden bg-[#171020] py-20 sm:py-28"
      >
        {/* Background atmosphere */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-[#7542C8]/20 blur-[130px]"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-64 -left-32 h-[480px] w-[480px] rounded-full bg-[#9A63EE]/15 blur-[130px]"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />

        <div className="container-shell relative">
          {/* Header */}
          <div className="flex flex-col justify-between gap-7 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <SectionHeading
                eyebrow={t.overviewEyebrow}
                title={t.overviewTitle}
                description={t.overviewDescription}
                light
              />
            </div>

            <div className="inline-flex w-fit items-center gap-2.5 rounded-full border border-violet-300/20 bg-violet-300/[0.07] px-4 py-2.5 backdrop-blur-xl">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>

              <SparkleIcon size={14} className="text-violet-200" />

              <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-violet-100/75">
                {t.liveLabel}
              </span>
            </div>
          </div>

          {/* Sample data notice */}
          {isSampleData && (
            <p
              role="note"
              className="mt-8 inline-flex items-center gap-2 rounded-xl border border-amber-200/20 bg-amber-100/[0.07] px-4 py-3 text-xs font-medium text-amber-100"
            >
              {t.sampleDataLabel}
            </p>
          )}

          {/* Metrics */}
          <ScrollReveal variant="stagger">
            <div className="relative mt-14">
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                {metrics.map((metric, index) => (
                  <MetricCard key={metric.label} {...metric} index={index} />
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ==========================================
          GLOBAL DISTRIBUTION VIEW START
          One provider controls all distribution
          components below.
      ========================================== */}

      {/* Single global Count / Share toggle */}

      <CollectionsDistributionProvider>
        <section className="bg-white py-20 sm:py-24">
          <div className="container-shell">
            <div className="mb-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              {/* Section title */}
              <div className="min-w-0 flex-1">
                <SectionHeading
                  eyebrow={t.subjectsEyebrow}
                  title={t.subjectsTitle}
                  description={t.subjectsDescription}
                />
              </div>

              {/* Distribution dock */}

              <div
                id="distribution-dock-anchor"
                className="shrink-0 self-start sm:self-center"
              >
                <DistributionFloatingDock locale={locale} />
              </div>
            </div>

            <CategoryOverview locale={locale} categories={categories} />
          </div>
        </section>

        {/* Languages and subject distribution */}
        <section className="relative overflow-hidden bg-[#F8F6FC] py-20 sm:py-24">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-violet-200/30 blur-[100px]"
          />

          <div className="container-shell relative">
            <SectionHeading
              eyebrow={t.languageEyebrow}
              title={t.languageTitle}
              description={t.languageDescription}
            />

            <ScrollReveal variant="stagger">
              <div className="mt-12 grid gap-6 lg:grid-cols-2">
                {/* Domains */}
                <article className="rounded-2xl border border-[#E8E2F1] bg-white p-6 shadow-[0_8px_26px_rgba(33,24,49,0.04)] sm:p-9">
                  <div className="mb-9 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F5F0FE] text-[#8547DD]">
                        <AtomIcon size={22} />
                      </span>

                      <div>
                        <h3 className="font-semibold text-[#211D27]">
                          {t.subjectsTitle}
                        </h3>
                        <p className="mt-1 text-xs text-[#797182]">
                          {t.domains}
                        </p>
                      </div>
                    </div>

                    <span className="rounded-full bg-[#F8F6FC] px-3 py-1.5 text-[10px] font-semibold text-[#5F5968]">
                      {formatNumber(domains.length, locale)}
                    </span>
                  </div>

                  <DistributionList
                    items={domains}
                    locale={locale}
                    totalCount={domainTotal}
                  />
                </article>

                {/* Languages */}
                <article className="relative isolate overflow-hidden rounded-2xl bg-[#2B1D3B] p-6 text-white sm:p-9">
                  <div
                    aria-hidden="true"
                    className="absolute -right-20 -top-20 -z-10 h-64 w-64 rounded-full bg-violet-500/20 blur-[85px]"
                  />

                  <div className="relative mb-9 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-violet-200/15 bg-violet-200/10 text-violet-200">
                        <GlobeIcon size={22} />
                      </span>

                      <div>
                        <h3 className="font-semibold text-white">
                          {t.languageTitle}
                        </h3>
                        <p className="mt-1 text-xs text-white/45">
                          {t.languages}
                        </p>
                      </div>
                    </div>

                    <span className="rounded-full border border-white/10 bg-white/[0.05] px-3 py-1.5 text-[10px] font-semibold text-white/60">
                      {formatNumber(languages.length, locale)}
                    </span>
                  </div>

                  <div className="relative">
                    <DistributionList
                      items={languages}
                      totalCount={languageTotal}
                      locale={locale}
                      dark
                    />
                  </div>
                </article>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* Publisher network */}
        <section className="relative isolate overflow-hidden bg-[#21172F] py-20 text-white sm:py-24">
          <div
            aria-hidden="true"
            className="absolute -left-40 bottom-0 h-96 w-96 rounded-full bg-[#7542C8]/20 blur-[110px]"
          />

          <div className="container-shell relative">
            <ScrollReveal variant="stagger">
              <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
                <div>
                  <SectionHeading
                    eyebrow={t.publisherEyebrow}
                    title={t.publisherTitle}
                    description={t.publisherDescription}
                    light
                  />

                  <div className="mt-9 inline-flex items-center gap-5 rounded-2xl border border-white/10 bg-white/[0.045] p-5">
                    <span className="flex h-14 w-14 items-center justify-center rounded-xl border border-violet-200/20 bg-violet-200/10 text-violet-200">
                      <BuildingsIcon size={25} />
                    </span>

                    <div>
                      <p className="text-3xl font-semibold text-white">
                        {formatNumber(summary.totalPublishers, locale)}
                      </p>
                      <p className="mt-1 text-xs text-white/50">
                        {t.publishers}
                      </p>
                    </div>
                  </div>
                </div>

                <article className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 sm:p-9">
                  <div className="mb-8 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-200/10 text-violet-200">
                        <GraphIcon size={21} />
                      </span>

                      <div>
                        <h3 className="font-semibold text-white">
                          {t.publisherTitle}
                        </h3>
                        <p className="mt-1 text-xs text-white/40">
                          {t.records}
                        </p>
                      </div>
                    </div>

                    <span className="font-mono text-xs text-white/30">
                      01 / {String(publishers.length).padStart(2, "0")}
                    </span>
                  </div>

                  <DistributionList
                    items={publishers}
                    totalCount={publisherTotal}
                    locale={locale}
                    dark
                  />
                </article>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* Formats and publication timeline */}
        <section className="bg-[#F8F6FC] py-20 sm:py-24">
          <div className="container-shell">
            <SectionHeading
              eyebrow={t.formatsEyebrow}
              title={t.formatsTitle}
              description={t.formatsDescription}
            />

            <ScrollReveal variant="stagger">
              <div className="mt-12 grid gap-6 lg:grid-cols-2">
                {/* Formats */}
                <article className="rounded-2xl border border-[#E8E2F1] bg-white p-6 shadow-[0_8px_26px_rgba(33,24,49,0.04)] sm:p-9">
                  <div className="mb-9 flex items-center gap-4">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F5F0FE] text-[#8547DD]">
                      <FileTextIcon size={22} />
                    </span>

                    <div>
                      <h3 className="font-semibold text-[#211D27]">
                        {t.formatsTitle}
                      </h3>
                      <p className="mt-1 text-xs text-[#797182]">
                        {t.formatsEyebrow}
                      </p>
                    </div>
                  </div>

                  <DistributionList
                    items={formats}
                    totalCount={formatTotal}
                    locale={locale}
                  />
                </article>

                {/* Publication years */}
                <article className="rounded-2xl border border-[#E8E2F1] bg-white p-6 shadow-[0_8px_26px_rgba(33,24,49,0.04)] sm:p-9">
                  <div className="mb-9 flex items-center gap-4">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F5F0FE] text-[#8547DD]">
                      <CalendarDotsIcon size={22} />
                    </span>

                    <div>
                      <h3 className="font-semibold text-[#211D27]">
                        {t.publicationTitle}
                      </h3>
                      <p className="mt-1 text-xs text-[#797182]">
                        {t.publicationYear}
                      </p>
                    </div>
                  </div>

                  <DistributionList
                    items={years}
                    totalCount={yearTotal}
                    locale={locale}
                  />

                  <div className="mt-9 flex items-center justify-between border-t border-[#E8E2F1] pt-6">
                    <div>
                      <p className="text-xs text-[#797182]">
                        {t.publicationYear}
                      </p>

                      <p className="mt-2 text-xl font-semibold text-[#211D27]">
                        {summary.earliestPublicationYear ?? "—"} –{" "}
                        {summary.latestPublicationYear ?? "—"}
                      </p>
                    </div>

                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F5F0FE] text-[#8547DD]">
                      <CalendarDotsIcon size={20} />
                    </span>
                  </div>
                </article>
              </div>
            </ScrollReveal>
          </div>
        </section>
        {/* <FloatingActions locale={locale} /> */}
      </CollectionsDistributionProvider>
      {/* ==========================================
          GLOBAL DISTRIBUTION VIEW END
      ========================================== */}

      {/* Bibliographic information */}
      <section className="bg-white py-20 sm:py-24">
        <div className="container-shell">
          <SectionHeading
            eyebrow={t.publicationInfoEyebrow}
            title={t.publicationInfoTitle}
            description={t.publicationInfoDescription}
          />

          <ScrollReveal variant="stagger">
            <div className="mt-12 grid gap-6 lg:grid-cols-2">
              <PublicationTypes items={contentTypes} locale={locale} />

              <article className="relative isolate overflow-hidden rounded-2xl bg-[#2B1D3B] p-6 text-white sm:p-9">
                <div
                  aria-hidden="true"
                  className="absolute -right-20 -top-20 -z-10 h-64 w-64 rounded-full bg-violet-500/20 blur-[85px]"
                />

                <div className="relative">
                  <div className="flex items-center gap-4">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-violet-200/20 bg-violet-200/10 text-violet-200">
                      <ShieldCheckIcon size={23} />
                    </span>

                    <div>
                      <h3 className="font-semibold text-white">
                        {t.metadataFields}
                      </h3>
                      <p className="mt-1 text-xs text-white/45">{t.verified}</p>
                    </div>
                  </div>

                  <p className="mt-8 text-sm leading-8 text-white/60">
                    {t.metadataDescription}
                  </p>

                  <div className="mt-8 flex flex-wrap gap-2">
                    {t.metadataTags.map((field) => (
                      <span
                        key={field}
                        className="rounded-md border border-white/10 bg-white/[0.05] px-3 py-2 text-[10px] font-medium text-white/65"
                      >
                        {field}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Collection capabilities */}
      <section className="relative isolate overflow-hidden bg-[#1B1228] py-20 sm:py-24">
        <div
          aria-hidden="true"
          className="absolute right-0 top-0 h-96 w-96 rounded-full bg-[#7542C8]/20 blur-[110px]"
        />

        <div className="container-shell relative">
          <SectionHeading
            eyebrow={t.collectionFeaturesEyebrow}
            title={t.collectionFeaturesTitle}
            description={t.collectionFeaturesDescription}
            light
          />

          <ScrollReveal variant="stagger">
            <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {features.map((feature, index) => (
                <FeatureCard key={feature.title} {...feature} index={index} />
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Final contact */}
      <section className="bg-white px-4 py-20 sm:py-24">
        <div className="container-shell">
          <ScrollReveal variant="up">
            <div className="relative isolate overflow-hidden rounded-3xl bg-[#21172F] px-6 py-14 text-white sm:px-12 sm:py-16 lg:px-16">
              <div aria-hidden="true" className="absolute inset-0 -z-10">
                <div className="absolute -right-20 -top-40 h-96 w-96 rounded-full bg-[#7542C8]/30 blur-[100px]" />
                <div className="absolute -bottom-40 left-1/4 h-80 w-80 rounded-full bg-[#9A63EE]/15 blur-[100px]" />

                <div
                  className="absolute inset-0 opacity-[0.07]"
                  style={{
                    backgroundImage:
                      "linear-gradient(rgba(255,255,255,.2) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.2) 1px, transparent 1px)",
                    backgroundSize: "48px 48px",
                  }}
                />
              </div>

              <div className="relative flex flex-col justify-between gap-10 lg:flex-row lg:items-center">
                <div className="max-w-2xl">
                  <div className="mb-5 flex items-center gap-3">
                    <SparkleIcon size={17} className="text-violet-200" />

                    <p className="text-[10px] font-semibold tracking-[0.22em] text-violet-200">
                      {t.ctaEyebrow}
                    </p>
                  </div>

                  <h2 className="text-3xl font-semibold leading-tight tracking-[-0.035em] sm:text-4xl lg:text-5xl">
                    {t.ctaTitle}
                  </h2>

                  <p className="mt-5 max-w-xl text-sm leading-8 text-white/55 sm:text-base">
                    {t.ctaDescription}
                  </p>
                </div>

                <div className="flex shrink-0 flex-wrap gap-3">
                  <Link
                    href={`/${locale}/contact`}
                    className="inline-flex min-h-12 items-center justify-center gap-3 rounded-lg bg-[#9A63EE] px-6 py-3 text-sm font-semibold text-[var(--color-ink)] transition hover:-translate-y-0.5 hover:bg-[#8547DD] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-300"
                  >
                    {t.ctaButton}
                    <ArrowUpRightIcon size={17} />
                  </Link>

                  <Link
                    href={`/${locale}/licensing`}
                    className="inline-flex min-h-12 items-center justify-center gap-3 rounded-lg border border-white/20 px-6 py-3 text-sm font-semibold text-white transition hover:border-violet-200/50 hover:bg-white/10"
                  >
                    {t.allCollections}

                    <ArrowRightIcon
                      size={16}
                      className={isArabic ? "rotate-180" : ""}
                    />
                  </Link>
                </div>
              </div>

              <div className="mt-12 border-t border-white/10 pt-6">
                <div className="flex flex-wrap items-center justify-between gap-4 text-[10px] font-medium tracking-[0.16em] text-white/35">
                  <span>ALAINI · KNOWLEDGE INFRASTRUCTURE</span>
                  <span>DISCOVER · CONNECT · ENABLE</span>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
}
