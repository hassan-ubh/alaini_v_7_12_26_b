import Link from "next/link";
import { notFound } from "next/navigation";
import { AlertTriangle, ArrowLeft, BookOpen, Building2, CheckCircle2, CircleAlert, Trash2 } from "lucide-react";

import { getCatalogueImport } from "@/lib/catalogue/repository";

import { applyImport, discardImport } from "./actions";

const numberFormatter = new Intl.NumberFormat("en-GB");

type PageProps = { params: Promise<{ id: string }>; searchParams: Promise<{ applied?: string }> };

export default async function ImportReviewPage({ params, searchParams }: PageProps) {
  const { id } = await params;
  const query = await searchParams;
  if (!/^[0-9a-f-]{36}$/i.test(id)) notFound();
  const item = await getCatalogueImport(id);
  if (!item) notFound();
  const validation = item.validation;
  const issues = [
    { label: "Duplicate ISBN groups", value: item.summary.duplicateIsbnCount },
    { label: "Invalid ISBN records", value: item.summary.invalidIsbnCount },
    { label: "Records without ISBN", value: item.summary.booksWithoutIsbnCount },
  ];

  return (
    <div className="mx-auto w-full max-w-6xl">
      <Link className="inline-flex items-center gap-2 text-sm font-bold text-amber-700 hover:text-amber-900" href="/admin/imports"><ArrowLeft aria-hidden="true" className="size-4" /> Import history</Link>

      {query.applied === "1" ? (
        <div className="mt-5 flex gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm font-semibold text-emerald-800"><CheckCircle2 aria-hidden="true" className="size-5 shrink-0" />This catalogue is now live. Public statistics use this import immediately.</div>
      ) : null}

      <div className="mt-6 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-amber-700">Import review</p>
          <h1 className="mt-2 truncate text-3xl font-extrabold tracking-tight text-slate-950">{item.fileName}</h1>
          <p className="mt-2 text-sm text-slate-500">Uploaded by {item.createdByName} · {(item.fileSize / 1_000_000).toFixed(2)} MB</p>
        </div>
        <span className={`w-fit rounded-full px-4 py-2 text-xs font-extrabold ${item.isCurrent ? "bg-emerald-100 text-emerald-800" : item.status === "READY" ? "bg-amber-100 text-amber-800" : "bg-slate-200 text-slate-700"}`}>{item.isCurrent ? "CURRENT CATALOGUE" : item.status}</span>
      </div>

      <section className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Books", value: item.summary.totalBooks, icon: BookOpen },
          { label: "Publishers", value: item.summary.totalPublishers, icon: Building2 },
          { label: "Domains", value: item.summary.totalDomains, icon: CheckCircle2 },
          { label: "Quality flags", value: issues.reduce((sum, issue) => sum + issue.value, 0), icon: CircleAlert },
        ].map(({ label, value, icon: Icon }) => (
          <article className="rounded-2xl border border-slate-200 bg-white p-5" key={label}><Icon aria-hidden="true" className="size-5 text-amber-700" /><p className="mt-4 text-3xl font-extrabold">{numberFormatter.format(value)}</p><p className="mt-1 text-sm text-slate-500">{label}</p></article>
        ))}
      </section>

      <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <h2 className="text-xl font-extrabold">Validation report</h2>
        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          {issues.map((issue) => <div className="rounded-xl bg-amber-50 p-4" key={issue.label}><p className="text-2xl font-extrabold text-amber-900">{numberFormatter.format(issue.value)}</p><p className="mt-1 text-sm text-amber-800">{issue.label}</p></div>)}
        </div>
        <p className="mt-4 text-sm leading-6 text-slate-500">Quality flags do not block activation because the current source workbook contains similar records. Review the samples below before applying.</p>
      </section>

      <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <h2 className="text-xl font-extrabold">Worksheet results</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="min-w-full text-left text-sm"><thead className="border-b border-slate-200 text-xs uppercase text-slate-500"><tr><th className="py-3 pr-5">Worksheet / publisher</th><th className="py-3 pr-5">Books</th><th className="py-3">Skipped rows</th></tr></thead><tbody className="divide-y divide-slate-100">{validation.sheets.map((sheet) => <tr key={sheet.sheet}><td className="py-3 pr-5 font-semibold text-slate-800">{sheet.sheet}</td><td className="py-3 pr-5">{numberFormatter.format(sheet.importedBooks)}</td><td className="py-3">{numberFormatter.format(sheet.skippedRows)}</td></tr>)}</tbody></table>
        </div>
      </section>

      {validation.invalidIsbns.length > 0 ? (
        <section className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-6">
          <h2 className="flex items-center gap-2 font-extrabold text-amber-950"><AlertTriangle aria-hidden="true" className="size-5" /> Invalid ISBN sample</h2>
          <div className="mt-4 overflow-x-auto"><table className="min-w-full text-left text-sm"><thead className="border-b border-amber-200 text-xs uppercase text-amber-800"><tr><th className="py-3 pr-5">ISBN</th><th className="py-3 pr-5">Publisher</th><th className="py-3">Title</th></tr></thead><tbody className="divide-y divide-amber-200/60">{validation.invalidIsbns.slice(0, 20).map((record, index) => <tr key={`${record.isbn}-${index}`}><td className="py-3 pr-5 font-mono">{record.isbn}</td><td className="py-3 pr-5">{record.publisher}</td><td className="py-3">{record.titleEnglish || record.titleOriginal || "—"}</td></tr>)}</tbody></table></div>
          {validation.samplesAreLimited ? <p className="mt-3 text-xs text-amber-800">Only a limited sample is stored and shown.</p> : null}
        </section>
      ) : null}

      {item.status === "READY" ? (
        <section className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-6 sm:flex sm:items-center sm:justify-between sm:gap-6">
          <div><h2 className="font-extrabold text-slate-950">Ready to replace the live catalogue?</h2><p className="mt-2 text-sm leading-6 text-slate-600">Applying is atomic. The current import is kept as archived history and this draft becomes the public data source.</p></div>
          <div className="mt-5 flex shrink-0 flex-wrap gap-3 sm:mt-0">
            <form action={discardImport}><input name="id" type="hidden" value={item.id} /><button className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 text-sm font-bold text-slate-700 hover:bg-slate-50" type="submit"><Trash2 aria-hidden="true" className="size-4" />Discard</button></form>
            <form action={applyImport}><input name="id" type="hidden" value={item.id} /><button className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-amber-700 px-5 text-sm font-bold text-white hover:bg-amber-800" type="submit"><CheckCircle2 aria-hidden="true" className="size-4" />Apply catalogue</button></form>
          </div>
        </section>
      ) : null}
    </div>
  );
}
