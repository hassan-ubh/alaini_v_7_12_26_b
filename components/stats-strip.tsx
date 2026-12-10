import type { Dictionary } from "@/lib/i18n";
import { Icon } from "@/components/icons";

type StatsStripProps = {
  stats: Dictionary["stats"];
};

export function StatsStrip({ stats }: StatsStripProps) {
  return (
    <div
      className="
        relative z-20 mx-auto grid max-w-7xl grid-cols-2
        overflow-hidden rounded-2xl
        border border-white/15
        bg-[linear-gradient(105deg,rgba(55,27,104,.96),rgba(28,15,67,.97))]
        shadow-[0_20px_55px_rgba(13,7,38,.28)]
        lg:grid-cols-5
      "
    >
      {stats.map((stat, index) => (
        <article
          key={`${stat.value}-${stat.label}`}
          className={`
            flex min-h-24 items-center gap-3
            border-b border-white/[0.12]
            px-4 py-4

            ${index % 2 === 0 ? "border-e" : ""}

            ${
              index === stats.length - 1
                ? "col-span-2 border-b-0 border-e-0"
                : ""
            }

            lg:col-span-1
            lg:min-h-28
            lg:border-b-0
            lg:border-e
            lg:px-5
            lg:py-5
            lg:last:border-e-0
          `}
        >
          <Icon
            className="size-8 shrink-0 text-amber-200 sm:size-9 lg:size-10"
            name={stat.icon}
          />

          <div className="min-w-0">
            <p className="text-lg font-bold tracking-tight text-white sm:text-xl lg:text-2xl">
              {stat.value}
            </p>

            <p className="mt-0.5 text-xs font-semibold text-white/90 sm:text-sm">
              {stat.label}
            </p>

            <p className="mt-0.5 line-clamp-2 text-[0.7rem] leading-4 text-white/65 sm:text-xs sm:leading-5">
              {stat.note}
            </p>
          </div>
        </article>
      ))}
    </div>
  );
}