import assert from "node:assert/strict";
import ExcelJS from "exceljs";
import { parseCatalogueWorkbook } from "../lib/catalogue/parse-workbook";

async function main() {
  const workbook = new ExcelJS.Workbook();
  const sheet = workbook.addWorksheet("Books");
  sheet.addRow(["Title in English", "ISBN", "Publisher", "Category", "Language", "Pages"]);
  sheet.addRow(["Book A", "0306406152", "Publisher A", "Story", "English", 100]);
  sheet.addRow(["Book B", "9780306406157", "Publisher A", "story", "english", 120]);
  sheet.addRow(["Book C", "12345", "Publisher A", "STORY", "", 50]);
  sheet.addRow(["Book D", "", "Publisher B", "N/A", "N/A", 20]);
  sheet.addRow(["", "9780306406157", "Publisher B", "Story", "English", 999]);

  const buffer = Buffer.from(await workbook.xlsx.writeBuffer());
  const result = await parseCatalogueWorkbook(buffer, "fixture.xlsx");
  const s = result.summary;

  assert.equal(s.totalBooks, 4, "only title-bearing rows count as accepted records");
  assert.equal(s.totalPublishers, 2);
  assert.equal(s.totalCategories, 1, "case variants merge and N/A is excluded");
  assert.equal(s.totalLanguages, 1, "case variants merge and blank placeholders are excluded");
  assert.equal(s.uniqueValidIsbnCount, 1, "ISBN-10 and equivalent ISBN-13 share an identity");
  assert.equal(s.duplicateIsbnCount, 1);
  assert.equal(s.duplicateRecordCount, 1);
  assert.equal(s.invalidIsbnCount, 1);
  assert.equal(s.booksWithoutIsbnCount, 1);
  assert.equal(s.skippedRowCount, 1);
  assert.equal(s.totalPages, 290, "page totals include accepted rows only");

  console.log("Catalogue import fixture checks passed.");
}

main().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});
