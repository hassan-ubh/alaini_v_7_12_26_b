// // // // "use client";

// // // // import { Hash, Percent } from "@phosphor-icons/react";
// // // // import type { Locale } from "@/lib/i18n";
// // // // import { useDistributionView } from "./distribution-view-provider";

// // // // export function DistributionFloatingDock({
// // // //   locale,
// // // // }: {
// // // //   locale: Locale;
// // // // }) {
// // // //   const { view, setView } = useDistributionView();

// // // //   const isArabic = locale === "ar";
// // // //   const isShare = view === "share";

// // // //   return (
// // // //     <div
// // // //       dir={isArabic ? "rtl" : "ltr"}
// // // //       className={`fixed bottom-5 z-50 ${
// // // //         isArabic ? "right-5" : "left-5"
// // // //       }`}
// // // //     >
// // // //       <div
// // // //         role="group"
// // // //         aria-label={isArabic ? "طريقة عرض التوزيع" : "Distribution view mode"}
// // // //         className="relative grid grid-cols-2 items-center rounded-full border border-[#C7A5FF]/25 bg-[#231B30]/90 p-1 shadow-[0_8px_24px_rgba(18,11,29,0.4),0_0_16px_rgba(154,99,238,0.16)] backdrop-blur-xl"
// // // //       >
// // // //         {/* Sliding Active Pill */}
// // // //         <span
// // // //           aria-hidden="true"
// // // //           className={`pointer-events-none absolute inset-y-1 w-[calc(50%-4px)] rounded-full bg-gradient-to-r from-[#8547DD] to-[#A674F7] shadow-[0_0_10px_rgba(154,99,238,0.4)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
// // // //             isArabic
// // // //               ? `right-1 ${isShare ? "-translate-x-full" : "translate-x-0"}`
// // // //               : `left-1 ${isShare ? "translate-x-full" : "translate-x-0"}`
// // // //           }`}
// // // //         />

// // // //         <button
// // // //           type="button"
// // // //           onClick={() => setView("count")}
// // // //           aria-pressed={view === "count"}
// // // //           className={`relative z-10 flex cursor-pointer items-center justify-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors duration-200 ${
// // // //             view === "count"
// // // //               ? "text-white"
// // // //               : "text-[#C7A5FF]/70 hover:text-white"
// // // //           }`}
// // // //         >
// // // //           <Hash size={12} weight="bold" />
// // // //           {/* <span>{isArabic ? "العدد" : "Count"}</span> */}
// // // //         </button>

// // // //         <button
// // // //           type="button"
// // // //           onClick={() => setView("share")}
// // // //           aria-pressed={view === "share"}
// // // //           className={`relative z-10 flex cursor-pointer items-center justify-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors duration-200 ${
// // // //             view === "share"
// // // //               ? "text-white"
// // // //               : "text-[#C7A5FF]/70 hover:text-white"
// // // //           }`}
// // // //         >
// // // //           <Percent size={12} weight="bold" />
// // // //           {/* <span>{isArabic ? "النسبة" : "Share"}</span> */}
// // // //         </button>
// // // //       </div>
// // // //     </div>
// // // //   );
// // // // }

// // // "use client";

// // // import { useEffect, useState } from "react";
// // // import { Hash, Percent, X, Sparkle } from "@phosphor-icons/react";

// // // import type { Locale } from "@/lib/i18n";
// // // import { useDistributionView } from "./distribution-view-provider";

// // // const STORAGE_KEY = "distribution-dock-intro-seen";

// // // export function DistributionFloatingDock({
// // //   locale,
// // // }: {
// // //   locale: Locale;
// // // }) {
// // //   const { view, setView } = useDistributionView();

// // //   const isArabic = locale === "ar";
// // //   const isShare = view === "share";

// // //   const [showHint, setShowHint] = useState(false);
// // //   const [mounted, setMounted] = useState(false);

