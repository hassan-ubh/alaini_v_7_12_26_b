"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  Database,
  LayoutDashboard,
  LogOut,
  Settings,
  Upload,
} from "lucide-react";

import { logoutAdmin } from "@/app/(admin)/admin/actions";
type AdminUser = {
  name: string;
  email: string;
};

const navigation = [
  {
    href: "/admin",
    label: "Overview",
    icon: LayoutDashboard,
    disabled: false,
  },
  {
    href: "/admin/catalogue",
    label: "Catalogue",
    icon: BookOpen,
    disabled: true,
  },
  {
    href: "/admin/import",
    label: "Excel import",
    icon: Upload,
    disabled: false,
  },
  {
    href: "/admin/imports",
    label: "Import history",
    icon: Database,
    disabled: false,
  },
  {
    href: "/admin/settings",
    label: "Settings",
    icon: Settings,
    disabled: true,
  },
] as const;

export function AdminSidebar({ admin }: { admin: AdminUser }) {
  const pathname = usePathname();

  function isActive(href: string) {
    return href === "/admin"
      ? pathname === href
      : pathname === href || pathname.startsWith(`${href}/`);
  }

  return (
    <aside className="border-b border-slate-800 bg-[#061a37] text-white lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:border-b-0 lg:border-r">
      {/* Brand */}
      <div className="flex items-center justify-between gap-4 px-5 py-4 lg:px-6 lg:pb-6 lg:pt-7">
        <Link
          aria-label="AlAini homepage"
          className="inline-flex rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-500"
          href="/en"
        >
          <Image
            alt="AlAini"
            className="h-auto w-32 lg:w-36"
            height={251}
            priority
            src="/images/logo_o.png"
            width={992}
          />
        </Link>

        <span className="rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-800 lg:hidden">
          Admin
        </span>
      </div>

      {/* Navigation */}
      <nav
        aria-label="Admin navigation"
        className="flex gap-2 overflow-x-auto px-4 pb-4 [scrollbar-width:thin] lg:block lg:flex-1 lg:overflow-y-auto lg:px-3 lg:pb-0"
      >
        <p className="hidden px-3 pb-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400 lg:block">
          Workspace
        </p>

        {navigation.map(({ href, label, icon: Icon, disabled }) => {
          const active = !disabled && isActive(href);

          const itemClasses =
            "group inline-flex min-h-11 shrink-0 items-center gap-3 rounded-xl px-3.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500 lg:flex lg:w-full";

          if (disabled) {
            return (
              <span
                aria-disabled="true"
                className={`${itemClasses} cursor-not-allowed text-slate-500`}
                key={href}
                title="Not available yet"
              >
                <Icon
                  aria-hidden="true"
                  className="size-[18px] shrink-0 text-slate-500"
                />
                <span>{label}</span>
                <span className="ms-auto hidden rounded-md bg-white/[0.06] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-slate-500 lg:inline">
                  Soon
                </span>
              </span>
            );
          }

          return (
            <Link
              aria-current={active ? "page" : undefined}
              className={[
                itemClasses,
                active
  ? "bg-white/10 font-semibold text-white ring-1 ring-inset ring-white/10"
  : "text-slate-300 hover:bg-white/[0.06] hover:text-white"
              ].join(" ")}
              href={href}
              key={href}
            >
              <Icon
                aria-hidden="true"
                className={[
                  "size-[18px] shrink-0",
                  active
                    ? "text-[#dcae57]"
                    : "text-slate-400 group-hover:text-slate-200",
                ].join(" ")}
              />
              <span>{label}</span>

              {active && (
                <span
                  aria-hidden="true"
                  className="ms-auto hidden size-1.5 rounded-full bg-[#dcae57] lg:block"
                />
              )}
            </Link>
          );
        })}
      </nav>

      {/* Account */}
      <div className="hidden border-t border-white/10 p-4 lg:block">
        <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] p-3">
          <div
            aria-hidden="true"
            className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white/10 text-sm font-semibold text-[#dcae57]"
          >
            {admin.name.trim().charAt(0).toUpperCase() || "A"}
          </div>

          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-white">
              {admin.name}
            </p>
            <p className="mt-0.5 truncate text-xs text-slate-500">
              {admin.email}
            </p>
          </div>
        </div>

        <form action={logoutAdmin} className="mt-2">
          <button
            className="inline-flex min-h-10 w-full items-center gap-3 rounded-lg px-3 text-sm font-medium text-slate-300 transition hover:bg-white/[0.06] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
            type="submit"
          >
            <LogOut aria-hidden="true" className="size-4" />
            Sign out
          </button>
        </form>
      </div>

      {/* Mobile account footer */}
      <div className="border-t border-slate-800 bg-[#061a37] px-5 py-3 lg:hidden">
        <div className="flex items-center justify-between gap-4">
          <div className="min-w-0">
           <p className="truncate text-sm font-semibold text-white">
              {admin.name}
            </p>
            <p className="truncate text-xs text-slate-500">{admin.email}</p>
          </div>

          <form action={logoutAdmin}>
            <button
              aria-label="Sign out"
              className="inline-flex size-10 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-slate-300 transition hover:bg-white/[0.08] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
              type="submit"
            >
              <LogOut aria-hidden="true" className="size-4" />
            </button>
          </form>
        </div>
      </div>
    </aside>
  );
}