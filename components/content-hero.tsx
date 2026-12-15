
"use client";

import type { ReactNode, ComponentType } from "react";

import {
  BookOpenIcon,
  BooksIcon,
  BuildingsIcon,
  GlobeIcon,
  DatabaseIcon,
  CpuIcon,
  FingerprintIcon,
  ShieldCheckIcon,
  FileTextIcon,
  HandshakeIcon,
  BrainIcon,
  NetworkIcon,
  UsersThreeIcon,
  CertificateIcon,
  ArrowsLeftRightIcon,
  SealCheckIcon,
  ChatsCircleIcon,
  ChatCircleDotsIcon,
  CopyrightIcon,
  BookBookmarkIcon,
} from "@phosphor-icons/react";

import renderHighlightedTitle from "./ui/HighLightedText";

type Locale = "en" | "ar";

type HeroVariant =
  | "platform"
  | "about"
  | "solutions"
  | "publishers"
  | "rights"
  | "licensing"
  | "contact";

type HeroIcon = ComponentType<{
  size?: number;
  weight?: "light" | "regular" | "bold";
  className?: string;
}>;

type HeroNode = {
  icon: HeroIcon;
  position: string;
  mobile?: boolean;
};

type HeroVisual = {
  center: HeroIcon;
  style:
    | "platform"
    | "architecture"
    | "training"
    | "editorial"
    | "security"
    | "licensing"
    | "communication";
  nodes: HeroNode[];
};

type HeroFooter = {
  statement: string;
  detail: string;
};

const heroVisuals: Record<HeroVariant, HeroVisual> = {
  platform: {
    center: NetworkIcon,
    style: "platform",
    nodes: [
      { icon: BooksIcon, position: "left-[2%] top-[23%]", mobile: true },
      { icon: GlobeIcon, position: "right-[2%] top-[23%]", mobile: true },
      { icon: DatabaseIcon, position: "left-[8%] bottom-[17%]", mobile: true },
      { icon: CpuIcon, position: "right-[8%] bottom-[17%]", mobile: true },
      { icon: FingerprintIcon, position: "left-[44%] top-[1%]" },
      { icon: ShieldCheckIcon, position: "left-[44%] bottom-[1%]" },
    ],
  },

  about: {
    center: BuildingsIcon,
    style: "architecture",
    nodes: [
      { icon: BooksIcon, position: "left-[1%] top-[20%]", mobile: true },
      { icon: GlobeIcon, position: "right-[1%] top-[20%]", mobile: true },
      {
        icon: UsersThreeIcon,
        position: "left-[5%] bottom-[17%]",
        mobile: true,
      },
      {
        icon: CertificateIcon,
        position: "right-[5%] bottom-[17%]",
        mobile: true,
      },
      { icon: BookOpenIcon, position: "left-[44%] top-[1%]" },
      { icon: HandshakeIcon, position: "left-[44%] bottom-[1%]" },
    ],
  },

  solutions: {
    center: BrainIcon,
    style: "training",
    nodes: [
      { icon: BooksIcon, position: "left-[0%] top-[18%]", mobile: true },
      { icon: FileTextIcon, position: "right-[0%] top-[18%]", mobile: true },
      { icon: DatabaseIcon, position: "left-[4%] bottom-[17%]", mobile: true },
      { icon: CpuIcon, position: "right-[4%] bottom-[17%]", mobile: true },
      { icon: BookBookmarkIcon, position: "left-[44%] top-[0%]" },
      { icon: NetworkIcon, position: "left-[44%] bottom-[0%]" },
    ],
  },

  publishers: {
    center: BooksIcon,
    style: "editorial",
    nodes: [
      { icon: BookOpenIcon, position: "left-[0%] top-[20%]", mobile: true },
      { icon: BuildingsIcon, position: "right-[0%] top-[20%]", mobile: true },
      { icon: FileTextIcon, position: "left-[5%] bottom-[16%]", mobile: true },
      {
        icon: HandshakeIcon,
        position: "right-[5%] bottom-[16%]",
        mobile: true,
      },
      { icon: GlobeIcon, position: "left-[44%] top-[0%]" },
      { icon: StackIconFallback, position: "left-[44%] bottom-[0%]" },
    ],
  },

  rights: {
    center: ShieldCheckIcon,
    style: "security",
    nodes: [
      { icon: FingerprintIcon, position: "left-[0%] top-[20%]", mobile: true },
      { icon: CertificateIcon, position: "right-[0%] top-[20%]", mobile: true },
      { icon: FileTextIcon, position: "left-[5%] bottom-[16%]", mobile: true },
      {
        icon: SealCheckIcon,
        position: "right-[5%] bottom-[16%]",
        mobile: true,
      },
      { icon: CopyrightIcon, position: "left-[44%] top-[0%]" },
      { icon: BookOpenIcon, position: "left-[44%] bottom-[0%]" },
    ],
  },

  licensing: {
    center: ArrowsLeftRightIcon,
    style: "licensing",
    nodes: [
      { icon: FileTextIcon, position: "left-[0%] top-[20%]", mobile: true },
      { icon: GlobeIcon, position: "right-[0%] top-[20%]", mobile: true },
      { icon: BooksIcon, position: "left-[5%] bottom-[16%]", mobile: true },
      {
        icon: HandshakeIcon,
        position: "right-[5%] bottom-[16%]",
        mobile: true,
      },
      { icon: ShieldCheckIcon, position: "left-[44%] top-[0%]" },
      { icon: DatabaseIcon, position: "left-[44%] bottom-[0%]" },
    ],
  },

  contact: {
    center: ChatsCircleIcon,
    style: "communication",
    nodes: [
      { icon: UsersThreeIcon, position: "left-[0%] top-[20%]", mobile: true },
      { icon: GlobeIcon, position: "right-[0%] top-[20%]", mobile: true },
      {
        icon: ChatCircleDotsIcon,
        position: "left-[5%] bottom-[16%]",
        mobile: true,
      },
      {
        icon: HandshakeIcon,
        position: "right-[5%] bottom-[16%]",
        mobile: true,
      },
      { icon: BuildingsIcon, position: "left-[44%] top-[0%]" },
      { icon: BookOpenIcon, position: "left-[44%] bottom-[0%]" },
    ],
  },
};