// // //   useEffect(() => {
// // //     setMounted(true);

// // //     try {
// // //       setShowHint(
// // //         localStorage.getItem(STORAGE_KEY) !== "true"
// // //       );
// // //     } catch {
// // //       setShowHint(false);
// // //     }
// // //   }, []);

// // //   const dismissHint = () => {
// // //     setShowHint(false);

// // //     try {
// // //       localStorage.setItem(STORAGE_KEY, "true");
// // //     } catch {
// // //       // Continue without persistence if storage is unavailable.
// // //     }
// // //   };

// // //   const handleViewChange = (nextView: "count" | "share") => {
// // //     setView(nextView);
// // //     dismissHint();
// // //   };

// // //   const content = isArabic
// // //     ? {
// // //         title: "استكشف توزيع المحتوى",
// // //         description:
// // //           "بدّل بين عدد السجلات ونسبتها المئوية لفهم توزيع المحتوى عبر التخصصات.",
// // //         dismiss: "فهمت",
// // //         count: "العدد",
// // //         share: "النسبة",
// // //       }
// // //     : {
// // //         title: "Explore content distribution",
// // //         description:
// // //           "Switch between record counts and percentage shares to understand how content is distributed across subjects.",
// // //         dismiss: "Got it",
// // //         count: "Count",
// // //         share: "Share",
// // //       };

// // //   if (!mounted) return null;

// // //   return (
// // //     <div
// // //       dir={isArabic ? "rtl" : "ltr"}
// // //       className={`fixed bottom-5 z-50 ${
// // //         isArabic ? "right-5" : "left-5"
// // //       }`}
// // //     >
// // //       {/* First-visit introduction */}
// // //       {showHint && (
// // //         <div
// // //           role="status"
// // //           className={`absolute bottom-[calc(100%+14px)] ${
// // //             isArabic ? "right-0" : "left-0"
// // //           } w-[min(310px,calc(100vw-40px))] animate-in fade-in slide-in-from-bottom-2 duration-300`}
// // //         >
// // //           <div className="relative rounded-2xl border border-[#C7A5FF]/20 bg-[#231B30]/95 p-4 shadow-[0_12px_40px_rgba(18,11,29,0.35)] backdrop-blur-xl">

// // //             <div className="flex items-start gap-3">
// // //               <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#8547DD]/20 text-[#C7A5FF]">
// // //                 <Sparkle size={18} weight="fill" />
// // //               </div>

// // //               <div className="min-w-0 flex-1">
// // //                 <h3 className="text-sm font-semibold text-white">
// // //                   {content.title}
// // //                 </h3>

// // //                 <p className="mt-1.5 text-xs leading-5 text-[#D5C8E5]/80">
// // //                   {content.description}
// // //                 </p>

// // //                 <button
// // //                   type="button"
// // //                   onClick={dismissHint}
// // //                   className="mt-3 text-xs font-semibold text-[#C7A5FF] transition-colors hover:text-white"
// // //                 >
// // //                   {content.dismiss}
// // //                 </button>
// // //               </div>

// // //               <button
// // //                 type="button"
// // //                 onClick={dismissHint}
// // //                 aria-label={isArabic ? "إغلاق" : "Dismiss"}
// // //                 className="shrink-0 text-[#C7A5FF]/60 transition-colors hover:text-white"
// // //               >
// // //                 <X size={15} />
// // //               </button>
// // //             </div>

// // //             {/* Tooltip pointer */}
// // //             <div
// // //               className={`absolute -bottom-1.5 ${
// // //                 isArabic ? "right-7" : "left-7"
// // //               } h-3 w-3 rotate-45 border-b border-r border-[#C7A5FF]/20 bg-[#231B30]`}
// // //             />
// // //           </div>
// // //         </div>
// // //       )}

