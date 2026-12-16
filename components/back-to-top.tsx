
// "use client";

// import { useEffect, useState } from "react";
// import { usePathname } from "next/navigation";
// import { ArrowUp } from "@phosphor-icons/react";

// export function BackToTop() {
//   const [visible, setVisible] = useState(false);
//   const pathname = usePathname();

//   const isArabic = pathname.startsWith("/ar");
//   const label = isArabic ? "العودة للأعلى" : "Back to top";

//   useEffect(() => {
//     const handleScroll = () => {
//       setVisible(window.scrollY > 400);
//     };

//     handleScroll();
//     window.addEventListener("scroll", handleScroll, { passive: true });

//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   if (!visible) return null;

//   return (
//     <button
//       type="button"
//       onClick={() =>
//         window.scrollTo({ top: 0, behavior: "smooth" })
//       }
//       aria-label={label}
//       title={label}
//       className={`group fixed bottom-5 z-50 flex size-10 cursor-pointer items-center justify-center rounded-full border border-[#C7A5FF]/25 bg-[#231B30]/90 text-[#C7A5FF] shadow-[0_8px_24px_rgba(18,11,29,0.4),0_0_16px_rgba(154,99,238,0.16)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C7A5FF]/60 hover:bg-[#39284F] hover:text-white hover:shadow-[0_0_24px_rgba(154,99,238,0.3)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C7A5FF] motion-reduce:transition-none ${
//         isArabic ? "left-5" : "right-5"
//       }`}
//     >
//       <span
//         aria-hidden="true"
//         className="pointer-events-none absolute inset-0 rounded-full"
//       >
//         <span className="absolute inset-0 rounded-full border border-transparent border-t-[#C7A5FF] border-r-violet-300/40 motion-safe:animate-[spin_8s_linear_infinite] motion-reduce:animate-none" />
//       </span>

//       <ArrowUp
//         size={17}
//         weight="bold"
//         className="relative z-10 transition-transform duration-300 group-hover:-translate-y-0.5"
//       />

//       <span
//         aria-hidden="true"
//         className="pointer-events-none absolute inset-0 rounded-full bg-[#9A63EE]/10 blur-sm"
//       />
//     </button>
//   );
// }

"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowUp } from "@phosphor-icons/react";
import { motion, useReducedMotion } from "motion/react";

export function BackToTop() {
  const [visible, setVisible] = useState(false);
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();

  const isArabic = pathname.startsWith("/ar");
  const label = isArabic ? "العودة للأعلى" : "Back to top";

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 400);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {visible && (
        <motion.button
          type="button"
          initial={
            prefersReducedMotion
              ? false
              : { opacity: 0, y: 12, scale: 0.9 }
          }
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 8 }}
          transition={{
            duration: prefersReducedMotion ? 0 : 0.3,
            delay: prefersReducedMotion ? 0 : 0.06,
            ease: [0.22, 1, 0.36, 1],
          }}
          onClick={() =>
            window.scrollTo({
              top: 0,
              behavior: prefersReducedMotion ? "instant" : "smooth",
            })
          }
          aria-label={label}
          title={label}
          className={`group fixed bottom-5 z-50 flex size-9 items-center justify-center rounded-full border border-[#E8E3ED] bg-white text-[#51445F] shadow-[0_3px_12px_rgba(33,24,49,0.12)] transition-colors duration-200 hover:bg-[#F5F0FE] hover:text-[#8547DD] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8547DD] motion-reduce:transition-none ${
            isArabic ? "left-5" : "right-5"
          }`}
        >
          <ArrowUp
            size={16}
            weight="bold"
            className="transition-transform duration-200 group-hover:-translate-y-0.5"
          />
        </motion.button>
      )}
    </>
  );
}
