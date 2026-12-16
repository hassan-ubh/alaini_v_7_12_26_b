// // import {
// //   ActionLink,
// //   InfoCard,
// //   PageCTA,
// //   Section,
// // } from "@/components/content-page";
// // import { ScrollReveal } from "@/components/scroll-reveal";
// // import type { Locale } from "@/lib/i18n";
// // import { ContentHero } from "./content-hero";

// // export type EditorialCard = { title: string; body: string };
// // export type EditorialSection = {
// //   eyebrow?: string;
// //   title: string;
// //   description?: string;
// //   paragraphs?: string[];
// //   cards?: EditorialCard[];
// //   tone?: "white" | "soft" | "dark";
// // };

// // export type EditorialPageContent = {
// //   eyebrow: string;
// //   title: string;
// //   highlightWord?: string;
// //   description: string;
// //   primaryLabel?: string;
// //   secondaryLabel?: string;
// //   sections: EditorialSection[];
// //   ctaTitle: string;
// //   ctaDescription: string;
// //   ctaLabel: string;
// // };

// // export function EditorialPage({
// //   locale,
// //   content,
// //   heroVariant = "platform",
// // }: {
// //   locale: Locale;
// //   content: EditorialPageContent;
// //   heroVariant?:
// //     | "platform"
// //     | "about"
// //     | "solutions"
// //     | "publishers"
// //     | "rights"
// //     | "licensing";
// // }) {
// //   const base = `/${locale}`;
// //   return (
// //     <main id="main-content">
// //       <ContentHero
// //         locale={locale}
// //         eyebrow={content.eyebrow}
// //         title={content.title}
// //         highlightWord={content.highlightWord}
// //         description={content.description}
// //         variant={heroVariant}
// //         actions={
// //           content.primaryLabel ? (
// //             <>
// //               <ActionLink href={`${base}/contact`}>
// //                 {content.primaryLabel}
// //               </ActionLink>

// //               {content.secondaryLabel ? (
// //                 <ActionLink href={`${base}/collections`} secondary>
// //                   {content.secondaryLabel}
// //                 </ActionLink>
// //               ) : null}
// //             </>
// //           ) : undefined
// //         }
// //       />
// //       {content.sections.map((section, sectionIndex) => (
// //         <ScrollReveal
// //           key={`${section.title}-${sectionIndex}`}
// //           variant={sectionIndex % 2 === 0 ? "up" : "right"}
// //         >
// //           <Section
// //             eyebrow={section.eyebrow}
// //             title={section.title}
// //             tone={section.tone}
// //           >
// //             {section.description ? (
// //               <p className="max-w-3xl text-base leading-8 text-slate-600">
// //                 {section.description}
// //               </p>
// //             ) : null}
// //             {section.paragraphs?.map((paragraph, index) => (
// //               <p
// //                 className="mt-4 max-w-3xl text-base leading-8 text-slate-600"
// //                 key={index}
// //               >
// //                 {paragraph}
// //               </p>
// //             ))}
// //             {section.cards ? (
// //               <div
// //                 className={`grid gap-4 ${section.cards.length > 2 ? "md:grid-cols-2" : "md:grid-cols-2"} ${section.cards.length > 3 ? "xl:grid-cols-3" : ""} ${section.description || section.paragraphs ? "mt-7" : ""}`}
// //               >
// //                 {section.cards.map((card, index) => (
// //                   <InfoCard
// //                     key={`${card.title}-${index}`}
// //                     title={card.title}
// //                     number={
// //                       section.cards!.length > 3 ? String(index + 1) : undefined
// //                     }
// //                   >
// //                     {card.body}
// //                   </InfoCard>
// //                 ))}
// //               </div>
// //             ) : null}
// //           </Section>
// //         </ScrollReveal>
// //       ))}
// //       <ScrollReveal variant="up">
// //         <PageCTA
// //           title={content.ctaTitle}
// //           description={content.ctaDescription}
// //           label={content.ctaLabel}
// //           href={`${base}/contact`}
// //         />
// //       </ScrollReveal>
// //     </main>
// //   );
// // }

