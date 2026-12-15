// import ExcelJS from "exceljs";
// import { Readable } from "node:stream";

// const MAX_SHEETS = 50;
// const MAX_ROWS = 25_000;
// const MAX_COLUMNS = 100;

// const ignoredSheetNames = new Set([
//   "summary",
//   "index",
//   "contents",
//   "cover",
//   "instructions",
//   "template",
//   "lookup",
//   "lookups",
// ]);

// export type CatalogueBook = {
//   sourceId: string;
//   publisher: string;
//   publisherFromColumn: string;
//   sheet: string;
//   excelRow: number;
//   isbn: string;
//   isbnStatus: string;
//   languageMode: string;
//   language: string;
//   titleOriginal: string;
//   titleEnglish: string;
//   formats: string[];
//   pageCount: number | null;
//   wordCount: number | null;
//   author: string;
//   contentType: string;
//   category: string;
//   /** English domain / subject. */
//   domain: string;
//   /** Arabic domain / subject. */
//   domainArabic: string;
//   /** Original Excel columns, including columns not yet mapped by the application. */
//   sourceFields: Record<string, string>;
//   publicationYear: number | null;
//   bookDate: string;
//   tier: string;
//   comments: string;
// };

// export type CatalogueSummary = {
//   generatedAt: string;
//   sourceFile: string;
//   totalBooks: number;
//   totalPublishers: number;
//   totalCategories: number;
//   totalDomains: number;
//   totalLanguages: number;
//   totalFormats: number;
//   totalPages: number;
//   totalWords: number;
//   uniqueValidIsbnCount: number;
//   duplicateIsbnCount: number;
//   duplicateRecordCount: number;
//   invalidIsbnCount: number;
//   booksWithoutIsbnCount: number;
//   earliestPublicationYear: number | null;
//   latestPublicationYear: number | null;
//   importedSheetCount: number;
//   skippedSheetCount: number;
//   contentTypes: string[];
//   languageModes: string[];
//   booksByPublisher: Record<string, number>;
//   booksByCategory: Record<string, number>;
//   booksByDomain: Record<string, number>;
//   booksByLanguage: Record<string, number>;
//   booksByFormat: Record<string, number>;
//   booksByPublicationYear: Record<string, number>;
// };

// type ValidationItem = {
//   isbn?: string;
//   status?: string;
//   count?: number;
//   publisher?: string;
//   sheet?: string;
//   excelRow?: number;
//   titleOriginal?: string;
//   titleEnglish?: string;
// };

// export type CatalogueValidation = {
//   totals: {
//     importedBooks: number;
//     publishers: number;
//     duplicateIsbns: number;
//     invalidIsbns: number;
//     booksWithoutIsbn: number;
//   };
//   sheets: Array<{
//     publisher: string;
//     sheet: string;
//     importedBooks: number;
//     skippedRows: number;
//   }>;
//   skippedSheets: string[];
//   duplicateIsbns: ValidationItem[];
//   invalidIsbns: ValidationItem[];
//   booksWithoutIsbn: ValidationItem[];
//   samplesAreLimited: boolean;
// };

// export type ParsedCatalogue = {
//   books: CatalogueBook[];
//   summary: CatalogueSummary;
//   validation: CatalogueValidation;
// };

// function cleanText(value: unknown) {
//   if (value === undefined || value === null) return "";
//   return String(value)
//     .replace(/^\uFEFF/, "")
//     .replace(/\u00a0/g, " ")
//     .replace(/\u2007/g, " ")
//     .replace(/\u202f/g, " ")
//     .replace(/[\u200e\u200f]/g, "")
//     .replace(/\s+/g, " ")
//     .trim();
// }

// function normalizeHeader(value: unknown) {
//   return cleanText(value)
//     .toLowerCase()
//     .replace(/[_/\\-]+/g, " ")
//     .replace(/[()[\]:]/g, " ")
//     .replace(/\s+/g, " ")
//     .trim();
// }

// function normalizePublisher(value: unknown) {
//   return cleanText(value).replace(/\s*-\s*/g, " - ").replace(/\s+/g, " ").trim();
// }

// function slugify(value: unknown) {
//   return cleanText(value)
//     .toLowerCase()
//     .normalize("NFKD")
//     .replace(/[^\p{L}\p{N}]+/gu, "-")
//     .replace(/^-+|-+$/g, "");
// }

// function parseInteger(value: unknown) {
//   const normalized = cleanText(value).replace(/,/g, "").replace(/[^\d.-]/g, "");
//   if (!normalized) return null;
//   const number = Number(normalized);
//   return Number.isFinite(number) ? Math.trunc(number) : null;
// }

// function getYear(value: unknown) {
//   const year = parseInteger(value);
//   return year !== null && year >= 1000 && year <= 2100 ? year : null;
// }