// Use a simple icon component for the editorial collection.
function StackIconFallback(props: {
  size?: number;
  weight?: "light" | "regular" | "bold";
  className?: string;
}) {
  return <BooksIcon {...props} />;
}

const heroTranslations = {
  en: {
    explore: "Explore what is possible",
    brand: "AlAinI",
    platformName: "Licensed knowledge for AI",
    visuals: {
      platform: {
        label: "CONNECTED KNOWLEDGE INFRASTRUCTURE",
        nodes: [
          "Book collections",
          "Global reach",
          "Content data",
          "AI models",
          "Rights",
          "Trust",
        ],
      },
      about: {
        label: "KNOWLEDGE · HERITAGE · TRUST",
        nodes: [
          "Publishing heritage",
          "Global reach",
          "Community",
          "Expertise",
          "Knowledge",
          "Partnership",
        ],
      },
      solutions: {
        label: "LICENSED BOOKS · AI MODEL TRAINING",
        nodes: [
          "Books",
          "Digital content",
          "Structured data",
          "AI training",
          "Publications",
          "Models",
        ],
      },
      publishers: {
        label: "PUBLISHING PARTNERSHIPS",
        nodes: [
          "Books",
          "Publishers",
          "Content",
          "Partnerships",
          "Global reach",
          "Collections",
        ],
      },
      rights: {
        label: "OWNERSHIP · PERMISSIONS · PROVENANCE",
        nodes: [
          "Ownership",
          "Verification",
          "Documentation",
          "Permissions",
          "Rights records",
          "Content",
        ],
      },
      licensing: {
        label: "AGREED RIGHTS · CONTROLLED LICENSING",
        nodes: [
          "Agreement",
          "Authorisation",
          "Collections",
          "Delivery",
          "Rights",
          "Access",
        ],
      },
      contact: {
        label: "BUILDING KNOWLEDGE PARTNERSHIPS",
        nodes: [
          "People",
          "Global network",
          "Enquiries",
          "Partnerships",
          "Organisations",
          "Knowledge",
        ],
      },
    },
  },

  ar: {
    explore: "اكتشف الإمكانات",
    brand: "AlAinI",
    platformName: "معرفة مرخصة للذكاء الاصطناعي",
    visuals: {
      platform: {
        label: "بنية تحتية مترابطة للمعرفة",
        nodes: [
          "مجموعات الكتب",
          "انتشار عالمي",
          "بيانات المحتوى",
          "نماذج الذكاء الاصطناعي",
          "الحقوق",
          "الثقة",
        ],
      },
      about: {
        label: "المعرفة · الإرث · الثقة",
        nodes: [
          "إرث النشر",
          "الانتشار العالمي",
          "المجتمع",
          "الخبرة",
          "المعرفة",
          "الشراكات",
        ],
      },
      solutions: {
        label: "كتب مرخصة · تدريب نماذج الذكاء الاصطناعي",
        nodes: [
          "الكتب",
          "المحتوى الرقمي",
          "البيانات المنظمة",
          "تدريب الذكاء الاصطناعي",
          "المنشورات",
          "النماذج",
        ],
      },
      publishers: {
        label: "شراكات النشر",
        nodes: [
          "الكتب",
          "الناشرون",
          "المحتوى",
          "الشراكات",
          "الانتشار العالمي",
          "المجموعات",
        ],
      },
      rights: {
        label: "الملكية · الأذونات · مصدر المحتوى",
        nodes: [
          "الملكية",
          "التحقق",
          "التوثيق",
          "الأذونات",
          "سجلات الحقوق",
          "المحتوى",
        ],
      },
      licensing: {
        label: "حقوق متفق عليها · ترخيص منظم",
        nodes: [
          "الاتفاقية",
          "التصريح",
          "المجموعات",
          "التسليم",
          "الحقوق",
          "الوصول",
        ],
      },
      contact: {
        label: "بناء شراكات معرفية",
        nodes: [
          "الأفراد",
          "الشبكة العالمية",
          "الاستفسارات",
          "الشراكات",
          "المؤسسات",
          "المعرفة",
        ],
      },
    },
  },
} satisfies Record<
  Locale,
  {
    explore: string;
    brand: string;
    platformName: string;
    visuals: Record<HeroVariant, { label: string; nodes: string[] }>;
  }
