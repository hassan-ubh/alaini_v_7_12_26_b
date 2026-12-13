
// import Image from "next/image";
// import Link from "next/link";

// export default function NotFound() {
//   return (
//     <main className="relative isolate flex min-h-screen items-center justify-center overflow-hidden bg-[#171321] px-6 py-16 text-white">

//       {/* Background atmosphere */}
//       <div
//         aria-hidden="true"
//         className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_78%_18%,rgba(154,99,238,0.19),transparent_38%),radial-gradient(ellipse_at_8%_88%,rgba(117,66,200,0.13),transparent_34%)]"
//       />

//       {/* Subtle background grid */}
//       <div
//         aria-hidden="true"
//         className="pointer-events-none absolute inset-0 -z-10 opacity-[0.055] [background-image:linear-gradient(rgba(255,255,255,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.12)_1px,transparent_1px)] [background-size:64px_64px]"
//         style={{
//           maskImage: "linear-gradient(to bottom, black, transparent 95%)",
//         }}
//       />

//       {/* Ambient lighting */}
//       <div
//         aria-hidden="true"
//         className="pointer-events-none absolute -end-40 -top-48 -z-10 h-[36rem] w-[36rem] rounded-full bg-[#7542C8]/20 blur-[130px]"
//       />

//       <div
//         aria-hidden="true"
//         className="pointer-events-none absolute -bottom-64 start-[12%] -z-10 h-[30rem] w-[30rem] rounded-full bg-[#9A63EE]/10 blur-[130px]"
//       />

//       {/* Top highlight */}
//       <div className="absolute start-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-violet-300/50 to-transparent" />

//       {/* Main content */}
//       <div className="relative z-10 mx-auto w-full max-w-2xl text-center">

//         {/* Brand */}
//         <Link
//           href="/en"
//           aria-label="AlAinI homepage"
//           className="inline-flex items-center justify-center transition-opacity duration-300 hover:opacity-75"
//         >
//           <Image
//             src="/images/logo_o.png"
//             alt="AlAinI"
//             width={180}
//             height={54}
//             priority
//             className="h-auto w-40 sm:w-44"
//           />
//         </Link>

//         {/* 404 composition */}
//         <div className="relative mx-auto mt-16 flex size-52 items-center justify-center sm:mt-20 sm:size-64">

//           {/* Outer circle */}
//           <div className="absolute inset-[4%] rounded-full border border-white/[0.12]" />

//           {/* Dashed circle */}
//           <div className="absolute inset-[14%] rounded-full border border-dashed border-violet-200/20 motion-safe:animate-[spin_75s_linear_infinite] motion-reduce:animate-none" />

//           {/* Inner circle */}
//           <div className="absolute inset-[25%] rounded-full border border-white/[0.10]" />

//           {/* Ambient glow */}
//           <div className="absolute inset-[25%] rounded-full bg-[#9A63EE]/10 blur-2xl" />

//           {/* Central identity */}
//           <div className="relative z-10 flex size-28 flex-col items-center justify-center rounded-full border border-[#C7A5FF]/30 bg-[#2A2139]/95 shadow-[0_0_65px_rgba(154,99,238,0.20)] backdrop-blur-xl sm:size-36">
//             <div className="absolute inset-2 rounded-full border border-white/10" />

//             <span className="relative font-serif text-4xl font-semibold tracking-tight text-[#C7A5FF] sm:text-5xl">
//               404
//             </span>

//             <span className="relative mt-1 text-[9px] font-medium tracking-[0.18em] text-white/50">
//               NOT FOUND
//             </span>
//           </div>

//           {/* Ambient particles */}
//           <span className="absolute right-[17%] top-[10%] size-2 rounded-full bg-[#C7A5FF] shadow-[0_0_18px_#C7A5FF] motion-safe:animate-pulse motion-reduce:animate-none" />

//           <span className="absolute bottom-[20%] left-[7%] size-1.5 rounded-full bg-white/70 motion-safe:animate-pulse motion-reduce:animate-none" />

//           <span className="absolute bottom-[8%] right-[35%] size-1.5 rounded-full bg-[#9A63EE] shadow-[0_0_12px_#9A63EE] motion-safe:animate-pulse motion-reduce:animate-none" />

//         </div>

//         {/* Eyebrow */}
//         <div className="mt-9 flex items-center justify-center gap-3">
//           <span className="h-px w-7 bg-[#C7A5FF]/60" />

//           <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C7A5FF]">
//             Page not found
//           </p>

//           <span className="h-px w-7 bg-[#C7A5FF]/60" />
//         </div>

