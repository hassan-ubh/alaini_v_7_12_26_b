
// // // "use client";

// // // import { useEffect, useState } from "react";
// // // import { ArrowUp } from "@phosphor-icons/react";

// // // export function BackToTop() {
// // //   const [visible, setVisible] = useState(false);
// // //   const [isArabic, setIsArabic] = useState(false);

// // //   useEffect(() => {
// // //     setIsArabic(document.documentElement.dir === "rtl");

// // //     const handleScroll = () => {
// // //       setVisible(window.scrollY > 400);
// // //     };

// // //     handleScroll();
// // //     window.addEventListener("scroll", handleScroll, { passive: true });

// // //     return () => window.removeEventListener("scroll", handleScroll);
// // //   }, []);

// // //   if (!visible) return null;

// // //   return (
// // //     <button
// // //       type="button"
// // //       onClick={() =>
// // //         window.scrollTo({ top: 0, behavior: "smooth" })
// // //       }
// // //       aria-label="Back to top"
// // //       title="Back to top"
// // //       className={`fixed bottom-6 z-50 flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-[var(--color-primary)] text-[var(--color-ink)] shadow-[var(--shadow-purple)] transition-all duration-300 hover:-translate-y-1 hover:bg-[var(--color-primary-hover)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-focus)] ${
// // //         isArabic ? "left-6" : "right-6"
// // //       }`}
// // //     >
// // //       <ArrowUp size={21} weight="bold" />
// // //     </button>
// // //   );
// // // }
// // "use client";

// // import { useEffect, useState } from "react";
// // import { ArrowUp } from "@phosphor-icons/react";

// // export function BackToTop() {
// //   const [visible, setVisible] = useState(false);
// //   const [isArabic, setIsArabic] = useState(false);

// //   useEffect(() => {
// //     setIsArabic(document.documentElement.dir === "rtl");

// //     const handleScroll = () => {
// //       setVisible(window.scrollY > 400);
// //     };

// //     handleScroll();

// //     window.addEventListener("scroll", handleScroll, {
// //       passive: true,
// //     });

// //     return () =>
// //       window.removeEventListener("scroll", handleScroll);
// //   }, []);

// //   if (!visible) return null;

// //   return (
// //     <button
// //       type="button"
// //       onClick={() =>
// //         window.scrollTo({
// //           top: 0,
// //           behavior: "smooth",
// //         })
// //       }
// //       aria-label="Back to top"
// //       title="Back to top"
// //       className={`back-to-top fixed bottom-6 z-50 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-[var(--color-primary)] text-[var(--color-ink)] shadow-[var(--shadow-purple)] transition-all duration-300 hover:-translate-y-1 hover:bg-[var(--color-primary-hover)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-focus)] ${
// //         isArabic ? "left-6" : "right-6"
// //       }`}
// //     >
// //       <ArrowUp
// //         size={18}
// //         weight="bold"
// //         className="back-to-top-icon"
// //       />
// //     </button>
// //   );
// // }

// "use client";

// import { useEffect, useState } from "react";
// import { usePathname } from "next/navigation";
// import { ArrowUp } from "@phosphor-icons/react";

// export function BackToTop() {
//   const [visible, setVisible] = useState(false);
//   const pathname = usePathname();

//   const isArabic = pathname.startsWith("/ar");

//   useEffect(() => {
//     const handleScroll = () => {
//       setVisible(window.scrollY > 400);
//     };

//     handleScroll();

//     window.addEventListener("scroll", handleScroll, {
//       passive: true,
//     });

//     return () =>
//       window.removeEventListener("scroll", handleScroll);
//   }, []);
//   if (!visible) return null;

//   return (
//     <button
//       type="button"
//       onClick={() =>
//         window.scrollTo({
//           top: 0,
//           behavior: "smooth",
//         })
//       }
//       aria-label="Back to top"
//       title="Back to top"
//       aria-hidden={!visible}
//       tabIndex={visible ? 0 : -1}
//       className={`back-to-top fixed bottom-6 z-50 flex h-11 w-11 items-center justify-center rounded-full border border-[#C7A5FF]/30 bg-[#2A2139]/95 text-[#C7A5FF] shadow-[0_0_25px_rgba(154,99,238,0.18)] backdrop-blur-xl transition-all duration-500 ease-out motion-reduce:transition-none ${
//         isArabic ? "left-6" : "right-6"
//       } ${
//         visible
//           ? "translate-y-0 scale-100 opacity-100"
//           : "pointer-events-none translate-y-5 scale-75 opacity-0"
//       } hover:-translate-y-1 hover:border-[#C7A5FF]/70 hover:bg-[#39284F] hover:shadow-[0_0_35px_rgba(154,99,238,0.35)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C7A5FF]`}
//     >
//       {/* Rotating gradient ring */}
//       <span
//         aria-hidden="true"
//         className="pointer-events-none absolute -inset-px rounded-full opacity-70"
//       >
//         <span className="absolute inset-0 rounded-full border border-transparent border-t-[#C7A5FF] border-r-violet-300/40 motion-safe:animate-[spin_8s_linear_infinite] motion-reduce:animate-none" />
//       </span>

//       {/* Arrow */}
//       <ArrowUp
//         size={19}
//         weight="bold"
//         className="relative z-10 transition-transform duration-300 group-hover:-translate-y-1"
//       />

//       {/* Ambient glow */}
//       <span
//         aria-hidden="true"
//         className="pointer-events-none absolute inset-0 rounded-full bg-[#9A63EE]/10 blur-md transition-opacity duration-300 hover:opacity-100"
//       />
//     </button>
//   );
// }

"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowUp } from "@phosphor-icons/react";

export function BackToTop() {
  const [visible, setVisible] = useState(false);
  const pathname = usePathname();

  const isArabic = pathname.startsWith("/ar");
  const label = isArabic ? "العودة للأعلى" : "Back to top";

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
    <button
      type="button"
      onClick={() =>
        window.scrollTo({ top: 0, behavior: "smooth" })
      }
      aria-label={label}
      title={label}
      className={`group fixed bottom-5 z-50 flex size-10 cursor-pointer items-center justify-center rounded-full border border-[#C7A5FF]/25 bg-[#231B30]/90 text-[#C7A5FF] shadow-[0_8px_24px_rgba(18,11,29,0.4),0_0_16px_rgba(154,99,238,0.16)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C7A5FF]/60 hover:bg-[#39284F] hover:text-white hover:shadow-[0_0_24px_rgba(154,99,238,0.3)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C7A5FF] motion-reduce:transition-none ${
        isArabic ? "left-5" : "right-5"
      }`}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-full"
      >
        <span className="absolute inset-0 rounded-full border border-transparent border-t-[#C7A5FF] border-r-violet-300/40 motion-safe:animate-[spin_8s_linear_infinite] motion-reduce:animate-none" />
      </span>

      <ArrowUp
        size={17}
        weight="bold"
        className="relative z-10 transition-transform duration-300 group-hover:-translate-y-0.5"
      />

      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-full bg-[#9A63EE]/10 blur-sm"
      />
    </button>
  );
}
