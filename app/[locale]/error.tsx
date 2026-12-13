"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  // useEffect(() => { console.error("[AlAinI] Public route error", { digest: error.digest }); }, [error]);
  useEffect(() => {
  console.error("[AlAinI] Public route error:", {
    message: error.message,
    digest: error.digest,
    stack: error.stack,
    error,
  });
}, [error]);
  return (
    <main id="main-content" className="relative isolate flex min-h-[65vh] items-center justify-center overflow-hidden bg-[#100a18] px-6 py-20 text-white">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-30" style={{ backgroundImage: "radial-gradient(circle at 50% 20%, rgba(154,99,238,.35), transparent 45%)" }} />
      <section className="relative mx-auto max-w-xl text-center">
        <p className="text-xs font-bold uppercase tracking-[.2em] text-violet-300">ALAINI · TEMPORARY ERROR</p>
        <h1 className="mt-5 text-3xl font-semibold leading-tight sm:text-5xl">We couldn’t load this page.</h1>
        <p className="mt-5 text-sm leading-7 text-violet-100/75 sm:text-base">An unexpected error occurred while preparing this page. Please try again or return to the homepage.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button onClick={() => reset()} className="min-h-12 rounded-lg bg-violet-400 px-6 py-3 text-sm font-bold text-[#160e20] transition hover:bg-violet-300">Try again</button>
          <Link href="/en" className="inline-flex min-h-12 items-center rounded-lg border border-white/20 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10">Homepage</Link>
        </div>
      </section>
    </main>
  );
}