// // import {
// //   ActionLink,
// //   InfoCard,
// //   PageCTA,
// //   Section,
// // } from "@/components/content-page";
// // import { ScrollReveal } from "@/components/scroll-reveal";
// // import type { Locale } from "@/lib/i18n";
// // import { ContentHero } from "./content-hero";

// // export type EditorialCard = {
// //   title: string;
// //   body: string;
// // };

// // export type EditorialSection = {
// //   eyebrow?: string;
// //   title: string;
// //   description?: string;
// //   paragraphs?: string[];
// //   cards?: EditorialCard[];
// //   tone?: "white" | "soft" | "dark";
// // };

// // export type EditorialPageContent = {
// //   eyebrow: string;
// //   title: string;
// //   highlightWord?: string;
// //   description: string;
// //   primaryLabel?: string;
// //   secondaryLabel?: string;
// //   sections: EditorialSection[];
// //   ctaTitle: string;
// //   ctaDescription: string;
// //   ctaLabel: string;
// // };

// // export function EditorialPage({
// //   locale,
// //   content,
// //   heroVariant = "platform",
// // }: {
// //   locale: Locale;
// //   content: EditorialPageContent;
// //   heroVariant?:
// //     | "platform"
// //     | "about"
// //     | "solutions"
// //     | "publishers"
// //     | "rights"
// //     | "licensing";
// // }) {
// //   const base = `/${locale}`;
// //   const isArabic = locale === "ar";

// //   return (
// //     <main id="main-content" dir={isArabic ? "rtl" : "ltr"}>
// //       <ContentHero
// //         locale={locale}
// //         eyebrow={content.eyebrow}
// //         title={content.title}
// //         highlightWord={content.highlightWord}
// //         description={content.description}
// //         variant={heroVariant}
// //         actions={
// //           content.primaryLabel ? (
// //             <>
// //               <ActionLink href={`${base}/contact`}>
// //                 {content.primaryLabel}
// //               </ActionLink>

// //               {content.secondaryLabel ? (
// //                 <ActionLink href={`${base}/collections`} secondary>
// //                   {content.secondaryLabel}
// //                 </ActionLink>
// //               ) : null}
// //             </>
// //           ) : undefined
// //         }
// //       />

// //       {content.sections.map((section, sectionIndex) => (
// //         <ScrollReveal
// //           key={`${section.title}-${sectionIndex}`}
// //           variant={sectionIndex % 2 === 0 ? "up" : "right"}
// //         >
// //           <Section
// //             eyebrow={section.eyebrow}
// //             title={section.title}
// //             tone={section.tone}
// //           >
// //             {section.description ? (
// //               <p className="max-w-3xl text-base font-normal leading-8 text-[var(--color-text-muted)]">
// //                 {section.description}
// //               </p>
// //             ) : null}

// //             {section.paragraphs?.map((paragraph, index) => (
// //               <p
// //                 className="mt-4 max-w-3xl text-base font-normal leading-8 text-[var(--color-text-muted)]"
// //                 key={index}
// //               >
// //                 {paragraph}
// //               </p>
// //             ))}

// //             {section.cards ? (
// //               <div
// //                 className={`grid gap-4 sm:grid-cols-2 ${
// //                   section.cards.length > 3 ? "xl:grid-cols-3" : ""
// //                 } ${
// //                   section.description || section.paragraphs?.length
// //                     ? "mt-7"
// //                     : ""
// //                 }`}
// //               >
// //                 {section.cards.map((card, index) => (
// //                   <InfoCard
// //                     key={`${card.title}-${index}`}
// //                     title={card.title}
// //                     number={
// //                       section.cards!.length > 3
// //                         ? String(index + 1).padStart(2, "0")
// //                         : undefined
// //                     }
// //                   >
// //                     {card.body}
// //                   </InfoCard>
// //                 ))}
// //               </div>
// //             ) : null}
// //           </Section>
// //         </ScrollReveal>
// //       ))}

// //       <ScrollReveal variant="up">
// //         <PageCTA
// //           title={content.ctaTitle}
// //           description={content.ctaDescription}
// //           label={content.ctaLabel}
// //           href={`${base}/contact`}
// //         />
// //       </ScrollReveal>
// //     </main>
// //   );
// // }

