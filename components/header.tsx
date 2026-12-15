// // import { LanguageSwitcher } from "@/components/language-switcher";
// // import { Logo } from "@/components/logo";
// // import { MobileMenu } from "@/components/mobile-menu";
// // import type { Dictionary, Locale } from "@/lib/i18n";
// // import Link from "next/link";

// // type HeaderProps = {
// //   locale: Locale;
// //   dictionary: Dictionary;
// // };

// // const navKeys = [
// //   ["datasets", "/collections"],
// //   ["solutions", "/solutions"],
// //   ["licensing", "/licensing"],
// //   ["compliance", "/rights-provenance"],
// //   ["partners", "/publishers"],
// //   ["about", "/about"],
// //   ["contact", "/contact"],
// // ] as const;

// // export function Header({ locale, dictionary }: HeaderProps) {
// //   const items = navKeys.map(([key, route]) => ({
// //     label: dictionary.nav[key],
// //     href: `/${locale}${route}`,
// //   }));

// //   return (
// //     <header className="sticky top-0 z-50 border-b border-white/10 bg-[var(--color-navy-deep)] text-white">
// //       <div className="container-shell relative flex min-h-[72px] items-center justify-between gap-5 py-2.5">
// //         <Logo alt={dictionary.brand.logoAlt} compact locale={locale} />

// //         <nav
// //           aria-label={dictionary.nav.primaryLabel}
// //           className="hidden items-center gap-0.5 min-[1150px]:flex"
// //         >
// //           {items.map((item) => (
// //             <Link
// //               className="rounded-md px-2.5 py-2 text-[13px] font-medium text-white/80 transition hover:bg-white/[0.07] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8B0F2] xl:px-3"
// //               href={item.href}
// //               key={item.href}
// //             >
// //               {item.label}
// //             </Link>
// //           ))}
// //         </nav>

// //         <div className="hidden shrink-0 items-center gap-2 min-[1150px]:flex">
// //           <LanguageSwitcher locale={locale} />
// //           <Link
// //             className="inline-flex min-h-10 items-center justify-center rounded-md bg-[var(--color-gold)] px-4 text-sm font-semibold text-[#172a37] transition hover:bg-[var(--color-gold-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8B0F2]"
// //             href={`/${locale}/contact`}
// //           >
// //             {dictionary.common.requestAccess}
// //           </Link>
// //         </div>

// //         <MobileMenu
// //           locale={locale}
// //           items={items}
// //           openLabel={dictionary.nav.openMenu}
// //           closeLabel={dictionary.nav.closeMenu}
// //           requestAccessLabel={dictionary.common.requestAccess}
// //         />
// //       </div>
// //     </header>
// //   );
// // }

// import Link from "next/link";
// import { ArrowUpRightIcon } from "@phosphor-icons/react/ssr";

// import { LanguageSwitcher } from "@/components/language-switcher";
// import { Logo } from "@/components/logo";
// import { MobileMenu } from "@/components/mobile-menu";

// import type { Dictionary, Locale } from "@/lib/i18n";

// type HeaderProps = {
//   locale: Locale;
//   dictionary: Dictionary;
// };

// const navKeys = [
//   ["datasets", "/collections"],
//   ["solutions", "/solutions"],
//   ["licensing", "/licensing"],
//   ["compliance", "/rights-provenance"],
//   ["partners", "/publishers"],
//   ["about", "/about"],
//   ["contact", "/contact"],
// ] as const;

// export function Header({ locale, dictionary }: HeaderProps) {
//   const isArabic = locale === "ar";

//   const items = navKeys.map(([key, route]) => ({
//     label: dictionary.nav[key],
//     href: `/${locale}${route}`,
//   }));

//   return (
//     <header
//       dir={isArabic ? "rtl" : "ltr"}
//       className="sticky top-0 z-50 border-b border-white/[0.09] bg-[var(--color-navy-deep)] text-white shadow-[0_4px_24px_rgba(16,10,24,0.12)]"
//     >
//       {/* Subtle brand accent */}
//       <div
//         aria-hidden="true"
//         className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--color-gold)]/60 to-transparent"
//       />

//       <div className="container-shell relative flex min-h-[76px] items-center justify-between gap-5 py-2.5">

//         {/* Brand */}
//         <div className="shrink-0">
//           <Logo
//             alt={dictionary.brand.logoAlt}
//             compact
//             locale={locale}
//           />
//         </div>

//         {/* Desktop navigation */}
//         <nav
//           aria-label={dictionary.nav.primaryLabel}
//           className="hidden min-w-0 flex-1 items-center justify-center min-[1150px]:flex"
//         >
//           <ul className="flex items-center gap-0.5 xl:gap-1">
//             {items.map((item) => (
//               <li key={item.href}>
//                 <Link
//                   href={item.href}
//                   className="group relative inline-flex items-center justify-center whitespace-nowrap rounded-lg px-2.5 py-2.5 text-[12px] font-medium text-white/65 transition-colors duration-200 hover:bg-white/[0.055] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)] xl:px-3"
//                 >
//                   {item.label}

//                   <span
//                     aria-hidden="true"
//                     className="absolute inset-x-3 bottom-1 h-px origin-center scale-x-0 bg-[var(--color-gold)] transition-transform duration-200 group-hover:scale-x-100"
//                   />
//                 </Link>
//               </li>
//             ))}
//           </ul>
//         </nav>

//         {/* Desktop actions */}
//         <div className="hidden shrink-0 items-center gap-3 min-[1150px]:flex">
//           <LanguageSwitcher locale={locale} />

