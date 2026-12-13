// import Link from "next/link";
// import type { Dictionary, Locale } from "@/lib/i18n";
// import { Logo } from "@/components/logo";
// import { siteConfig } from "@/lib/site";

// export function Footer({ locale, dictionary }: { locale: Locale; dictionary: Dictionary }) {
//   const year = new Date().getFullYear();
//   const isArabic = locale === "ar";
//   const links = [
//     { label: isArabic ? "مجموعات المعرفة" : "Knowledge Collections", href: `/${locale}/collections` },
//     { label: isArabic ? "الترخيص" : "Licensing", href: `/${locale}/licensing` },
//     { label: isArabic ? "الحقوق ومصدر المحتوى" : "Rights & Provenance", href: `/${locale}/rights-provenance` },
//     { label: isArabic ? "الناشرون" : "Publishers", href: `/${locale}/publishers` },
//     { label: isArabic ? "تواصل معنا" : "Contact", href: `/${locale}/contact` },
//   ];
//   const description = isArabic
//     ? "بنية المعرفة العربية للذكاء الاصطناعي. مبادرة من دار الكتب الجامعية، التي تخدم دول مجلس التعاون الخليجي منذ عام 1986."
//     : "Arabic knowledge infrastructure for AI. An initiative of University Book House, serving the GCC since 1986.";

//   return (
//     <footer className="bg-[var(--color-navy-deep)] text-white" id="site-footer">
//       <div className="container-shell grid gap-10 border-b border-white/10 py-12 md:grid-cols-[1.1fr_1fr] md:items-start">
//         <div className="max-w-md text-start">
//           <Logo alt={dictionary.brand.logoAlt} compact locale={locale} />
//           <p className="mt-5 text-sm leading-7 text-white/70">{description}</p>
//           <a className="mt-4 inline-block rounded text-sm font-semibold text-[#C8B0F2] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8B0F2]" href={`mailto:${siteConfig.contactEmail}`}>
//             {siteConfig.contactEmail}
//           </a>
//         </div>

//         <nav aria-label={isArabic ? "روابط الموقع" : "Site links"}>
//           <ul className="grid gap-x-8 gap-y-4 text-sm sm:grid-cols-2">
//             {links.map((item) => (
//               <li key={item.href}>
//                 <Link className="rounded text-white/75 transition hover:text-white focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#C8B0F2]" href={item.href}>
//                   {item.label}
//                 </Link>
//               </li>
//             ))}
//           </ul>
//         </nav>
//       </div>
//       <div className="container-shell flex flex-col gap-2 py-5 text-xs text-white/55 sm:flex-row sm:items-center sm:justify-between">
//         <p>© {year} {dictionary.brand.name}. {dictionary.footer.rights}</p>
//         <p>{isArabic ? "دار الكتب الجامعية · منذ 1986" : "University Book House · Since 1986"}</p>
//       </div>
//     </footer>
//   );
// }

import Link from "next/link";
import {
  ArrowUpRightIcon,
  EnvelopeSimpleIcon,
} from "@phosphor-icons/react/ssr";

import type { Dictionary, Locale } from "@/lib/i18n";
import { Logo } from "@/components/logo";
import { siteConfig } from "@/lib/site";

type FooterProps = {
  locale: Locale;
  dictionary: Dictionary;
};

export function Footer({ locale, dictionary }: FooterProps) {
  const year = new Date().getFullYear();
  const isArabic = locale === "ar";

  const links = [
    {
      label: isArabic ? "مجموعات المعرفة" : "Knowledge Collections",
      href: `/${locale}/collections`,
    },
    {
      label: isArabic ? "الترخيص" : "Licensing",
      href: `/${locale}/licensing`,
    },
    {
      label: isArabic ? "الحقوق ومصدر المحتوى" : "Rights & Provenance",
      href: `/${locale}/rights-provenance`,
    },
    {
      label: isArabic ? "الناشرون" : "Publishers",
      href: `/${locale}/publishers`,
    },
    {
      label: isArabic ? "تواصل معنا" : "Contact",
      href: `/${locale}/contact`,
    },
  ];

  const description = isArabic
    ? "بنية المعرفة العربية للذكاء الاصطناعي. مبادرة من دار الكتب الجامعية، التي تخدم دول مجلس التعاون الخليجي منذ عام 1986."
    : "Arabic knowledge infrastructure for AI. An initiative of University Book House, serving the GCC since 1986.";

  return (
    <footer
      id="site-footer"
      dir={isArabic ? "rtl" : "ltr"}
      className="relative isolate overflow-hidden bg-[var(--color-navy-deep)] text-white"
    >
      {/* Ambient background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute -top-40 start-1/4 h-80 w-80 rounded-full bg-[var(--color-gold)]/10 blur-[110px]" />
        <div className="absolute -bottom-48 end-0 h-96 w-96 rounded-full bg-[#7542C8]/10 blur-[120px]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:56px_56px] opacity-40" />
      </div>

      <div className="container-shell">
        {/* Main footer */}
        <div className="grid gap-14 border-b border-white/10 py-16 sm:py-20 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">

          {/* Brand */}
          <div className="max-w-lg">
            <Logo
              alt={dictionary.brand.logoAlt}
              compact
              locale={locale}
            />

            <p className="mt-6 max-w-md text-sm leading-8 text-white/65 sm:text-base">
              {description}
            </p>

            {/* Contact */}
            <a
              href={`mailto:${siteConfig.contactEmail}`}
              className="group mt-8 inline-flex items-center gap-3 rounded-lg border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white/85 transition duration-300 hover:border-[var(--color-gold)]/40 hover:bg-white/[0.08] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-focus)]"
            >
              <span className="flex size-9 items-center justify-center rounded-md bg-[var(--color-gold)]/15 text-[#C8B0F2]">
                <EnvelopeSimpleIcon size={19} weight="light" />
              </span>

              <span className="font-medium">
                {siteConfig.contactEmail}
              </span>

              <ArrowUpRightIcon
                size={17}
                weight="light"
                className={`text-white/40 transition group-hover:text-white ${
                  isArabic ? "-rotate-90" : ""
                }`}
              />
            </a>
          </div>

          {/* Navigation */}
          <nav
            aria-label={isArabic ? "روابط الموقع" : "Site navigation"}
            className="lg:pt-2"
          >
            <div className="mb-7 flex items-center gap-3">
              <span className="h-px w-7 bg-[var(--color-gold)]" />
              <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-white/50">
                {isArabic ? "استكشف الموقع" : "Explore"}
              </h2>
            </div>

            <ul className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
              {links.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="group inline-flex items-center gap-2 text-sm text-white/65 transition duration-200 hover:text-white focus-visible:rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-focus)]"
                  >
                    <span>{item.label}</span>

                    <ArrowUpRightIcon
                      size={15}
                      weight="light"
                      className={`opacity-0 transition duration-200 group-hover:translate-x-0.5 group-hover:opacity-100 ${
                        isArabic
                          ? "rotate-[-90deg] group-hover:-translate-x-0.5"
                          : ""
                      }`}
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col gap-4 py-6 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {dictionary.brand.name}. {dictionary.footer.rights}
          </p>

          <p className="font-medium tracking-wide text-white/55">
            {isArabic
              ? "دار الكتب الجامعية · منذ 1986"
              : "University Book House · Since 1986"}
          </p>
        </div>
      </div>
    </footer>
  );
}
