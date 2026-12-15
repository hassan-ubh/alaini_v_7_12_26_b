import {
  ActionLink,
  InfoCard,
  PageCTA,
  Section,
} from "@/components/content-page";
import { ScrollReveal } from "@/components/scroll-reveal";
import type { Locale } from "@/lib/i18n";
import { ContentHero } from "./content-hero";

export type EditorialCard = { title: string; body: string };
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
  return (
    <main id="main-content">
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

              {content.secondaryLabel ? (
                <ActionLink href={`${base}/collections`} secondary>
                  {content.secondaryLabel}
                </ActionLink>
              ) : null}
            </>
          ) : undefined
        }
      />
      {content.sections.map((section, sectionIndex) => (
        <ScrollReveal
          key={`${section.title}-${sectionIndex}`}
          variant={sectionIndex % 2 === 0 ? "up" : "right"}
        >
          <Section
            eyebrow={section.eyebrow}
            title={section.title}
            tone={section.tone}
          >
            {section.description ? (
              <p className="max-w-3xl text-base leading-8 text-slate-600">
                {section.description}
              </p>
            ) : null}
            {section.paragraphs?.map((paragraph, index) => (
              <p
                className="mt-4 max-w-3xl text-base leading-8 text-slate-600"
                key={index}
              >
                {paragraph}
              </p>
            ))}
            {section.cards ? (
              <div
                className={`grid gap-4 ${section.cards.length > 2 ? "md:grid-cols-2" : "md:grid-cols-2"} ${section.cards.length > 3 ? "xl:grid-cols-3" : ""} ${section.description || section.paragraphs ? "mt-7" : ""}`}
              >
                {section.cards.map((card, index) => (
                  <InfoCard
                    key={`${card.title}-${index}`}
                    title={card.title}
                    number={
                      section.cards!.length > 3 ? String(index + 1) : undefined
                    }
                  >
                    {card.body}
                  </InfoCard>
                ))}
              </div>
            ) : null}
          </Section>
        </ScrollReveal>
      ))}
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