// function normalizeIsbn(value: unknown) {
//   const text = cleanText(value);
//   if (/[Ee+]/.test(text)) return "";
//   return text.replace(/\.0$/, "").replace(/[^0-9Xx]/g, "").toUpperCase();
// }

// function uniqueSorted(values: string[]) {
//   return [...new Set(values.filter(Boolean))].sort((a, b) =>
//     a.localeCompare(b, "en", { sensitivity: "base", numeric: true }),
//   );
// }

// function countBy(values: string[]) {
//   return values.reduce<Record<string, number>>((result, value) => {
//     if (value) result[value] = (result[value] ?? 0) + 1;
//     return result;
//   }, {});
// }

// function normalizeRow(rawRow: Record<string, string>) {
//   const normalized: Record<string, string> = {};
//   for (const [key, value] of Object.entries(rawRow)) {
//     const normalizedKey = normalizeHeader(key);
//     if (!normalizedKey) continue;
//     if (normalized[normalizedKey] === undefined) {
//       normalized[normalizedKey] = value;
//       continue;
//     }
//     let suffix = 2;
//     while (normalized[`${normalizedKey} ${suffix}`] !== undefined) suffix += 1;
//     normalized[`${normalizedKey} ${suffix}`] = value;
//   }
//   return normalized;
// }

// function getValue(row: Record<string, string>, candidateHeaders: string[]) {
//   for (const candidate of candidateHeaders) {
//     const value = row[normalizeHeader(candidate)];
//     if (cleanText(value)) return value;
//   }
//   return "";
// }

// function getAllMatchingValues(row: Record<string, string>, candidateHeaders: string[]) {
//   const candidates = candidateHeaders.map(normalizeHeader);
//   const values: string[] = [];
//   for (const [rowKey, rowValue] of Object.entries(row)) {
//     const baseKey = rowKey.replace(/\s+\d+$/, "");
//     if (candidates.includes(rowKey) || candidates.includes(baseKey)) {
//       const value = cleanText(rowValue);
//       if (value) values.push(value);
//     }
//   }
//   return [...new Set(values)];
// }

// function isValidIsbn10(isbn: string) {
//   if (!/^\d{9}[\dX]$/.test(isbn)) return false;
//   const total = isbn.split("").reduce((sum, character, index) =>
//     sum + (character === "X" ? 10 : Number(character)) * (10 - index), 0);
//   return total % 11 === 0;
// }

// function isValidIsbn13(isbn: string) {
//   if (!/^\d{13}$/.test(isbn)) return false;
//   const total = isbn.slice(0, 12).split("").reduce((sum, character, index) =>
//     sum + Number(character) * (index % 2 === 0 ? 1 : 3), 0);
//   return (10 - (total % 10)) % 10 === Number(isbn[12]);
// }

// function getIsbnStatus(isbn: string) {
//   if (!isbn) return "missing";
//   if (isbn.length === 10) return isValidIsbn10(isbn) ? "valid" : "invalid";
//   if (isbn.length === 13) return isValidIsbn13(isbn) ? "valid" : "invalid";
//   return "invalid-length";
// }

// function normalizeBook(rawRow: Record<string, string>, sheetName: string, excelRow: number, index: number) {
//   const row = normalizeRow(rawRow);

//   const publisherFromColumn = normalizePublisher(
//     getValue(row, [
//       "Partner IP Owner / Publisher",
//       "Partner IP Owner Publisher",
//       "Publisher",
//       "Publishing House",
//       "Partner",
//     ]),
//   );
//   // Prefer the publisher value in the workbook. Use the worksheet name only as a fallback.
//   const publisher = publisherFromColumn || normalizePublisher(sheetName);

//   const titleOriginal = cleanText(
//     getValue(row, [
//       "Title in Arabic",
//       "Arabic Title",
//       "Title Arabic",
//       "Title in Original Language",
//       "Original Language Title",
//       "Original Title",
//       "Book Title",
//       "Title",
//     ]),
//   );
//   const titleEnglish = cleanText(
//     getValue(row, ["Title in English", "English Title", "Title English"]),
//   );
//   const isbn = normalizeIsbn(getValue(row, ["ISBN", "ISBN 13", "ISBN13", "ISBN 10", "ISBN10"]));
//   const sourceId = [slugify(publisher) || "publisher", isbn || "no-isbn", excelRow, index + 1].join("-");