>;

const shapeClasses: Record<HeroVisual["style"], string> = {
  platform: "rounded-full",
  architecture: "rounded-[2.5rem]",
  training: "rounded-[2rem]",
  editorial: "rounded-[1.5rem]",
  security: "rounded-[2.5rem]",
  licensing: "rounded-full",
  communication: "rounded-[2.5rem]",
};

export function ContentHero({
  eyebrow,
  title,
  highlightWord,
  description,
  actions,
  variant = "platform",
  locale = "en",
  footer,
}: {
  eyebrow: string;
  title: ReactNode;
  highlightWord?: string;
  description: string;
  actions?: ReactNode;
  variant?: HeroVariant;
  locale?: Locale;
  footer?: HeroFooter;
}) {
  const visual = heroVisuals[variant];
  const copy = heroTranslations[locale].visuals[variant];
  const translations = heroTranslations[locale];

  const CenterIcon = visual.center;
  const isArabic = locale === "ar";
  const shape = shapeClasses[visual.style];

  return (
    <section
      dir={isArabic ? "rtl" : "ltr"}
      lang={locale}
      className={`alaini-hero alaini-hero--${variant} relative isolate overflow-hidden text-white`}
    >
      {/* Background atmosphere */}
      <div aria-hidden="true" className="alaini-hero__glow" />
      <div aria-hidden="true" className="alaini-hero__grid" />
      <div
        aria-hidden="true"
        className="alaini-hero__orb alaini-hero__orb--one"
      />
      <div
        aria-hidden="true"
        className="alaini-hero__orb alaini-hero__orb--two"
      />

      <div
        className={`container-shell relative z-10 grid min-h-[570px] items-center gap-12 py-16 sm:py-20 lg:min-h-[650px] lg:grid-cols-2 lg:gap-10 lg:py-24 ${
          isArabic ? "lg:[direction:rtl]" : "lg:[direction:ltr]"
        }`}
      >
        {/* Text content */}
        <div
          dir={isArabic ? "rtl" : "ltr"}
          className={`relative z-10 min-w-0 ${
            isArabic ? "text-right" : "text-left"
          }`}
        >
          {/* <div className="alaini-hero__eyebrow hero-enter">
            <span className="alaini-hero__eyebrow-dot" />
            <span>{eyebrow}</span>
          </div> */}
          <div
  className="
    hero-enter
    inline-flex w-fit max-w-full
    items-center gap-3
    rounded-full
    border border-violet-300/20
    bg-gradient-to-r from-violet-300/[0.09] via-white/[0.04] to-white/[0.02]
    px-4 py-2.5
    text-[10px] font-semibold uppercase
    tracking-[0.14em] text-violet-50/90
    shadow-[inset_0_1px_0_rgba(255,255,255,0.05),0_4px_24px_rgba(0,0,0,0.08)]
    backdrop-blur-xl
    transition-all duration-300
    hover:-translate-y-0.5
    hover:border-violet-300/40
    hover:bg-violet-300/[0.07]
    max-sm:gap-2 max-sm:px-3 max-sm:py-2
    max-sm:text-[9px]
    rtl:tracking-normal rtl:normal-case rtl:text-xs
  "
>
  <span className="relative flex size-2 shrink-0 items-center justify-center rounded-full bg-violet-300 shadow-[0_0_10px_rgba(199,165,255,0.8)]">
    <span className="absolute inset-[-4px] animate-ping rounded-full border border-violet-300/40 opacity-40" />
  </span>

  <span className="leading-relaxed">
    {eyebrow}
  </span>
</div>

          <h1
            className={`hero-enter mt-7 max-w-3xl text-4xl font-semibold text-white sm:text-5xl lg:text-[4.15rem] ${
              isArabic
                ? "leading-[1.5] tracking-normal"
                : "leading-[1.12] tracking-[-0.045em]"
            }`}
            style={{ animationDelay: "120ms" }}
          >
            {renderHighlightedTitle(title, highlightWord)}
          </h1>

          <p
            className={`hero-enter mt-6 max-w-2xl text-sm leading-8 text-white/70 sm:mt-7 sm:text-base sm:leading-8 ${
              isArabic
                ? "border-r-2 border-violet-300/50 pr-4"
                : "border-l-2 border-violet-300/50 pl-4"
            }`}
            style={{ animationDelay: "240ms" }}
          >
            {description}
          </p>

          {actions && (
            <div
              className="hero-enter mt-8 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap"
              style={{ animationDelay: "360ms" }}
            >
              {actions}
            </div>
          )}

          <div
            className="hero-enter mt-10 inline-flex items-center gap-3 text-xs font-medium text-white/45 sm:mt-12"
            style={{ animationDelay: "480ms" }}
          >
            <span className="h-px w-8 bg-violet-300/70" />
            <span>{translations.explore}</span>
          </div>
        </div>

        {/* Page-specific artwork */}
        <div
          aria-hidden="true"
          className="alaini-hero__art relative mx-auto flex aspect-square w-full max-w-[340px] items-center justify-center sm:max-w-[400px] lg:max-w-[460px]"
        >
          {/* Base rings */}
          <div className="alaini-hero__ring alaini-hero__ring--outer" />
          <div className="alaini-hero__ring alaini-hero__ring--middle" />
          <div className="alaini-hero__ring alaini-hero__ring--inner" />

          {/* Architecture: institutional heritage */}
          {visual.style === "architecture" && (
            <div className="alaini-art-architecture">
              <div className="alaini-art-architecture__frame" />
              <div className="alaini-art-architecture__column alaini-art-architecture__column--one" />
              <div className="alaini-art-architecture__column alaini-art-architecture__column--two" />
              <div className="alaini-art-architecture__column alaini-art-architecture__column--three" />
              <div className="alaini-art-architecture__line" />
            </div>
          )}

          {/* Training: books become AI training data */}
          {visual.style === "training" && (
            <div className="alaini-art-training">
              <div className="alaini-art-training__book">
                <BookOpenIcon size={42} weight="light" />
                <span />
                <span />
                <span />
              </div>

              <div className="alaini-art-training__stream">
                <i />
                <i />
                <i />
                <i />
                <i />
              </div>

              <div className="alaini-art-training__data">
                <span />
                <span />
                <span />
                <span />
                <span />
                <span />
                <span />
                <span />
                <span />
              </div>

              <div className="alaini-art-training__beam" />
            </div>
          )}

          {/* Editorial: layered books */}
          {visual.style === "editorial" && (
            <div className="alaini-art-editorial">
              <div className="alaini-art-editorial__book alaini-art-editorial__book--back">
                <span />
                <span />
                <span />
              </div>
              <div className="alaini-art-editorial__book alaini-art-editorial__book--front">
                <BookOpenIcon size={38} weight="light" />
                <span />
                <span />
              </div>
              <div className="alaini-art-editorial__page" />
            </div>
          )}

          {/* Security: rights and provenance */}
          {visual.style === "security" && (
            <div className="alaini-art-security">
              <div className="alaini-art-security__shield">
                <ShieldCheckIcon size={76} weight="thin" />
              </div>
              <div className="alaini-art-security__scan" />
              <div className="alaini-art-security__document">
                <FileTextIcon size={25} weight="light" />
                <span />
                <span />
                <span />
              </div>
              <div className="alaini-art-security__seal">
                <SealCheckIcon size={24} weight="light" />
              </div>
            </div>
          )}

          {/* Licensing: controlled agreement and delivery */}
          {visual.style === "licensing" && (
            <div className="alaini-art-licensing">
              <div className="alaini-art-licensing__document">
                <FileTextIcon size={34} weight="light" />
                <span />
                <span />
                <span />
              </div>
              <div className="alaini-art-licensing__path">
                <i />
                <i />
                <i />
              </div>
              <div className="alaini-art-licensing__approval">
                <ShieldCheckIcon size={38} weight="light" />
              </div>
            </div>
          )}

          {/* Contact: partnership connections */}
          {visual.style === "communication" && (
            <div className="alaini-art-contact">
              <div className="alaini-art-contact__connection alaini-art-contact__connection--one" />
              <div className="alaini-art-contact__connection alaini-art-contact__connection--two" />
              <div className="alaini-art-contact__node alaini-art-contact__node--one">
                <BuildingsIcon size={26} weight="light" />
              </div>
              <div className="alaini-art-contact__node alaini-art-contact__node--two">
                <BooksIcon size={26} weight="light" />
              </div>
              <div className="alaini-art-contact__node alaini-art-contact__node--three">
                <HandshakeIcon size={26} weight="light" />
              </div>
            </div>
          )}

          {/* Central identity */}
          <div className={`alaini-hero__core ${shape}`}>
            <div className={`alaini-hero__core-inner ${shape}`}>
              <div className="alaini-hero__core-icon">
                <CenterIcon size={36} weight="light" />
              </div>
              <span className="mt-3 text-sm font-semibold tracking-wide text-white">
                {translations.brand}
              </span>
              <span className="mt-1 max-w-[125px] text-center text-[9px] leading-4 text-white/50">
                {translations.platformName}
              </span>
            </div>
          </div>

          {/* Floating labels */}
          {visual.nodes.map(({ icon: Icon, position, mobile }, index) => (
            <div
              key={`${variant}-${index}`}
              dir={isArabic ? "rtl" : "ltr"}
              className={`alaini-hero__node absolute ${position} ${
                mobile ? "flex" : "hidden sm:flex"
              }`}
              style={{
                animationDelay: `${index * 350}ms`,
                animationDuration: `${7 + index}s`,
              }}
            >
              <Icon
                size={17}
                weight="light"
                className="shrink-0 text-violet-200"
              />
              <span>{copy.nodes[index]}</span>
            </div>
          ))}

          {/* Small light particles */}
          <span className="alaini-hero__particle alaini-hero__particle--one" />
          <span className="alaini-hero__particle alaini-hero__particle--two" />
          <span className="alaini-hero__particle alaini-hero__particle--three" />

          {/* Visual caption */}
          <div className="alaini-hero__caption">
            {isArabic ? `${copy.label} · ALAINI` : `ALAINI · ${copy.label}`}
          </div>
        </div>
      </div>

      {/* Optional footer */}
      {footer && (
        <div className="border-t border-white/10 bg-white/[0.025]">
          <div
            dir={isArabic ? "rtl" : "ltr"}
            className="container-shell flex flex-col gap-2 py-5 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
          >
            <p className="text-xs font-semibold text-white/85">
              {footer.statement}
            </p>
            <p className="text-xs leading-5 text-white/50">{footer.detail}</p>
          </div>
        </div>
      )}

      <div className="relative h-px bg-gradient-to-r from-transparent via-violet-300/40 to-transparent" />
    </section>
  );
}
