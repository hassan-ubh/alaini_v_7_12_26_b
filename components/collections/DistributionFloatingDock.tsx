// // "use client";

// // import { Hash, Percent } from "@phosphor-icons/react";
// // import type { Locale } from "@/lib/i18n";
// // import { useDistributionView } from "./distribution-view-provider";

// // export function DistributionFloatingDock({
// //   locale,
// // }: {
// //   locale: Locale;
// // }) {
// //   const { view, setView } = useDistributionView();

// //   const isArabic = locale === "ar";
// //   const isShare = view === "share";

// //   return (
// //     <div
// //       dir={isArabic ? "rtl" : "ltr"}
// //       className={`fixed bottom-5 z-50 ${
// //         isArabic ? "right-5" : "left-5"
// //       }`}
// //     >
// //       <div
// //         role="group"
// //         aria-label={isArabic ? "طريقة عرض التوزيع" : "Distribution view mode"}
// //         className="relative grid grid-cols-2 items-center rounded-full border border-[#C7A5FF]/25 bg-[#231B30]/90 p-1 shadow-[0_8px_24px_rgba(18,11,29,0.4),0_0_16px_rgba(154,99,238,0.16)] backdrop-blur-xl"
// //       >
// //         {/* Sliding Active Pill */}
// //         <span
// //           aria-hidden="true"
// //           className={`pointer-events-none absolute inset-y-1 w-[calc(50%-4px)] rounded-full bg-gradient-to-r from-[#8547DD] to-[#A674F7] shadow-[0_0_10px_rgba(154,99,238,0.4)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
// //             isArabic
// //               ? `right-1 ${isShare ? "-translate-x-full" : "translate-x-0"}`
// //               : `left-1 ${isShare ? "translate-x-full" : "translate-x-0"}`
// //           }`}
// //         />

// //         <button
// //           type="button"
// //           onClick={() => setView("count")}
// //           aria-pressed={view === "count"}
// //           className={`relative z-10 flex cursor-pointer items-center justify-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors duration-200 ${
// //             view === "count"
// //               ? "text-white"
// //               : "text-[#C7A5FF]/70 hover:text-white"
// //           }`}
// //         >
// //           <Hash size={12} weight="bold" />
// //           {/* <span>{isArabic ? "العدد" : "Count"}</span> */}
// //         </button>

// //         <button
// //           type="button"
// //           onClick={() => setView("share")}
// //           aria-pressed={view === "share"}
// //           className={`relative z-10 flex cursor-pointer items-center justify-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors duration-200 ${
// //             view === "share"
// //               ? "text-white"
// //               : "text-[#C7A5FF]/70 hover:text-white"
// //           }`}
// //         >
// //           <Percent size={12} weight="bold" />
// //           {/* <span>{isArabic ? "النسبة" : "Share"}</span> */}
// //         </button>
// //       </div>
// //     </div>
// //   );
// // }

// "use client";

// import { useEffect, useState } from "react";
// import { Hash, Percent, X, Sparkle } from "@phosphor-icons/react";

// import type { Locale } from "@/lib/i18n";
// import { useDistributionView } from "./distribution-view-provider";

// const STORAGE_KEY = "distribution-dock-intro-seen";

// export function DistributionFloatingDock({
//   locale,
// }: {
//   locale: Locale;
// }) {
//   const { view, setView } = useDistributionView();

//   const isArabic = locale === "ar";
//   const isShare = view === "share";

//   const [showHint, setShowHint] = useState(false);
//   const [mounted, setMounted] = useState(false);

//   useEffect(() => {
//     setMounted(true);

//     try {
//       setShowHint(
//         localStorage.getItem(STORAGE_KEY) !== "true"
//       );
//     } catch {
//       setShowHint(false);
//     }
//   }, []);

//   const dismissHint = () => {
//     setShowHint(false);

//     try {
//       localStorage.setItem(STORAGE_KEY, "true");
//     } catch {
//       // Continue without persistence if storage is unavailable.
//     }
//   };

//   const handleViewChange = (nextView: "count" | "share") => {
//     setView(nextView);
//     dismissHint();
//   };

//   const content = isArabic
//     ? {
//         title: "استكشف توزيع المحتوى",
//         description:
//           "بدّل بين عدد السجلات ونسبتها المئوية لفهم توزيع المحتوى عبر التخصصات.",
//         dismiss: "فهمت",
//         count: "العدد",
//         share: "النسبة",
//       }
//     : {
//         title: "Explore content distribution",
//         description:
//           "Switch between record counts and percentage shares to understand how content is distributed across subjects.",
//         dismiss: "Got it",
//         count: "Count",
//         share: "Share",
//       };

