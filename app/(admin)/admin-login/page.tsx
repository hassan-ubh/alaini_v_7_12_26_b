import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ShieldCheck } from "lucide-react";

import { getCurrentAdmin } from "@/lib/auth/session";

import { LoginForm } from "./login-form";

export const dynamic = "force-dynamic";

export default async function AdminLoginPage() {
  const admin = await getCurrentAdmin();

  if (admin) {
    redirect("/admin");
  }

  return (
    <main className="relative grid min-h-screen place-items-center overflow-hidden bg-[var(--color-paper)] px-5 py-12 text-[var(--color-ink)]">
      <section className="relative w-full max-w-md rounded-xl border border-[var(--color-line)] bg-white p-7 shadow-[var(--shadow-card)] sm:p-9">
        <Link
          aria-label="Return to AlAini homepage"
          className="inline-flex rounded-md bg-[var(--color-navy-deep)] p-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-300"
          href="/en"
        >
          <Image
            alt="AlAini"
            className="h-auto w-40"
            height={251}
            priority
            src="/images/logo_o.png"
            width={992}
          />
        </Link>

        <div className="mt-9 flex size-12 items-center justify-center rounded-lg bg-[var(--color-paper)] text-[#7542C8] ring-1 ring-inset ring-[var(--color-line)]">
          <ShieldCheck aria-hidden="true" className="size-6" />
        </div>

        <h1 className="mt-5 text-3xl font-semibold tracking-tight text-[var(--color-ink)]">Admin sign in</h1>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          Access is restricted to approved AlAini administrators.
        </p>

        <LoginForm />
      </section>
    </main>
  );
}
