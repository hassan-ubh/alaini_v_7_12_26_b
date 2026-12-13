// "use client";

// import { useDistributionView } from "./distribution-view-provider";

// export function DistributionViewToggle({
//   locale,
// }: {
//   locale: "en" | "ar";
// }) {
//   const { view, setView } = useDistributionView();
//   const isArabic = locale === "ar";

//   return (
//     <div
//       className="inline-flex items-center gap-1 rounded-xl border border-[#E8E2F1] bg-[#F8F6FC] p-1"
//       dir={isArabic ? "rtl" : "ltr"}
//     >
//       <button
//         type="button"
//         onClick={() => setView("count")}
//         aria-pressed={view === "count"}
//         className={`rounded-lg px-4 py-2 text-xs font-semibold transition-all ${
//           view === "count"
//             ? "bg-[#9A63EE] text-white shadow-sm"
//             : "text-[#797182] hover:bg-white"
//         }`}
//       >
//         {isArabic ? "العدد" : "Count"}
//       </button>

//       <button
//         type="button"
//         onClick={() => setView("share")}
//         aria-pressed={view === "share"}
//         className={`rounded-lg px-4 py-2 text-xs font-semibold transition-all ${
//           view === "share"
//             ? "bg-[#9A63EE] text-white shadow-sm"
//             : "text-[#797182] hover:bg-white"
//         }`}
//       >
//         {isArabic ? "النسبة" : "Share"}
//       </button>
//     </div>
//   );
// }

"use client";

import { useEffect, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { useDistributionView } from "./distribution-view-provider";

export function DistributionViewToggle({
  locale,
}: {
  locale: Locale;
}) {
  const { view, setView } = useDistributionView();
  const [visible, setVisible] = useState(false);
  const isArabic = locale === "ar";
  const isShare = view === "share";

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 400);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!visible) return null;

  return (
    <div
      role="group"
      aria-label={isArabic ? "طريقة عرض التوزيع" : "Distribution view mode"}
      dir={isArabic ? "rtl" : "ltr"}
      className={`fixed bottom-20 z-50 inline-grid grid-cols-2 items-center rounded-full border border-[#C7A5FF]/30 bg-[#2A2139]/95 p-1 shadow-[0_0_25px_rgba(154,99,238,0.22)] backdrop-blur-xl transition-all duration-500 ease-out ${
        isArabic ? "left-6" : "right-6"
      } ${
        visible
          ? "translate-y-0 scale-100 opacity-100"
          : "pointer-events-none translate-y-5 scale-75 opacity-0"
      }`}
    >
      {/* Subtle Ambient Glow */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-full bg-[#9A63EE]/10 blur-md"
      />

      {/* Sliding Active Pill */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-y-1 w-[calc(50%-4px)] rounded-full bg-gradient-to-r from-[#8547DD] to-[#A674F7] shadow-[0_0_14px_rgba(154,99,238,0.45)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isArabic
            ? `right-1 ${isShare ? "-translate-x-full" : "translate-x-0"}`
            : `left-1 ${isShare ? "translate-x-full" : "translate-x-0"}`
        }`}
      />

      <button
        type="button"
        onClick={() => setView("count")}
        aria-pressed={view === "count"}
        className={`relative z-10 cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors duration-200 ${
          view === "count"
            ? "text-white"
            : "text-[#C7A5FF]/75 hover:text-white"
        }`}
      >
        {isArabic ? "العدد" : "Count"}
      </button>

      <button
        type="button"
        onClick={() => setView("share")}
        aria-pressed={view === "share"}
        className={`relative z-10 cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors duration-200 ${
          view === "share"
            ? "text-white"
            : "text-[#C7A5FF]/75 hover:text-white"
        }`}
      >
        {isArabic ? "النسبة" : "Share"}
      </button>
    </div>
  );
}
