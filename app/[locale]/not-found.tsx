

// import Link from "next/link";
// import { notFound } from "next/navigation";

// import {
//   getDirection,
//   isLocale,
//   type Locale,
// } from "@/lib/i18n";

// type NotFoundProps = {
//   params: Promise<{
//     locale: string;
//   }>;
// };

// export default async function NotFoundPage({
//   params,
// }: NotFoundProps) {
//   const { locale: localeParam } = await params;

//   if (!isLocale(localeParam)) {
//     notFound();
//   }

//   const locale: Locale = localeParam;
//   const isArabic = locale === "ar";

//   return (
//     <main
//       id="main-content"
//       dir={getDirection(locale)}
//       lang={locale}
//       className="flex min-h-[60vh] items-center justify-center px-6 py-20"
//     >
//       <div className="mx-auto max-w-xl text-center">
//         <div
//           aria-hidden="true"
//           className="mx-auto flex h-24 w-24 items-center justify-center rounded-full border border-[#c89438]/30 bg-[#c89438]/10"
//         >
//           <span className="text-3xl font-bold text-[#c89438]">
//             404
//           </span>
//         </div>

//         <p className="mt-8 text-sm font-semibold uppercase tracking-[0.2em] text-[#c89438]">
//           {isArabic ? "الصفحة غير موجودة" : "Page not found"}
//         </p>

//         <h1 className="mt-4 text-3xl font-bold leading-tight text-[#0b2231] sm:text-4xl">
//           {isArabic
//             ? "عذراً، لم نتمكن من العثور على هذه الصفحة"
//             : "Sorry, we couldn't find this page"}
//         </h1>

//         <p className="mt-5 text-base leading-7 text-gray-600">
//           {isArabic
//             ? "قد تكون الصفحة قد نُقلت أو لم تعد موجودة."
//             : "The page you are looking for may have been moved or no longer exists."}
//         </p>

//         <Link
//           href={`/${locale}`}
//           className="mt-8 inline-flex min-h-12 items-center justify-center rounded-lg bg-[#0b2231] px-7 py-3 font-semibold text-white transition-colors hover:bg-[#163b50] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c89438] focus-visible:ring-offset-2"
//         >
//           {isArabic ? "العودة إلى الرئيسية" : "Back to homepage"}
//         </Link>
//       </div>
//     </main>
//   );
// }

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  getDirection,
  type Locale,
} from "@/lib/i18n";

export default function NotFoundPage() {
  const pathname = usePathname();

  const locale: Locale = pathname?.startsWith("/ar")
    ? "ar"
    : "en";

  const isArabic = locale === "ar";

  return (
    <main
      id="main-content"
      dir={getDirection(locale)}
      lang={locale}
      className="flex min-h-[60vh] items-center justify-center px-6 py-20"
    >
      <div className="mx-auto max-w-xl text-center">
        <div
          aria-hidden="true"
          className="mx-auto flex h-24 w-24 items-center justify-center rounded-full border border-[#c89438]/30 bg-[#c89438]/10"
        >
          <span className="text-3xl font-bold text-[#c89438]">
            404
          </span>
        </div>

        <p className="mt-8 text-sm font-semibold uppercase tracking-[0.2em] text-[#c89438]">
          {isArabic ? "الصفحة غير موجودة" : "Page not found"}
        </p>

        <h1 className="mt-4 text-3xl font-bold leading-tight text-[#0b2231] sm:text-4xl">
          {isArabic
            ? "عذراً، لم نتمكن من العثور على هذه الصفحة"
            : "Sorry, we couldn't find this page"}
        </h1>

        <p className="mt-5 text-base leading-7 text-gray-600">
          {isArabic
            ? "قد تكون الصفحة قد نُقلت أو لم تعد موجودة."
            : "The page you are looking for may have been moved or no longer exists."}
        </p>

        <Link
          href={`/${locale}`}
          className="mt-8 inline-flex min-h-12 items-center justify-center rounded-lg bg-[#0b2231] px-7 py-3 font-semibold text-white transition-colors hover:bg-[#163b50] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c89438] focus-visible:ring-offset-2"
        >
          {isArabic ? "العودة إلى الرئيسية" : "Back to homepage"}
        </Link>
      </div>
    </main>
  );
}