//           <Link
//             href={`/${locale}/contact`}
//             className="group inline-flex min-h-10 items-center justify-center gap-2 rounded-lg bg-[var(--color-gold)] px-4 text-[13px] font-semibold text-[var(--color-ink)] shadow-[0_4px_16px_rgba(154,99,238,0.16)] transition duration-200 hover:-translate-y-0.5 hover:bg-[var(--color-gold-hover)] hover:shadow-[0_7px_22px_rgba(154,99,238,0.24)] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--color-focus)]"
//           >
//             <span>{dictionary.common.requestAccess}</span>

//             <ArrowUpRightIcon
//               size={16}
//               weight="regular"
//               className={`transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
//                 isArabic ? "-rotate-90" : ""
//               }`}
//             />
//           </Link>
//         </div>

//         {/* Mobile navigation */}
//         <div className="shrink-0 min-[1150px]:hidden">
//           <MobileMenu
//             locale={locale}
//             items={items}
//             openLabel={dictionary.nav.openMenu}
//             closeLabel={dictionary.nav.closeMenu}
//             requestAccessLabel={dictionary.common.requestAccess}
//           />
//         </div>
//       </div>
//     </header>
//   );
// }

"use client";

import Link from "next/link";
import { ArrowUpRightIcon } from "@phosphor-icons/react/ssr";

import { LanguageSwitcher } from "@/components/language-switcher";
import { Logo } from "@/components/logo";
import { MobileMenu } from "@/components/mobile-menu";
import { usePathname } from "next/navigation";

import type { Dictionary, Locale } from "@/lib/i18n";

type HeaderProps = {
  locale: Locale;
  dictionary: Dictionary;
};

const navKeys = [
  ["datasets", "/collections"],
  ["solutions", "/solutions"],
  ["licensing", "/licensing"],
  ["compliance", "/rights-provenance"],
  ["partners", "/publishers"],
  ["about", "/about"],
  ["contact", "/contact"],
] as const;

export function Header({ locale, dictionary }: HeaderProps) {
  const isArabic = locale === "ar";

  const pathname = usePathname();
  const currentPath = pathname?.replace(/\/+$/, "") || "";

  const isActiveRoute = (href: string) =>
    currentPath === href || currentPath.startsWith(`${href}/`);

  const items = navKeys.map(([key, route]) => ({
    label: dictionary.nav[key],
    href: `/${locale}${route}`,
  }));

  return (
    <header
      dir={isArabic ? "rtl" : "ltr"}
      lang={locale}
      className="sticky top-0 z-50 border-b border-white/[0.09] bg-[var(--color-navy-deep)] text-white shadow-[0_4px_24px_rgba(16,10,24,0.12)]"
    >
      {/* Subtle brand accent */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--color-gold)]/60 to-transparent"
      />

      <div className="container-shell relative flex min-h-[76px] items-center justify-between gap-5 py-2.5">
        {/* Brand */}
        <div className="shrink-0">
          <Logo alt={dictionary.brand.logoAlt} compact locale={locale} />
        </div>

        {/* Desktop navigation */}
        <nav
          aria-label={dictionary.nav.primaryLabel}
          className="hidden min-w-0 flex-1 items-center justify-center min-[1150px]:flex"
        >
          <ul className="flex items-center gap-0.5 xl:gap-1">
            {items.map((item) => {
              const isActive = isActiveRoute(item.href);

              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    className={`group relative inline-flex items-center justify-center whitespace-nowrap rounded-lg px-2.5 py-2.5 text-[12px] font-medium transition-colors duration-200 xl:px-3 ${
                      isActive
                        ? "bg-white/[0.07] text-[var(--color-gold)]"
                        : "text-white/65 hover:bg-white/[0.055] hover:text-white"
                    } focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)]`}
                  >
                    {item.label}

                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-3 bottom-1 h-px origin-center bg-[var(--color-gold)] transition-transform duration-200 ${
                        isActive
                          ? "scale-x-100"
                          : "scale-x-0 group-hover:scale-x-100"
                      }`}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Desktop actions */}
        <div className="hidden shrink-0 items-center gap-3 min-[1150px]:flex">
          <LanguageSwitcher locale={locale} />

          <Link
            href={`/${locale}/contact`}
            className="group inline-flex min-h-10 items-center justify-center gap-2 rounded-lg bg-[var(--color-gold)] px-4 text-[13px] font-semibold text-[var(--color-ink)] shadow-[0_4px_16px_rgba(154,99,238,0.16)] transition duration-200 hover:-translate-y-0.5 hover:bg-[var(--color-gold-hover)] hover:shadow-[0_7px_22px_rgba(154,99,238,0.24)] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--color-focus)]"
          >
            <span>{dictionary.common.requestAccess}</span>

            <ArrowUpRightIcon
              size={16}
              weight="regular"
              className={`transition-transform duration-200 ${
                isArabic
                  ? "rotate-[-90deg] group-hover:-translate-x-0.5 group-hover:-translate-y-0.5"
                  : "group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              }`}
            />
          </Link>
        </div>

        {/* Mobile navigation */}
        <div className="shrink-0 min-[1150px]:hidden">
          <MobileMenu
            locale={locale}
            items={items}
            openLabel={dictionary.nav.openMenu}
            closeLabel={dictionary.nav.closeMenu}
            requestAccessLabel={dictionary.common.requestAccess}
          />
        </div>
      </div>
    </header>
  );
}
