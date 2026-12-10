"use server";

import { redirect } from "next/navigation";

import { requireAdmin } from "@/lib/auth/require-admin";
import { createCatalogueImport } from "@/lib/catalogue/repository";
import { parseCatalogueWorkbook } from "@/lib/catalogue/parse-workbook";

const MAX_FILE_BYTES = 3_750_000;
const XLSX_MIME = "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";

export type UploadState = { error?: string };

export async function uploadCatalogue(
  _previousState: UploadState,
  formData: FormData,
): Promise<UploadState> {
  const admin = await requireAdmin();
  const value = formData.get("workbook");

  if (!(value instanceof File) || value.size === 0) {
    return { error: "Choose an Excel .xlsx workbook or a .csv file." };
  }
  const fileName = value.name.toLowerCase();
  const isXlsx = fileName.endsWith(".xlsx");
  const isCsv = fileName.endsWith(".csv");
  if (!isXlsx && !isCsv) {
    return { error: "Upload an .xlsx workbook or .csv file. Macro-enabled Excel files are not accepted." };
  }
  if (value.size > MAX_FILE_BYTES) {
    return { error: "The selected file is too large. The current upload limit is 3.75 MB." };
  }
  if (isXlsx && value.type && value.type !== XLSX_MIME && value.type !== "application/octet-stream") {
    return { error: "The selected file is not recognized as an Excel workbook." };
  }
  if (isCsv && value.type && value.type !== "text/csv" && value.type !== "application/csv" && value.type !== "text/comma-separated-values" && value.type !== "application/vnd.ms-excel" && value.type !== "application/octet-stream" && value.type !== "text/plain") {
    return { error: "The selected file is not recognized as a CSV file." };
  }

  let importId: string;
  try {
    const buffer = Buffer.from(await value.arrayBuffer());
    if (isXlsx && (buffer[0] !== 0x50 || buffer[1] !== 0x4b)) {
      return { error: "The file contents are not a valid .xlsx workbook." };
    }
    if (isCsv && buffer.includes(0x00)) {
      return { error: "The CSV contains binary data and could not be read as text." };
    }
    const parsed = await parseCatalogueWorkbook(buffer, value.name);
    importId = await createCatalogueImport(
      admin.id,
      value.name.slice(0, 255),
      value.size,
      parsed,
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : "The workbook could not be processed.";
    if (message.includes("catalogue_imports")) {
      return { error: "Catalogue tables are not ready. Run npm run db:catalogue:migrate once, then try again." };
    }
    if (message.startsWith("The workbook") || message.startsWith("Worksheet") || message.startsWith("No book")) {
      return { error: message.slice(0, 300) };
    }
    console.error("Catalogue import failed", error);
    return { error: "The workbook could not be processed. Check its structure and try again." };
  }

  redirect(`/admin/imports/${importId}`);
}
