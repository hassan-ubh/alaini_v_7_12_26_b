
// "use client";

// import { useMemo } from "react";
// import type { Locale } from "@/lib/i18n";
// import { useDistributionView } from "./distribution-view-provider";

// export default function DistributionList({
//   items,
//   locale,
//   totalCount,
//   dark = false,
// }: {
//   items: [string, number][];
//   locale: Locale;
//   totalCount: number;
//   dark?: boolean;
// }) {
//   const isArabic = locale === "ar";
//   const { view } = useDistributionView();

//   const noData = isArabic
//     ? "لا توجد بيانات متاحة"
//     : "No data available";

//   const sortedItems = useMemo(
//     () => [...items].sort((a, b) => b[1] - a[1]),
//     [items]
//   );

//   if (!items.length) {
//     return (
//       <p className="text-sm text-gray-500">{noData}</p>
//     );
//   }

//   const maxValue = Math.max(...sortedItems.map((item) => item[1]));

//   return (
//     <div className="space-y-5">
//       {sortedItems.map(([name, value], index) => {
//         const percentage =
//           totalCount > 0 ? (value / totalCount) * 100 : 0;

//         const displayValue =
//           view === "share"
//             ? `${percentage.toFixed(1)}%`
//             : value.toLocaleString(isArabic ? "ar" : "en");

//         const barWidth =
//           view === "share"
//             ? percentage
//             : maxValue > 0
//               ? (value / maxValue) * 100
//               : 0;

//         return (
//           <div key={name} className="group space-y-2.5">
//             <div className="flex items-center justify-between gap-4">
//               <div className="flex min-w-0 items-center gap-2.5">
//                 <span
//                   className={`flex size-6 shrink-0 items-center justify-center rounded-lg text-[10px] font-bold ${
//                     dark
//                       ? "bg-white/10 text-white/60"
//                       : "bg-[#F0EAF9] text-[#8B55DC]"
//                   }`}
//                 >
//                   {index + 1}
//                 </span>

//                 <span
//                   className={`truncate text-sm font-medium transition-colors ${
//                     dark
//                       ? "text-white/80 group-hover:text-white"
//                       : "text-[#62596E] group-hover:text-[#2B1D3B]"
//                   }`}
//                 >
//                   {name}
//                 </span>
//               </div>

//               <span
//                 className={`shrink-0 text-sm font-semibold tabular-nums ${
//                   dark ? "text-white" : "text-[#2B1D3B]"
//                 }`}
//               >
//                 {displayValue}
//               </span>
//             </div>

//             <div
//               className={`h-2 overflow-hidden rounded-full ${
//                 dark ? "bg-white/10" : "bg-[#EEE9F5]"
//               }`}
//             >
//               <div
//                 className="h-full rounded-full bg-gradient-to-r from-[#8547DD] to-[#B58AF5] transition-[width] duration-700 ease-out"
//                 style={{
//                   width: `${Math.min(100, Math.max(0, barWidth))}%`,
//                 }}
//               />
//             </div>
//           </div>
//         );
//       })}
//     </div>
//   );
// }
// "use client";

// import { useEffect, useMemo, useRef, useState } from "react";
// import type { Locale } from "@/lib/i18n";
// import { useDistributionView } from "./distribution-view-provider";

// interface DistributionListProps {
//   items: [string, number][];
//   locale: Locale;
//   totalCount: number;
//   dark?: boolean;
// }

// export default function DistributionList({
//   items,
//   locale,
//   totalCount,
//   dark = false,
// }: DistributionListProps) {
//   const isArabic = locale === "ar";
//   const { view } = useDistributionView();
//   const containerRef = useRef<HTMLDivElement>(null);
//   const [isVisible, setIsVisible] = useState(false);

//   const noData = isArabic ? "لا توجد بيانات متاحة" : "No data available";

//   const sortedItems = useMemo(
//     () => [...items].sort((a, b) => b[1] - a[1]),
//     [items]
//   );

//   // Trigger initial fill animation when scrolled into view
//   useEffect(() => {
//     const observer = new IntersectionObserver(
//       ([entry]) => {
//         if (entry.isIntersecting) {
//           setIsVisible(true);
//           observer.disconnect();
//         }
//       },
//       { threshold: 0.1 }
//     );

//     if (containerRef.current) {
//       observer.observe(containerRef.current);
//     }

//     return () => observer.disconnect();
//   }, [items]);