// import {
//   ActionLink,
//   InfoCard,
//   PageCTA,
//   Section,
// } from "@/components/content-page";
// import { ScrollReveal } from "@/components/scroll-reveal";
// import type { Locale } from "@/lib/i18n";
// import { ContentHero } from "./content-hero";

// export type EditorialCard = {
//   title: string;
//   body: string;
// };

// export type EditorialSection = {
//   eyebrow?: string;
//   title: string;
//   description?: string;
//   paragraphs?: string[];
//   cards?: EditorialCard[];
//   tone?: "white" | "soft" | "dark";
// };

// export type EditorialPageContent = {
//   eyebrow: string;
//   title: string;
//   highlightWord?: string;
//   description: string;
//   primaryLabel?: string;
//   secondaryLabel?: string;
//   sections: EditorialSection[];
//   ctaTitle: string;
//   ctaDescription: string;
//   ctaLabel: string;
// };

// export function EditorialPage({
//   locale,
//   content,
//   heroVariant = "platform",
// }: {
//   locale: Locale;
//   content: EditorialPageContent;
//   heroVariant?:
//     | "platform"
//     | "about"
//     | "solutions"
//     | "publishers"
//     | "rights"
//     | "licensing";
// }) {
//   const base = `/${locale}`;
//   const isArabic = locale === "ar";

//   return (
//     <main
//       id="main-content"
//       dir={isArabic ? "rtl" : "ltr"}
//       lang={locale}
//       className={[
//         "min-w-0",
//         "text-[var(--color-text)]",
//         isArabic
//           ? "font-[var(--font-arabic-body)]"
//           : "font-[var(--font-body)]",
//       ].join(" ")}
//     >
//       <ContentHero
//         locale={locale}
//         eyebrow={content.eyebrow}
//         title={content.title}
//         highlightWord={content.highlightWord}
//         description={content.description}
//         variant={heroVariant}
//         actions={
//           content.primaryLabel ? (
//             <>
//               <ActionLink href={`${base}/contact`}>
//                 {content.primaryLabel}
//               </ActionLink>

//               {content.secondaryLabel ? (
//                 <ActionLink href={`${base}/collections`} secondary>
//                   {content.secondaryLabel}
//                 </ActionLink>
//               ) : null}
//             </>
//           ) : undefined
//         }
//       />

//       {content.sections.map((section, sectionIndex) => {
//         const paragraphs = section.paragraphs ?? [];
//         const cards = section.cards ?? [];

//         const hasIntroContent =
//           Boolean(section.description) || paragraphs.length > 0;

//         const hasCards = cards.length > 0;

//         return (
//           <ScrollReveal
//             key={`${section.title}-${sectionIndex}`}
//             variant={sectionIndex % 2 === 0 ? "up" : "right"}
//           >
//             <Section
//               eyebrow={section.eyebrow}
//               title={section.title}
//               tone={section.tone}
//             >
//               {section.description ? (
//                 <p className="max-w-3xl text-base leading-8 text-[var(--color-text-muted)]">
//                   {section.description}
//                 </p>
//               ) : null}

//               {paragraphs.map((paragraph, index) => (
//                 <p
//                   key={`${section.title}-paragraph-${index}`}
//                   className="mt-4 max-w-3xl text-base leading-8 text-[var(--color-text-muted)]"
//                 >
//                   {paragraph}
//                 </p>
//               ))}

//               {hasCards ? (
//                 <div
//                   className={[
//                     "grid grid-cols-1 gap-5",
//                     cards.length >= 3
//                       ? "mt-8 sm:grid-cols-2 lg:grid-cols-3"
//                       : cards.length === 2
//                         ? "mt-8 sm:grid-cols-2"
//                         : "mt-8 grid-cols-1",
//                   ].join(" ")}
//                 >
//                   {cards.map((card, index) => (
//                     <InfoCard
//                       key={`${card.title}-${index}`}
//                       title={card.title}
//                       number={
//                         cards.length >= 3
//                           ? String(index + 1).padStart(2, "0")
//                           : undefined
//                       }
//                     >
//                       {card.body}
//                     </InfoCard>
//                   ))}
//                 </div>
//               ) : null}
//             </Section>
//           </ScrollReveal>
//         );
//       })}

