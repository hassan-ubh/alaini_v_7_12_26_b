/**
 * Central mapping between supplier workbook headings and AlAinI fields.
 * Add future aliases here instead of scattering header names through the parser.
 * Unknown columns are also retained in CatalogueBook.sourceFields.
 */
export const FIELD_ALIASES = {
  publisher: [
    "Partner IP Owner / Publisher", "Partner IP Owner Publisher", "Publisher",
    "Publishing House", "Publishing Company", "Partner", "Rights Holder",
  ],
  titleOriginal: [
    "Title in Arabic", "Arabic Title", "Title Arabic", "Title in Original Language",
    "Original Language Title", "Original Title", "Book Title", "Title",
  ],
  titleEnglish: ["Title in English", "English Title", "Title English"],
  isbn: ["ISBN", "ISBN 13", "ISBN13", "ISBN 10", "ISBN10", "International Standard Book Number"],
  languageMode: ["Monolingual / Dual Language", "Monolingual Dual Language", "Language Type", "Language Mode"],
  language: ["Language", "Book Language", "Original Language", "Language of Publication"],
  formats: ["Delivery Format", "Delivery Format 2", "Format", "File Format", "Media Format"],
  pageCount: ["Page Count", "Pages", "Number of Pages", "Total Pages"],
  wordCount: ["Number of Words", "Word Count", "Total Words", "Est. Word Count", "Estimated Word Count"],
  author: ["Author", "Authors", "Writer", "Contributor"],
  contentType: ["Fiction / Non Fiction", "Fiction / Non-Fiction", "Fiction Non Fiction", "Content Type", "Book Type"],
  category: ["Category", "Book Category", "Main Category"],
  domain: ["Domain (English)", "Domain English", "Domain", "Subject", "Discipline", "Topic"],
  domainArabic: ["Domain (Arabic)", "Domain Arabic", "Domain 1"],
  publicationYear: ["Print Pub Year", "Print Publication Year", "Publication Year", "Pub Year", "Year"],
  bookDate: ["Data Of Book", "Date Of Book", "Book Date"],
  tier: ["Tier"],
  comments: ["Comments", "Comment", "Notes", "Remarks"],
} as const;

export type CatalogueFieldKey = keyof typeof FIELD_ALIASES;