//   if (!items.length) {
//     return (
//       <div
//         className={`flex h-32 items-center justify-center rounded-xl border border-dashed text-sm ${
//           dark
//             ? "border-white/10 text-white/40"
//             : "border-[#E5DFF0] text-[#8E859B]"
//         }`}
//       >
//         {noData}
//       </div>
//     );
//   }

//   const maxValue = Math.max(...sortedItems.map((item) => item[1]));

//   return (
//     <div
//       ref={containerRef}
//       dir={isArabic ? "rtl" : "ltr"}
//       className="space-y-2.5"
//     >
//       {sortedItems.map(([name, value], index) => {
//         const percentage = totalCount > 0 ? (value / totalCount) * 100 : 0;
//         const barWidth =
//           view === "share"
//             ? percentage
//             : maxValue > 0
//             ? (value / maxValue) * 100
//             : 0;

//         const displayValue =
//           view === "share"
//             ? `${percentage.toFixed(1)}%`
//             : value.toLocaleString(isArabic ? "ar" : "en");

//         const isTopRank = index === 0;

//         return (
//           <div
//             key={name}
//             className={`group relative rounded-xl p-2.5 transition-colors duration-200 ${
//               dark ? "hover:bg-white/[0.04]" : "hover:bg-[#F8F5FC]"
//             }`}
//           >
//             {/* Header Row */}
//             <div className="mb-2 flex items-center justify-between gap-4">
//               <div className="flex min-w-0 items-center gap-3">
//                 {/* Rank Badge */}
//                 <span
//                   className={`flex size-6 shrink-0 items-center justify-center rounded-lg text-xs font-bold transition-transform duration-300 group-hover:scale-105 ${
//                     isTopRank
//                       ? dark
//                         ? "bg-gradient-to-br from-[#9D65F5] to-[#7434D4] text-white shadow-sm shadow-[#8547DD]/40"
//                         : "bg-gradient-to-br from-[#8547DD] to-[#6B2CF5] text-white shadow-sm shadow-[#8547DD]/30"
//                       : dark
//                       ? "bg-white/10 text-white/60"
//                       : "bg-[#EFE9F8] text-[#7D49CC]"
//                   }`}
//                 >
//                   {index + 1}
//                 </span>

//                 {/* Label */}
//                 <span
//                   className={`truncate text-sm font-medium transition-colors ${
//                     dark
//                       ? "text-white/85 group-hover:text-white"
//                       : "text-[#4A4158] group-hover:text-[#1F122E]"
//                   }`}
//                 >
//                   {name}
//                 </span>
//               </div>

//               {/* Active Metric Only */}
//               <span
//                 className={`shrink-0 text-sm font-bold tabular-nums transition-all duration-200 ${
//                   dark ? "text-white" : "text-[#2B1D3B]"
//                 }`}
//               >
//                 {displayValue}
//               </span>
//             </div>

//             {/* Progress Track */}
//             <div
//               className={`relative h-2.5 w-full overflow-hidden rounded-full ${
//                 dark ? "bg-white/10" : "bg-[#ECE6F5]"
//               }`}
//             >
//               {/* Animated Filling Bar */}
//               <div
//                 className={`h-full rounded-full transition-[width] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
//                   isArabic
//                     ? "bg-gradient-to-l from-[#7E3AF2] via-[#9B63F8] to-[#C4A1FF]"
//                     : "bg-gradient-to-r from-[#7E3AF2] via-[#9B63F8] to-[#C4A1FF]"
//                 } ${
//                   isTopRank ? "shadow-[0_0_12px_rgba(133,71,221,0.45)]" : ""
//                 }`}
//                 style={{
//                   width: isVisible
//                     ? `${Math.min(100, Math.max(0, barWidth))}%`
//                     : "0%",
//                   transitionDelay: `${Math.min(index * 45, 450)}ms`,
//                 }}
//               />
//             </div>
//           </div>
//         );
//       })}
//     </div>
//   );
// }

"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { useDistributionView } from "./distribution-view-provider";
import { AnimatedMetric } from "../ui/AnimatedMetric";

interface DistributionListProps {
  items: [string, number][];
  locale: Locale;
  totalCount: number;
  dark?: boolean;
}

