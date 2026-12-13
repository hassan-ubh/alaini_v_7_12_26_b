import type { ElementType } from "react";
import { AnimatedMetric } from "@/components/ui/AnimatedMetric";

export function MetricCard({
  icon: Icon,
  value,
  label,
  index,
}: {
  icon: ElementType;
  value: string;
  label: string;
  index: number;
}) {
  return (
    <article className="group relative isolate overflow-hidden rounded-2xl border border-white/10 bg-white/[0.045] p-5 transition duration-300 hover:-translate-y-1 hover:border-violet-300/40 hover:bg-white/[0.075] sm:p-6">
      <div
        aria-hidden="true"
        className="absolute -right-12 -top-12 -z-10 h-36 w-36 rounded-full bg-violet-500/10 blur-3xl transition group-hover:bg-violet-400/20"
      />

      <div className="flex items-center justify-between">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-violet-300/20 bg-violet-300/10 text-violet-200">
          <Icon size={20} weight="light" />
        </span>

        <span className="font-mono text-[10px] tracking-[0.18em] text-white/25">
          0{index + 1}
        </span>
      </div>

      <p className="mt-8 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
        <AnimatedMetric value={value} />
      </p>

      <p className="mt-2 text-xs font-medium tracking-wide text-white/55">
        {label}
      </p>

      <div className="mt-6 h-px bg-white/10">
        <div className="h-px w-1/3 bg-gradient-to-r from-violet-400 to-fuchsia-300 transition-all duration-500 group-hover:w-full" />
      </div>
    </article>
  );
}