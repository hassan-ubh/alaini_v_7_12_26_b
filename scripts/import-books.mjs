import fs from "node:fs";
import path from "node:path";

import ExcelJS from "exceljs";

/* -------------------------------------------------------------------------- */
/* Paths                                                                      */
/* -------------------------------------------------------------------------- */

const projectRoot = process.cwd();

const sourceFile = path.join(
  projectRoot,
  "data",
  "source",
  "books.xlsx",
);

const outputDirectory = path.join(
  projectRoot,
  "data",
  "generated",
);

/*
 * Add sheet names here only when they are not publishers.
 * Matching is case-insensitive.
 */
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

/* -------------------------------------------------------------------------- */
/* Initial validation                                                         */
/* -------------------------------------------------------------------------- */

if (!fs.existsSync(sourceFile)) {
  throw new Error(
    [
      "Excel workbook not found.",
      `Expected location: ${sourceFile}`,
      "",
      "Place the workbook at:",
      "data/source/books.xlsx",
    ].join("\n"),
  );
}

fs.mkdirSync(outputDirectory, {
  recursive: true,
});

/* -------------------------------------------------------------------------- */
/* General helpers                                                            */
/* -------------------------------------------------------------------------- */

function cleanText(value) {
  if (value === undefined || value === null) {
    return "";
  }

  return String(value)
    .replace(/\u00a0/g, " ")
    .replace(/\u2007/g, " ")
    .replace(/\u202f/g, " ")
    .replace(/[\u200e\u200f]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function normalizeHeader(value) {
  return cleanText(value)
    .toLowerCase()
    .replace(/[_/\\-]+/g, " ")
    .replace(/[()[\]:]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function normalizePublisher(value) {
  return cleanText(value)
    .replace(/\s*-\s*/g, " - ")
    .replace(/\s+/g, " ")
    .trim();
}

function slugify(value) {
  return cleanText(value)
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^\p{L}\p{N}]+/gu, "-")
    .replace(/^-+|-+$/g, "");
}

function parseNumber(value) {
  const text = cleanText(value);

  if (!text) {
    return null;
  }

  const normalized = text
    .replace(/,/g, "")
    .replace(/[^\d.-]/g, "");

  if (!normalized) {
    return null;
  }

  const number = Number(normalized);

  return Number.isFinite(number) ? number : null;
}

function parseInteger(value) {
  const number = parseNumber(value);

  if (number === null) {
    return null;
  }

  return Math.trunc(number);
}

function normalizeIsbn(value) {
  let isbn = cleanText(value)
    .replace(/\.0$/, "")
    .replace(/[^0-9Xx]/g, "")
    .toUpperCase();

  /*
   * Excel can sometimes display a long number in scientific notation.
   * Such values cannot safely be restored here, so they are rejected.
   */
  if (/[Ee+]/.test(cleanText(value))) {
    return "";
  }

  return isbn;
}

function uniqueSorted(values, locale = "en") {
  return [...new Set(values.filter(Boolean))].sort((a, b) =>
    a.localeCompare(b, locale, {
      sensitivity: "base",
      numeric: true,
    }),
  );
}

function countBy(values) {
  return values.reduce((result, value) => {
    if (!value) {
      return result;
    }

    result[value] = (result[value] || 0) + 1;
    return result;
  }, {});
}

function getYear(value) {
  const year = parseInteger(value);

  if (year === null) {
    return null;
  }

  /*
   * Allows older books but rejects obviously invalid years.
   * The upper limit is intentionally flexible for upcoming catalogues.
   */
  if (year < 1000 || year > 2100) {
    return null;
  }

  return year;
}

/* -------------------------------------------------------------------------- */
/* Header and row helpers                                                     */
/* -------------------------------------------------------------------------- */

function normalizeRow(rawRow) {
  const normalized = {};

  for (const [key, value] of Object.entries(rawRow)) {
    const normalizedKey = normalizeHeader(key);

    if (!normalizedKey) {
      continue;
    }

    /*
     * If Excel created duplicate headings such as:
     * Delivery Format
     * Delivery Format_1
     *
     * Preserve both values.
     */
    if (normalized[normalizedKey] === undefined) {
      normalized[normalizedKey] = value;
      continue;
    }

    let suffix = 2;
    let candidate = `${normalizedKey} ${suffix}`;

    while (normalized[candidate] !== undefined) {
      suffix += 1;
      candidate = `${normalizedKey} ${suffix}`;
    }

    normalized[candidate] = value;
  }

  return normalized;
}

function getValue(row, candidateHeaders) {
  for (const candidate of candidateHeaders) {
    const key = normalizeHeader(candidate);

    if (!(key in row)) {
      continue;
    }

    const value = row[key];

    if (cleanText(value)) {
      return value;
    }
  }

  return "";
}

function getAllMatchingValues(row, candidateHeaders) {
  const candidateKeys = candidateHeaders.map(normalizeHeader);
  const values = [];

  for (const [rowKey, rowValue] of Object.entries(row)) {
    const baseKey = rowKey.replace(/\s+\d+$/, "");

    if (
      candidateKeys.includes(rowKey) ||
      candidateKeys.includes(baseKey)
    ) {
      const cleaned = cleanText(rowValue);

      if (cleaned) {
        values.push(cleaned);
      }
    }
  }

  return [...new Set(values)];
}

function isMeaningfulPublisherSheet(sheetName) {
  const cleaned = normalizePublisher(sheetName);

  if (!cleaned) {
    return false;
  }

  return !ignoredSheetNames.has(cleaned.toLowerCase());
}

/* -------------------------------------------------------------------------- */
/* ISBN validation                                                            */
/* -------------------------------------------------------------------------- */

function isValidIsbn10(isbn) {
  if (!/^\d{9}[\dX]$/.test(isbn)) {
    return false;
  }

  const total = isbn
    .split("")
    .reduce((sum, character, index) => {
      const value =
        character === "X" ? 10 : Number(character);

      return sum + value * (10 - index);
    }, 0);

  return total % 11 === 0;
}

function isValidIsbn13(isbn) {
  if (!/^\d{13}$/.test(isbn)) {
    return false;
  }

  const expectedCheckDigit = Number(isbn[12]);

  const total = isbn
    .slice(0, 12)
    .split("")
    .reduce((sum, character, index) => {
      const multiplier = index % 2 === 0 ? 1 : 3;
      return sum + Number(character) * multiplier;
    }, 0);

  const calculatedCheckDigit = (10 - (total % 10)) % 10;

  return calculatedCheckDigit === expectedCheckDigit;
}

function getIsbnStatus(isbn) {
  if (!isbn) {
    return "missing";
  }

  if (isbn.length === 10) {
    return isValidIsbn10(isbn) ? "valid" : "invalid";
  }

  if (isbn.length === 13) {
    return isValidIsbn13(isbn) ? "valid" : "invalid";
  }

  return "invalid-length";
}

/* -------------------------------------------------------------------------- */
/* Book normalization                                                         */
/* -------------------------------------------------------------------------- */

function normalizeBook({
  rawRow,
  sheetName,
  excelRowNumber,
  recordIndex,
}) {
  const row = normalizeRow(rawRow);

  /*
   * Every sheet is one publisher.
   * The publisher column is retained only as source information.
   */
  const publisher = normalizePublisher(sheetName);

  const publisherFromColumn = normalizePublisher(
    getValue(row, [
      "Partner IP Owner / Publisher",
      "Partner IP Owner Publisher",
      "Publisher",
      "Publishing House",
      "Partner",
    ]),
  );

  const titleOriginal = cleanText(
    getValue(row, [
      "Title in Original Language",
      "Original Language Title",
      "Original Title",
      "Arabic Title",
      "Title Arabic",
      "Book Title",
      "Title",
    ]),
  );

  const titleEnglish = cleanText(
    getValue(row, [
      "Title in English",
      "English Title",
      "Title English",
    ]),
  );

  const rawIsbn = getValue(row, [
    "ISBN",
    "ISBN 13",
    "ISBN13",
    "ISBN 10",
    "ISBN10",
  ]);

  const isbn = normalizeIsbn(rawIsbn);
  const isbnStatus = getIsbnStatus(isbn);

  const formats = uniqueSorted(
    getAllMatchingValues(row, [
      "Delivery Format",
      "Delivery Format 2",
      "Format",
      "File Format",
    ]),
  );

  const pageCount = parseInteger(
    getValue(row, [
      "Page Count",
      "Pages",
      "Number of Pages",
      "Total Pages",
    ]),
  );

  const wordCount = parseInteger(
    getValue(row, [
      "Number of Words",
      "Word Count",
      "Total Words",
    ]),
  );

  const publicationYear = getYear(
    getValue(row, [
      "Print Pub Year",
      "Print Publication Year",
      "Publication Year",
      "Pub Year",
      "Year",
    ]),
  );

  const language = cleanText(
    getValue(row, [
      "Language",
      "Book Language",
      "Original Language",
    ]),
  );

  const languageMode = cleanText(
    getValue(row, [
      "Monolingual / Dual Language",
      "Monolingual Dual Language",
      "Language Type",
      "Language Mode",
    ]),
  );

  const author = cleanText(
    getValue(row, [
      "Author",
      "Authors",
      "Writer",
    ]),
  );

  const contentType = cleanText(
    getValue(row, [
      "Fiction / Non Fiction",
      "Fiction / Non-Fiction",
      "Fiction Non Fiction",
      "Content Type",
      "Book Type",
    ]),
  );

  const category = cleanText(
    getValue(row, [
      "Category",
      "Book Category",
      "Main Category",
    ]),
  );

  const domain = cleanText(
    getValue(row, [
      "Domain",
      "Subject",
      "Discipline",
      "Topic",
    ]),
  );

  const bookDate = cleanText(
    getValue(row, [
      "Data Of Book",
      "Date Of Book",
      "Book Date",
    ]),
  );

  const tier = cleanText(
    getValue(row, ["Tier"]),
  );

  const comments = cleanText(
    getValue(row, [
      "Comments",
      "Comment",
      "Notes",
      "Remarks",
    ]),
  );

  /*
   * A record must have at least a title or ISBN.
   * This excludes blank rows and explanatory rows.
   */
  const isValidRecord = Boolean(
    isbn ||
      titleOriginal ||
      titleEnglish,
  );

  /*
   * ISBN is not used alone because duplicate ISBN records exist.
   * The ID remains unique across publishers, sheets, and rows.
   */
  const publisherSlug =
    slugify(publisher) || "publisher";

  const id = [
    publisherSlug,
    isbn || "no-isbn",
    excelRowNumber,
    recordIndex + 1,
  ].join("-");

  return {
    isValidRecord,

    book: {
      id,

      publisher,
      publisherFromColumn,
      sheet: sheetName,
      excelRow: excelRowNumber,

      isbn,
      isbnStatus,

      languageMode,
      language,

      titleOriginal,
      titleEnglish,

      formats,

      pageCount,
      wordCount,

      author,
      contentType,
      category,
      domain,

      publicationYear,
      bookDate,

      tier,
      comments,
    },
  };
}

/* -------------------------------------------------------------------------- */
/* Read workbook                                                              */
/* -------------------------------------------------------------------------- */

const workbook = new ExcelJS.Workbook();
await workbook.xlsx.readFile(sourceFile);

const books = [];
const sheetImportResults = [];
const skippedSheets = [];

for (const worksheet of workbook.worksheets) {
  const sheetName = worksheet.name;

  if (!isMeaningfulPublisherSheet(sheetName)) {
    skippedSheets.push(sheetName);
    continue;
  }

  const headerRow = worksheet.getRow(1);
  const duplicateHeaders = new Map();
  const headers = Array.from(
    { length: Math.max(worksheet.actualColumnCount, headerRow.cellCount) },
    (_, index) => {
      const header = cleanText(headerRow.getCell(index + 1).text);
      if (!header) return "";

      const duplicateIndex = duplicateHeaders.get(header) ?? 0;
      duplicateHeaders.set(header, duplicateIndex + 1);

      return duplicateIndex === 0 ? header : `${header}_${duplicateIndex}`;
    },
  );

  const rawRows = [];

  worksheet.eachRow({ includeEmpty: false }, (row, excelRowNumber) => {
    if (excelRowNumber === 1) return;

    const rawRow = {};
    let hasContent = false;

    headers.forEach((header, index) => {
      if (!header) return;

      const value = row.getCell(index + 1).text;
      rawRow[header] = value;
      if (cleanText(value)) hasContent = true;
    });

    if (hasContent) {
      rawRows.push({ excelRowNumber, rawRow });
    }
  });

  let importedCount = 0;
  let skippedRowCount = 0;

  rawRows.forEach(({ excelRowNumber, rawRow }) => {
    const { book, isValidRecord } = normalizeBook({
      rawRow,
      sheetName,
      excelRowNumber,
      recordIndex: books.length,
    });

    if (!isValidRecord) {
      skippedRowCount += 1;
      return;
    }

    books.push(book);
    importedCount += 1;
  });

  sheetImportResults.push({
    publisher: normalizePublisher(sheetName),
    sheet: sheetName,
    importedBooks: importedCount,
    skippedRows: skippedRowCount,
  });
}

/* -------------------------------------------------------------------------- */
/* Derived data                                                               */
/* -------------------------------------------------------------------------- */

const publishers = sheetImportResults
  .filter((item) => item.importedBooks > 0)
  .map((item) => ({
    name: item.publisher,
    sheet: item.sheet,
    bookCount: item.importedBooks,
  }))
  .sort((a, b) =>
    a.name.localeCompare(b.name, "en", {
      sensitivity: "base",
      numeric: true,
    }),
  );

const categories = uniqueSorted(
  books.map((book) => book.category),
);

const domains = uniqueSorted(
  books.map((book) => book.domain),
);

const languages = uniqueSorted(
  books.map((book) => book.language),
);

const formats = uniqueSorted(
  books.flatMap((book) => book.formats),
);

const contentTypes = uniqueSorted(
  books.map((book) => book.contentType),
);

const languageModes = uniqueSorted(
  books.map((book) => book.languageMode),
);

const years = books
  .map((book) => book.publicationYear)
  .filter(
    (year) =>
      typeof year === "number" &&
      Number.isFinite(year),
  );

const totalPages = books.reduce(
  (total, book) =>
    total + (book.pageCount || 0),
  0,
);

const totalWords = books.reduce(
  (total, book) =>
    total + (book.wordCount || 0),
  0,
);

/* -------------------------------------------------------------------------- */
/* Duplicate ISBN report                                                      */
/* -------------------------------------------------------------------------- */

const isbnGroups = new Map();

for (const book of books) {
  if (!book.isbn) {
    continue;
  }

  const existing = isbnGroups.get(book.isbn) || [];
  existing.push(book);
  isbnGroups.set(book.isbn, existing);
}

const duplicateIsbns = [...isbnGroups.entries()]
  .filter(([, records]) => records.length > 1)
  .map(([isbn, records]) => ({
    isbn,
    count: records.length,
    records: records.map((book) => ({
      id: book.id,
      publisher: book.publisher,
      sheet: book.sheet,
      excelRow: book.excelRow,
      titleOriginal: book.titleOriginal,
      titleEnglish: book.titleEnglish,
    })),
  }))
  .sort((a, b) => b.count - a.count);

/* -------------------------------------------------------------------------- */
/* Invalid ISBN report                                                        */
/* -------------------------------------------------------------------------- */

const invalidIsbns = books
  .filter(
    (book) =>
      book.isbn &&
      book.isbnStatus !== "valid",
  )
  .map((book) => ({
    isbn: book.isbn,
    status: book.isbnStatus,
    publisher: book.publisher,
    sheet: book.sheet,
    excelRow: book.excelRow,
    titleOriginal: book.titleOriginal,
    titleEnglish: book.titleEnglish,
  }));

const booksWithoutIsbn = books
  .filter((book) => !book.isbn)
  .map((book) => ({
    publisher: book.publisher,
    sheet: book.sheet,
    excelRow: book.excelRow,
    titleOriginal: book.titleOriginal,
    titleEnglish: book.titleEnglish,
  }));

/* -------------------------------------------------------------------------- */
/* Counts by dimension                                                        */
/* -------------------------------------------------------------------------- */

const booksByPublisher = Object.fromEntries(
  publishers.map((publisher) => [
    publisher.name,
    publisher.bookCount,
  ]),
);

const booksByCategory = countBy(
  books.map((book) => book.category),
);

const booksByDomain = countBy(
  books.map((book) => book.domain),
);

const booksByLanguage = countBy(
  books.map((book) => book.language),
);

const booksByFormat = countBy(
  books.flatMap((book) => book.formats),
);

const booksByPublicationYear = countBy(
  books
    .map((book) => book.publicationYear)
    .filter(Boolean)
    .map(String),
);

/* -------------------------------------------------------------------------- */
/* Catalogue summary for homepage                                             */
/* -------------------------------------------------------------------------- */

const uniqueValidIsbns = new Set(
  books
    .filter(
      (book) =>
        book.isbn &&
        book.isbnStatus === "valid",
    )
    .map((book) => book.isbn),
);

const summary = {
  generatedAt: new Date().toISOString(),
  sourceFile: path.basename(sourceFile),

  /*
   * Main homepage numbers.
   */
  totalBooks: books.length,
  totalPublishers: publishers.length,
  totalCategories: categories.length,
  totalDomains: domains.length,
  totalLanguages: languages.length,
  totalFormats: formats.length,

  totalPages,
  totalWords,

  /*
   * Useful catalogue-quality values.
   */
  uniqueValidIsbnCount: uniqueValidIsbns.size,
  duplicateIsbnCount: duplicateIsbns.length,
  duplicateRecordCount: duplicateIsbns.reduce(
    (total, item) => total + item.count,
    0,
  ),
  invalidIsbnCount: invalidIsbns.length,
  booksWithoutIsbnCount: booksWithoutIsbn.length,

  earliestPublicationYear:
    years.length > 0 ? Math.min(...years) : null,

  latestPublicationYear:
    years.length > 0 ? Math.max(...years) : null,

  importedSheetCount: publishers.length,
  skippedSheetCount: skippedSheets.length,

  contentTypes,
  languageModes,

  booksByPublisher,
  booksByCategory,
  booksByDomain,
  booksByLanguage,
  booksByFormat,
  booksByPublicationYear,
};

/* -------------------------------------------------------------------------- */
/* Validation report                                                          */
/* -------------------------------------------------------------------------- */

const validationReport = {
  generatedAt: summary.generatedAt,

  totals: {
    importedBooks: books.length,
    publishers: publishers.length,
    duplicateIsbns: duplicateIsbns.length,
    invalidIsbns: invalidIsbns.length,
    booksWithoutIsbn: booksWithoutIsbn.length,
  },

  sheets: sheetImportResults,
  skippedSheets,

  duplicateIsbns,
  invalidIsbns,
  booksWithoutIsbn,
};

/* -------------------------------------------------------------------------- */
/* Write generated files                                                      */
/* -------------------------------------------------------------------------- */

function writeJson(filename, data) {
  const target = path.join(
    outputDirectory,
    filename,
  );

  fs.writeFileSync(
    target,
    `${JSON.stringify(data, null, 2)}\n`,
    "utf8",
  );
}

writeJson("books.json", books);
writeJson("publishers.json", publishers);
writeJson("categories.json", categories);
writeJson("domains.json", domains);
writeJson("languages.json", languages);
writeJson("formats.json", formats);
writeJson("catalogue-summary.json", summary);
writeJson("catalogue-validation.json", validationReport);

/* -------------------------------------------------------------------------- */
/* Console output                                                             */
/* -------------------------------------------------------------------------- */

console.log("");
console.log("Catalogue import completed");
console.log("----------------------------------------");
console.log(`Books imported:       ${books.length}`);
console.log(`Publishers/sheets:    ${publishers.length}`);
console.log(`Categories:           ${categories.length}`);
console.log(`Domains:              ${domains.length}`);
console.log(`Languages:            ${languages.length}`);
console.log(`Formats:              ${formats.length}`);
console.log(`Total pages:          ${totalPages}`);
console.log(`Total words:          ${totalWords}`);
console.log(`Unique valid ISBNs:   ${uniqueValidIsbns.size}`);
console.log(`Duplicate ISBNs:      ${duplicateIsbns.length}`);
console.log(`Invalid ISBNs:        ${invalidIsbns.length}`);
console.log(`Books without ISBN:   ${booksWithoutIsbn.length}`);

if (skippedSheets.length > 0) {
  console.log(
    `Skipped sheets:        ${skippedSheets.join(", ")}`,
  );
}

console.log("----------------------------------------");
console.log(
  `Generated files: ${outputDirectory}`,
);
console.log("");
