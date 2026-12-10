// import type { ReactNode } from "react";
// import Image from "next/image";
// import Link from "next/link";
// import {
//   BookOpen,
//   Database,
//   LayoutDashboard,
//   LogOut,
//   Settings,
//   Upload,
// } from "lucide-react";

// import { requireAdmin } from "@/lib/auth/require-admin";

// import { logoutAdmin } from "./actions";

// export const dynamic = "force-dynamic";

// const navigation = [
//   { href: "/admin", label: "Overview", icon: LayoutDashboard, disabled: false },
//   { href: "/admin/catalogue", label: "Catalogue", icon: BookOpen, disabled: true },
//   { href: "/admin/import", label: "Excel import", icon: Upload, disabled: false },
//   { href: "/admin/imports", label: "Import history", icon: Database, disabled: false },
//   { href: "/admin/settings", label: "Settings", icon: Settings, disabled: true },
// ] as const;

// export default async function AdminLayout({
//   children,
// }: Readonly<{ children: ReactNode }>) {
//   const admin = await requireAdmin();

//   return (
//     <div className="min-h-screen bg-slate-100 text-slate-950 lg:grid lg:grid-cols-[17rem_1fr]">
//       <aside className="border-b border-white/10 bg-[#0b2231] px-5 py-5 text-white lg:sticky lg:top-0 lg:h-screen lg:border-b-0 lg:border-r lg:px-6 lg:py-7">
//         <div className="flex items-center justify-between gap-4 lg:block">
//           <Link
//             aria-label="AlAini homepage"
//             className="inline-flex rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-300"
//             href="/en"
//           >
//             <Image
//               alt="AlAini"
//               className="h-auto w-36"
//               height={251}
//               priority
//               src="/images/logo_o.png"
//               width={992}
//             />
//           </Link>
//           <span className="rounded-full bg-amber-500/15 px-3 py-1 text-xs font-bold text-amber-200 ring-1 ring-inset ring-amber-400/20 lg:mt-5 lg:inline-flex">
//             Administration
//           </span>
//         </div>

//         <nav aria-label="Admin navigation" className="mt-6 flex gap-2 overflow-x-auto pb-1 lg:mt-10 lg:block lg:space-y-2 lg:overflow-visible">
//           {navigation.map(({ href, label, icon: Icon, disabled }) => {
//             const classes =
//               "inline-flex min-h-11 shrink-0 items-center gap-3 rounded-xl px-4 text-sm font-semibold transition lg:flex";

//             if (disabled) {
//               return (
//                 <span
//                   aria-disabled="true"
//                   className={`${classes} cursor-not-allowed text-slate-600`}
//                   key={href}
//                   title="Available in the catalogue management phase"
//                 >
//                   <Icon aria-hidden="true" className="size-4" />
//                   {label}
//                 </span>
//               );
//             }

//             return (
//               <Link
//                 className={`${classes} bg-amber-500/15 text-amber-100 ring-1 ring-inset ring-amber-400/20 hover:bg-amber-500/25`}
//                 href={href}
//                 key={href}
//               >
//                 <Icon aria-hidden="true" className="size-4" />
//                 {label}
//               </Link>
//             );
//           })}
//         </nav>

//         <div className="mt-6 border-t border-white/10 pt-5 lg:absolute lg:bottom-7 lg:left-6 lg:right-6">
//           <p className="truncate text-sm font-semibold text-white">{admin.name}</p>
//           <p className="mt-1 truncate text-xs text-slate-500">{admin.email}</p>
//           <form action={logoutAdmin} className="mt-4">
//             <button
//               className="inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 text-sm font-semibold text-slate-300 transition hover:border-white/20 hover:bg-white/[0.08] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
//               type="submit"
//             >
//               <LogOut aria-hidden="true" className="size-4" />
//               Sign out
//             </button>
//           </form>
//         </div>
//       </aside>

//       <main className="min-w-0 px-5 py-8 sm:px-8 lg:px-10 lg:py-10" id="admin-content">
//         {children}
//       </main>
//     </div>
//   );
// }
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