//         {/* Heading */}
//         <h1 className="mx-auto mt-5 max-w-xl font-serif text-3xl font-medium leading-[1.2] tracking-tight text-white sm:text-4xl lg:text-5xl">
//           Sorry, we couldn’t find this page
//         </h1>

//         {/* Description */}
//         <p className="mx-auto mt-6 max-w-md text-sm leading-7 text-white/60 sm:text-base sm:leading-8">
//           The page you are looking for may have been moved,
//           removed, or is temporarily unavailable.
//         </p>

//         {/* Home action */}
//         <div className="mt-9 flex justify-center">
//           <Link
//             href="/en"
//             className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-lg bg-[#9A63EE] px-8 py-3 text-sm font-semibold text-white shadow-[0_5px_18px_rgba(154,99,238,0.18)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#8547DD] hover:shadow-[0_8px_24px_rgba(154,99,238,0.25)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C7A5FF]"
//           >
//             Back to homepage

//             <span
//               aria-hidden="true"
//               className="transition-transform duration-300 group-hover:translate-x-1"
//             >
//               →
//             </span>
//           </Link>
//         </div>

//         {/* Footer */}
//         <div className="mx-auto mt-16 max-w-md border-t border-white/10 pt-6 sm:mt-20">
//           <p className="text-xs font-medium text-white/75">
//             Advancing Knowledge Since 1986
//           </p>

//           <p className="mt-2 text-[10px] tracking-wide text-white/40">
//             AlAinI · Arabic Knowledge Infrastructure
//           </p>
//         </div>
//       </div>

//       {/* Bottom highlight */}
//       <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-violet-300/40 to-transparent" />
//     </main>
//   );
// }

"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const translations = {
  en: {
    eyebrow: "Page not found",
    title: "Sorry, we couldn’t find this page",
    description:
      "The page you are looking for may have been moved, removed, or is temporarily unavailable.",
    button: "Back to homepage",
    label: "NOT FOUND",
    footer: "Advancing Knowledge Since 1986",
    footerDetail: "AlAinI · Arabic Knowledge Infrastructure",
  },
  ar: {
    eyebrow: "الصفحة غير موجودة",
    title: "عذراً، لم نتمكن من العثور على هذه الصفحة",
    description:
      "قد تكون الصفحة التي تبحث عنها قد نُقلت أو حُذفت، أو أنها غير متاحة مؤقتاً.",
    button: "العودة إلى الصفحة الرئيسية",
    label: "غير موجودة",
    footer: "نرتقي بالمعرفة منذ عام 1986",
    footerDetail: "العيني · بنية المعرفة العربية",
  },
};

