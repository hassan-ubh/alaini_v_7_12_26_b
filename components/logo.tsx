import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/lib/i18n";

type LogoProps = {
  locale: Locale;
  alt: string;
  compact?: boolean;
};

export function Logo({ locale, alt, compact = false }: LogoProps) {
  return (
    <Link
      aria-label={alt}
      className="inline-flex shrink-0 items-center rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-300"
      href={`/${locale}`}
    >
      <Image
        alt={alt}
        className={compact ? "h-auto w-[148px] sm:w-[174px]" : "h-auto w-[180px] sm:w-[220px]"}
        height={251}
        priority
        src="/images/logo_o.png"
        width={992}
      />
    </Link>
  );
}
