
import type { ReactNode } from "react";

import { requireAdmin } from "@/lib/auth/require-admin";

import { AdminSidebar } from "@/components/admin/admin-sidebar";

export const dynamic = "force-dynamic";

export default async function AdminLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  const admin = await requireAdmin();

  return (
    <div className="min-h-screen bg-slate-50 text-slate-950 lg:grid lg:grid-cols-[16rem_minmax(0,1fr)]">
      <AdminSidebar admin={admin} />

      <main
        className="min-w-0 px-5 py-7 sm:px-8 sm:py-9 lg:px-10 lg:py-10"
        id="admin-content"
      >
        {children}
      </main>
    </div>
  );
}