// // //       {/* Floating toggle */}
// // //       <div
// // //         role="group"
// // //         aria-label={
// // //           isArabic ? "طريقة عرض التوزيع" : "Distribution view mode"
// // //         }
// // //         className="relative grid grid-cols-2 items-center rounded-full border border-[#C7A5FF]/25 bg-[#231B30]/90 p-1 shadow-[0_8px_24px_rgba(18,11,29,0.4),0_0_16px_rgba(154,99,238,0.16)] backdrop-blur-xl"
// // //       >
// // //         <span
// // //           aria-hidden="true"
// // //           className={`pointer-events-none absolute inset-y-1 w-[calc(50%-4px)] rounded-full bg-gradient-to-r from-[#8547DD] to-[#A674F7] shadow-[0_0_10px_rgba(154,99,238,0.4)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
// // //             isArabic
// // //               ? `right-1 ${isShare ? "-translate-x-full" : "translate-x-0"}`
// // //               : `left-1 ${isShare ? "translate-x-full" : "translate-x-0"}`
// // //           }`}
// // //         />

// // //         <button
// // //           type="button"
// // //           onClick={() => handleViewChange("count")}
// // //           aria-pressed={view === "count"}
// // //           aria-label={content.count}
// // //           title={content.count}
// // //           className={`relative z-10 flex items-center justify-center rounded-full px-3 py-2 transition-colors duration-200 ${
// // //             view === "count"
// // //               ? "text-white"
// // //               : "text-[#C7A5FF]/70 hover:text-white"
// // //           }`}
// // //         >
// // //           <Hash size={15} weight="bold" />
// // //         </button>

// // //         <button
// // //           type="button"
// // //           onClick={() => handleViewChange("share")}
// // //           aria-pressed={view === "share"}
// // //           aria-label={content.share}
// // //           title={content.share}
// // //           className={`relative z-10 flex items-center justify-center rounded-full px-3 py-2 transition-colors duration-200 ${
// // //             view === "share"
// // //               ? "text-white"
// // //               : "text-[#C7A5FF]/70 hover:text-white"
// // //           }`}
// // //         >
// // //           <Percent size={15} weight="bold" />
// // //         </button>
// // //       </div>
// // //     </div>
// // //   );
// // // }

// // "use client";

// // import { useEffect, useRef, useState } from "react";
// // import { Hash, Percent } from "@phosphor-icons/react";
// // import { motion, useReducedMotion } from "motion/react";

// // import type { Locale } from "@/lib/i18n";
// // import { useDistributionView } from "./distribution-view-provider";

// // function DistributionControls({
// //   locale,
// // }: {
// //   locale: Locale;
// // }) {
// //   const { view, setView } = useDistributionView();

// //   const isArabic = locale === "ar";

// //   const content = isArabic
// //     ? {
// //         count: "العدد",
// //         share: "النسبة",
// //         label: "طريقة عرض التوزيع",
// //       }
// //     : {
// //         count: "Count",
// //         share: "Share",
// //         label: "Distribution view",
// //       };

// //   return (
// //     <div
// //       dir={isArabic ? "rtl" : "ltr"}
// //       role="group"
// //       aria-label={content.label}
// //       className="inline-flex items-center gap-1 rounded-full border border-[#E8E3ED] bg-white p-1 shadow-[0_3px_14px_rgba(33,24,49,0.08)]"
// //     >
// //       <button
// //         type="button"
// //         onClick={() => setView("count")}
// //         aria-pressed={view === "count"}
// //         className={`flex h-9 items-center gap-2 rounded-full px-3.5 text-xs font-semibold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8547DD] ${
// //           view === "count"
// //             ? "bg-[#2B1D3B] text-white"
// //             : "text-[#625B6B] hover:bg-[#F5F2F8]"
// //         }`}
// //       >
// //         <Hash size={15} weight="bold" />
// //         {/* {content.count} */}
// //       </button>

