import Link from "next/link";

export default function AdminNotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#100a18] px-6 py-16 text-white">
      <section className="max-w-lg text-center">
        <p className="text-xs font-bold uppercase tracking-[.2em] text-violet-300">ALAINI · ADMINISTRATION</p>
        <p className="mt-8 text-6xl font-semibold tracking-tight text-violet-300">404</p>
        <h1 className="mt-5 text-3xl font-semibold">Admin page not found</h1>
        <p className="mt-4 text-sm leading-7 text-violet-100/75">This administration page does not exist or may have moved.</p>
        <Link href="/admin" className="mt-8 inline-flex min-h-12 items-center rounded-lg bg-violet-400 px-6 py-3 text-sm font-bold text-[#160e20] hover:bg-violet-300">Back to dashboard</Link>
      </section>
    </main>
  );
}
