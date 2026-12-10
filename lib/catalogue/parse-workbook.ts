import ExcelJS from "exceljs";
import { Readable } from "node:stream";

const MAX_SHEETS = 50;
const MAX_ROWS = 25_000;
const MAX_COLUMNS = 100;

const ignoredSheetNames = new Set([
  "summary",
  "index",
  "contents",
  "cover",
  "instructions",
  "template",
  "lookup",
  "lookups",
]);

export type CatalogueBook = {
  sourceId: string;
  publisher: string;
  publisherFromColumn: string;
  sheet: string;
  excelRow: number;
  isbn: string;
  isbnStatus: string;
  languageMode: string;
  language: string;
  titleOriginal: string;
  titleEnglish: string;
  formats: string[];
  pageCount: number | null;
  wordCount: number | null;
  author: string;
  contentType: string;
  category: string;
  /** English domain / subject. */
  domain: string;
  /** Arabic domain / subject. */
  domainArabic: string;
  /** Original Excel columns, including columns not yet mapped by the application. */
  sourceFields: Record<string, string>;
  publicationYear: number | null;
  bookDate: string;
  tier: string;
  comments: string;
};

export type CatalogueSummary = {
  generatedAt: string;
  sourceFile: string;
  totalBooks: number;
  totalPublishers: number;
  totalCategories: number;
  totalDomains: number;
  totalLanguages: number;
  totalFormats: number;
  totalPages: number;
  totalWords: number;
  uniqueValidIsbnCount: number;
  duplicateIsbnCount: number;
  duplicateRecordCount: number;
  invalidIsbnCount: number;
  booksWithoutIsbnCount: number;
  earliestPublicationYear: number | null;
  latestPublicationYear: number | null;
  importedSheetCount: number;
  skippedSheetCount: number;
  contentTypes: string[];
  languageModes: string[];
  booksByPublisher: Record<string, number>;
  booksByCategory: Record<string, number>;
  booksByDomain: Record<string, number>;
  booksByLanguage: Record<string, number>;
  booksByFormat: Record<string, number>;
  booksByPublicationYear: Record<string, number>;
};

type ValidationItem = {
  isbn?: string;
  status?: string;
  count?: number;
  publisher?: string;
  sheet?: string;
  excelRow?: number;
  titleOriginal?: string;
  titleEnglish?: string;
};

export type CatalogueValidation = {
  totals: {
    importedBooks: number;
    publishers: number;
    duplicateIsbns: number;
    invalidIsbns: number;
    booksWithoutIsbn: number;
  };
  sheets: Array<{
    publisher: string;
    sheet: string;
    importedBooks: number;
    skippedRows: number;
  }>;
  skippedSheets: string[];
  duplicateIsbns: ValidationItem[];
  invalidIsbns: ValidationItem[];
  booksWithoutIsbn: ValidationItem[];
  samplesAreLimited: boolean;
};

export type ParsedCatalogue = {
  books: CatalogueBook[];
  summary: CatalogueSummary;
  validation: CatalogueValidation;
};