// //       <button
// //         type="button"
// //         onClick={() => setView("share")}
// //         aria-pressed={view === "share"}
// //         className={`flex h-9 items-center gap-2 rounded-full px-3.5 text-xs font-semibold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8547DD] ${
// //           view === "share"
// //             ? "bg-[#2B1D3B] text-white"
// //             : "text-[#625B6B] hover:bg-[#F5F2F8]"
// //         }`}
// //       >
// //         <Percent size={15} weight="bold" />
// //         {/* {content.share} */}
// //       </button>
// //     </div>
// //   );
// // }

// // export function DistributionFloatingDock({
// //   locale,
// // }: {
// //   locale: Locale;
// // }) {
// //   const dockRef = useRef<HTMLDivElement>(null);

// //   const [isFloating, setIsFloating] = useState(false);
// //   const prefersReducedMotion = useReducedMotion();

// //   useEffect(() => {
// //     const updatePosition = () => {
// //       const dock = dockRef.current;
// //       if (!dock) return;

// //       const rect = dock.getBoundingClientRect();

// //       setIsFloating(rect.bottom <= 0);
// //     };

// //     updatePosition();

// //     window.addEventListener("scroll", updatePosition, {
// //       passive: true,
// //     });

// //     window.addEventListener("resize", updatePosition);

// //     return () => {
// //       window.removeEventListener("scroll", updatePosition);
// //       window.removeEventListener("resize", updatePosition);
// //     };
// //   }, []);

// //   return (
// //     <>
// //       {/* Original position beside section heading */}
// //       <div
// //         ref={dockRef}
// //         className="shrink-0"
// //         style={{
// //           visibility: isFloating ? "hidden" : "visible",
// //         }}
// //         aria-hidden={isFloating}
// //       >
// //         <DistributionControls locale={locale} />
// //       </div>

// //       {/* Floating version after scrolling */}
// //       {isFloating && (
// //         <motion.div
// //           key="floating-dock"
// //           dir={locale === "ar" ? "rtl" : "ltr"}
// //           initial={
// //             prefersReducedMotion
// //               ? false
// //               : { opacity: 0, y: 12 }
// //           }
// //           animate={{ opacity: 1, y: 0 }}
// //           transition={{ duration: 0.2, ease: "easeOut" }}
// //           className={`fixed bottom-[4.5rem] z-40 ${
// //             locale === "ar" ? "left-5" : "right-5"
// //           }`}
// //         >
// //           <DistributionControls locale={locale} />
// //         </motion.div>
// //       )}
// //     </>
// //   );
// // }

// "use client";

// import { useEffect, useRef, useState } from "react";
// import { ChartBar, Hash, Percent } from "@phosphor-icons/react";
// import { AnimatePresence, motion, useReducedMotion } from "motion/react";

// import type { Locale } from "@/lib/i18n";
// import { useDistributionView } from "./distribution-view-provider";

// function DistributionControls({
//   locale,
//   onSelect,
// }: {
//   locale: Locale;
//   onSelect?: () => void;
// }) {
//   const { view, setView } = useDistributionView();
//   const isArabic = locale === "ar";

//   const options = [
//     {
//       value: "count" as const,
//       label: isArabic ? "العدد" : "Count",
//       Icon: Hash,
//     },
//     {
//       value: "share" as const,
//       label: isArabic ? "النسبة" : "Share",
//       Icon: Percent,
//     },
//   ];

//   return (
//     <div
//       dir={isArabic ? "rtl" : "ltr"}
//       role="group"
//       aria-label={isArabic ? "طريقة عرض التوزيع" : "Distribution view"}
//       className="inline-flex items-center gap-1 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] p-1 shadow-[var(--shadow-soft)]"
//     >
//       {options.map(({ value, label, Icon }) => {
//         const selected = view === value;