//   const book: CatalogueBook = {
//     sourceId,
//     publisher,
//     publisherFromColumn,
//     sheet: sheetName,
//     excelRow,
//     isbn,
//     isbnStatus: getIsbnStatus(isbn),
//     languageMode: cleanText(getValue(row, ["Monolingual / Dual Language", "Monolingual Dual Language", "Language Type", "Language Mode"])),
//     language: normalizeLanguage(
//   getValue(row, ["Language", "Book Language", "Original Language"]),
// ),
//     titleOriginal,
//     titleEnglish,
//     formats: uniqueSorted(getAllMatchingValues(row, ["Delivery Format", "Delivery Format 2", "Format", "File Format"])),
//     pageCount: parseInteger(getValue(row, ["Page Count", "Pages", "Number of Pages", "Total Pages"])),
//     wordCount: parseInteger(getValue(row, ["Number of Words", "Word Count", "Total Words"])),
//     author: cleanText(getValue(row, ["Author", "Authors", "Writer"])),
//     contentType: cleanText(getValue(row, ["Fiction / Non Fiction", "Fiction / Non-Fiction", "Fiction Non Fiction", "Content Type", "Book Type"])),
//     category: cleanText(getValue(row, ["Category", "Book Category", "Main Category"])),
//     domain: cleanText(getValue(row, ["Domain (English)", "Domain English", "Domain", "Subject", "Discipline", "Topic"])),
//     domainArabic: cleanText(getValue(row, ["Domain (Arabic)", "Domain Arabic", "Domain 1"])),
//     // Keep every source column so new Excel fields are not lost on import.
//     sourceFields: { ...rawRow },
//     publicationYear: getYear(getValue(row, ["Print Pub Year", "Print Publication Year", "Publication Year", "Pub Year", "Year"])),
//     bookDate: cleanText(getValue(row, ["Data Of Book", "Date Of Book", "Book Date"])),
//     tier: cleanText(getValue(row, ["Tier"])),
//     comments: cleanText(getValue(row, ["Comments", "Comment", "Notes", "Remarks"])),
//   };

//   return { book, isValidRecord: Boolean(isbn || titleOriginal || titleEnglish) };
// }

// export async function parseCatalogueWorkbook(buffer: Buffer, sourceFile: string): Promise<ParsedCatalogue> {
//   const workbook = new ExcelJS.Workbook();
//   if (sourceFile.toLowerCase().endsWith(".csv")) {
//     await workbook.csv.read(Readable.from([buffer]));
//   } else {
//     await workbook.xlsx.load(buffer as unknown as ExcelJS.Buffer);
//   }
//   if (workbook.worksheets.length === 0) throw new Error("The workbook has no worksheets.");
//   if (workbook.worksheets.length > MAX_SHEETS) throw new Error(`The workbook has more than ${MAX_SHEETS} worksheets.`);

//   const books: CatalogueBook[] = [];
//   const sheets: CatalogueValidation["sheets"] = [];
//   const skippedSheets: string[] = [];

//   for (const worksheet of workbook.worksheets) {
//     const sheetName = worksheet.name;
//     if (ignoredSheetNames.has(normalizePublisher(sheetName).toLowerCase())) {
//       skippedSheets.push(sheetName);
//       continue;
//     }
//     if (worksheet.actualColumnCount > MAX_COLUMNS) throw new Error(`Worksheet “${sheetName}” has more than ${MAX_COLUMNS} columns.`);

//     const headerRow = worksheet.getRow(1);
//     const duplicateHeaders = new Map<string, number>();
//     const columnCount = Math.max(worksheet.actualColumnCount, headerRow.cellCount);
//     const headers = Array.from({ length: columnCount }, (_, index) => {
//       const header = cleanText(headerRow.getCell(index + 1).text);
//       if (!header) return "";
//       const duplicateIndex = duplicateHeaders.get(header) ?? 0;
//       duplicateHeaders.set(header, duplicateIndex + 1);
//       return duplicateIndex === 0 ? header : `${header}_${duplicateIndex}`;
//     });

//     let importedBooks = 0;
//     let skippedRows = 0;
//     worksheet.eachRow({ includeEmpty: false }, (row, excelRow) => {
//       if (excelRow === 1) return;
//       const rawRow: Record<string, string> = {};
//       let hasContent = false;
//       headers.forEach((header, index) => {
//         if (!header) return;
//         const value = row.getCell(index + 1).text;
//         rawRow[header] = value;
//         if (cleanText(value)) hasContent = true;
//       });
//       if (!hasContent) return;
//       if (books.length >= MAX_ROWS) throw new Error(`The workbook contains more than ${MAX_ROWS.toLocaleString()} book rows.`);
//       const parsed = normalizeBook(rawRow, sheetName, excelRow, books.length);
//       if (!parsed.isValidRecord) {
//         skippedRows += 1;
//         return;
//       }
//       books.push(parsed.book);
//       importedBooks += 1;
//     });
//     sheets.push({ publisher: normalizePublisher(sheetName), sheet: sheetName, importedBooks, skippedRows });
//   }

//   if (books.length === 0) throw new Error("No book records were found. Row 1 must contain column headings.");

