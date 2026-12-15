// import Image from "next/image";
// import Link from "next/link";
// import { redirect } from "next/navigation";
// import { ShieldCheck } from "lucide-react";

// import { getCurrentAdmin } from "@/lib/auth/session";

// import { LoginForm } from "./login-form";

// export const dynamic = "force-dynamic";

// export default async function AdminLoginPage() {
//   const admin = await getCurrentAdmin();

//   if (admin) {
//     redirect("/admin");
//   }

//   return (
//     <main className="relative grid min-h-screen place-items-center overflow-hidden bg-[var(--color-paper)] px-5 py-12 text-[var(--color-ink)]">
//       <section className="relative w-full max-w-md rounded-xl border border-[var(--color-line)] bg-white p-7 shadow-[var(--shadow-card)] sm:p-9">
//         <Link
//           aria-label="Return to AlAini homepage"
//           className="inline-flex rounded-md bg-[var(--color-navy-deep)] p-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-300"
//           href="/en"
//         >
//           <Image
//             alt="AlAini"
//             className="h-auto w-40"
//             height={251}
//             priority
//             src="/images/logo_o.png"
//             width={992}
//           />
//         </Link>

//         <div className="mt-9 flex size-12 items-center justify-center rounded-lg bg-[var(--color-paper)] text-[#7542C8] ring-1 ring-inset ring-[var(--color-line)]">
//           <ShieldCheck aria-hidden="true" className="size-6" />
//         </div>

//         <h1 className="mt-5 text-3xl font-semibold tracking-tight text-[var(--color-ink)]">Admin sign in</h1>
//         <p className="mt-2 text-sm leading-6 text-slate-600">
//           Access is restricted to approved AlAini administrators.
//         </p>

//         <LoginForm />
//       </section>
//     </main>
//   );
// }

import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import {
  ShieldCheck,
  LockKeyhole,
} from "lucide-react";

import { getCurrentAdmin } from "@/lib/auth/session";
import { LoginForm } from "./login-form";

export const dynamic = "force-dynamic";

export default async function AdminLoginPage() {
  const admin = await getCurrentAdmin();

  if (admin) {
    redirect("/admin");
  }

  return (
    <main className="relative isolate grid min-h-screen place-items-center overflow-hidden bg-[var(--color-plum-900)] px-5 py-12 text-[var(--color-neutral-0)]">

      {/* Background effects */}
      <div className="pointer-events-none absolute inset-0 -z-10">

        {/* Subtle grid */}
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />

        {/* Ambient violet lighting */}
        <div className="absolute -left-40 -top-40 size-[500px] rounded-full bg-[var(--color-brand-700)]/20 blur-[130px]" />

        <div className="absolute -bottom-48 -right-40 size-[550px] rounded-full bg-[var(--color-brand-500)]/15 blur-[140px]" />

        <div className="absolute left-1/2 top-1/2 size-[450px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--color-brand-500)]/[0.06] blur-[120px]" />
      </div>

      {/* Main content */}
      <section className="relative w-full max-w-[460px]">

        {/* Top highlight */}
        <div className="absolute -top-px left-1/2 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-[var(--color-brand-400)]/70 to-transparent" />

        <div className="overflow-hidden rounded-2xl border border-white/[0.10] bg-[var(--color-plum-700)]/80 shadow-[0_30px_100px_rgba(0,0,0,0.45)] backdrop-blur-xl">

          <div className="p-7 sm:p-10">

            {/* Brand */}
            <div className="mb-10 flex justify-center">
              <Link
                href="/en"
                aria-label="Return to AlAinI homepage"
                className="rounded-md transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-brand-400)]"
              >
                <Image
                  alt="AlAinI"
                  className="h-auto w-40 sm:w-44"
                  height={251}
                  priority
                  src="/images/logo_o.png"
                  width={992}
                />
              </Link>
            </div>

            {/* Security icon */}
            <div className="mb-7 flex justify-center">
              <div className="relative flex size-20 items-center justify-center rounded-full border border-[var(--color-brand-400)]/30 bg-[var(--color-brand-500)]/[0.08] shadow-[0_0_45px_rgba(154,99,238,0.12)]">

                <div className="absolute inset-2 rounded-full border border-dashed border-[var(--color-brand-400)]/30" />

                <div className="flex size-12 items-center justify-center rounded-full border border-[var(--color-brand-400)]/20 bg-[var(--color-plum-600)]">
                  <ShieldCheck
                    aria-hidden="true"
                    className="size-6 text-[var(--color-brand-300)]"
                  />
                </div>

                <span className="absolute right-1 top-2 size-2 rounded-full bg-[var(--color-brand-400)] shadow-[0_0_12px_var(--color-brand-400)]" />
              </div>
            </div>

            {/* Heading */}
            <div className="mb-8 text-center">
              <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.25em] text-[var(--color-brand-300)]">
                Restricted Access
              </p>

              <h1 className="font-[var(--font-heading)] text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Welcome Back
              </h1>

              <p className="mx-auto mt-3 max-w-xs text-sm leading-6 text-white/55">
                Sign in to access your AlAinI administration workspace.
              </p>
            </div>

            {/* Login form */}
            <LoginForm />

          </div>

          {/* Security footer */}
          <div className="border-t border-white/[0.08] bg-black/10 px-7 py-4 sm:px-10">
            <div className="flex items-center justify-center gap-2 text-xs text-white/40">
              <LockKeyhole className="size-3.5 text-[var(--color-brand-400)]" />
              <span>
                Secure access for authorized administrators only
              </span>
            </div>
          </div>

        </div>

        {/* Page footer */}
        <div className="mt-8 text-center">
          <p className="text-xs tracking-wide text-white/40">
            Advancing Knowledge Since 1986
          </p>

          <p className="mt-2 text-[10px] tracking-[0.18em] text-white/25">
            ALAINI · ARABIC KNOWLEDGE INFRASTRUCTURE
          </p>
        </div>

      </section>
    </main>
  );
}