//   if (!mounted) return null;

//   return (
//     <div
//       dir={isArabic ? "rtl" : "ltr"}
//       className={`fixed bottom-5 z-50 ${
//         isArabic ? "right-5" : "left-5"
//       }`}
//     >
//       {/* First-visit introduction */}
//       {showHint && (
//         <div
//           role="status"
//           className={`absolute bottom-[calc(100%+14px)] ${
//             isArabic ? "right-0" : "left-0"
//           } w-[min(310px,calc(100vw-40px))] animate-in fade-in slide-in-from-bottom-2 duration-300`}
//         >
//           <div className="relative rounded-2xl border border-[#C7A5FF]/20 bg-[#231B30]/95 p-4 shadow-[0_12px_40px_rgba(18,11,29,0.35)] backdrop-blur-xl">

//             <div className="flex items-start gap-3">
//               <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#8547DD]/20 text-[#C7A5FF]">
//                 <Sparkle size={18} weight="fill" />
//               </div>

//               <div className="min-w-0 flex-1">
//                 <h3 className="text-sm font-semibold text-white">
//                   {content.title}
//                 </h3>

//                 <p className="mt-1.5 text-xs leading-5 text-[#D5C8E5]/80">
//                   {content.description}
//                 </p>

//                 <button
//                   type="button"
//                   onClick={dismissHint}
//                   className="mt-3 text-xs font-semibold text-[#C7A5FF] transition-colors hover:text-white"
//                 >
//                   {content.dismiss}
//                 </button>
//               </div>

//               <button
//                 type="button"
//                 onClick={dismissHint}
//                 aria-label={isArabic ? "إغلاق" : "Dismiss"}
//                 className="shrink-0 text-[#C7A5FF]/60 transition-colors hover:text-white"
//               >
//                 <X size={15} />
//               </button>
//             </div>

//             {/* Tooltip pointer */}
//             <div
//               className={`absolute -bottom-1.5 ${
//                 isArabic ? "right-7" : "left-7"
//               } h-3 w-3 rotate-45 border-b border-r border-[#C7A5FF]/20 bg-[#231B30]`}
//             />
//           </div>
//         </div>
//       )}

//       {/* Floating toggle */}
//       <div
//         role="group"
//         aria-label={
//           isArabic ? "طريقة عرض التوزيع" : "Distribution view mode"
//         }
//         className="relative grid grid-cols-2 items-center rounded-full border border-[#C7A5FF]/25 bg-[#231B30]/90 p-1 shadow-[0_8px_24px_rgba(18,11,29,0.4),0_0_16px_rgba(154,99,238,0.16)] backdrop-blur-xl"
//       >
//         <span
//           aria-hidden="true"
//           className={`pointer-events-none absolute inset-y-1 w-[calc(50%-4px)] rounded-full bg-gradient-to-r from-[#8547DD] to-[#A674F7] shadow-[0_0_10px_rgba(154,99,238,0.4)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
//             isArabic
//               ? `right-1 ${isShare ? "-translate-x-full" : "translate-x-0"}`
//               : `left-1 ${isShare ? "translate-x-full" : "translate-x-0"}`
//           }`}
//         />

//         <button
//           type="button"
//           onClick={() => handleViewChange("count")}
//           aria-pressed={view === "count"}
//           aria-label={content.count}
//           title={content.count}
//           className={`relative z-10 flex items-center justify-center rounded-full px-3 py-2 transition-colors duration-200 ${
//             view === "count"
//               ? "text-white"
//               : "text-[#C7A5FF]/70 hover:text-white"
//           }`}
//         >
//           <Hash size={15} weight="bold" />
//         </button>

//         <button
//           type="button"
//           onClick={() => handleViewChange("share")}
//           aria-pressed={view === "share"}
//           aria-label={content.share}
//           title={content.share}
//           className={`relative z-10 flex items-center justify-center rounded-full px-3 py-2 transition-colors duration-200 ${
//             view === "share"
//               ? "text-white"
//               : "text-[#C7A5FF]/70 hover:text-white"
//           }`}
//         >
//           <Percent size={15} weight="bold" />
//         </button>
//       </div>
//     </div>
//   );
// }

"use client";

import { useEffect, useState } from "react";
import { Hash, Percent, X, Sparkle } from "@phosphor-icons/react";

import type { Locale } from "@/lib/i18n";
import { useDistributionView } from "./distribution-view-provider";

const STORAGE_KEY = "distribution-dock-intro-seen";

