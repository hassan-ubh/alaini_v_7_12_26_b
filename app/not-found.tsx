import "./globals.css";

import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f8f6fc] px-6 py-12 text-[#211d27]">
      <div className="w-full max-w-2xl text-center">
        {/* Brand */}
        <Link
          href="/en"
          className="inline-block font-serif text-2xl font-semibold tracking-tight text-[#2b1d3b]"
        >
          <img src="/images/logo_o.png" alt="" />
        </Link>

        {/* 404 badge */}
        <div className="mx-auto mt-12 flex size-24 items-center justify-center rounded-full border border-[#e9ddfb] bg-[#f5f0fe] font-serif text-3xl font-semibold text-[#9a63ee]">
          404
        </div>

        {/* Error message */}
        <p className="mt-8 text-xs font-bold uppercase tracking-[0.2em] text-[#9a63ee]">
          Page not found
        </p>

        <h1 className="mt-4 font-serif text-3xl font-medium leading-tight tracking-tight text-[#2b1d3b] sm:text-4xl lg:text-5xl">
          Sorry, we couldn’t find this page
        </h1>

        <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-[#5f5968] sm:text-base">
          The page you are looking for may have been
          moved or no longer exists.
        </p>

        {/* Home button */}
        <Link
          href="/en"
          className="mt-8 inline-flex min-h-12 items-center justify-center rounded-lg bg-[#2b1d3b] px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1b1228] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9a63ee]"
        >
          Back to homepage
        </Link>
      </div>
    </main>
  );
}
