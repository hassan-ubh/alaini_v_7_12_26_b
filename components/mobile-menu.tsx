"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import type { Locale } from "@/lib/i18n";
import { CloseIcon, MenuIcon } from "@/components/icons";
import { LanguageSwitcher } from "@/components/language-switcher";

type NavItem = {
  label: string;
  href: string;
};

type MobileMenuProps = {
  locale: Locale;
  items: NavItem[];
  openLabel: string;
  closeLabel: string;
  requestAccessLabel: string;
};

export function MobileMenu({
  locale,
  items,
  openLabel,
  closeLabel,
  requestAccessLabel,
}: MobileMenuProps) {
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const openerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const previousBodyOverflow = document.body.style.overflow;
    const previousHtmlOverflow = document.documentElement.style.overflow;

    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    const dialog = dialogRef.current;
    const focusableSelector = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
    const focusFirst = () => dialog?.querySelector<HTMLElement>(focusableSelector)?.focus();
    const focusTimer = window.requestAnimationFrame(focusFirst);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        return;
      }
      if (event.key !== "Tab" || !dialog) return;
      const focusable = Array.from(dialog.querySelectorAll<HTMLElement>(focusableSelector))
        .filter((element) => element.offsetParent !== null);
      if (focusable.length === 0) {
        event.preventDefault();
        dialog.focus();
        return;
      }
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && (document.activeElement === first || !dialog.contains(document.activeElement))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (document.activeElement === last || !dialog.contains(document.activeElement))) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      window.cancelAnimationFrame(focusTimer);
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      openerRef.current?.focus();
    };
  }, [open]);

  const closeMenu = () => setOpen(false);

  const menuOverlay = (
    <div
      aria-hidden={!open}
      className={`
        fixed inset-0 z-[9999]
        transition-[visibility] duration-300
        ${
          open
            ? "pointer-events-auto visible"
            : "pointer-events-none invisible"
        }
      `}
    >
      {/* Background overlay */}
      <button
        type="button"
        aria-label={closeLabel}
        onClick={closeMenu}
        className={`
          absolute inset-0
          bg-[#05030d]/70
          backdrop-blur-md
          transition-opacity duration-300 ease-out
          ${open ? "opacity-100" : "opacity-0"}
        `}
      />

      {/* Menu panel */}
      <div
        id="mobile-navigation"
        ref={dialogRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-label={openLabel}
        className={`
          absolute inset-x-3 top-3
          mx-auto max-w-md
          max-h-[calc(100dvh-1.5rem)]
          overflow-y-auto overscroll-contain
          rounded-3xl
          border border-white/10
          bg-[#0c081f]/95
          p-3
          shadow-[0_30px_100px_rgba(0,0,0,0.65)]
          backdrop-blur-2xl
          transition-all duration-300 ease-out
          ${
            open
              ? "translate-y-0 scale-100 opacity-100"
              : "-translate-y-3 scale-[0.98] opacity-0"
          }
        `}
      >
        {/* Menu heading */}
        <div className="flex items-center justify-between px-2 pb-2">
          <span className="text-sm font-semibold text-white/60">
            {openLabel}
          </span>

          <button
            type="button"
            aria-label={closeLabel}
            onClick={closeMenu}
            className="
              inline-flex size-10 items-center justify-center
              rounded-xl
              border border-white/10
              bg-white/[0.05]
              text-white
              transition-colors duration-200
              hover:bg-white/[0.1]
              focus-visible:outline-none
              focus-visible:ring-2
              focus-visible:ring-amber-300
            "
          >
            <CloseIcon className="size-5" />
          </button>
        </div>

        <nav aria-label={openLabel}>
          <div className="space-y-1">
            {items.map((item, index) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={closeMenu}
                className={`
                  group flex min-h-12 items-center
                  rounded-xl px-4
                  text-[15px] font-medium
                  text-white/75
                  transition-all duration-200
                  hover:bg-white/[0.07]
                  hover:text-white
                  focus-visible:outline-none
                  focus-visible:ring-2
                  focus-visible:ring-amber-300
                  ${
                    open
                      ? "translate-y-0 opacity-100"
                      : "-translate-y-1 opacity-0"
                  }
                `}
                style={{
                  transitionDelay: open
                    ? `${60 + index * 30}ms`
                    : "0ms",
                }}
              >
                <span className="flex-1">{item.label}</span>

                <span
                  aria-hidden="true"
                  className="
                    text-white/25
                    transition-transform duration-200
                    group-hover:translate-x-1
                    group-hover:text-white/60
                    rtl:group-hover:-translate-x-1
                  "
                >
                  {locale === "ar" ? "←" : "→"}
                </span>
              </Link>
            ))}
          </div>

          <div className="my-3 h-px bg-white/10" />

          <div className="grid gap-2">
            <LanguageSwitcher
              locale={locale}
              className="
                min-h-11 justify-center
                rounded-xl
                border border-white/10
                bg-white/[0.04]
                hover:bg-white/[0.08]
              "
            />

            <Link
              href={`/${locale}/contact`}
              onClick={closeMenu}
              className="
                inline-flex min-h-12 items-center justify-center
                rounded-xl
                bg-amber-600
                px-5
                text-sm font-semibold text-white
                shadow-[0_12px_32px_rgba(182,139,76,0.28)]
                transition-all duration-200
                hover:bg-amber-500
                hover:shadow-[0_16px_38px_rgba(182,139,76,0.38)]
                focus-visible:outline-none
                focus-visible:ring-2
                focus-visible:ring-amber-300
              "
            >
              {requestAccessLabel}
            </Link>
          </div>
        </nav>
      </div>
    </div>
  );

  return (
    <div className="min-[1150px]:hidden">
      <button
        ref={openerRef}
        type="button"
        aria-haspopup="dialog"
        aria-controls="mobile-navigation"
        aria-expanded={open}
        aria-label={open ? closeLabel : openLabel}
        onClick={() => setOpen(true)}
        className="
          inline-flex size-10 items-center justify-center
          rounded-xl
          border border-white/15
          bg-white/[0.06]
          text-white
          backdrop-blur-md
          transition-colors duration-200
          hover:border-white/25
          hover:bg-white/[0.12]
          focus-visible:outline-none
          focus-visible:ring-2
          focus-visible:ring-amber-300
        "
      >
        <MenuIcon className="size-5" />
      </button>

      {open ? createPortal(menuOverlay, document.body) : null}
    </div>
  );
}
