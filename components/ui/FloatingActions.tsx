
"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

import { useDistributionView } from "../collections/distribution-view-provider";

function DistributionControls({ locale }: { locale: string }) {
  const { view, setView } = useDistributionView();
  const isArabic = locale === "ar";

  return (
    <div
      dir={isArabic ? "rtl" : "ltr"}
      className="flex items-center gap-1 rounded-full border border-white/15 bg-[#2B1D3B] p-1 shadow-lg"
      role="group"
      aria-label={isArabic ? "طريقة عرض التوزيع" : "Distribution view"}
    >
      <button
        type="button"
        onClick={() => setView("count")}
        aria-pressed={view === "count"}
        className={`flex h-9 items-center rounded-full px-3 text-xs font-semibold transition-colors ${
          view === "count"
            ? "bg-white text-[#2B1D3B]"
            : "text-white/70 hover:text-white"
        }`}
      >
        # {isArabic ? "العدد" : "Count"}
      </button>

      <button
        type="button"
        onClick={() => setView("share")}
        aria-pressed={view === "share"}
        className={`flex h-9 items-center rounded-full px-3 text-xs font-semibold transition-colors ${
          view === "share"
            ? "bg-white text-[#2B1D3B]"
            : "text-white/70 hover:text-white"
        }`}
      >
        % {isArabic ? "النسبة" : "Share"}
      </button>
    </div>
  );
}

export function FloatingActions({ locale }: { locale: string }) {
  const pathname = usePathname();
  const isArabic = pathname.startsWith("/ar");
  const prefersReducedMotion = useReducedMotion();

  const [showActions, setShowActions] = useState(false);

  useEffect(() => {
    const anchor = document.getElementById("distribution-dock-anchor");

    if (!anchor) return;

    const updateVisibility = () => {
      setShowActions(anchor.getBoundingClientRect().bottom <= 0);
    };

    updateVisibility();

    window.addEventListener("scroll", updateVisibility, { passive: true });
    window.addEventListener("resize", updateVisibility);

    return () => {
      window.removeEventListener("scroll", updateVisibility);
      window.removeEventListener("resize", updateVisibility);
    };
  }, [pathname]);

  return (
    <AnimatePresence>
      {showActions && (
        <motion.div
          key="floating-distribution"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReducedMotion ? undefined : { opacity: 0, y: 12 }}
          transition={{
            duration: prefersReducedMotion ? 0 : 0.25,
            ease: [0.22, 1, 0.36, 1],
          }}
          className={`fixed bottom-[4.5rem] z-40 ${
            isArabic ? "left-5" : "right-5"
          }`}
        >
          <DistributionControls locale={locale} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
