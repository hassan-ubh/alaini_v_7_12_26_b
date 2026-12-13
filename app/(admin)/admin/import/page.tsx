import { CircleCheck, ShieldCheck } from "lucide-react";

import { UploadForm } from "./upload-form";

export const maxDuration = 60;

const uploadGuidance = [
  "The first row must contain column headings. For CSV, include a Publisher column.",
  "ISBN or at least one book title must be available for each imported row.",
  "Column order does not matter; the importer reads values by heading.",
  "Additional columns are supported and stored with each book record.",
  "Use unique headings, such as Domain (English) and Domain (Arabic).",
  "Publisher is read from the Publisher column; the worksheet name is used as a fallback for Excel workbooks.",
  "Uploading does not publish anything. Review the validation report and approve the import separately.",
];

export default function CatalogueImportPage() {
  return (
    <div className="mx-auto w-full max-w-4xl">
      <p className="text-sm font-bold uppercase tracking-[0.18em] text-amber-700">Catalogue management</p>
      <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">Import catalogue data</h1>
      <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600">Upload an Excel workbook or CSV file. The data is validated and saved as a draft import; the public catalogue changes only after you review and approve it.</p>

      <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_8px_30px_rgba(15,23,42,0.05)] sm:p-8">
        <div className="flex items-center gap-2 text-sm font-bold text-emerald-700">
          <ShieldCheck aria-hidden="true" className="size-4" />
          Protected administrator upload
        </div>
        <UploadForm />
      </section>

      <p className="mt-5 text-sm text-slate-600">Need a starting file? <a className="font-semibold text-[#6C3BB6] underline underline-offset-4" href="/templates/alaini-catalogue-import-template.csv" download>Download the CSV import template</a>.</p>

      <section className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-5">
        <h2 className="font-extrabold text-slate-950">Before uploading</h2>
        <ul className="mt-3 space-y-2 text-sm text-slate-600">
          {uploadGuidance.map((item) => (
            <li className="flex gap-2" key={item}><CircleCheck aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-amber-700" />{item}</li>
          ))}
        </ul>
      </section>
    </div>
  );
}
