import type { Dictionary, Locale } from "@/lib/i18n";
import { ArrowIcon, Icon } from "@/components/icons";
import { SectionHeading } from "@/components/section-heading";
import { AnimatedCard } from "./common/motion";

type SolutionsSectionProps = {
  locale: Locale;
  dictionary: Dictionary;
};

export function SolutionsSection({
  locale,
  dictionary,
}: SolutionsSectionProps) {
  return (
    <section className="bg-white pb-16 pt-28 sm:pb-20 sm:pt-32" id="licensing">
      <div className="container-shell">
        {/* Introduction */}
        <div className="scroll-mt-28" id="datasets">
          <SectionHeading
            description={dictionary.intro.description}
            eyebrow={dictionary.intro.eyebrow}
            title={dictionary.intro.title}
          />
        </div>

        {/* Solutions */}
        <div className="scroll-mt-28 pt-12" id="solutions">
          <h3 className="mb-6 text-start text-xl font-bold tracking-tight text-[#17113d] sm:text-2xl">
            {dictionary.solutions.title}
          </h3>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {dictionary.solutions.items.map((item, index) => (
              <AnimatedCard key={item.title} index={index}>
                <div
                  className="
        flex size-14 shrink-0 items-center justify-center
        rounded-2xl bg-amber-100 text-amber-800
        shadow-[0_10px_30px_rgba(16,45,64,.12)]
        transition duration-300
        group-hover:bg-[linear-gradient(145deg,#6d28d9,#3b147e)]
        group-hover:text-white
        group-hover:shadow-[0_18px_45px_rgba(16,45,64,.28)]
      "
                >
                  <Icon className="size-7" name={item.icon} />
                </div>

                <div className="flex min-w-0 flex-1 flex-col self-stretch">
                  <h4 className="text-lg font-bold leading-snug text-[#17113d] sm:text-xl">
                    {item.title}
                  </h4>

                  <p className="mt-2 flex-1 text-sm leading-6 text-slate-600">
                    {item.description}
                  </p>

                  <a
                    className="
          mt-4 inline-flex w-fit items-center gap-2
          text-sm font-bold text-amber-700
          transition-colors duration-200
          hover:text-amber-900
          focus-visible:rounded-sm
          focus-visible:outline-2
          focus-visible:outline-offset-4
          focus-visible:outline-amber-500
        "
                    href={`/${locale}#contact`}
                  >
                    <span>{dictionary.common.learnMore}</span>

                    <ArrowIcon
                      className="
            rtl-flip size-4
            transition-transform duration-200
            group-hover:translate-x-1
            rtl:group-hover:-translate-x-1
          "
                    />
                  </a>
                </div>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
