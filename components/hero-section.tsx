import type { Dictionary, Locale } from "@/lib/i18n";
import { ButtonLink } from "@/components/button-link";
import { StatsStrip } from "@/components/stats-strip";
import { MotionReveal } from "./common/motion";

import { getImageProps } from "next/image";

// Inside HeroSection:

const commonImageProps = {
  alt: "",
  sizes: "100vw",
};
const {
  props: { srcSet: englishDesktopSrcSet },
} = getImageProps({
  ...commonImageProps,
  src: "/images/hero/hero_og_n.png",
  width: 2048,
  height: 1024,
  quality: 75,
});

const {
  props: { srcSet: arabicDesktopSrcSet },
} = getImageProps({
  ...commonImageProps,
  src: "/images/hero/ar_hero.png",
  width: 2048,
  height: 1024,
  quality: 75,
});

const {
  props: { srcSet: mobileSrcSet, ...mobileImageProps },
} = getImageProps({
  ...commonImageProps,
  src: "/images/hero/hero_og_n_mb.png",
  width: 1024,
  height: 1536,
  quality: 72,
});
type HeroSectionProps = {
  locale: Locale;
  dictionary: Dictionary;
  stats: Dictionary["stats"];
};

export function HeroSection({
  locale,
  dictionary,
  stats,
}: HeroSectionProps) {
  const desktopSrcSet =
    locale === "ar"
      ? arabicDesktopSrcSet
      : englishDesktopSrcSet;

  return (
    <section
      id="about"
      className="relative isolate bg-[#0b2231] text-white"
    >
      {/*
       * The inner wrapper clips only the background artwork.
       * The desktop statistics strip can still extend outside the hero.
       */}
      <div
        className="
          relative min-h-[520px] overflow-hidden
          sm:min-h-[680px]
          md:min-h-[720px]
          lg:min-h-[calc(100svh-5rem)]
        "
      >
        {/* Full responsive background artwork */}
      <div
  aria-hidden="true"
  className="pointer-events-none absolute inset-0"
>
  {/* Responsive hero artwork */}
  <picture className="absolute inset-0 block">
    {/* Desktop and tablet */}
    <source
      media="(min-width: 640px)"
  sizes="100vw"
  srcSet={desktopSrcSet}
    />

    {/* Mobile */}
    <source
      media="(max-width: 639px)"
      sizes="100vw"
      srcSet={mobileSrcSet}
    />

    <img
      {...mobileImageProps}
      alt=""
      fetchPriority="high"
      className="
        absolute inset-0
        h-full w-full
        object-cover

        object-center
        sm:object-[center_center]
        md:object-[center_center]
        lg:object-center
      "
    />
  </picture>

  {/* Bottom fade */}
  <div
    className="
      absolute inset-0
      bg-[linear-gradient(to_bottom,transparent_50%,rgba(7,4,22,.18)_74%,#0b2231_100%)]
    "
  />

  {/* LTR/RTL shade behind the text */}
  <div
    className="
      absolute inset-0

      bg-[linear-gradient(to_right,rgba(7,4,22,.90)_0%,rgba(7,4,22,.68)_44%,rgba(7,4,22,.18)_72%,transparent_100%)]

      rtl:bg-[linear-gradient(to_left,rgba(7,4,22,.90)_0%,rgba(7,4,22,.68)_44%,rgba(7,4,22,.18)_72%,transparent_100%)]

      sm:bg-[linear-gradient(to_right,#0b2231_0%,rgba(7,4,22,.92)_32%,rgba(7,4,22,.38)_57%,transparent_82%)]

      rtl:sm:bg-[linear-gradient(to_left,#0b2231_0%,rgba(7,4,22,.92)_32%,rgba(7,4,22,.38)_57%,transparent_82%)]

      lg:bg-[linear-gradient(to_right,#0b2231_0%,rgba(7,4,22,.95)_22%,rgba(7,4,22,.62)_39%,rgba(7,4,22,.08)_64%,transparent_100%)]

      rtl:lg:bg-[linear-gradient(to_left,#0b2231_0%,rgba(7,4,22,.95)_22%,rgba(7,4,22,.62)_39%,rgba(7,4,22,.08)_64%,transparent_100%)]
    "
  />

  {/* Mobile contrast */}
  <div
    className="
      absolute inset-0 sm:hidden
      bg-[linear-gradient(to_bottom,rgba(7,4,22,.40)_0%,rgba(7,4,22,.12)_38%,transparent_64%,rgba(7,4,22,.48)_100%)]
    "
  />
</div>

        {/* Hero content */}
       <div
  className="
    container-shell relative z-10
    flex min-h-[560px] items-start
    pb-14 pt-16

    sm:min-h-[680px]
    sm:items-center
    sm:pb-24
    sm:pt-24

    md:min-h-[720px]

    lg:min-h-[calc(100svh-5rem)]
    lg:pb-40
    lg:pt-24
  "
>
  <div
    className="
      relative isolate
      mx-auto w-full max-w-[32rem]
      text-center

      sm:mx-0
      sm:max-w-[38rem]
      sm:text-start

      lg:max-w-[42rem]
    "
  >
    {/* Soft mobile glow behind the content */}
    <div
      aria-hidden="true"
      className="
        pointer-events-none absolute
        -inset-x-5 -inset-y-8 -z-10
        rounded-[2rem]
        bg-[#0b2231]/30
        blur-2xl

        sm:hidden
      "
    />

    {/* Decorative accent */}
    {/* <MotionReveal duration={0.8}>
      <div
        aria-hidden="true"
        className="
          mx-auto mb-5 flex items-center justify-center gap-2.5

          sm:mx-0
          sm:justify-start
        "
      >
        <span
          className="
            h-px w-10
            bg-linear-to-r
            from-transparent
            via-amber-300
            to-amber-400

            sm:from-amber-300
          "
        />

        <span
          className="
            h-1.5 w-1.5 rounded-full
            bg-amber-300
            shadow-[0_0_16px_rgba(196,181,253,.9)]
          "
        />

        <span
          className="
            h-px w-10
            bg-linear-to-r
            from-amber-400
            via-amber-400
            to-transparent
          "
        />
      </div>
    </MotionReveal> */}

    <MotionReveal duration={1}>
      <h1
        className="
          mx-auto max-w-[16ch]
          text-balance

          text-[clamp(2rem,8vw,2.75rem)]
          font-bold
          leading-[1.06]
          tracking-[-0.035em]
          text-white

          drop-shadow-[0_8px_30px_rgba(96,72,220,.26)]

          sm:mx-0
          sm:max-w-[16ch]
          sm:text-[clamp(2.75rem,5.4vw,3.75rem)]
          sm:leading-[1.04]

          lg:max-w-[17ch]
          lg:text-[clamp(3.15rem,4vw,4.35rem)]
        "
      >
        {dictionary.hero.title}
      </h1>
    </MotionReveal>

    <MotionReveal duration={1.15}>
      <p
        className="
          mx-auto mt-4 max-w-[31rem]
          text-pretty

          text-[0.95rem]
          leading-7
          text-white/78

          sm:mx-0
          sm:mt-6
          sm:max-w-[35rem]
          sm:text-[1.05rem]
          sm:leading-8

          lg:max-w-[38rem]
          lg:text-lg
        "
      >
        {dictionary.hero.description}
      </p>
    </MotionReveal>

    <MotionReveal duration={1.3}>
      <div
        className="
          mx-auto mt-7 flex
          max-w-[20rem]
          flex-col gap-3

          min-[440px]:max-w-none
          min-[440px]:flex-row
          min-[440px]:flex-wrap
          min-[440px]:justify-center

          sm:mx-0
          sm:mt-8
          sm:justify-start

          lg:mt-9
          lg:gap-4
        "
      >
        <ButtonLink
          className="
            min-h-11 w-full
            justify-center px-5

            min-[440px]:w-auto
          "
          href={`/${locale}#datasets`}
          showArrow
        >
          {dictionary.hero.primaryAction}
        </ButtonLink>

        <ButtonLink
          className="
            min-h-11 w-full
            justify-center px-5

            min-[440px]:w-auto
          "
          href={`/${locale}#partners`}
          showArrow
          variant="secondary"
        >
          {dictionary.hero.secondaryAction}
        </ButtonLink>
      </div>
    </MotionReveal>
  </div>
</div>
      </div>

      {/* Mobile and tablet: stats remain in normal document flow */}
      <div
        className="
          container-shell relative z-20
          pb-10 pt-2
          lg:hidden
        "
      >
        <StatsStrip stats={stats} />
      </div>

      {/* Desktop: exactly half inside and half below the hero */}
      <div
        className="
          container-shell
          absolute inset-x-0 bottom-0 z-20
          hidden translate-y-1/2
          lg:block
        "
      >
        <StatsStrip stats={stats} />
        
      </div>
    </section>
  );
}