function cleanText(value: unknown) {
  if (value === undefined || value === null) return "";
  return String(value)
    .replace(/^\uFEFF/, "")
    .replace(/\u00a0/g, " ")
    .replace(/\u2007/g, " ")
    .replace(/\u202f/g, " ")
    .replace(/[\u200e\u200f]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function normalizeHeader(value: unknown) {
  return cleanText(value)
    .toLowerCase()
    .replace(/[_/\\-]+/g, " ")
    .replace(/[()[\]:]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function normalizePublisher(value: unknown) {
  return cleanText(value).replace(/\s*-\s*/g, " - ").replace(/\s+/g, " ").trim();
}

function slugify(value: unknown) {
  return cleanText(value)
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^\p{L}\p{N}]+/gu, "-")
    .replace(/^-+|-+$/g, "");
}

function parseInteger(value: unknown) {
  const normalized = cleanText(value).replace(/,/g, "").replace(/[^\d.-]/g, "");
  if (!normalized) return null;
  const number = Number(normalized);
  return Number.isFinite(number) ? Math.trunc(number) : null;
}

function getYear(value: unknown) {
  const year = parseInteger(value);
  return year !== null && year >= 1000 && year <= 2100 ? year : null;
}

function normalizeIsbn(value: unknown) {
  const text = cleanText(value);
  if (/[Ee+]/.test(text)) return "";
  return text.replace(/\.0$/, "").replace(/[^0-9Xx]/g, "").toUpperCase();
}

function uniqueSorted(values: string[]) {
  return [...new Set(values.filter(Boolean))].sort((a, b) =>
    a.localeCompare(b, "en", { sensitivity: "base", numeric: true }),
  );
}

function countBy(values: string[]) {
  return values.reduce<Record<string, number>>((result, value) => {
    if (value) result[value] = (result[value] ?? 0) + 1;
    return result;
  }, {});
}

function normalizeRow(rawRow: Record<string, string>) {
  const normalized: Record<string, string> = {};
  for (const [key, value] of Object.entries(rawRow)) {
    const normalizedKey = normalizeHeader(key);
    if (!normalizedKey) continue;
    if (normalized[normalizedKey] === undefined) {
      normalized[normalizedKey] = value;
      continue;
    }
    let suffix = 2;
    while (normalized[`${normalizedKey} ${suffix}`] !== undefined) suffix += 1;
    normalized[`${normalizedKey} ${suffix}`] = value;
  }
  return normalized;
}

function getValue(row: Record<string, string>, candidateHeaders: string[]) {
  for (const candidate of candidateHeaders) {
    const value = row[normalizeHeader(candidate)];
    if (cleanText(value)) return value;
  }
  return "";
}

function getAllMatchingValues(row: Record<string, string>, candidateHeaders: string[]) {
  const candidates = candidateHeaders.map(normalizeHeader);
  const values: string[] = [];
  for (const [rowKey, rowValue] of Object.entries(row)) {
    const baseKey = rowKey.replace(/\s+\d+$/, "");
    if (candidates.includes(rowKey) || candidates.includes(baseKey)) {
      const value = cleanText(rowValue);
      if (value) values.push(value);
    }
  }
  return [...new Set(values)];
}

function isValidIsbn10(isbn: string) {
  if (!/^\d{9}[\dX]$/.test(isbn)) return false;
  const total = isbn.split("").reduce((sum, character, index) =>
    sum + (character === "X" ? 10 : Number(character)) * (10 - index), 0);
  return total % 11 === 0;
}

function isValidIsbn13(isbn: string) {
  if (!/^\d{13}$/.test(isbn)) return false;
  const total = isbn.slice(0, 12).split("").reduce((sum, character, index) =>
    sum + Number(character) * (index % 2 === 0 ? 1 : 3), 0);
  return (10 - (total % 10)) % 10 === Number(isbn[12]);
}

function getIsbnStatus(isbn: string) {
  if (!isbn) return "missing";
  if (isbn.length === 10) return isValidIsbn10(isbn) ? "valid" : "invalid";
  if (isbn.length === 13) return isValidIsbn13(isbn) ? "valid" : "invalid";
  return "invalid-length";
}

function normalizeBook(rawRow: Record<string, string>, sheetName: string, excelRow: number, index: number) {
  const row = normalizeRow(rawRow);

  const publisherFromColumn = normalizePublisher(
    getValue(row, [
      "Partner IP Owner / Publisher",
      "Partner IP Owner Publisher",
      "Publisher",
      "Publishing House",
      "Partner",
    ]),
  );
  // Prefer the publisher value in the workbook. Use the worksheet name only as a fallback.
  const publisher = publisherFromColumn || normalizePublisher(sheetName);

  const titleOriginal = cleanText(
    getValue(row, [
      "Title in Arabic",
      "Arabic Title",
      "Title Arabic",
      "Title in Original Language",
      "Original Language Title",
      "Original Title",
      "Book Title",
      "Title",
    ]),
  );
  const titleEnglish = cleanText(
    getValue(row, ["Title in English", "English Title", "Title English"]),
  );
  const isbn = normalizeIsbn(getValue(row, ["ISBN", "ISBN 13", "ISBN13", "ISBN 10", "ISBN10"]));
  const sourceId = [slugify(publisher) || "publisher", isbn || "no-isbn", excelRow, index + 1].join("-");

  const book: CatalogueBook = {
    sourceId,
    publisher,
    publisherFromColumn,
    sheet: sheetName,
    excelRow,
    isbn,
    isbnStatus: getIsbnStatus(isbn),
    languageMode: cleanText(getValue(row, ["Monolingual / Dual Language", "Monolingual Dual Language", "Language Type", "Language Mode"])),
    language: normalizeLanguage(
  getValue(row, ["Language", "Book Language", "Original Language"]),
),
    titleOriginal,
    titleEnglish,
    formats: uniqueSorted(getAllMatchingValues(row, ["Delivery Format", "Delivery Format 2", "Format", "File Format"])),
    pageCount: parseInteger(getValue(row, ["Page Count", "Pages", "Number of Pages", "Total Pages"])),
    wordCount: parseInteger(getValue(row, ["Number of Words", "Word Count", "Total Words"])),
    author: cleanText(getValue(row, ["Author", "Authors", "Writer"])),
    contentType: cleanText(getValue(row, ["Fiction / Non Fiction", "Fiction / Non-Fiction", "Fiction Non Fiction", "Content Type", "Book Type"])),
    category: cleanText(getValue(row, ["Category", "Book Category", "Main Category"])),
    domain: cleanText(getValue(row, ["Domain (English)", "Domain English", "Domain", "Subject", "Discipline", "Topic"])),
    domainArabic: cleanText(getValue(row, ["Domain (Arabic)", "Domain Arabic", "Domain 1"])),
    // Keep every source column so new Excel fields are not lost on import.
    sourceFields: { ...rawRow },
    publicationYear: getYear(getValue(row, ["Print Pub Year", "Print Publication Year", "Publication Year", "Pub Year", "Year"])),
    bookDate: cleanText(getValue(row, ["Data Of Book", "Date Of Book", "Book Date"])),
    tier: cleanText(getValue(row, ["Tier"])),
    comments: cleanText(getValue(row, ["Comments", "Comment", "Notes", "Remarks"])),
  };

  return { book, isValidRecord: Boolean(isbn || titleOriginal || titleEnglish) };
}

export async function parseCatalogueWorkbook(buffer: Buffer, sourceFile: string): Promise<ParsedCatalogue> {
  const workbook = new ExcelJS.Workbook();
  if (sourceFile.toLowerCase().endsWith(".csv")) {
    await workbook.csv.read(Readable.from([buffer]));
  } else {
    await workbook.xlsx.load(buffer as unknown as ExcelJS.Buffer);
  }
  if (workbook.worksheets.length === 0) throw new Error("The workbook has no worksheets.");
  if (workbook.worksheets.length > MAX_SHEETS) throw new Error(`The workbook has more than ${MAX_SHEETS} worksheets.`);

  const books: CatalogueBook[] = [];
  const sheets: CatalogueValidation["sheets"] = [];
  const skippedSheets: string[] = [];

  for (const worksheet of workbook.worksheets) {
    const sheetName = worksheet.name;
    if (ignoredSheetNames.has(normalizePublisher(sheetName).toLowerCase())) {
      skippedSheets.push(sheetName);
      continue;
    }
    if (worksheet.actualColumnCount > MAX_COLUMNS) throw new Error(`Worksheet “${sheetName}” has more than ${MAX_COLUMNS} columns.`);

    const headerRow = worksheet.getRow(1);
    const duplicateHeaders = new Map<string, number>();
    const columnCount = Math.max(worksheet.actualColumnCount, headerRow.cellCount);
    const headers = Array.from({ length: columnCount }, (_, index) => {
      const header = cleanText(headerRow.getCell(index + 1).text);
      if (!header) return "";
      const duplicateIndex = duplicateHeaders.get(header) ?? 0;
      duplicateHeaders.set(header, duplicateIndex + 1);
      return duplicateIndex === 0 ? header : `${header}_${duplicateIndex}`;
    });

    let importedBooks = 0;
    let skippedRows = 0;
    worksheet.eachRow({ includeEmpty: false }, (row, excelRow) => {
      if (excelRow === 1) return;
      const rawRow: Record<string, string> = {};
      let hasContent = false;
      headers.forEach((header, index) => {
        if (!header) return;
        const value = row.getCell(index + 1).text;
        rawRow[header] = value;
        if (cleanText(value)) hasContent = true;
      });
      if (!hasContent) return;
      if (books.length >= MAX_ROWS) throw new Error(`The workbook contains more than ${MAX_ROWS.toLocaleString()} book rows.`);
      const parsed = normalizeBook(rawRow, sheetName, excelRow, books.length);
      if (!parsed.isValidRecord) {
        skippedRows += 1;
        return;
      }
      books.push(parsed.book);
      importedBooks += 1;
    });
    sheets.push({ publisher: normalizePublisher(sheetName), sheet: sheetName, importedBooks, skippedRows });
  }

  if (books.length === 0) throw new Error("No book records were found. Row 1 must contain column headings.");

  const importedSheets = sheets.filter((item) => item.importedBooks > 0);
  const publisherNames = uniqueSorted(books.map((book) => book.publisher));
  const booksByPublisher = countBy(books.map((book) => book.publisher));
  const categories = uniqueSorted(books.map((book) => book.category));
  const domains = uniqueSorted(books.map((book) => book.domain));
  const languages = uniqueSorted(books.map((book) => book.language));
  const formats = uniqueSorted(books.flatMap((book) => book.formats));
  const years = books.map((book) => book.publicationYear).filter((year): year is number => year !== null);
  const isbnGroups = new Map<string, CatalogueBook[]>();
  for (const book of books) {
    if (!book.isbn) continue;
    isbnGroups.set(book.isbn, [...(isbnGroups.get(book.isbn) ?? []), book]);
  }
  const duplicates = [...isbnGroups.entries()].filter(([, records]) => records.length > 1);
  const invalid = books.filter((book) => book.isbn && book.isbnStatus !== "valid");
  const missing = books.filter((book) => !book.isbn);
  const uniqueValidIsbns = new Set(books.filter((book) => book.isbnStatus === "valid").map((book) => book.isbn));
  const generatedAt = new Date().toISOString();

  const summary: CatalogueSummary = {
    generatedAt,
    sourceFile,
    totalBooks: books.length,
    totalPublishers: publisherNames.length,
    totalCategories: categories.length,
    totalDomains: domains.length,
    totalLanguages: languages.length,
    totalFormats: formats.length,
    totalPages: books.reduce((total, book) => total + (book.pageCount ?? 0), 0),
    totalWords: books.reduce((total, book) => total + (book.wordCount ?? 0), 0),
    uniqueValidIsbnCount: uniqueValidIsbns.size,
    duplicateIsbnCount: duplicates.length,
    duplicateRecordCount: duplicates.reduce((total, [, records]) => total + records.length, 0),
    invalidIsbnCount: invalid.length,
    booksWithoutIsbnCount: missing.length,
    earliestPublicationYear: years.length ? Math.min(...years) : null,
    latestPublicationYear: years.length ? Math.max(...years) : null,
    importedSheetCount: importedSheets.length,
    skippedSheetCount: skippedSheets.length,
    contentTypes: uniqueSorted(books.map((book) => book.contentType)),
    languageModes: uniqueSorted(books.map((book) => book.languageMode)),
    booksByPublisher,
    booksByCategory: countBy(books.map((book) => book.category)),
    booksByDomain: countBy(books.map((book) => book.domain)),
    booksByLanguage: countBy(books.map((book) => book.language)),
    booksByFormat: countBy(books.flatMap((book) => book.formats)),
    booksByPublicationYear: countBy(years.map(String)),
  };

  const validation: CatalogueValidation = {
    totals: { importedBooks: books.length, publishers: publisherNames.length, duplicateIsbns: duplicates.length, invalidIsbns: invalid.length, booksWithoutIsbn: missing.length },
    sheets,
    skippedSheets,
    duplicateIsbns: duplicates.slice(0, 100).map(([isbn, records]) => ({ isbn, count: records.length, publisher: records[0].publisher, sheet: records[0].sheet, excelRow: records[0].excelRow, titleOriginal: records[0].titleOriginal, titleEnglish: records[0].titleEnglish })),
    invalidIsbns: invalid.slice(0, 100).map((book) => ({ isbn: book.isbn, status: book.isbnStatus, publisher: book.publisher, sheet: book.sheet, excelRow: book.excelRow, titleOriginal: book.titleOriginal, titleEnglish: book.titleEnglish })),
    booksWithoutIsbn: missing.slice(0, 100).map((book) => ({ publisher: book.publisher, sheet: book.sheet, excelRow: book.excelRow, titleOriginal: book.titleOriginal, titleEnglish: book.titleEnglish })),
    samplesAreLimited: duplicates.length > 100 || invalid.length > 100 || missing.length > 100,
  };

  return { books, summary, validation };
}
function normalizeLanguage(value: unknown) {
  const language = cleanText(value);
  if (!language) return "";

  const knownLanguages: Record<string, string> = {
    arabic: "Arabic",
    english: "English",
  };

  return knownLanguages[language.toLowerCase()] ?? language;
}