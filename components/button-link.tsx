import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowIcon } from "@/components/icons";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "light";
  showArrow?: boolean;
  className?: string;
};

const variants = {
  primary: `
    border border-amber-400/40
    bg-linear-to-r from-amber-700 via-amber-700 to-amber-700
    text-white
    shadow-[0_10px_30px_rgba(109,40,217,0.28)]
    hover:border-amber-300/60
    hover:from-amber-600 hover:via-amber-600 hover:to-amber-600
    hover:shadow-[0_16px_40px_rgba(109,40,217,0.38)]
  `,

  secondary: `
    border border-white/20
    bg-white/[0.06]
    text-white
    shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]
    backdrop-blur-md
    hover:border-white/40
    hover:bg-white/[0.1]
    hover:shadow-[0_12px_30px_rgba(0,0,0,0.2)]
  `,

  light: `
    border border-amber-200/80
    bg-white
    text-amber-800
    shadow-[0_8px_24px_rgba(16,45,64,0.08)]
    hover:border-amber-300
    hover:bg-amber-50/80
    hover:text-amber-900
    hover:shadow-[0_14px_32px_rgba(16,45,64,0.14)]
  `,
} as const;

export function ButtonLink({
  href,
  children,
  variant = "primary",
  showArrow = false,
  className = "",
}: ButtonLinkProps) {
  return (
    <Link
    
    href={href}
    className={`
      group relative isolate inline-flex min-h-11
      items-center justify-center gap-2.5
      overflow-hidden rounded-xl
      px-5 py-2.5
      text-sm font-semibold tracking-[-0.01em]
      transition-all duration-300 ease-out
      hover:-translate-y-0.5
      active:translate-y-0 active:scale-[0.98]
      focus-visible:outline-none
      focus-visible:ring-2
      focus-visible:ring-amber-400
      focus-visible:ring-offset-2
      ${variants[variant]}
        ${className}
        `}
        >
      {variant === "primary" ? (
        <>
          <span
            aria-hidden="true"
            className="
            pointer-events-none absolute inset-0 -z-10
            bg-linear-to-b from-white/15 via-transparent to-black/10
            "
          />

          <span
            aria-hidden="true"
            className="
            pointer-events-none absolute inset-y-0 -left-1/2 -z-10
            w-1/3 skew-x-[-20deg]
            bg-linear-to-r from-transparent via-white/20 to-transparent
            transition-all duration-700 ease-out
            group-hover:left-[120%]
            "
          />
        </>
      ) : null}

      <span className="relative">{children}</span>

      {showArrow ? (
        <ArrowIcon
        className="
        rtl-flip relative size-4 shrink-0
        transition-transform duration-300
        group-hover:translate-x-1
        rtl:group-hover:-translate-x-1
        "
        />
      ) : null}
    </Link>
  );
}
