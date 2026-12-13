import { ArrowIcon, Icon } from "@/components/icons";
import { PageCta } from "@/components/page-cta";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import type { Dictionary, Locale } from "@/lib/i18n";
import { siteConfig } from "@/lib/site";

type AboutContent = Dictionary["aboutPage"];

export function AboutContent({
  content,
  locale,
  requestAccessLabel,
}: {
  content: AboutContent;
  locale: Locale;
  requestAccessLabel: string;
}) {
  const contactHref = `mailto:${siteConfig.contactEmail}`;

  return (
    <>
      <PageHero
        description={content.hero.description}
        eyebrow={content.hero.eyebrow}
        image={locale === "ar" ? "/images/hero/ar_hero.png" : "/images/hero/hero_og_n.png"}
        imageAlt={content.hero.imageAlt}
        statement={content.hero.statement}
        title={content.hero.title}
      />
      <WhyAndOrigin content={content} />
      <ProcessSection content={content} />
      <DifferenceSection content={content} />
      <PurposeSection content={content} />
      <EcosystemSection content={content} />
      <PageCta
        description={content.cta.description}
        primaryHref={contactHref}
        primaryLabel={requestAccessLabel}
        secondaryHref={contactHref}
        secondaryLabel={content.cta.partnerLabel}
        title={content.cta.title}
      />
    </>
  );
}

