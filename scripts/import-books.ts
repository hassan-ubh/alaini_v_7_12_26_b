import { readFile, mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { parseCatalogueWorkbook } from "../lib/catalogue/parse-workbook";

function argument(name: string, fallback: string) {
  const index = process.argv.indexOf(name);
  return index >= 0 && process.argv[index + 1] ? process.argv[index + 1] : fallback;
}

function writeJson(directory: string, name: string, value: unknown) {
  return writeFile(path.join(directory, name), `${JSON.stringify(value, null, 2)}\n`, "utf8");
}

async function main() {
  const input = path.resolve(argument("--input", "data/source/books.xlsx"));
  const output = path.resolve(argument("--output", "data/generated"));
  const buffer = await readFile(input);
  const parsed = await parseCatalogueWorkbook(buffer, path.basename(input));

  await mkdir(output, { recursive: true });

  const publisherCounts = parsed.summary.booksByPublisher;
  const publishers = Object.entries(publisherCounts)
    .map(([name, bookCount]) => ({ name, bookCount }))
    .sort((a, b) => a.name.localeCompare(b.name, "en", { sensitivity: "base", numeric: true }));

  await Promise.all([
    writeJson(output, "books.json", parsed.books),
    writeJson(output, "publishers.json", publishers),
    writeJson(output, "categories.json", Object.keys(parsed.summary.booksByCategory).sort()),
    writeJson(output, "domains.json", Object.keys(parsed.summary.booksByDomain).sort()),
    writeJson(output, "languages.json", Object.keys(parsed.summary.booksByLanguage).sort()),
    writeJson(output, "formats.json", Object.keys(parsed.summary.booksByFormat).sort()),
    writeJson(output, "catalogue-summary.json", parsed.summary),
    writeJson(output, "catalogue-validation.json", parsed.validation),
  ]);

  console.log("\nCatalogue import completed");
  console.log("----------------------------------------");
  console.log(`Accepted book records: ${parsed.summary.totalBooks}`);
  console.log(`Distinct publishers:   ${parsed.summary.totalPublishers}`);
  console.log(`Distinct categories:   ${parsed.summary.totalCategories}`);
  console.log(`Distinct domains:      ${parsed.summary.totalDomains}`);
  console.log(`Distinct languages:    ${parsed.summary.totalLanguages}`);
  console.log(`Distinct formats:      ${parsed.summary.totalFormats}`);
  console.log(`Unique valid ISBNs:    ${parsed.summary.uniqueValidIsbnCount}`);
  console.log(`Duplicate ISBN groups: ${parsed.summary.duplicateIsbnCount}`);
  console.log(`Extra duplicate rows:  ${parsed.summary.duplicateRecordCount}`);
  console.log(`Invalid ISBN records:  ${parsed.summary.invalidIsbnCount}`);
  console.log(`Missing ISBN records:  ${parsed.summary.booksWithoutIsbnCount}`);
  console.log(`Skipped rows:          ${parsed.summary.skippedRowCount}`);
  console.log(`Output directory:      ${output}\n`);
}

main().catch((error: unknown) => {
  console.error("Catalogue import failed:", error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