//         return (
//           <button
//             key={value}
//             type="button"
//             aria-pressed={selected}
//             onClick={() => {
//               setView(value);
//               onSelect?.();
//             }}
//             className={[
//               "inline-flex h-8 items-center gap-1.5 rounded-full px-3",
//               "text-xs font-semibold transition-colors duration-200",
//               "focus-visible:outline-2 focus-visible:outline-offset-2",
//               "focus-visible:outline-[var(--color-focus)]",
//               selected
//                 ? "bg-[var(--color-plum)] text-white"
//                 : "text-[var(--color-text-muted)] hover:bg-[var(--color-primary-soft)] hover:text-[var(--color-primary)]",
//             ].join(" ")}
//           >
//             <Icon size={14} weight="bold" />
//             <span>{label}</span>
//           </button>
//         );
//       })}
//     </div>
//   );
// }

// export function DistributionFloatingDock({ locale }: { locale: Locale }) {
//   const dockRef = useRef<HTMLDivElement>(null);
//   const floatingRef = useRef<HTMLDivElement>(null);

//   const [isFloating, setIsFloating] = useState(false);
//   const [isExpanded, setIsExpanded] = useState(false);
//   const { view, setView } = useDistributionView();
//   const prefersReducedMotion = useReducedMotion();

//   useEffect(() => {
//     let frameId = 0;

//     const updatePosition = () => {
//       cancelAnimationFrame(frameId);

//       frameId = requestAnimationFrame(() => {
//         const dock = dockRef.current;
//         if (!dock) return;

//         const rect = dock.getBoundingClientRect();
//         setIsFloating(rect.bottom <= 0);
//       });
//     };

//     updatePosition();

//     window.addEventListener("scroll", updatePosition, {
//       passive: true,
//     });

//     window.addEventListener("resize", updatePosition);

//     return () => {
//       cancelAnimationFrame(frameId);
//       window.removeEventListener("scroll", updatePosition);
//       window.removeEventListener("resize", updatePosition);
//     };
//   }, []);

//   // Close the floating menu when clicking outside or pressing Escape.
//   useEffect(() => {
//     if (!isExpanded) return;

//     const handlePointerDown = (event: PointerEvent) => {
//       if (
//         floatingRef.current &&
//         !floatingRef.current.contains(event.target as Node)
//       ) {
//         setIsExpanded(false);
//       }
//     };

//     const handleKeyDown = (event: KeyboardEvent) => {
//       if (event.key === "Escape") {
//         setIsExpanded(false);
//       }
//     };

//     document.addEventListener("pointerdown", handlePointerDown);
//     document.addEventListener("keydown", handleKeyDown);

//     return () => {
//       document.removeEventListener("pointerdown", handlePointerDown);
//       document.removeEventListener("keydown", handleKeyDown);
//     };
//   }, [isExpanded]);

//   // Close the popover when returning to its original position.
//   useEffect(() => {
//     if (!isFloating) {
//       setIsExpanded(false);
//     }
//   }, [isFloating]);

//   const isArabic = locale === "ar";

//   return (
//     <>
//       {/* Original inline control */}
//       <div
//         ref={dockRef}
//         className="shrink-0"
//         style={{
//           visibility: isFloating ? "hidden" : "visible",
//         }}
//         aria-hidden={isFloating}
//       >
//         <DistributionControls locale={locale} />
//       </div>

