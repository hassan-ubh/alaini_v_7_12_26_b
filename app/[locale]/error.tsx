"use client";

import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Alaini application error:", error);
  }, [error]);

  return (
    <main className="flex min-h-[60vh] items-center justify-center px-6 py-16">
      <div className="max-w-lg text-center">
        <h1 className="text-3xl font-bold text-[#061a37]">
          Something went wrong
        </h1>

        <p className="mt-4 text-gray-600">
          We couldn't load this page. Please try again.
        </p>

        <button
          onClick={() => reset()}
          className="mt-8 rounded-lg bg-[#061a37] px-6 py-3
            font-semibold text-white hover:bg-[#06295a]"
        >
          Try again
        </button>
      </div>
    </main>
  );
}