
"use client";

import { useEffect } from "react";

export default function AdminError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Admin application error:", error);
  }, [error]);

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-6">
      <div className="max-w-lg text-center">
        <p className="text-sm font-semibold text-amber-600">
          ADMIN ERROR
        </p>

        <h1 className="mt-4 text-3xl font-bold text-slate-900">
          Something went wrong
        </h1>

        <p className="mt-4 text-slate-600">
          We couldn&apos;t load the administration page.
          Please try again.
        </p>

        <button
          onClick={() => reset()}
          className="mt-8 rounded-lg bg-slate-900 px-6 py-3 font-semibold text-white hover:bg-slate-700"
        >
          Try again
        </button>
      </div>
    </main>
  );
}