//       {/* Compact floating button */}
//       <AnimatePresence>
//         {isFloating && (
//           <motion.div
//             ref={floatingRef}
//             key="distribution-floating-dock"
//             dir={isArabic ? "rtl" : "ltr"}
//             initial={
//               prefersReducedMotion ? false : { opacity: 0, y: 8, scale: 0.95 }
//             }
//             animate={{ opacity: 1, y: 0, scale: 1 }}
//             exit={{ opacity: 0, y: 8, scale: 0.95 }}
//             transition={{
//               duration: prefersReducedMotion ? 0 : 0.18,
//               ease: "easeOut",
//             }}
//             className={[
//               "fixed z-40",
//               "bottom-[calc(5.5rem+env(safe-area-inset-bottom))]",
//               isArabic ? "left-4 sm:left-6" : "right-4 sm:right-6",
//             ].join(" ")}
//           >
//             {/* Expandable options */}
//             <AnimatePresence>
//               {isExpanded && (
//                 <motion.div
//                   key="distribution-options"
//                   initial={
//                     prefersReducedMotion
//                       ? false
//                       : { opacity: 0, y: 6, scale: 0.96 }
//                   }
//                   animate={{ opacity: 1, y: 0, scale: 1 }}
//                   exit={{ opacity: 0, y: 6, scale: 0.96 }}
//                   transition={{
//                     duration: prefersReducedMotion ? 0 : 0.16,
//                   }}
//                   className="absolute bottom-full end-0 mb-2"
//                 >
//                   <DistributionControls
//                     locale={locale}
//                     onSelect={() => setIsExpanded(false)}
//                   />
//                 </motion.div>
//               )}
//             </AnimatePresence>

//             {/* Main floating trigger */}
//             <button
//               type="button"
//               onClick={() => setView(view === "count" ? "share" : "count")}
//               aria-label={
//                 locale === "ar"
//                   ? view === "count"
//                     ? "التبديل إلى النسبة"
//                     : "التبديل إلى العدد"
//                   : view === "count"
//                     ? "Switch to share view"
//                     : "Switch to count view"
//               }
//               title={
//                 locale === "ar"
//                   ? view === "count"
//                     ? "النسبة"
//                     : "العدد"
//                   : view === "count"
//                     ? "Switch to Share"
//                     : "Switch to Count"
//               }
//               className={[
//                 "group flex size-9 items-center justify-center",
//                 "rounded-full border border-[#E8E3ED]",
//                 "bg-white text-[#51445F]",
//                 "shadow-[0_3px_12px_rgba(33,24,49,0.12)]",
//                 "transition-colors duration-200",
//                 "hover:bg-[#F5F0FE] hover:text-[#8547DD]",
//                 "focus-visible:outline-2 focus-visible:outline-offset-2",
//                 "focus-visible:outline-[#8547DD]",
//                 "motion-reduce:transition-none",
//               ].join(" ")}
//             >
//               {view === "count" ? (
//                 <Hash
//                   size={16}
//                   weight="bold"
//                   className="transition-transform duration-200 group-hover:scale-110"
//                 />
//               ) : (
//                 <Percent
//                   size={16}
//                   weight="bold"
//                   className="transition-transform duration-200 group-hover:scale-110"
//                 />
//               )}
//             </button>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </>
//   );
// }

"use client";

import { useEffect, useRef, useState } from "react";
import { Hash, Percent } from "@phosphor-icons/react";
import { motion, useReducedMotion,AnimatePresence } from "motion/react";

import type { Locale } from "@/lib/i18n";
import { useDistributionView } from "./distribution-view-provider";

function DistributionControls({
  locale,
}: {
  locale: Locale;
}) {
  const { view, setView } = useDistributionView();
  const isArabic = locale === "ar";

  const options = [
    {
      value: "count" as const,
      label: isArabic ? "العدد" : "Count",
      Icon: Hash,
    },
    {
      value: "share" as const,
      label: isArabic ? "النسبة" : "Share",
      Icon: Percent,
    },
  ];

  return (
    <div
      dir={isArabic ? "rtl" : "ltr"}
      role="group"
      aria-label={isArabic ? "طريقة عرض التوزيع" : "Distribution view"}
      className="inline-flex items-center gap-1 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] p-1 shadow-[var(--shadow-soft)]"
    >
      {options.map(({ value, label, Icon }) => {
        const selected = view === value;

        return (
          <button
            key={value}
            type="button"
            aria-pressed={selected}
            onClick={() => setView(value)}
            className={[
              "inline-flex h-8 items-center gap-1.5 rounded-full px-3",
              "text-xs font-semibold transition-colors duration-200",
              "focus-visible:outline-2 focus-visible:outline-offset-2",
              "focus-visible:outline-[var(--color-focus)]",
              selected
                ? "bg-[var(--color-plum)] text-white"
                : "text-[var(--color-text-muted)] hover:bg-[var(--color-primary-soft)] hover:text-[var(--color-primary)]",
            ].join(" ")}
          >
            <Icon size={14} weight="bold" />
            <span>{label}</span>
          </button>
        );
      })}
    </div>
  );
}

