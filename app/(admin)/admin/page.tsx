
import {
  BookOpen,
  Building2,
  CircleAlert,
  FileSpreadsheet,
  ShieldCheck,
  Upload,
} from "lucide-react";

import staticSummary from "@/data/generated/catalogue-summary.json";
import { getCurrentCatalogueSummaryResult } from "@/lib/catalogue/repository";

const numberFormatter = new Intl.NumberFormat("en-GB");

export default async function AdminDashboardPage() {
  const catalogueResult = await getCurrentCatalogueSummaryResult();
  const liveSummary = catalogueResult.status === "active" ? catalogueResult.summary : null;
  const summary = liveSummary ?? staticSummary;

  const statistics = [
    {
      label: "Catalogue books",
      value: summary.totalBooks,
      icon: BookOpen,
      tone: "bg-blue-50 text-blue-700",
    },
    {
      label: "Publishers",
      value: summary.totalPublishers,
      icon: Building2,
      tone: "bg-violet-50 text-violet-700",
    },
    {
      label: "Invalid ISBN records",
      value: summary.invalidIsbnCount,
      icon: CircleAlert,
      tone: "bg-amber-50 text-amber-700",
    },
    {
      label: "Missing ISBN records",
      value: summary.booksWithoutIsbnCount,
      icon: FileSpreadsheet,
      tone: "bg-rose-50 text-rose-700",
    },
  ] as const;

  return (
    <div className="mx-auto w-full max-w-7xl">
      <header className="flex flex-col gap-5 border-b border-slate-200 pb-7 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-700">
            AlAini · Administration
          </p>

          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
            Catalogue overview
          </h1>

          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600">
            Review catalogue coverage and data quality before making a
            catalogue available to clients.
          </p>
        </div>

        <div className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-2 text-sm font-medium text-emerald-800">
          <ShieldCheck aria-hidden="true" className="size-4" />
          Protected session
        </div>
      </header>

      {catalogueResult.status === "unavailable" ? (
        <div role="alert" className="mt-6 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm leading-6 text-rose-900">
          <strong className="font-semibold">Database connection unavailable.</strong>{" "}
          The figures below are sample reference data and must not be treated as the active catalogue. Check the database connection and server logs.
        </div>
      ) : catalogueResult.status === "empty" ? (
        <div role="status" className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-950">
          No approved catalogue is active. The figures below are sample reference data until an import is approved.
        </div>
      ) : null}

      <section aria-labelledby="catalogue-statistics" className="mt-8">
        <div className="mb-4 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <h2
            id="catalogue-statistics"
            className="text-lg font-semibold text-slate-950"
          >
            Catalogue statistics
          </h2>

          <p className="text-sm text-slate-500">
            {liveSummary
              ? "Currently activated catalogue"
              : "Generated sample data"}
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {statistics.map(({ label, value, icon: Icon, tone }) => (
            <article
              key={label}
              className="rounded-2xl border border-slate-200 bg-white p-5 transition-shadow hover:shadow-md"
            >
              <div className="flex items-start justify-between gap-3">
                <p className="text-sm font-medium text-slate-600">{label}</p>

                <span
                  className={`flex size-10 shrink-0 items-center justify-center rounded-xl ${tone}`}
                >
                  <Icon aria-hidden="true" className="size-5" />
                </span>
              </div>

              <p className="mt-5 text-3xl font-semibold tracking-tight text-slate-950 tabular-nums">
                {numberFormatter.format(value)}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section
        aria-labelledby="catalogue-import"
        className="mt-8 overflow-hidden rounded-2xl border border-slate-200 bg-white"
      >
        <div className="flex flex-col gap-5 p-6 sm:flex-row sm:items-start sm:justify-between sm:p-8">
          <div className="flex gap-4">
            <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-700">
              <Upload aria-hidden="true" className="size-5" />
            </div>

            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-amber-700">
                Catalogue management
              </p>

              <h2
                id="catalogue-import"
                className="mt-2 text-xl font-semibold tracking-tight text-slate-950"
              >
                Import and verify catalogue data
              </h2>

              <p className="mt-2 text-sm leading-6 text-slate-600">
                The catalogue import workflow can accept an XLSX or CSV file,
                validate its records, and prepare an approval review. The
                public catalogue should only change after an administrator
                approves the import.
              </p>
            </div>
          </div>

          <span className="inline-flex w-fit shrink-0 items-center rounded-full border border-amber-200 bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-800">
            Import workflow not connected
          </span>
        </div>

        <div className="border-t border-slate-100 bg-slate-50/70 px-6 py-4 sm:px-8">
          <p className="text-sm text-slate-500">
            {liveSummary
              ? "Live figures are shown from the currently activated catalogue."
              : "Sample figures are shown until a catalogue is imported and activated."}
          </p>
        </div>
      </section>
    </div>
  );
}