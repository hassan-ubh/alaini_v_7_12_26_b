import { ButtonLink } from "@/components/button-link";
import { AiGradientBackground } from "@/components/bg/AiGradientBackground";

type PageCtaProps = {
  title: string;
  description: string;
  primaryLabel: string;
  secondaryLabel: string;
  primaryHref: string;
  secondaryHref: string;
};

export function PageCta({
  title,
  description,
  primaryLabel,
  secondaryLabel,
  primaryHref,
  secondaryHref,
}: PageCtaProps) {
  return (
    <section className="bg-white pb-12 sm:pb-16">
      <div className="container-shell">
        <div className="relative isolate overflow-hidden rounded-2xl border border-amber-900/25 bg-[#0b2231] px-6 py-8 text-white shadow-[0_14px_40px_rgba(11,34,49,.15)] sm:px-9 lg:flex lg:items-center lg:justify-between lg:gap-10 lg:px-12 lg:py-10">
          <AiGradientBackground className="opacity-80" />
          <div className="relative max-w-2xl text-start">
            <h2 className="text-balance text-2xl font-bold sm:text-3xl">{title}</h2>
            <p className="mt-3 max-w-xl text-sm leading-6 text-white/70 sm:text-base">
              {description}
            </p>
          </div>
          <div className="relative mt-6 grid shrink-0 gap-3 sm:flex lg:mt-0 lg:grid">
            <ButtonLink href={primaryHref}>{primaryLabel}</ButtonLink>
            <ButtonLink href={secondaryHref} variant="secondary">
              {secondaryLabel}
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
