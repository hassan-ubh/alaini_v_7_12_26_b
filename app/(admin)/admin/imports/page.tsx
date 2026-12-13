import Link from "next/link";
import { FileSpreadsheet, Plus } from "lucide-react";

import {
  listCatalogueImports,
  type CatalogueImport,
} from "@/lib/catalogue/repository";

const dateFormatter = new Intl.DateTimeFormat("en-AE", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Dubai" });
const numberFormatter = new Intl.NumberFormat("en-GB");

const statusStyle = {
  READY: "bg-amber-100 text-amber-800",
  APPLIED: "bg-emerald-100 text-emerald-800",
  ARCHIVED: "bg-slate-200 text-slate-700",
} as const;

export default async function ImportHistoryPage() {
  let imports: CatalogueImport[];
  try {
    imports = await listCatalogueImports();
  } catch {
    imports = [];
  }

  return (
    <div className="mx-auto w-full max-w-6xl">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-amber-700">Catalogue management</p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">Import history</h1>
          <p className="mt-3 text-sm text-slate-600">Review draft, current, and previous catalogue uploads.</p>
        </div>
        <Link className="inline-flex min-h-11 w-fit items-center gap-2 rounded-xl bg-amber-700 px-5 text-sm font-bold text-white hover:bg-amber-800" href="/admin/import">
          <Plus aria-hidden="true" className="size-4" /> New import
        </Link>
      </div>

      <section className="mt-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_8px_30px_rgba(15,23,42,0.05)]">
        {imports.length === 0 ? (
          <div className="p-10 text-center">
            <FileSpreadsheet aria-hidden="true" className="mx-auto size-9 text-slate-400" />
            <h2 className="mt-3 font-extrabold text-slate-900">No imports yet</h2>
            <p className="mt-2 text-sm text-slate-500">Run the catalogue migration if needed, then upload your first workbook.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                <tr><th className="px-5 py-4">Workbook</th><th className="px-5 py-4">Status</th><th className="px-5 py-4">Books</th><th className="px-5 py-4">Uploaded</th><th className="px-5 py-4"><span className="sr-only">Open</span></th></tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {imports.map((item) => (
                  <tr key={item.id}>
                    <td className="px-5 py-4"><p className="max-w-xs truncate font-bold text-slate-900">{item.fileName}</p><p className="mt-1 text-xs text-slate-500">{item.createdByName}</p></td>
                    <td className="px-5 py-4"><span className={`rounded-full px-3 py-1 text-xs font-bold ${statusStyle[item.status]}`}>{item.isCurrent ? "CURRENT" : item.status}</span></td>
                    <td className="px-5 py-4 font-semibold text-slate-700">{numberFormatter.format(item.summary.totalBooks)}</td>
                    <td className="whitespace-nowrap px-5 py-4 text-slate-600">{dateFormatter.format(item.createdAt)}</td>
                    <td className="px-5 py-4 text-right"><Link className="font-bold text-amber-700 hover:text-amber-900" href={`/admin/imports/${item.id}`}>Review</Link></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
