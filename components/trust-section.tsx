import type { Dictionary } from "@/lib/i18n";
import { CheckIcon, Icon } from "@/components/icons";
import { MotionReveal } from "./common/motion";

export function TrustSection({ trust }: { trust: Dictionary["trust"] }) {
  return (
    <section className="scroll-mt-24 bg-[#f7f6fb] py-16 sm:py-20" id="compliance">
      <div className="container-shell grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_18px_60px_rgba(36,24,82,.07)] lg:grid-cols-[1fr_0.82fr]">
        <MotionReveal>

        <div className="p-6 sm:p-9 lg:p-11">
          <h2 className="text-3xl font-bold tracking-tight text-[#17113d]">
            {trust.title}
          </h2>
          <ul className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            {trust.items.map((item) => (
              <li className="flex items-start gap-3 text-sm font-medium leading-6 text-slate-700" key={item}>
                <CheckIcon className="mt-0.5 size-5 shrink-0 text-amber-700" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
            </MotionReveal>

        <div className="relative flex items-center border-t border-slate-200 bg-[radial-gradient(circle_at_30%_30%,rgba(139,92,246,.18),transparent_45%),linear-gradient(145deg,#fbfaff,#f0eafd)] p-7 sm:p-10 lg:border-s lg:border-t-0">
          <MotionReveal>

          <div aria-hidden="true" className="absolute end-8 top-8 size-28 rounded-full bg-amber-400/10 blur-2xl" />
          <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center lg:flex-col lg:items-start xl:flex-row xl:items-center">
            <div className="flex size-24 shrink-0 items-center justify-center rounded-[2rem] bg-[linear-gradient(145deg,#6d28d9,#3b147e)] text-white shadow-[0_18px_45px_rgba(16,45,64,.28)]">
              <Icon className="size-12" name="shield" />
            </div>
            <div>
              <h3 className="text-balance text-2xl font-bold text-[#17113d]">
                {trust.cardTitle}
              </h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                {trust.cardDescription}
              </p>
            </div>
          </div>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}