//   const importedSheets = sheets.filter((item) => item.importedBooks > 0);
//   const publisherNames = uniqueSorted(books.map((book) => book.publisher));
//   const booksByPublisher = countBy(books.map((book) => book.publisher));
//   const categories = uniqueSorted(books.map((book) => book.category));
//   const domains = uniqueSorted(books.map((book) => book.domain));
//   const languages = uniqueSorted(books.map((book) => book.language));
//   const formats = uniqueSorted(books.flatMap((book) => book.formats));
//   const years = books.map((book) => book.publicationYear).filter((year): year is number => year !== null);
//   const isbnGroups = new Map<string, CatalogueBook[]>();
//   for (const book of books) {
//     if (!book.isbn) continue;
//     isbnGroups.set(book.isbn, [...(isbnGroups.get(book.isbn) ?? []), book]);
//   }
//   const duplicates = [...isbnGroups.entries()].filter(([, records]) => records.length > 1);
//   const invalid = books.filter((book) => book.isbn && book.isbnStatus !== "valid");
//   const missing = books.filter((book) => !book.isbn);
//   const uniqueValidIsbns = new Set(books.filter((book) => book.isbnStatus === "valid").map((book) => book.isbn));
//   const generatedAt = new Date().toISOString();

//   const summary: CatalogueSummary = {
//     generatedAt,
//     sourceFile,
//     totalBooks: books.length,
//     totalPublishers: publisherNames.length,
//     totalCategories: categories.length,
//     totalDomains: domains.length,
//     totalLanguages: languages.length,
//     totalFormats: formats.length,
//     totalPages: books.reduce((total, book) => total + (book.pageCount ?? 0), 0),
//     totalWords: books.reduce((total, book) => total + (book.wordCount ?? 0), 0),
//     uniqueValidIsbnCount: uniqueValidIsbns.size,
//     duplicateIsbnCount: duplicates.length,
//     duplicateRecordCount: duplicates.reduce((total, [, records]) => total + records.length, 0),
//     invalidIsbnCount: invalid.length,
//     booksWithoutIsbnCount: missing.length,
//     earliestPublicationYear: years.length ? Math.min(...years) : null,
//     latestPublicationYear: years.length ? Math.max(...years) : null,
//     importedSheetCount: importedSheets.length,
//     skippedSheetCount: skippedSheets.length,
//     contentTypes: uniqueSorted(books.map((book) => book.contentType)),
//     languageModes: uniqueSorted(books.map((book) => book.languageMode)),
//     booksByPublisher,
//     booksByCategory: countBy(books.map((book) => book.category)),
//     booksByDomain: countBy(books.map((book) => book.domain)),
//     booksByLanguage: countBy(books.map((book) => book.language)),
//     booksByFormat: countBy(books.flatMap((book) => book.formats)),
//     booksByPublicationYear: countBy(years.map(String)),
//   };

//   const validation: CatalogueValidation = {
//     totals: { importedBooks: books.length, publishers: publisherNames.length, duplicateIsbns: duplicates.length, invalidIsbns: invalid.length, booksWithoutIsbn: missing.length },
//     sheets,
//     skippedSheets,
//     duplicateIsbns: duplicates.slice(0, 100).map(([isbn, records]) => ({ isbn, count: records.length, publisher: records[0].publisher, sheet: records[0].sheet, excelRow: records[0].excelRow, titleOriginal: records[0].titleOriginal, titleEnglish: records[0].titleEnglish })),
//     invalidIsbns: invalid.slice(0, 100).map((book) => ({ isbn: book.isbn, status: book.isbnStatus, publisher: book.publisher, sheet: book.sheet, excelRow: book.excelRow, titleOriginal: book.titleOriginal, titleEnglish: book.titleEnglish })),
//     booksWithoutIsbn: missing.slice(0, 100).map((book) => ({ publisher: book.publisher, sheet: book.sheet, excelRow: book.excelRow, titleOriginal: book.titleOriginal, titleEnglish: book.titleEnglish })),
//     samplesAreLimited: duplicates.length > 100 || invalid.length > 100 || missing.length > 100,
//   };

//   return { books, summary, validation };
// }
// function normalizeLanguage(value: unknown) {
//   const language = cleanText(value);
//   if (!language) return "";

//   const knownLanguages: Record<string, string> = {
//     arabic: "Arabic",
//     english: "English",
//   };

//   return knownLanguages[language.toLowerCase()] ?? language;
// }

import ExcelJS from "exceljs";
import { Readable } from "node:stream";