export default function NotFound() {
  const pathname = usePathname();

  const isArabic = pathname?.startsWith("/ar") ?? false;
  const locale = isArabic ? "ar" : "en";
  const t = translations[locale];

  return (
    <main
      dir={isArabic ? "rtl" : "ltr"}
      lang={locale}
      className="relative isolate flex min-h-screen items-center justify-center overflow-hidden bg-[#171321] px-6 py-16 text-white"
    >
      {/* Background atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_78%_18%,rgba(154,99,238,0.19),transparent_38%),radial-gradient(ellipse_at_8%_88%,rgba(117,66,200,0.13),transparent_34%)]"
      />

      {/* Background grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.055] [background-image:linear-gradient(rgba(255,255,255,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.12)_1px,transparent_1px)] [background-size:64px_64px]"
        style={{
          maskImage: "linear-gradient(to bottom, black, transparent 95%)",
        }}
      />

      {/* Ambient lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -end-40 -top-48 -z-10 h-[36rem] w-[36rem] rounded-full bg-[#7542C8]/20 blur-[130px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-64 start-[12%] -z-10 h-[30rem] w-[30rem] rounded-full bg-[#9A63EE]/10 blur-[130px]"
      />

      {/* Top highlight */}
      <div className="absolute start-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-violet-300/50 to-transparent" />

      {/* Main content */}
      <div className="relative z-10 mx-auto w-full max-w-2xl text-center">

        {/* Brand */}
        <Link
          href={`/${locale}`}
          aria-label="AlAinI homepage"
          className="inline-flex items-center justify-center transition-opacity duration-300 hover:opacity-75"
        >
          <Image
            src="/images/logo_o.png"
            alt="AlAinI"
            width={180}
            height={54}
            priority
            className="h-auto w-40 sm:w-44"
          />
        </Link>

        {/* 404 composition */}
        
<div className="relative mx-auto mt-16 flex size-52 items-center justify-center sm:mt-20 sm:size-64">

  {/* Outer orbital ring */}
  <div className="absolute inset-[4%] rounded-full border border-white/[0.10]" />

  {/* Slow rotating outer orbit */}
  <div className="absolute inset-[9%] rounded-full border border-transparent border-t-[#C7A5FF]/60 border-r-violet-300/20 motion-safe:animate-[spin_24s_linear_infinite] motion-reduce:animate-none" />

  {/* Reverse rotating dashed orbit */}
  <div className="absolute inset-[14%] rounded-full border border-dashed border-violet-200/20 motion-safe:animate-[spin_38s_linear_infinite_reverse] motion-reduce:animate-none" />

  {/* Inner orbit */}
  <div className="absolute inset-[25%] rounded-full border border-white/[0.10]" />

  {/* Ambient glow */}
  <div className="absolute inset-[25%] rounded-full bg-[#9A63EE]/10 blur-2xl motion-safe:animate-pulse" />

  {/* Central identity */}
  <div className="relative z-10 flex size-28 flex-col items-center justify-center rounded-full border border-[#C7A5FF]/30 bg-[#2A2139]/95 shadow-[0_0_65px_rgba(154,99,238,0.20)] backdrop-blur-xl sm:size-36">

    <div className="absolute inset-2 rounded-full border border-white/10" />

    <span className="relative font-serif text-4xl font-semibold tracking-tight text-[#C7A5FF] sm:text-5xl">
      404
    </span>

    <span className="relative mt-1 text-[9px] font-medium tracking-[0.2em] text-white/50">
      {t.label}
    </span>
  </div>

  {/* Orbiting particles */}
  <div className="absolute inset-[9%] motion-safe:animate-[spin_12s_linear_infinite] motion-reduce:animate-none">
    <span className="absolute left-1/2 top-0 size-2 -translate-x-1/2 rounded-full bg-[#C7A5FF] shadow-[0_0_18px_#C7A5FF]" />
  </div>

  <div className="absolute inset-[14%] motion-safe:animate-[spin_18s_linear_infinite_reverse] motion-reduce:animate-none">
    <span className="absolute bottom-[5%] left-[8%] size-1.5 rounded-full bg-white/80 shadow-[0_0_10px_white]" />
  </div>

  <div className="absolute bottom-[8%] right-[35%] size-1.5 rounded-full bg-[#9A63EE] shadow-[0_0_12px_#9A63EE] motion-safe:animate-pulse motion-reduce:animate-none" />

</div>


        {/* Eyebrow */}
        <div className="mt-9 flex items-center justify-center gap-3">
          <span className="h-px w-7 bg-[#C7A5FF]/60" />

          <p className={`text-[10px] font-semibold text-[#C7A5FF] ${
            isArabic ? "" : "uppercase tracking-[0.2em]"
          }`}>
            {t.eyebrow}
          </p>

          <span className="h-px w-7 bg-[#C7A5FF]/60" />
        </div>

        {/* Heading */}
        <h1
          className={`mx-auto mt-5 max-w-xl font-serif text-3xl font-medium text-white sm:text-4xl lg:text-5xl ${
            isArabic
              ? "leading-[1.6] tracking-normal"
              : "leading-[1.2] tracking-tight"
          }`}
        >
          {t.title}
        </h1>

        {/* Description */}
        <p
          className={`mx-auto mt-6 max-w-md text-sm leading-7 text-white/60 sm:text-base sm:leading-8 ${
            isArabic ? "leading-9" : ""
          }`}
        >
          {t.description}
        </p>

        {/* Home action */}
        <div className="mt-9 flex justify-center">
          <Link
            href={`/${locale}`}
            className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-lg bg-[#9A63EE] px-8 py-3 text-sm font-semibold text-[var(--color-ink)] shadow-[0_5px_18px_rgba(154,99,238,0.18)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#8547DD] hover:shadow-[0_8px_24px_rgba(154,99,238,0.25)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C7A5FF]"
          >
            {t.button}
            <span
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:-translate-x-1 rtl:group-hover:translate-x-1"
            >
              {isArabic ? "←" : "→"}
            </span>
          </Link>
        </div>

        {/* Footer */}
        <div className="mx-auto mt-16 max-w-md border-t border-white/10 pt-6 sm:mt-20">
          <p className="text-xs font-medium text-white/75">
            {t.footer}
          </p>

          <p className="mt-2 text-[10px] tracking-wide text-white/40">
            {t.footerDetail}
          </p>
        </div>
      </div>

      {/* Bottom highlight */}
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-violet-300/40 to-transparent" />
    </main>
  );
}