export function DistributionFloatingDock({
  locale,
}: {
  locale: Locale;
}) {
  const dockRef = useRef<HTMLDivElement>(null);

  const [isFloating, setIsFloating] = useState(false);

  const { view, setView } = useDistributionView();
  const prefersReducedMotion = useReducedMotion();

  const isArabic = locale === "ar";

  useEffect(() => {
    let frameId = 0;

    const updatePosition = () => {
      cancelAnimationFrame(frameId);

      frameId = requestAnimationFrame(() => {
        const dock = dockRef.current;
        if (!dock) return;

        setIsFloating(dock.getBoundingClientRect().bottom <= 0);
      });
    };

    updatePosition();

    window.addEventListener("scroll", updatePosition, {
      passive: true,
    });

    window.addEventListener("resize", updatePosition);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("scroll", updatePosition);
      window.removeEventListener("resize", updatePosition);
    };
  }, []);

  const toggleView = () => {
    setView(view === "count" ? "share" : "count");
  };

  const buttonLabel = isArabic
    ? view === "count"
      ? "التبديل إلى النسبة"
      : "التبديل إلى العدد"
    : view === "count"
      ? "Switch to share view"
      : "Switch to count view";

  return (
    <>
      {/* Original inline control */}
      <div
        ref={dockRef}
        className="shrink-0"
        style={{
          visibility: isFloating ? "hidden" : "visible",
        }}
        aria-hidden={isFloating}
      >
        <DistributionControls locale={locale} />
      </div>

      {/* Floating distribution toggle */}
      {isFloating && (
        
<motion.button
  type="button"
  onClick={toggleView}
  aria-label={buttonLabel}
  title={buttonLabel}
  whileTap={prefersReducedMotion ? undefined : { scale: 0.88 }}
  className={[
    "group fixed z-40 bottom-16",
    "flex size-9 items-center justify-center",
    "rounded-full border border-[#E8E3ED]",
    "bg-white text-[#51445F]",
    "shadow-[0_3px_12px_rgba(33,24,49,0.12)]",
    "transition-colors duration-200",
    "hover:bg-[#F5F0FE] hover:text-[#8547DD]",
    "focus-visible:outline-2 focus-visible:outline-offset-2",
    "focus-visible:outline-[#8547DD]",
    "motion-reduce:transition-none",
    isArabic ? "left-5" : "right-5",
  ].join(" ")}
>
  <AnimatePresence mode="wait" initial={false}>
    <motion.span
      key={view}
      initial={
        prefersReducedMotion
          ? false
          : {
              opacity: 0,
              rotate: view === "count" ? -90 : 90,
              scale: 0.5,
            }
      }
      animate={{
        opacity: 1,
        rotate: 0,
        scale: 1,
      }}
      exit={
        prefersReducedMotion
          ? undefined
          : {
              opacity: 0,
              rotate: view === "count" ? 90 : -90,
              scale: 0.5,
            }
      }
      transition={{
        duration: prefersReducedMotion ? 0 : 0.22,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="flex items-center justify-center"
    >
      {view === "count" ? (
        <Hash size={16} weight="bold" />
      ) : (
        <Percent size={16} weight="bold" />
      )}
    </motion.span>
  </AnimatePresence>
</motion.button>

      )}
    </>
  );
}
