"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import type { Locale } from "@/lib/i18n";
import { GlobeIcon } from "@/components/icons";

type LanguageSwitcherProps = {
  locale: Locale;
  className?: string;
};

export function LanguageSwitcher({
  locale,
  className = "",
}: LanguageSwitcherProps) {
  const pathname = usePathname();
  const [isSwitching, setIsSwitching] = useState(false);

  const nextLocale: Locale = locale === "en" ? "ar" : "en";
  const label = locale === "en" ? "العربية" : "English";

  const segments = pathname.split("/");
  segments[1] = nextLocale;

  const href = segments.join("/") || `/${nextLocale}`;

  return (
    <>
      <Link
        aria-label={
          locale === "en" ? "Switch to Arabic" : "Switch to English"
        }
        aria-busy={isSwitching}
        className={`
          inline-flex min-h-10 items-center gap-2 rounded-lg px-2.5
          text-sm font-medium text-white/90
          transition-colors duration-200
          hover:bg-white/10 hover:text-white
          focus-visible:outline-2
          focus-visible:outline-offset-2
          focus-visible:outline-amber-300
          disabled:pointer-events-none
          ${isSwitching ? "pointer-events-none opacity-70" : ""}
          ${className}
        `}
        href={href}
        hrefLang={nextLocale}
        lang={nextLocale}
        onClick={() => {
          setIsSwitching(true);

          document.documentElement.classList.add("language-switching");

          document.cookie =
            `NEXT_LOCALE=${nextLocale}; path=/; max-age=31536000; samesite=lax`;
        }}
      >
        <GlobeIcon
          className={`size-4 ${isSwitching ? "animate-spin" : ""}`}
        />

        <span>{label}</span>
      </Link>

      <div
        aria-hidden="true"
        className={`
          pointer-events-none fixed inset-0 z-[9999]
          bg-[#0b2231]
          transition-opacity duration-200
          ${isSwitching ? "opacity-20" : "opacity-0"}
        `}
      />
    </>
  );
}