//       <ScrollReveal variant="up">
//         <PageCTA
//           title={content.ctaTitle}
//           description={content.ctaDescription}
//           label={content.ctaLabel}
//           href={`${base}/contact`}
//         />
//       </ScrollReveal>
//     </main>
//   );
// }

import {
  ActionLink,
  InfoCard,
  PageCTA,
  Section,
} from "@/components/content-page";

import { ScrollReveal } from "@/components/scroll-reveal";
import type { Locale } from "@/lib/i18n";
import { ContentHero } from "./content-hero";

export type EditorialCard = {
  title: string;
  body: string;
};

export type EditorialSection = {
  eyebrow?: string;
  title: string;
  description?: string;
  paragraphs?: string[];
  cards?: EditorialCard[];
  tone?: "white" | "soft" | "dark";
};

export type EditorialPageContent = {
  eyebrow: string;
  title: string;
  highlightWord?: string;
  description: string;
  primaryLabel?: string;
  secondaryLabel?: string;
  sections: EditorialSection[];
  ctaTitle: string;
  ctaDescription: string;
  ctaLabel: string;
};

export function EditorialPage({
  locale,
  content,
  heroVariant = "platform",
}: {
  locale: Locale;
  content: EditorialPageContent;
  heroVariant?:
    | "platform"
    | "about"
    | "solutions"
    | "publishers"
    | "rights"
    | "licensing";
}) {
  const base = `/${locale}`;
  const isArabic = locale === "ar";

  return (
    <main
      id="main-content"
      dir={isArabic ? "rtl" : "ltr"}
      lang={locale}
      className={[
        "min-w-0",
        "text-[var(--color-text)]",
        isArabic
          ? "font-[var(--font-arabic-body)]"
          : "font-[var(--font-body)]",
      ].join(" ")}
    >
      {/* HERO */}

      <ContentHero
        locale={locale}
        eyebrow={content.eyebrow}
        title={content.title}
        highlightWord={content.highlightWord}
        description={content.description}
        variant={heroVariant}
        actions={
          content.primaryLabel ? (
            <>
              <ActionLink href={`${base}/contact`}>
                {content.primaryLabel}
              </ActionLink>

              {content.secondaryLabel && (
                <ActionLink
                  href={`${base}/collections`}
                  secondary
                >
                  {content.secondaryLabel}
                </ActionLink>
              )}
            </>
          ) : undefined
        }
      />

      {/* CONTENT SECTIONS */}

      {content.sections.map((section, sectionIndex) => {
        const cards = section.cards ?? [];
        const paragraphs = section.paragraphs ?? [];

        const tone =
          section.tone ??
          (sectionIndex % 2 === 0 ? "soft" : "white");

        const gridColumns =
          cards.length === 1
            ? "grid-cols-1"
            : cards.length === 2
              ? "grid-cols-1 sm:grid-cols-2"
              : cards.length === 4
                ? "grid-cols-1 sm:grid-cols-2"
                : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3";

        return (
          <ScrollReveal
            key={`${section.title}-${sectionIndex}`}
            variant="up"
          >
            <Section
              eyebrow={section.eyebrow}
              title={section.title}
              description={section.description}
              tone={tone}
            >
              {/* PARAGRAPHS */}

              {paragraphs.length > 0 && (
                <div className="max-w-3xl space-y-5">
                  {paragraphs.map((paragraph, index) => (
                    <p
                      key={`${section.title}-${index}`}
                      className={[
                        "text-base leading-8",
                        "text-[var(--color-text-muted)]",
                      ].join(" ")}
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              )}

              {/* CARDS */}

              {cards.length > 0 && (
                <div
                  className={[
                    "grid gap-5 lg:gap-6",
                    gridColumns,
                  ].join(" ")}
                >
                  {cards.map((card, index) => (
                    <InfoCard
                      key={`${card.title}-${index}`}
                      title={card.title}
                      number={String(index + 1).padStart(2, "0")}
                    >
                      {card.body}
                    </InfoCard>
                  ))}
                </div>
              )}
            </Section>
          </ScrollReveal>
        );
      })}

      {/* FINAL CTA */}

      <ScrollReveal variant="up">
        <PageCTA
          title={content.ctaTitle}
          description={content.ctaDescription}
          label={content.ctaLabel}
          href={`${base}/contact`}
        />
      </ScrollReveal>
    </main>
  );
}
