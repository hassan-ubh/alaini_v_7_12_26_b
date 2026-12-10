
// "use client";

// import { useEffect, useState } from "react";
// import { ArrowUp } from "@phosphor-icons/react";

// export function BackToTop() {
//   const [visible, setVisible] = useState(false);
//   const [isArabic, setIsArabic] = useState(false);

//   useEffect(() => {
//     setIsArabic(document.documentElement.dir === "rtl");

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
//       aria-label="Back to top"
//       title="Back to top"
//       className={`fixed bottom-6 z-50 flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-[var(--color-primary)] text-[var(--color-ink)] shadow-[var(--shadow-purple)] transition-all duration-300 hover:-translate-y-1 hover:bg-[var(--color-primary-hover)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-focus)] ${
//         isArabic ? "left-6" : "right-6"
//       }`}
//     >
//       <ArrowUp size={21} weight="bold" />
//     </button>
//   );
// }
"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "@phosphor-icons/react";

export function BackToTop() {
  const [visible, setVisible] = useState(false);
  const [isArabic, setIsArabic] = useState(false);

  useEffect(() => {
    setIsArabic(document.documentElement.dir === "rtl");

    const handleScroll = () => {
      setVisible(window.scrollY > 400);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () =>
      window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() =>
        window.scrollTo({
          top: 0,
          behavior: "smooth",
        })
      }
      aria-label="Back to top"
      title="Back to top"
      className={`back-to-top fixed bottom-6 z-50 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-[var(--color-primary)] text-[var(--color-ink)] shadow-[var(--shadow-purple)] transition-all duration-300 hover:-translate-y-1 hover:bg-[var(--color-primary-hover)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-focus)] ${
        isArabic ? "left-6" : "right-6"
      }`}
    >
      <ArrowUp
        size={18}
        weight="bold"
        className="back-to-top-icon"
      />
    </button>
  );
}