import Image from "next/image";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  statement?: string;
  image: string;
  imageAlt: string;
};

export function PageHero({
  eyebrow,
  title,
  description,
  statement,
  image,
  imageAlt,
}: PageHeroProps) {
  return (
    <section className="relative isolate min-h-[31rem] overflow-hidden bg-[#0b2231] text-white sm:min-h-[34rem] lg:min-h-[37rem]">
      <Image
        alt={imageAlt}
        className="absolute inset-0 h-full w-full object-cover object-[68%_center] rtl:object-[32%_center]"
        fill
        priority
        quality={72}
        sizes="100vw"
        src={image}
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,#0b2231_0%,rgba(7,4,22,.96)_33%,rgba(7,4,22,.55)_58%,rgba(7,4,22,.1)_100%)] rtl:bg-[linear-gradient(270deg,#0b2231_0%,rgba(7,4,22,.96)_33%,rgba(7,4,22,.55)_58%,rgba(7,4,22,.1)_100%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,4,22,.08),rgba(7,4,22,.14)_65%,#0b2231)]" />

      <div className="container-shell relative z-10 flex min-h-[31rem] items-center py-16 sm:min-h-[34rem] lg:min-h-[37rem]">
        <div className="max-w-2xl text-start">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-amber-300 sm:text-sm">
            {eyebrow}
          </p>
          <h1 className="mt-4 max-w-[18ch] text-balance text-4xl font-bold leading-[1.04] tracking-[-0.035em] sm:text-5xl lg:text-[3.75rem]">
            {title}
          </h1>
          <p className="mt-5 max-w-xl text-pretty text-base leading-7 text-white/78 sm:text-lg sm:leading-8">
            {description}
          </p>
          {statement ? (
            <p className="mt-6 text-base font-semibold text-amber-300 sm:text-lg">
              {statement}
            </p>
          ) : null}
        </div>
      </div>
    </section>
  );
}