import { FIELD_ALIASES } from "./field-aliases";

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
  missingTitleCount: number;
  missingPublisherCount: number;
  skippedRowCount: number;
  duplicateInvalidIsbnCount: number;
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
    missingTitles: number;
    missingPublishers: number;
    skippedRows: number;
    duplicateInvalidIsbns: number;
  };
  sheets: Array<{
    publisher: string;
    sheet: string;
    importedBooks: number;
    skippedRows: number;
    nonEmptyRows: number;
  }>;
  skippedSheets: string[];
  duplicateIsbns: ValidationItem[];
  invalidIsbns: ValidationItem[];
  booksWithoutIsbn: ValidationItem[];
  missingTitles: ValidationItem[];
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
    .normalize("NFKC")
    .replace(/^\uFEFF/, "")
    .replace(/[\u200B-\u200D\uFEFF]/g, "")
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
  const cleaned = cleanDimension(value).replace(/\s*-\s*/g, " - ").replace(/\s+/g, " ").trim();
  // Verified spelling variant present in the supplied source workbook.
  if (canonicalKey(cleaned) === "دار امجد للنشر و التوزيع") return "دار أمجد للنشر و التوزيع";
  return cleaned;
}

function slugify(value: unknown) {
  return cleanText(value)
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^\p{L}\p{N}]+/gu, "-")
    .replace(/^-+|-+$/g, "");
}

function parseInteger(value: unknown) {
  const raw = cleanText(value)
    .replace(/[٠-٩]/g, (digit) => String("٠١٢٣٤٥٦٧٨٩".indexOf(digit)))
    .replace(/[۰-۹]/g, (digit) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(digit)))
    .replace(/\s/g, "");
  if (!raw) return null;
  // Accept plain integers, correctly grouped thousands, and Excel's 123.0;
  // reject mixed text such as "about 120 pages" instead of inventing a value.
  if (!/^[+-]?(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.0+)?$/.test(raw)) return null;
  const number = Number(raw.replace(/,/g, ""));
  return Number.isSafeInteger(number) ? number : null;
}

function parseNonNegativeInteger(value: unknown) {
  const number = parseInteger(value);
  return number !== null && number >= 0 ? number : null;
}

function getYear(value: unknown) {
  const year = parseInteger(value);
  return year !== null && year >= 1000 && year <= 2100 ? year : null;
}

function normalizeIsbn(value: unknown) {
  const text = cleanText(value);
  if (!text || /^(?:n\/?a|none|null|not available|[-—])$/i.test(text)) return "";
  // Preserve scientific-notation values as invalid evidence instead of
  // silently classifying a populated ISBN cell as missing.
  if (/[Ee+]/.test(text)) return text.toUpperCase();
  return text.replace(/\.0$/, "").replace(/[^0-9Xx]/g, "").toUpperCase();
}

function canonicalKey(value: unknown) {
  return cleanText(value).normalize("NFKC").toLocaleLowerCase("en-US").replace(/\s+/g, " ");
}

/** Empty placeholders are not catalogue values and must never inflate facets. */
function cleanDimension(value: unknown) {
  const text = cleanText(value);
  if (!text) return "";
  const key = text.toLocaleLowerCase("en-US");
  return new Set(["-", "—", "–", "n/a", "na", "not available", "none", "null", "undefined", "(blank)"]).has(key)
    ? ""
    : text;
}

/** ISBN-10 and its equivalent ISBN-13 identify the same publication. */
function canonicalIsbnIdentity(isbn: string) {
  if (isbn.length === 13) return isbn;
  if (isbn.length !== 10 || !isValidIsbn10(isbn)) return isbn;
  const body = `978${isbn.slice(0, 9)}`;
  const sum = body.split("").reduce((total, digit, index) =>
    total + Number(digit) * (index % 2 === 0 ? 1 : 3), 0);
  return `${body}${(10 - (sum % 10)) % 10}`;
}

/**
 * Collapse case/Unicode/whitespace variants without losing the most common
 * human-readable spelling. Ties are resolved deterministically.
 */
function canonicalizeValues(values: string[]) {
  const groups = new Map<string, Map<string, number>>();
  for (const raw of values) {
    const value = cleanDimension(raw);
    const key = canonicalKey(value);
    if (!key) continue;
    const variants = groups.get(key) ?? new Map<string, number>();
    variants.set(value, (variants.get(value) ?? 0) + 1);
    groups.set(key, variants);
  }
  const representatives = new Map<string, string>();
  for (const [key, variants] of groups) {
    const chosen = [...variants.entries()].sort((a, b) =>
      b[1] - a[1] || a[0].localeCompare(b[0], "en", { sensitivity: "variant", numeric: true }),
    )[0]?.[0];
    if (chosen) representatives.set(key, chosen);
  }
  return representatives;
}

function uniqueSorted(values: string[]) {
  const representatives = canonicalizeValues(values);
  return [...representatives.values()].sort((a, b) =>
    a.localeCompare(b, "en", { sensitivity: "base", numeric: true }),
  );
}

function countBy(values: string[]) {
  const representatives = canonicalizeValues(values);
  const counts: Record<string, number> = Object.create(null) as Record<string, number>;
  for (const value of values) {
    const key = canonicalKey(value);
    const label = representatives.get(key);
    if (label) counts[label] = (counts[label] ?? 0) + 1;
  }
  return counts;
}

