import "server-only";
import { getDatabase } from "@/lib/db";

import type {
  CatalogueBook,
  CatalogueSummary,
  CatalogueValidation,
  ParsedCatalogue,
} from "./parse-workbook";

export type ImportStatus = "READY" | "APPLIED" | "ARCHIVED";

export type CatalogueImport = {
  id: string;
  fileName: string;
  fileSize: number;
  status: ImportStatus;
  summary: CatalogueSummary;
  validation: CatalogueValidation;
  createdAt: Date;
  appliedAt: Date | null;
  createdByName: string;
  createdByEmail: string;
  isCurrent: boolean;
};

type ImportRow = {
  id: string;
  file_name: string;
  file_size: number;
  status: ImportStatus;
  summary: CatalogueSummary;
  validation: CatalogueValidation;
  created_at: Date;
  applied_at: Date | null;
  created_by_name: string;
  created_by_email: string;
  is_current: boolean;
};

function mapImport(row: ImportRow): CatalogueImport {
  return {
    id: row.id,
    fileName: row.file_name,
    fileSize: row.file_size,
    status: row.status,
    summary: row.summary,
    validation: row.validation,
    createdAt: row.created_at,
    appliedAt: row.applied_at,
    createdByName: row.created_by_name,
    createdByEmail: row.created_by_email,
    isCurrent: row.is_current,
  };
}

function toDatabaseBook(importId: string, book: CatalogueBook) {
  return {
    import_id: importId,
    source_id: book.sourceId,
    publisher: book.publisher,
    publisher_from_column: book.publisherFromColumn,
    sheet: book.sheet,
    excel_row: book.excelRow,
    isbn: book.isbn,
    isbn_status: book.isbnStatus,
    language_mode: book.languageMode,
    language: book.language,
    title_original: book.titleOriginal,
    title_english: book.titleEnglish,
    formats: book.formats,
    page_count: book.pageCount,
    word_count: book.wordCount,
    author: book.author,
    content_type: book.contentType,
    category: book.category,
    domain: book.domain,
    domain_arabic: book.domainArabic,
    // postgres.js serializes this object for the PostgreSQL JSONB column.
    source_fields: book.sourceFields,
    publication_year: book.publicationYear,
    book_date: book.bookDate,
    tier: book.tier,
    comments: book.comments,
  };
}

export async function createCatalogueImport(
  adminId: string,
  fileName: string,
  fileSize: number,
  parsed: ParsedCatalogue,
) {
  const sql = getDatabase();
  return sql.begin(async (transaction) => {
    const imports = await transaction<{ id: string }[]>`
      insert into catalogue_imports (
        created_by, file_name, file_size, status, summary, validation
      ) values (
        ${adminId}::uuid,
        ${fileName},
        ${fileSize},
        'READY',
        ${transaction.json(parsed.summary)},
        ${transaction.json(parsed.validation)}
      )
      returning id
    `;
    const importId = imports[0].id;
    const columns = [
      "import_id", "source_id", "publisher", "publisher_from_column", "sheet",
      "excel_row", "isbn", "isbn_status", "language_mode", "language",
      "title_original", "title_english", "formats", "page_count", "word_count",
      "author", "content_type", "category", "domain", "domain_arabic",
      "source_fields", "publication_year", "book_date", "tier", "comments",
    ] as const;

    for (let index = 0; index < parsed.books.length; index += 500) {
      const rows = parsed.books.slice(index, index + 500).map((book) =>
        toDatabaseBook(importId, book),
      );
      await transaction`insert into catalogue_books ${transaction(rows, ...columns)}`;
    }

    return importId;
  });
}

const importSelect = `
  select
    i.id,
    i.file_name,
    i.file_size::int,
    i.status,
    i.summary,
    i.validation,
    i.created_at,
    i.applied_at,
    a.name as created_by_name,
    a.email as created_by_email,
    (s.current_import_id = i.id) as is_current
  from catalogue_imports i
  join admins a on a.id = i.created_by
  left join catalogue_settings s on s.id = 1
`;

export async function listCatalogueImports() {
  const sql = getDatabase();
  const rows = await sql.unsafe<ImportRow[]>(`${importSelect} order by i.created_at desc limit 50`);
  return rows.map(mapImport);
}

export async function getCatalogueImport(id: string) {
  const sql = getDatabase();
  const rows = await sql.unsafe<ImportRow[]>(`${importSelect} where i.id = $1::uuid limit 1`, [id]);
  return rows[0] ? mapImport(rows[0]) : null;
}

export async function activateCatalogueImport(id: string) {
  const sql = getDatabase();
  await sql.begin(async (transaction) => {
    const target = await transaction<{ status: ImportStatus }[]>`
      select status from catalogue_imports where id = ${id}::uuid for update
    `;
    if (!target[0]) throw new Error("Import not found.");
    if (target[0].status !== "READY") throw new Error("Only a ready import can be applied.");

    await transaction`update catalogue_imports set status = 'ARCHIVED' where status = 'APPLIED'`;
    await transaction`
      update catalogue_imports
      set status = 'APPLIED', applied_at = now()
      where id = ${id}::uuid
    `;
    await transaction`
      insert into catalogue_settings (id, current_import_id, updated_at)
      values (1, ${id}::uuid, now())
      on conflict (id) do update
      set current_import_id = excluded.current_import_id,
          updated_at = excluded.updated_at
    `;
  });
}

export async function deleteReadyCatalogueImport(id: string) {
  const sql = getDatabase();
  const result = await sql`
    delete from catalogue_imports
    where id = ${id}::uuid and status = 'READY'
    returning id
  `;
  if (result.length === 0) throw new Error("Only a ready import can be discarded.");
}

export type CurrentCatalogueResult =
  | { status: "active"; summary: CatalogueSummary }
  | { status: "empty" }
  | { status: "unavailable" };

export async function getCurrentCatalogueSummaryResult(): Promise<CurrentCatalogueResult> {
  try {
    const sql = getDatabase();
    const rows = await sql<{ summary: CatalogueSummary }[]>`
      select i.summary
      from catalogue_settings s
      join catalogue_imports i on i.id = s.current_import_id
      where s.id = 1
      limit 1
    `;
    return rows[0]?.summary
      ? { status: "active", summary: rows[0].summary }
      : { status: "empty" };
  } catch (error) {
    // Keep the public site resilient, but do not disguise infrastructure
    // failures as an empty catalogue in administrative views.
    console.error("[catalogue] Unable to read the active catalogue summary", error);
    return { status: "unavailable" };
  }
}

export async function getCurrentCatalogueSummary(): Promise<CatalogueSummary | null> {
  const result = await getCurrentCatalogueSummaryResult();
  return result.status === "active" ? result.summary : null;
}