function WhyAndOrigin({ content }: { content: AboutContent }) {
  return (
    <section className="bg-white py-14 sm:py-18 lg:py-20">
      <div className="container-shell grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:items-stretch">
        <div className="text-start">
          <SectionHeading
            align="start"
            eyebrow={content.why.eyebrow}
            title={content.why.title}
          />
          <div className="mt-6 space-y-4 text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
            {content.why.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <p className="font-bold text-amber-800">{content.why.highlight}</p>
            <p>{content.why.closing}</p>
          </div>
        </div>

        <article className="rounded-2xl border border-slate-200 bg-white p-6 text-start shadow-[0_18px_55px_rgba(44,29,92,.08)] sm:p-8 lg:p-10">
          <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-amber-700 sm:text-sm">
            {content.origin.eyebrow}
          </h2>
          <div className="mt-4 max-w-3xl space-y-4 text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
            {content.origin.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <p className="font-semibold text-amber-800">{content.origin.highlight}</p>
          </div>

          <ol className="relative mt-9 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            <span
              aria-hidden="true"
              className="absolute inset-x-[9%] top-7 hidden border-t border-dashed border-amber-300 xl:block"
            />
            {content.origin.timeline.map((item) => (
              <li className="relative z-10 flex gap-3 xl:block" key={item.label}>
                <div className="flex size-14 shrink-0 items-center justify-center rounded-full border border-amber-300 bg-white text-amber-700 shadow-[0_8px_22px_rgba(16,45,64,.09)]">
                  <Icon className="size-7" name={item.icon} />
                </div>
                <div className="pt-1 xl:mt-3 xl:pt-0">
                  <h3 className="text-sm font-bold text-[#17113d] sm:text-base">{item.label}</h3>
                  <p className="mt-1 text-xs leading-5 text-slate-600">{item.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </article>
      </div>
    </section>
  );
}

function ProcessSection({ content }: { content: AboutContent }) {
  return (
    <section className="border-y border-slate-200 bg-[#fbfaff] py-14 sm:py-18">
      <div className="container-shell">
        <SectionHeading eyebrow={content.process.eyebrow} title={content.process.title} />
        <ol className="mt-9 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {content.process.items.map((item, index) => (
            <li className="relative" key={item.title}>
              <article className="h-full rounded-2xl border border-slate-200 bg-white p-6 text-start shadow-[0_10px_30px_rgba(44,29,92,.05)] transition duration-200 hover:-translate-y-1 hover:border-amber-200 hover:shadow-[0_16px_38px_rgba(44,29,92,.09)]">
                <div className="flex items-center justify-between gap-4">
                  <span className="flex size-9 items-center justify-center rounded-full bg-amber-700 text-xs font-bold text-white">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <Icon className="size-10 text-amber-800" name={item.icon} />
                </div>
                <h3 className="mt-5 text-lg font-bold text-[#17113d]">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">{item.description}</p>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function DifferenceSection({ content }: { content: AboutContent }) {
  return (
    <section className="relative isolate overflow-hidden bg-[#09051d] py-14 text-white sm:py-18">
      <div aria-hidden="true" className="hero-grid absolute inset-0 opacity-15" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-40 bg-[radial-gradient(ellipse_at_bottom,rgba(182,139,76,.25),transparent_70%)]" />
      <div className="container-shell relative">
        <div className="mx-auto max-w-5xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-amber-300 sm:text-sm">
            {content.difference.eyebrow}
          </p>
          <h2 className="mt-3 text-balance text-2xl font-bold sm:text-3xl">
            {content.difference.title}
          </h2>
          <p className="mt-2 text-xl font-semibold text-amber-300 sm:text-2xl">
            {content.difference.accent}
          </p>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {content.difference.items.map((item) => (
            <article className="rounded-2xl border border-amber-300/35 bg-white/[0.035] p-5 text-start backdrop-blur-sm" key={item.title}>
              <div className="flex size-14 items-center justify-center rounded-full border border-amber-400/70 bg-amber-500/10 text-amber-300">
                <Icon className="size-7" name={item.icon} />
              </div>
              <h3 className="mt-4 text-base font-semibold leading-6">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-white/65">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function PurposeSection({ content }: { content: AboutContent }) {
  return (
    <section className="bg-white">
      <div className="container-shell grid divide-y divide-slate-200 lg:grid-cols-2 lg:divide-x lg:divide-y-0 rtl:lg:divide-x-reverse">
        {[content.mission, content.vision].map((item) => (
          <article className="flex gap-5 py-12 text-start sm:gap-7 sm:py-16 lg:px-10 first:lg:ps-0 last:lg:pe-0" key={item.eyebrow}>
            <div className="mt-1 flex size-16 shrink-0 items-center justify-center rounded-2xl bg-amber-50 text-amber-700 sm:size-20">
              <Icon className="size-8 sm:size-10" name={item.icon} />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-amber-700">{item.eyebrow}</p>
              <h2 className="mt-2 text-balance text-xl font-bold text-[#17113d] sm:text-2xl">{item.title}</h2>
              <p className="mt-3 text-sm leading-6 text-slate-600">{item.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function EcosystemSection({ content }: { content: AboutContent }) {
  return (
    <section className="border-t border-slate-200 bg-[#fbfaff] py-14 sm:py-18">
      <div className="container-shell">
        <SectionHeading eyebrow={content.ecosystem.eyebrow} title={content.ecosystem.title} />
        <div className="mt-8 grid items-stretch gap-4 lg:grid-cols-[1fr_auto_0.85fr_auto_1fr]">
          <EcosystemCard
            icon="users"
            items={content.ecosystem.publishers}
            title={content.ecosystem.publishersTitle}
          />
          <FlowArrow />
          <div className="flex min-h-48 flex-col items-center justify-center rounded-2xl bg-[linear-gradient(145deg,#5b21b6,#240857)] p-7 text-center text-white shadow-[0_18px_45px_rgba(16,45,64,.25)]">
            <Icon className="size-12 text-amber-200" name="eye" />
            <h3 className="mt-3 text-2xl font-bold">{content.ecosystem.platformTitle}</h3>
            <p className="mt-2 text-sm leading-6 text-white/75">{content.ecosystem.platformDescription}</p>
          </div>
          <FlowArrow />
          <EcosystemCard icon="cpu" items={content.ecosystem.ai} title={content.ecosystem.aiTitle} />
        </div>
      </div>
    </section>
  );
}

function EcosystemCard({
  title,
  items,
  icon,
}: {
  title: string;
  items: string[];
  icon: string;
}) {
  return (
    <article className="flex min-h-48 gap-5 rounded-2xl border border-amber-200 bg-[linear-gradient(145deg,#fff,#f2eaff)] p-6 text-start">
      <Icon className="mt-1 size-10 shrink-0 text-amber-700" name={icon} />
      <div>
        <h3 className="text-sm font-bold uppercase tracking-[0.08em] text-amber-800">{title}</h3>
        <ul className="mt-3 space-y-1 text-sm leading-5 text-slate-700">
          {items.map((item) => <li key={item}>{item}</li>)}
        </ul>
      </div>
    </article>
  );
}

function FlowArrow() {
  return (
    <div aria-hidden="true" className="hidden items-center justify-center text-amber-700 lg:flex">
      <ArrowIcon className="rtl-flip size-7" />
    </div>
  );
}
