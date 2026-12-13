"use client";
import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { FileSpreadsheet, LoaderCircle, Upload } from "lucide-react";

import { uploadCatalogue, type UploadState } from "./actions";

const initialState: UploadState = {};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-amber-700 px-5 text-sm font-bold text-white transition hover:bg-amber-800 disabled:cursor-wait disabled:opacity-70"
      disabled={pending}
      type="submit"
    >
      {pending ? <LoaderCircle aria-hidden="true" className="size-4 animate-spin" /> : <Upload aria-hidden="true" className="size-4" />}
      {pending ? "Validating and saving…" : "Upload and validate"}
    </button>
  );
}

export function UploadForm() {
  const [state, action] = useActionState(uploadCatalogue, initialState);
  return (
    <form action={action} className="mt-7 space-y-5">
      <label className="block rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 p-6 transition hover:border-amber-400" htmlFor="workbook">
        <span className="flex items-start gap-4">
          <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
            <FileSpreadsheet aria-hidden="true" className="size-5" />
          </span>
          <span>
            <span className="block text-sm font-bold text-slate-900">Select a catalogue file</span>
            <span className="mt-1 block text-sm leading-6 text-slate-500">.xlsx or .csv, up to 3.75 MB. The first row must contain headings. Excel workbooks can use one publisher per worksheet; CSV files should include a Publisher column.</span>
          </span>
        </span>
        <input
          accept=".xlsx,.csv,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,text/csv"
          className="mt-5 block w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm file:mr-4 file:rounded-lg file:border-0 file:bg-amber-100 file:px-3 file:py-2 file:font-bold file:text-amber-700"
          id="workbook"
          name="workbook"
          required
          type="file"
        />
      </label>

      {state.error ? (
        <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700" role="alert">{state.error}</p>
      ) : null}

      <SubmitButton />
    </form>
  );
}
