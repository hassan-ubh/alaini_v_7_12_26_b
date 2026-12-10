import Image from "next/image";
import type { Dictionary, Locale } from "@/lib/i18n";
import { ArrowIcon } from "@/components/icons";

type PartnerItem = {
  name: string;
  image: string;
  alt?: string;
};

export function PartnersSection({
  locale,
  partners,
  viewAll,
}: {
  locale: Locale;
  partners: Omit<Dictionary["partners"], "names"> & {
    items: PartnerItem[];
  };
  viewAll: string;
}) {
  const carouselItems = [...partners.items, ...partners.items];

  return (
    <section
      className="scroll-mt-24 overflow-hidden bg-white py-16 sm:py-20"
      id="partners"
    >
      <div className="container-shell">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div className="max-w-2xl text-start">
            <h2 className="text-3xl font-bold tracking-tight text-[#17113d] sm:text-4xl">
              {partners.title}
            </h2>

            <p className="mt-3 text-base leading-7 text-slate-600">
              {partners.description}
            </p>
          </div>

          <a
            className="
              inline-flex w-fit items-center gap-2 rounded-md
              text-sm font-bold text-amber-700
              transition-colors hover:text-amber-900
              focus-visible:outline-2
              focus-visible:outline-offset-4
              focus-visible:outline-amber-500
            "
            href={`/${locale}#contact`}
          >
            {viewAll}
            <ArrowIcon className="rtl-flip size-4" />
          </a>
        </div>
      </div>

      <div className="relative mt-10">
        {/* Left fade */}
        <div
          aria-hidden="true"
          className="
            pointer-events-none absolute inset-y-0 left-0 z-20
            w-16 bg-gradient-to-r from-white to-transparent
            sm:w-28 lg:w-40
          "
        />

        {/* Right fade */}
        <div
          aria-hidden="true"
          className="
            pointer-events-none absolute inset-y-0 right-0 z-20
            w-16 bg-gradient-to-l from-white to-transparent
            sm:w-28 lg:w-40
          "
        />

        <div className="partners-carousel group overflow-hidden py-4">
          <div
            className={`
              partners-track flex w-max gap-4
              ${locale === "ar" ? "partners-track-rtl" : ""}
            `}
          >
            {carouselItems.map((partner, index) => (
            <div
  aria-hidden={index >= partners.items.length}
  className="
    group/card relative flex h-16 w-28 shrink-0
    items-center justify-center overflow-hidden
    rounded-md border border-emerald-950/10
    bg-white px-2.5 py-2
    shadow-[0_3px_12px_rgba(15,23,42,0.04)]
    transition-all duration-500 ease-out
    hover:-translate-y-0.5
    hover:border-emerald-800/30
    hover:shadow-[0_8px_20px_rgba(6,78,59,0.12)]
    sm:h-20 sm:w-36
    lg:h-24 lg:w-44
  "
  key={`${partner.name}-${index}`}
>
  <div
    aria-hidden="true"
    className="
      absolute inset-0
      bg-[radial-gradient(circle_at_center,rgba(6,78,59,0.12),transparent_72%)]
      opacity-40
      transition-opacity duration-500
      group-hover/card:opacity-100
    "
  />

  <div className="relative h-full w-full">
    <Image
      alt={
        index < partners.items.length
          ? partner.alt ?? `${partner.name} logo`
          : ""
      }
      className="
        object-contain
        opacity-60
        transition-all duration-500 ease-out
        [filter:grayscale(1)_sepia(0.35)_hue-rotate(90deg)_saturate(1.4)_brightness(0.55)]
        group-hover/card:scale-[1.04]
        group-hover/card:opacity-100
        group-hover/card:[filter:none]
      "
      fill
      sizes="
        (max-width:640px) 112px,
        (max-width:1024px) 144px,
        176px
      "
      src={partner.image}
    />
  </div>
</div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}