export function DistributionFloatingDock({
  locale,
}: {
  locale: Locale;
}) {
  const { view, setView } = useDistributionView();

  const isArabic = locale === "ar";
  const isShare = view === "share";

  const [showHint, setShowHint] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);

    try {
      setShowHint(localStorage.getItem(STORAGE_KEY) !== "true");
    } catch {
      setShowHint(false);
    }
  }, []);

  const dismissHint = () => {
    setShowHint(false);

    try {
      localStorage.setItem(STORAGE_KEY, "true");
    } catch {
      // Continue without persistence.
    }
  };

  const handleViewChange = (nextView: "count" | "share") => {
    setView(nextView);
    dismissHint();
  };

  const content = isArabic
    ? {
        title: "استكشف توزيع المحتوى",
        description:
          "بدّل بين عدد السجلات ونسبتها المئوية لفهم توزيع المحتوى عبر التخصصات.",
        dismiss: "فهمت",
        count: "العدد",
        share: "النسبة",
        group: "طريقة عرض التوزيع",
        close: "إغلاق",
      }
    : {
        title: "Explore content distribution",
        description:
          "Switch between record counts and percentage shares to understand how content is distributed across subjects.",
        dismiss: "Got it",
        count: "Count",
        share: "Share",
        group: "Distribution view mode",
        close: "Dismiss",
      };

  if (!mounted) return null;

  const controlClass =
    "relative z-10 flex size-8 items-center justify-center rounded-full transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C7A5FF]";

  return (
    <div
      dir={isArabic ? "rtl" : "ltr"}
      className={`fixed bottom-5 z-50 ${
        isArabic ? "right-5" : "left-5"
      }`}
    >
      {showHint && (
        <div
          role="status"
          className={`absolute bottom-[calc(100%+12px)] ${
            isArabic ? "right-0" : "left-0"
          } w-[min(300px,calc(100vw-40px))] animate-in fade-in slide-in-from-bottom-2 duration-300`}
        >
          <div className="relative rounded-2xl border border-[#C7A5FF]/20 bg-[#231B30]/95 p-4 shadow-[0_12px_40px_rgba(18,11,29,0.35)] backdrop-blur-xl">
            <div className="flex items-start gap-3">
              <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-[#8547DD]/20 text-[#C7A5FF]">
                <Sparkle size={18} weight="fill" />
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="text-sm font-semibold text-white">
                  {content.title}
                </h3>

                <p className="mt-1.5 text-xs leading-5 text-[#D5C8E5]/80">
                  {content.description}
                </p>

                <button
                  type="button"
                  onClick={dismissHint}
                  className="mt-3 text-xs font-semibold text-[#C7A5FF] transition-colors hover:text-white"
                >
                  {content.dismiss}
                </button>
              </div>

              <button
                type="button"
                onClick={dismissHint}
                aria-label={content.close}
                className="flex size-6 shrink-0 items-center justify-center rounded-full text-[#C7A5FF]/60 transition-colors hover:bg-white/10 hover:text-white"
              >
                <X size={15} />
              </button>
            </div>

            <span
              aria-hidden="true"
              className={`absolute -bottom-1.5 ${
                isArabic ? "right-7" : "left-7"
              } size-3 rotate-45 border-b border-r border-[#C7A5FF]/20 bg-[#231B30]`}
            />
          </div>
        </div>
      )}

      <div
        role="group"
        aria-label={content.group}
        className="relative grid h-10 grid-cols-2 items-center gap-0.5 rounded-full border border-[#C7A5FF]/25 bg-[#231B30]/90 p-1 shadow-[0_8px_24px_rgba(18,11,29,0.4),0_0_16px_rgba(154,99,238,0.16)] backdrop-blur-xl"
      >
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute inset-y-1 w-8 rounded-full bg-gradient-to-br from-[#8547DD] to-[#A674F7] shadow-[0_0_12px_rgba(154,99,238,0.4)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isArabic
              ? `right-1 ${isShare ? "-translate-x-full" : "translate-x-0"}`
              : `left-1 ${isShare ? "translate-x-full" : "translate-x-0"}`
          }`}
        />

        <button
          type="button"
          onClick={() => handleViewChange("count")}
          aria-pressed={view === "count"}
          aria-label={content.count}
          title={content.count}
          className={`${controlClass} ${
            view === "count"
              ? "text-white"
              : "text-[#C7A5FF]/65 hover:text-white"
          }`}
        >
          <Hash size={16} weight="bold" />
        </button>

        <button
          type="button"
          onClick={() => handleViewChange("share")}
          aria-pressed={view === "share"}
          aria-label={content.share}
          title={content.share}
          className={`${controlClass} ${
            view === "share"
              ? "text-white"
              : "text-[#C7A5FF]/65 hover:text-white"
          }`}
        >
          <Percent size={16} weight="bold" />
        </button>
      </div>
    </div>
  );
}
