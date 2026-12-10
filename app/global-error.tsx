
"use client";

import { useEffect } from "react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Global application error:", error);
  }, [error]);

  return (
    <html lang="en">
      <body>
        <main className="flex min-h-screen items-center justify-center bg-[#fbfcfe] px-6">
          <div className="max-w-lg text-center">
            <p className="text-sm font-semibold text-[#c89438]">
              APPLICATION ERROR
            </p>

            <h1 className="mt-4 text-3xl font-bold text-[#0b2231]">
              Something went wrong
            </h1>

            <p className="mt-4 text-gray-600">
              An unexpected error occurred. Please try again.
            </p>

            <button
              onClick={() => reset()}
              className="mt-8 rounded-lg bg-[#0b2231] px-6 py-3 font-semibold text-white hover:bg-[#163b50]"
            >
              Try again
            </button>
          </div>
        </main>
      </body>
    </html>
  );
}
