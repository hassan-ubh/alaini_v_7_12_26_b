"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function AdminRootError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error("[AlAinI admin] Route failed", { digest: error.digest });
  }, [error]);

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#100a18] px-6 py-16 text-white">
      <section className="w-full max-w-lg text-center">
        <p className="text-xs font-bold uppercase tracking-[.2em] text-violet-300">ALAINI · ADMINISTRATION</p>
        <h1 className="mt-5 text-3xl font-semibold sm:text-4xl">The admin page could not be loaded.</h1>
        <p className="mt-4 text-sm leading-7 text-violet-100/75">Your session and catalogue data have not been changed by this screen. Try again, or return to sign in.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button onClick={() => reset()} className="min-h-12 rounded-lg bg-violet-400 px-6 py-3 text-sm font-bold text-[#160e20] hover:bg-violet-300">Try again</button>
          <Link href="/admin-login" className="inline-flex min-h-12 items-center rounded-lg border border-white/20 px-6 py-3 text-sm font-semibold hover:bg-white/10">Sign in</Link>
        </div>
      </section>
    </main>
  );
}