function applyCanonicalLabels<T extends CatalogueBook>(books: T[]) {
  const fields: Array<keyof CatalogueBook> = [
    "publisher", "category", "domain", "domainArabic", "language",
    "languageMode", "contentType",
  ];
  for (const field of fields) {
    for (const book of books) {
      (book[field] as string) = cleanDimension(book[field]);
    }
    const representatives = canonicalizeValues(books.map((book) => cleanDimension(book[field])));
    for (const book of books) {
      const key = canonicalKey(cleanDimension(book[field]));
      if (key && representatives.has(key)) {
        (book[field] as string) = representatives.get(key)!;
      }
    }
  }

  const formatRepresentatives = canonicalizeValues(books.flatMap((book) => book.formats));
  for (const book of books) {
    const seen = new Set<string>();
    book.formats = book.formats.flatMap((format) => {
      const key = canonicalKey(format);
      const label = formatRepresentatives.get(key);
      if (!key || !label || seen.has(key)) return [];
      seen.add(key);
      return [label];
    });
  }
}

function normalizeRow(rawRow: Record<string, string>) {
  const normalized: Record<string, string> = Object.create(null) as Record<string, string>;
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

function isGenericSheetName(value: string) {
  return /^(?:sheet\s*\d+|worksheet\s*\d+|books?|catalogue|catalog|data|export)$/i.test(cleanText(value));
}

function normalizeContentType(value: unknown) {
  const text = cleanText(value);
  const key = canonicalKey(text).replace(/[\s-]+/g, " ");
  if (key === "non fiction" || key === "nonfiction") return "Non-fiction";
  if (key === "fiction") return "Fiction";
  return text;
}

function normalizeBook(rawRow: Record<string, string>, sheetName: string, excelRow: number, index: number) {
  const row = normalizeRow(rawRow);

  const publisherFromColumn = normalizePublisher(
    getValue(row, [...FIELD_ALIASES.publisher]),
  );
  // Prefer the publisher value in the workbook. Use the worksheet name only as a fallback.
  const publisher = publisherFromColumn || (isGenericSheetName(sheetName) ? "" : normalizePublisher(sheetName));

  const titleOriginal = cleanText(
    getValue(row, [...FIELD_ALIASES.titleOriginal]),
  );
  const titleEnglish = cleanText(
    getValue(row, [...FIELD_ALIASES.titleEnglish]),
  );
  const isbn = normalizeIsbn(getValue(row, [...FIELD_ALIASES.isbn]));
  const sourceId = [slugify(publisher) || "publisher", isbn || "no-isbn", excelRow, index + 1].join("-");

  const book: CatalogueBook = {
    sourceId,
    publisher,
    publisherFromColumn,
    sheet: sheetName,
    excelRow,
    isbn,
    isbnStatus: getIsbnStatus(isbn),
    languageMode: cleanDimension(getValue(row, [...FIELD_ALIASES.languageMode])),
    language: normalizeLanguage(
  getValue(row, [...FIELD_ALIASES.language]),
),
    titleOriginal,
    titleEnglish,
    formats: uniqueSorted(getAllMatchingValues(row, [...FIELD_ALIASES.formats]).map(cleanDimension)),
    pageCount: parseNonNegativeInteger(getValue(row, [...FIELD_ALIASES.pageCount])),
    wordCount: parseNonNegativeInteger(getValue(row, [...FIELD_ALIASES.wordCount])),
    author: cleanText(getValue(row, [...FIELD_ALIASES.author])),
    contentType: normalizeContentType(cleanDimension(getValue(row, [...FIELD_ALIASES.contentType]))),
    category: cleanDimension(getValue(row, [...FIELD_ALIASES.category])),
    domain: cleanDimension(getValue(row, [...FIELD_ALIASES.domain])),
    domainArabic: cleanDimension(getValue(row, [...FIELD_ALIASES.domainArabic])),
    // Keep every source column so new Excel fields are not lost on import.
    sourceFields: { ...rawRow },
    publicationYear: getYear(getValue(row, [...FIELD_ALIASES.publicationYear])),
    bookDate: cleanText(getValue(row, [...FIELD_ALIASES.bookDate])),
    tier: cleanText(getValue(row, [...FIELD_ALIASES.tier])),
    comments: cleanText(getValue(row, [...FIELD_ALIASES.comments])),
  };

  return { book, isValidRecord: Boolean(titleOriginal || titleEnglish) };
}

function detectCsvDelimiter(buffer: Buffer) {
  const sample = buffer.toString("utf8", 0, Math.min(buffer.length, 64_000));
  const firstLine = sample.split(/\r?\n/, 1)[0] ?? "";
  const candidates = [",", ";", "\t", "|"];
  let best = ",";
  let bestCount = -1;
  for (const delimiter of candidates) {
    let count = 0;
    let quoted = false;
    for (let index = 0; index < firstLine.length; index += 1) {
      const character = firstLine[index];
      if (character === '"') {
        if (quoted && firstLine[index + 1] === '"') index += 1;
        else quoted = !quoted;
      } else if (character === delimiter && !quoted) {
        count += 1;
      }
    }
    if (count > bestCount) {
      best = delimiter;
      bestCount = count;
    }
  }
  return best;
}

export async function parseCatalogueWorkbook(buffer: Buffer, sourceFile: string): Promise<ParsedCatalogue> {
  if (!buffer.length) throw new Error("The uploaded file is empty.");
  const workbook = new ExcelJS.Workbook();
  if (sourceFile.toLowerCase().endsWith(".csv")) {
    // Remove a UTF-8 BOM before CSV parsing; ExcelJS then handles quoted fields.
    const csvBuffer = buffer.length >= 3 && buffer[0] === 0xef && buffer[1] === 0xbb && buffer[2] === 0xbf
      ? buffer.subarray(3)
      : buffer;
    try {
      new TextDecoder("utf-8", { fatal: true }).decode(csvBuffer);
    } catch {
      throw new Error("This CSV is not valid UTF-8. Re-export it as CSV UTF-8 to preserve Arabic and other international text.");
    }
    await workbook.csv.read(Readable.from([csvBuffer]), { parserOptions: { delimiter: detectCsvDelimiter(csvBuffer) } });
  } else {
    await workbook.xlsx.load(buffer as unknown as ExcelJS.Buffer);
  }
  if (workbook.worksheets.length === 0) throw new Error("The workbook has no worksheets.");
  if (workbook.worksheets.length > MAX_SHEETS) throw new Error(`The workbook has more than ${MAX_SHEETS} worksheets.`);

  const books: CatalogueBook[] = [];
  const sheets: CatalogueValidation["sheets"] = [];
  const skippedSheets: string[] = [];
  const missingTitles: ValidationItem[] = [];
  let missingPublisherCount = 0;
  let skippedRowCount = 0;
  let nonEmptyRowCount = 0;

  for (const worksheet of workbook.worksheets) {
    const sheetName = worksheet.name;
    if (ignoredSheetNames.has(canonicalKey(sheetName))) {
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
      const key = normalizeHeader(header);
      const duplicateIndex = duplicateHeaders.get(key) ?? 0;
      duplicateHeaders.set(key, duplicateIndex + 1);
      return duplicateIndex === 0 ? header : `${header}_${duplicateIndex}`;
    });

    let importedBooks = 0;
    let skippedRows = 0;
    let sheetNonEmptyRows = 0;
    worksheet.eachRow({ includeEmpty: false }, (row, excelRow) => {
      if (excelRow === 1) return;
      const rawRow: Record<string, string> = Object.create(null) as Record<string, string>;
      let hasContent = false;
      headers.forEach((header, index) => {
        if (!header) return;
        const cell = row.getCell(index + 1);
        const value = cell.text ?? "";
        rawRow[header] = value;
        if (cleanText(value)) hasContent = true;
      });
      if (!hasContent) return;
      sheetNonEmptyRows += 1;
      nonEmptyRowCount += 1;
      if (nonEmptyRowCount > MAX_ROWS) throw new Error(`The workbook contains more than ${MAX_ROWS.toLocaleString()} non-empty book rows.`);

      const parsed = normalizeBook(rawRow, sheetName, excelRow, books.length);
      if (!parsed.book.titleOriginal && !parsed.book.titleEnglish) {
        skippedRows += 1;
        skippedRowCount += 1;
        missingTitles.push({
          isbn: parsed.book.isbn || undefined,
          publisher: parsed.book.publisher,
          sheet: sheetName,
          excelRow,
          titleOriginal: parsed.book.titleOriginal,
          titleEnglish: parsed.book.titleEnglish,
        });
        return;
      }
      books.push(parsed.book);
      if (!parsed.book.publisher) missingPublisherCount += 1;
      importedBooks += 1;
    });
    sheets.push({ publisher: normalizePublisher(sheetName), sheet: sheetName, importedBooks, skippedRows, nonEmptyRows: sheetNonEmptyRows });
    if (importedBooks === 0) skippedSheets.push(sheetName);
  }

  if (books.length === 0) throw new Error("No book records with a title were found. Check that row 1 contains the correct column headings and that book titles are populated.");

  // Canonicalize dimensions across the entire workbook before calculating any
  // counts. This ensures Story/story/STORY and equivalent whitespace variants
  // are represented as one value everywhere in the report.
  applyCanonicalLabels(books);

  const publisherNames = uniqueSorted(books.map((book) => book.publisher));
  const booksByPublisher = countBy(books.map((book) => book.publisher));
  const categories = uniqueSorted(books.map((book) => book.category));
  const domains = uniqueSorted(books.map((book) => book.domain));
  const languages = uniqueSorted(books.map((book) => book.language));
  const formats = uniqueSorted(books.flatMap((book) => book.formats));
  const years = books.map((book) => book.publicationYear).filter((year): year is number => year !== null);

  // Only checksum-valid ISBNs participate in duplicate-ISBN metrics. Repeated
  // malformed values remain visible in the invalid ISBN metric, not duplicates.
  const validIsbnGroups = new Map<string, CatalogueBook[]>();
  const invalidIsbnGroups = new Map<string, CatalogueBook[]>();
  for (const book of books) {
    if (!book.isbn) continue;
    const identity = book.isbnStatus === "valid" ? canonicalIsbnIdentity(book.isbn) : book.isbn;
    const target = book.isbnStatus === "valid" ? validIsbnGroups : invalidIsbnGroups;
    target.set(identity, [...(target.get(identity) ?? []), book]);
  }
  const duplicates = [...validIsbnGroups.entries()].filter(([, records]) => records.length > 1);
  const duplicateInvalidIsbnCount = [...invalidIsbnGroups.values()].filter((records) => records.length > 1).length;
  const invalid = books.filter((book) => book.isbn && book.isbnStatus !== "valid");
  const missing = books.filter((book) => !book.isbn);
  const uniqueValidIsbnCount = validIsbnGroups.size;
  const generatedAt = new Date().toISOString();

  const summary: CatalogueSummary = {
    generatedAt,
    sourceFile,
    // A book is one accepted title-bearing source row. Duplicate rows remain
    // in this count; duplicate ISBN metrics are reported separately.
    totalBooks: books.length,
    totalPublishers: publisherNames.length,
    totalCategories: categories.length,
    totalDomains: domains.length,
    totalLanguages: languages.length,
    totalFormats: formats.length,
    // Sum across accepted source records (including duplicate records).
    totalPages: books.reduce((total, book) => total + (book.pageCount ?? 0), 0),
    totalWords: books.reduce((total, book) => total + (book.wordCount ?? 0), 0),
    uniqueValidIsbnCount,
    duplicateIsbnCount: duplicates.length,
    // Extra records beyond the first occurrence in each duplicate group.
    duplicateRecordCount: duplicates.reduce((total, [, records]) => total + records.length - 1, 0),
    invalidIsbnCount: invalid.length,
    booksWithoutIsbnCount: missing.length,
    missingTitleCount: missingTitles.length,
    missingPublisherCount,
    skippedRowCount,
    duplicateInvalidIsbnCount,
    earliestPublicationYear: years.length ? Math.min(...years) : null,
    latestPublicationYear: years.length ? Math.max(...years) : null,
    importedSheetCount: sheets.filter((item) => item.importedBooks > 0).length,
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
    totals: {
      importedBooks: books.length,
      publishers: publisherNames.length,
      duplicateIsbns: duplicates.length,
      invalidIsbns: invalid.length,
      booksWithoutIsbn: missing.length,
      missingTitles: missingTitles.length,
      missingPublishers: missingPublisherCount,
      skippedRows: skippedRowCount,
      duplicateInvalidIsbns: duplicateInvalidIsbnCount,
    },
    sheets,
    skippedSheets,
    duplicateIsbns: duplicates.slice(0, 100).map(([isbn, records]) => ({ isbn, count: records.length, publisher: records[0].publisher, sheet: records[0].sheet, excelRow: records[0].excelRow, titleOriginal: records[0].titleOriginal, titleEnglish: records[0].titleEnglish })),
    invalidIsbns: invalid.slice(0, 100).map((book) => ({ isbn: book.isbn, status: book.isbnStatus, publisher: book.publisher, sheet: book.sheet, excelRow: book.excelRow, titleOriginal: book.titleOriginal, titleEnglish: book.titleEnglish })),
    booksWithoutIsbn: missing.slice(0, 100).map((book) => ({ publisher: book.publisher, sheet: book.sheet, excelRow: book.excelRow, titleOriginal: book.titleOriginal, titleEnglish: book.titleEnglish })),
    missingTitles: missingTitles.slice(0, 100),
    samplesAreLimited: duplicates.length > 100 || invalid.length > 100 || missing.length > 100 || missingTitles.length > 100,
  };

  return { books, summary, validation };
}

function normalizeLanguage(value: unknown) {
  const language = cleanDimension(value);
  if (!language) return "";
  const key = canonicalKey(language);
  const knownLanguages: Record<string, string> = {
    arabic: "Arabic",
    ar: "Arabic",
    "عربي": "Arabic",
    "العربية": "Arabic",
    english: "English",
    en: "English",
    "إنجليزي": "English",
    "الإنجليزية": "English",
    eng: "English",
    "english language": "English",
    "arabic language": "Arabic",
    ara: "Arabic",
  };
  return knownLanguages[key] ?? language;
}