export default function DistributionList({
  items,
  locale,
  totalCount,
  dark = false,
}: DistributionListProps) {
  const isArabic = locale === "ar";
  const { view } = useDistributionView();

  const containerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  const noData = isArabic ? "لا توجد بيانات متاحة" : "No data available";

  // Sort items by descending value.
  const sortedItems = useMemo(
    () => [...items].sort((a, b) => b[1] - a[1]),
    [items]
  );

  // Find the largest value for relative bar scaling.
  const maxValue = useMemo(
    () => Math.max(0, ...sortedItems.map(([, value]) => Math.max(0, Number(value) || 0))),
    [sortedItems]
  );

  // Ensure the catalogue denominator is a valid positive number.
  const safeTotalCount = Math.max(0, Number(totalCount) || 0);

  // Trigger the initial animation when the component enters the viewport.
  useEffect(() => {
    const element = containerRef.current;

    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  if (!sortedItems.length) {
    return (
      <div
        className={`flex h-32 items-center justify-center rounded-xl border border-dashed text-sm ${
          dark
            ? "border-white/10 text-white/40"
            : "border-[#E5DFF0] text-[#8E859B]"
        }`}
      >
        {noData}
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      dir={isArabic ? "rtl" : "ltr"}
      className="space-y-2.5"
    >
      {sortedItems.map(([name, value], index) => {
        // Prevent negative or invalid values from affecting calculations.
        const safeValue = Math.max(0, Number(value) || 0);

        // Percentage of the entire catalogue.
        const percentage =
          safeTotalCount > 0
            ? (safeValue / safeTotalCount) * 100
            : 0;

        // Share view uses catalogue percentage.
        // Count view uses relative bar width.
        const barWidth =
          view === "share"
            ? percentage
            : maxValue > 0
              ? (safeValue / maxValue) * 100
              : 0;

        const displayValue =
          view === "share"
            ? `${percentage.toFixed(2)}%`
            : safeValue.toLocaleString(isArabic ? "ar" : "en");

        const isTopRank = index === 0;

        return (
          <div
            key={name}
            className={`group relative rounded-xl p-2.5 transition-colors duration-200 ${
              dark ? "hover:bg-white/[0.04]" : "hover:bg-[#F8F5FC]"
            }`}
          >
            {/* Header Row */}
            <div className="mb-2 flex items-center justify-between gap-4">
              <div className="flex min-w-0 items-center gap-3">
                {/* Rank Badge */}
                <span
                  className={`flex size-6 shrink-0 items-center justify-center rounded-lg text-xs font-bold transition-transform duration-300 group-hover:scale-105 ${
                    isTopRank
                      ? dark
                        ? "bg-gradient-to-br from-[#9D65F5] to-[#7434D4] text-white shadow-sm shadow-[#8547DD]/40"
                        : "bg-gradient-to-br from-[#8547DD] to-[#6B2CF5] text-white shadow-sm shadow-[#8547DD]/30"
                      : dark
                        ? "bg-white/10 text-white/60"
                        : "bg-[#EFE9F8] text-[#7D49CC]"
                  }`}
                >
                  {index + 1}
                </span>

                {/* Label */}
                <span
                  className={`truncate text-sm font-medium transition-colors ${
                    dark
                      ? "text-white/85 group-hover:text-white"
                      : "text-[#4A4158] group-hover:text-[#1F122E]"
                  }`}
                >
                  {name}
                </span>
              </div>

              {/* Active Metric */}
              <span
                className={`shrink-0 text-sm font-bold tabular-nums transition-all duration-200 ${
                  dark ? "text-white" : "text-[#2B1D3B]"
                }`}
              >
                <AnimatedMetric value={displayValue} locale={locale} />
                
              </span>
            </div>

            {/* Progress Track */}
            <div
              className={`relative h-2.5 w-full overflow-hidden rounded-full ${
                dark ? "bg-white/10" : "bg-[#ECE6F5]"
              }`}
            >
              {/* Animated Filling Bar */}
              <div
                className={`h-full rounded-full transition-[width] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isArabic
                    ? "bg-gradient-to-l from-[#7E3AF2] via-[#9B63F8] to-[#C4A1FF]"
                    : "bg-gradient-to-r from-[#7E3AF2] via-[#9B63F8] to-[#C4A1FF]"
                } ${
                  isTopRank
                    ? "shadow-[0_0_12px_rgba(133,71,221,0.45)]"
                    : ""
                }`}
                style={{
                  width: isVisible
                    ? `${Math.min(100, Math.max(0, barWidth))}%`
                    : "0%",
                  transitionDelay: `${Math.min(index * 45, 450)}ms`,
                }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
