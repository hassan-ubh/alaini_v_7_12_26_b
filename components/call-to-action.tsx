import type { Dictionary } from "@/lib/i18n";
import { ButtonLink } from "@/components/button-link";
import { MotionReveal } from "./common/motion";

export function CallToAction({
  dictionary,
}: {
  dictionary: Dictionary;
}) {
  const contactEmail =
    process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "cs@alaini.ae";

  return (
    <section className="scroll-mt-24 bg-white pb-12 sm:pb-16" id="contact">
      <MotionReveal duration={1.2}>
        <div className="container-shell">
          <div className="relative isolate overflow-hidden rounded-xl border border-amber-900/25 bg-[#0b2231] px-5 py-6 text-white shadow-[0_14px_40px_rgba(11,34,49,.15)] sm:px-7 sm:py-7 lg:flex lg:items-center lg:justify-between lg:gap-8 lg:px-10">
            <div
              aria-hidden="true"
              className="absolute inset-y-0 start-0 w-56 bg-[radial-gradient(circle_at_20%_50%,rgba(182,139,76,.3),transparent_60%)]"
            />
            <div aria-hidden="true" className="hero-grid absolute inset-0 opacity-10" />
            <div className="relative max-w-2xl text-start">
              <h2 className="text-balance text-xl font-bold sm:text-2xl">
                {dictionary.cta.title}
              </h2>
              <p className="mt-1.5 text-sm leading-6 text-white/70">
                {dictionary.cta.description}
              </p>
            </div>
            <div className="relative mt-5 flex shrink-0 flex-wrap gap-2.5 lg:mt-0">
              <ButtonLink href={`mailto:${contactEmail}`}>
                {dictionary.common.requestAccess}
              </ButtonLink>
              <ButtonLink href={`mailto:${contactEmail}`} variant="secondary">
                {dictionary.common.contactUs}
              </ButtonLink>
            </div>
          </div>
        </div>
      </MotionReveal>
    </section>
  );
}
