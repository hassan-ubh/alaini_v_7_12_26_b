// // // // "use client";

// // // // import { useMemo, useState } from "react";

// // // // type Category = { name: string; count: number };
// // // // type Props = { categories: Category[]; locale: "en" | "ar" };

// // // // export function CategoryOverview({ categories, locale }: Props) {
// // // //   const [query, setQuery] = useState("");
// // // //   const [mode, setMode] = useState<"count" | "percent">("count");
// // // //   const [showAll, setShowAll] = useState(false);
// // // //   const isArabic = locale === "ar";
// // // //   const total = categories.reduce((sum, item) => sum + item.count, 0);
// // // //   const filtered = useMemo(() => {
// // // //     const normalized = query.trim().toLocaleLowerCase(isArabic ? "ar" : "en");
// // // //     return categories.filter((item) => item.name.toLocaleLowerCase(isArabic ? "ar" : "en").includes(normalized));
// // // //   }, [categories, isArabic, query]);
// // // //   const visible = showAll ? filtered : filtered.slice(0, 6);
// // // //   const number = (value: number) => value.toLocaleString(isArabic ? "ar-AE" : "en-GB");

// // // //   return (
// // // //     <section className="bg-white py-16 sm:py-20" aria-labelledby="category-overview-title">
// // // //       <div className="container-shell">
// // // //         <div className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-end">
// // // //           <div>
// // // //             <p className="eyebrow">{isArabic ? "مجموعات المعرفة" : "Knowledge collections"}</p>
// // // //             <h2 id="category-overview-title" className="section-title mt-3">
// // // //               {isArabic ? "استكشف التخصصات" : "Explore subject areas"}
// // // //             </h2>
// // // //             <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600">
// // // //               {isArabic ? "ابحث في التخصصات الممثلة في الكتالوج، واعرض الأعداد أو النسب المئوية." : "Search the subject areas represented in the catalogue and switch between record counts and percentages."}
// // // //             </p>
// // // //           </div>
// // // //           <div className="rounded-md border border-[var(--color-line)] bg-[var(--color-paper)] px-5 py-3">
// // // //             <p className="text-xs text-slate-500">{isArabic ? "إجمالي سجلات التصنيفات" : "Total category records"}</p>
// // // //             <p className="mt-1 text-2xl font-semibold tabular-nums text-[var(--color-ink)]">{number(total)}</p>
// // // //           </div>
// // // //         </div>

// // // //         <div className="mb-6 grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto]">
// // // //           <label className="block">
// // // //             <span className="sr-only">{isArabic ? "ابحث في التخصصات" : "Search subjects"}</span>
// // // //             <input
// // // //               className="min-h-11 w-full rounded-md border border-slate-300 bg-white px-4 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-[var(--color-focus)] focus:ring-2 focus:ring-[var(--color-focus)]/15"
// // // //               type="search"
// // // //               value={query}
// // // //               onChange={(event) => setQuery(event.target.value)}
// // // //               placeholder={isArabic ? "ابحث في التخصصات…" : "Search subjects…"}
// // // //             />
// // // //           </label>
// // // //           <div className="inline-flex min-h-11 rounded-md border border-slate-300 bg-white p-1" role="group" aria-label={isArabic ? "طريقة عرض القيم" : "Value display mode"}>
// // // //             <button type="button" onClick={() => setMode("count")} aria-pressed={mode === "count"} className={`rounded px-3 text-sm font-medium ${mode === "count" ? "bg-[var(--color-navy)] text-white" : "text-slate-600 hover:bg-slate-50"}`}>
// // // //               {isArabic ? "عدد العناوين" : "Title counts"}
// // // //             </button>
// // // //             <button type="button" onClick={() => setMode("percent")} aria-pressed={mode === "percent"} className={`rounded px-3 text-sm font-medium ${mode === "percent" ? "bg-[var(--color-navy)] text-white" : "text-slate-600 hover:bg-slate-50"}`}>
// // // //               {isArabic ? "النسب المئوية" : "Percentages"}
// // // //             </button>
// // // //           </div>
// // // //         </div>

// // // //         {visible.length ? (
// // // //           <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
// // // //             {visible.map((category) => {
// // // //               const percentage = total ? (category.count / total) * 100 : 0;
// // // //               return (
// // // //                 <article key={category.name} className="rounded-lg border border-[var(--color-line)] bg-white p-5 transition-colors hover:border-[#c9b28c]">
// // // //                   <div className="flex items-start justify-between gap-4">
// // // //                     <h3 className="text-base font-semibold leading-6 text-[var(--color-ink)]">{category.name}</h3>
// // // //                     <span className="shrink-0 text-sm font-semibold tabular-nums text-[#7542C8]">
// // // //                       {mode === "count" ? number(category.count) : `${percentage.toFixed(1)}%`}
// // // //                     </span>
// // // //                   </div>
// // // //                   <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-100">
// // // //                     <div className="h-full rounded-full bg-[var(--color-gold)]" style={{ width: `${Math.min(percentage, 100)}%` }} />
// // // //                   </div>
// // // //                 </article>
// // // //               );
// // // //             })}
// // // //           </div>
// // // //         ) : (
// // // //           <p className="rounded-md border border-dashed border-slate-300 px-4 py-8 text-center text-sm text-slate-500">{isArabic ? "لا توجد تخصصات تطابق البحث." : "No subject areas match your search."}</p>
// // // //         )}

// // // //         {filtered.length > 6 ? (
// // // //           <div className="mt-6 text-center">
// // // //             <button type="button" onClick={() => setShowAll((value) => !value)} className="inline-flex min-h-10 items-center justify-center rounded-md border border-slate-300 px-4 text-sm font-semibold text-[var(--color-ink)] hover:bg-[var(--color-paper)]">
// // // //               {showAll ? (isArabic ? "عرض أقل" : "Show fewer") : (isArabic ? "عرض جميع الفئات" : "View all categories")}
// // // //             </button>
// // // //           </div>
// // // //         ) : null}
// // // //       </div>
// // // //     </section>
// // // //   );
// // // // }


// // // "use client";

// // // import { useMemo, useState } from "react";
// // // import { ArrowDown, ArrowUpRight, Search, SlidersHorizontal } from "lucide-react";

// // // type Category = {
// // //   name: string;
// // //   count: number;
// // // };

// // // type Props = {
// // //   categories: Category[];
// // //   locale: "en" | "ar";
// // // };

// // // export function CategoryOverview({ categories, locale }: Props) {
// // //   const [query, setQuery] = useState("");
// // //   const [mode, setMode] = useState<"count" | "percent">("count");
// // //   const [showAll, setShowAll] = useState(false);

// // //   const isArabic = locale === "ar";

// // //   const total = categories.reduce((sum, item) => sum + item.count, 0);

// // //   const number = (value: number) =>
// // //     value.toLocaleString(isArabic ? "ar-AE" : "en-GB");

// // //   const filtered = useMemo(() => {
// // //     const normalized = query.trim().toLocaleLowerCase(
// // //       isArabic ? "ar" : "en"
// // //     );

// // //     return categories
// // //       .filter((item) =>
// // //         item.name.toLocaleLowerCase(
// // //           isArabic ? "ar" : "en"
// // //         ).includes(normalized)
// // //       )
// // //       .sort((a, b) => b.count - a.count);
// // //   }, [categories, isArabic, query]);

// // //   const visible = showAll ? filtered : filtered.slice(0, 8);

// // //   const labels = {
// // //     eyebrow: isArabic ? "استكشف مجموعات المعرفة" : "DISCOVER THE COLLECTION",
// // //     title: isArabic ? "المعرفة عبر التخصصات" : "Knowledge across disciplines",
// // //     description: isArabic
// // //       ? "اكتشف المجالات المعرفية المتاحة في مجموعاتنا، واستعرض حجم المحتوى حسب كل تخصص."
// // //       : "Explore the subject areas represented across our knowledge collections and see how the catalogue is distributed by discipline.",
// // //     total: isArabic ? "إجمالي سجلات التصنيفات" : "CATEGORY RECORDS",
// // //     search: isArabic ? "ابحث عن تخصص" : "Find a subject area",
// // //     count: isArabic ? "عدد السجلات" : "Record count",
// // //     percentage: isArabic ? "النسبة" : "Percentage",
// // //     showing: isArabic ? "تخصصات معروضة" : "SUBJECT AREAS",
// // //     viewAll: isArabic ? "عرض جميع التخصصات" : "View all subject areas",
// // //     showLess: isArabic ? "عرض أقل" : "Show less",
// // //     noResults: isArabic
// // //       ? "لم يتم العثور على تخصصات مطابقة."
// // //       : "No matching subject areas found.",
// // //     records: isArabic ? "سجل" : "records",
// // //   };

// // //   return (
// // //     <section
// // //       className="bg-[var(--color-paper)] py-20 sm:py-28"
// // //       aria-labelledby="category-overview-title"
// // //     >
// // //       <div className="container-shell">

// // //         {/* SECTION INTRO */}
// // //         <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
// // //           <div className="max-w-3xl">
// // //             <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--color-gold)]">
// // //               {labels.eyebrow}
// // //             </p>

// // //             <h2
// // //               id="category-overview-title"
// // //               className="mt-5 text-3xl font-semibold leading-tight tracking-tight text-[var(--color-navy)] sm:text-5xl"
// // //             >
// // //               {labels.title}
// // //             </h2>

// // //             <p className="mt-5 max-w-2xl text-base leading-8 text-[var(--color-ink-soft)]">
// // //               {labels.description}
// // //             </p>
// // //           </div>

// // //           {/* TOTAL RECORDS */}
// // //           <div className="border-s-2 border-[var(--color-gold)] ps-5 lg:min-w-48">
// // //             <p className="text-xs font-semibold tracking-[0.16em] text-slate-500">
// // //               {labels.total}
// // //             </p>

// // //             <p className="mt-2 text-4xl font-semibold tracking-tight text-[var(--color-navy)] tabular-nums">
// // //               {number(total)}
// // //             </p>
// // //           </div>
// // //         </div>

// // //         {/* SEARCH AND FILTERS */}
// // //         <div className="mt-12 flex flex-col justify-between gap-5 border-y border-[var(--color-line)] py-5 sm:flex-row sm:items-center">

// // //           <div className="relative w-full sm:max-w-md">
// // //             <Search
// // //               size={18}
// // //               className="pointer-events-none absolute start-4 top-1/2 -translate-y-1/2 text-slate-400"
// // //             />

// // //             <input
// // //               type="search"
// // //               value={query}
// // //               onChange={(event) => {
// // //                 setQuery(event.target.value);
// // //                 setShowAll(false);
// // //               }}
// // //               placeholder={labels.search}
// // //               aria-label={labels.search}
// // //               className="min-h-12 w-full border-0 border-b border-slate-300 bg-transparent ps-11 pe-4 text-sm text-[var(--color-ink)] outline-none transition placeholder:text-slate-400 focus:border-[var(--color-gold)] focus:ring-0"
// // //             />
// // //           </div>

// // //           <div
// // //             className="flex items-center gap-3"
// // //             role="group"
// // //             aria-label={isArabic ? "طريقة عرض البيانات" : "Display mode"}
// // //           >
// // //             <SlidersHorizontal
// // //               size={16}
// // //               className="text-slate-400"
// // //             />

// // //             <button
// // //               type="button"
// // //               onClick={() => setMode("count")}
// // //               aria-pressed={mode === "count"}
// // //               className={`px-3 py-2 text-sm transition ${
// // //                 mode === "count"
// // //                   ? "border-b-2 border-[var(--color-gold)] font-semibold text-[var(--color-navy)]"
// // //                   : "text-slate-500 hover:text-[var(--color-navy)]"
// // //               }`}
// // //             >
// // //               {labels.count}
// // //             </button>

// // //             <button
// // //               type="button"
// // //               onClick={() => setMode("percent")}
// // //               aria-pressed={mode === "percent"}
// // //               className={`px-3 py-2 text-sm transition ${
// // //                 mode === "percent"
// // //                   ? "border-b-2 border-[var(--color-gold)] font-semibold text-[var(--color-navy)]"
// // //                   : "text-slate-500 hover:text-[var(--color-navy)]"
// // //               }`}
// // //             >
// // //               {labels.percentage}
// // //             </button>
// // //           </div>
// // //         </div>

// // //         {/* CATEGORY LIST */}
// // //         <div className="mt-8">
// // //           <div className="mb-5 flex items-center justify-between">
// // //             <p className="text-xs font-semibold tracking-[0.16em] text-slate-500">
// // //               {labels.showing}
// // //             </p>

// // //             <p className="text-xs text-slate-500">
// // //               {number(filtered.length)} {labels.records}
// // //             </p>
// // //           </div>

// // //           {visible.length > 0 ? (
// // //             <div className="grid gap-x-14 md:grid-cols-2">
// // //               {visible.map((category, index) => {
// // //                 const percentage = total
// // //                   ? (category.count / total) * 100
// // //                   : 0;

// // //                 return (
// // //                   <article
// // //                     key={category.name}
// // //                     className="group border-t border-[var(--color-line)] py-6"
// // //                   >
// // //                     <div className="flex items-start gap-4">

// // //                       {/* INDEX */}
// // //                       <span className="mt-1 w-7 shrink-0 text-xs font-medium tabular-nums text-slate-400">
// // //                         {String(index + 1).padStart(2, "0")}
// // //                       </span>

// // //                       {/* NAME AND BAR */}
// // //                       <div className="min-w-0 flex-1">
// // //                         <div className="flex items-start justify-between gap-4">
// // //                           <h3 className="text-base font-semibold leading-6 text-[var(--color-navy)] transition-colors group-hover:text-[var(--color-gold)] sm:text-lg">
// // //                             {category.name}
// // //                           </h3>

// // //                           <span className="shrink-0 text-sm font-semibold tabular-nums text-[var(--color-navy)]">
// // //                             {mode === "count"
// // //                               ? number(category.count)
// // //                               : `${percentage.toFixed(1)}%`}
// // //                           </span>
// // //                         </div>

// // //                         {/* INDICATOR */}
// // //                         <div className="mt-4 h-1 overflow-hidden bg-slate-200">
// // //                           <div
// // //                             className="h-full bg-[var(--color-gold)] transition-all duration-700"
// // //                             style={{
// // //                               width: `${Math.min(percentage, 100)}%`,
// // //                             }}
// // //                           />
// // //                         </div>
// // //                       </div>
// // //                     </div>
// // //                   </article>
// // //                 );
// // //               })}
// // //             </div>
// // //           ) : (
// // //             <div className="border-y border-dashed border-slate-300 py-14 text-center">
// // //               <p className="text-sm text-slate-500">
// // //                 {labels.noResults}
// // //               </p>
// // //             </div>
// // //           )}
// // //         </div>

// // //         {/* SHOW MORE */}
// // //         {filtered.length > 8 && (
// // //           <div className="mt-10 flex justify-center">
// // //             <button
// // //               type="button"
// // //               onClick={() => setShowAll((value) => !value)}
// // //               className="inline-flex min-h-12 items-center gap-3 border border-[var(--color-line)] px-6 text-sm font-semibold text-[var(--color-navy)] transition hover:border-[var(--color-gold)] hover:bg-white"
// // //             >
// // //               {showAll ? labels.showLess : labels.viewAll}

// // //               {showAll ? (
// // //                 <ArrowDown size={16} className="rotate-180" />
// // //               ) : (
// // //                 <ArrowUpRight size={16} />
// // //               )}
// // //             </button>
// // //           </div>
// // //         )}

// // //       </div>
// // //     </section>
// // //   );
// // // }


// // "use client";

// // import { useMemo, useState } from "react";
// // import { Search, LayoutGrid, List, ChevronDown } from "lucide-react";

// // type Category = {
// //   name: string;
// //   count: number;
// // };

// // type Props = {
// //   categories: Category[];
// //   locale: "en" | "ar";
// // };

// // const copy = {
// //   en: {
// //     eyebrow: "SUBJECT COVERAGE",
// //     title: "Explore the catalogue by subject",
// //     description:
// //       "Browse the knowledge areas represented in the collection.",
// //     search: "Search subjects",
// //     count: "Records",
// //     all: "All subjects",
// //     showMore: "Show all subjects",
// //     showLess: "Show fewer",
// //     noResults: "No subjects match your search.",
// //     percent: "Share",
// //   },
// //   ar: {
// //     eyebrow: "التغطية الموضوعية",
// //     title: "استكشف الكتالوج حسب التخصص",
// //     description: "تصفّح المجالات المعرفية الممثلة في المجموعة.",
// //     search: "ابحث في التخصصات",
// //     count: "السجلات",
// //     all: "جميع التخصصات",
// //     showMore: "عرض جميع التخصصات",
// //     showLess: "عرض أقل",
// //     noResults: "لا توجد تخصصات مطابقة لبحثك.",
// //     percent: "النسبة",
// //   },
// // };

// // const arabicNames: Record<string, string> = {
// //   "academic-professional": "أكاديمي ومهني",
// //   "business-economics": "الأعمال والاقتصاد",
// //   "computer-science-it": "علوم الحاسوب وتقنية المعلومات",
// //   "engineering": "الهندسة",
// //   "medicine-health": "الطب والصحة",
// //   "law": "القانون",
// //   "education": "التعليم",
// //   "social-sciences": "العلوم الاجتماعية",
// //   "arts-humanities": "الفنون والعلوم الإنسانية",
// //   "science-mathematics": "العلوم والرياضيات",
// // };

// // function getArabicName(name: string) {
// //   const key = name
// //     .toLowerCase()
// //     .trim()
// //     .replace(/&/g, "and")
// //     .replace(/[\s_]+/g, "-")
// //     .replace(/-+/g, "-");

// //   return arabicNames[key] ?? name;
// // }

// // function formatNumber(value: number, locale: "en" | "ar") {
// //   return new Intl.NumberFormat(locale === "ar" ? "ar-AE" : "en-GB").format(
// //     value,
// //   );
// // }

// // export function CategoryOverview({ categories, locale }: Props) {
// //   const [query, setQuery] = useState("");
// //   const [showAll, setShowAll] = useState(false);
// //   const [mode, setMode] = useState<"count" | "percent">("count");

// //   const isArabic = locale === "ar";
// //   const t = copy[locale];

// //   const total = categories.reduce((sum, category) => sum + category.count, 0);

// //   const filteredCategories = useMemo(() => {
// //     const normalizedQuery = query.trim().toLowerCase();

// //     return [...categories]
// //       .filter((category) => {
// //         if (!normalizedQuery) return true;

// //         const name = isArabic
// //           ? `${category.name} ${getArabicName(category.name)}`
// //           : category.name;

// //         return name.toLowerCase().includes(normalizedQuery);
// //       })
// //       .sort((a, b) => b.count - a.count);
// //   }, [categories, isArabic, query]);

// //   const visibleCategories = showAll
// //     ? filteredCategories
// //     : filteredCategories.slice(0, 8);

// //   return (
// //     <section
// //       id="subject-coverage"
// //       className="border-y border-[var(--color-line)] bg-[var(--color-paper)] py-16 sm:py-20"
// //       dir={isArabic ? "rtl" : "ltr"}
// //     >
// //       <div className="container-shell">
// //         <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
// //           <div className="max-w-2xl">
// //             <p className="text-xs font-bold uppercase tracking-[0.17em] text-[var(--color-gold)]">
// //               {t.eyebrow}
// //             </p>

// //             <h2 className="mt-3 text-3xl font-bold tracking-tight text-[var(--color-navy)] sm:text-4xl">
// //               {t.title}
// //             </h2>

// //             <p className="mt-4 text-base leading-7 text-[var(--color-ink-soft)]">
// //               {t.description}
// //             </p>
// //           </div>

// //           <div className="flex w-full flex-col gap-3 sm:flex-row lg:max-w-xl">
// //             <label className="relative block min-w-0 flex-1">
// //               <Search
// //                 aria-hidden="true"
// //                 size={18}
// //                 className={`pointer-events-none absolute top-1/2 -translate-y-1/2 text-[var(--color-ink-soft)] ${
// //                   isArabic ? "right-4" : "left-4"
// //                 }`}
// //               />
// //               <input
// //                 value={query}
// //                 onChange={(event) => setQuery(event.target.value)}
// //                 placeholder={t.search}
// //                 className={`h-12 w-full rounded-lg border border-[var(--color-line)] bg-white text-sm text-[var(--color-ink)] outline-none transition placeholder:text-[var(--color-ink-soft)] focus:border-[var(--color-gold)] focus:ring-2 focus:ring-[var(--color-gold)]/15 ${
// //                   isArabic ? "pr-11 pl-4" : "pl-11 pr-4"
// //                 }`}
// //               />
// //             </label>

// //             <div className="flex h-12 shrink-0 items-center rounded-lg border border-[var(--color-line)] bg-white p-1">
// //               <button
// //                 type="button"
// //                 onClick={() => setMode("count")}
// //                 aria-pressed={mode === "count"}
// //                 className={`inline-flex h-10 items-center gap-2 rounded-md px-3 text-sm font-semibold transition ${
// //                   mode === "count"
// //                     ? "bg-[var(--color-navy)] text-white"
// //                     : "text-[var(--color-ink-soft)] hover:bg-[var(--color-paper)]"
// //                 }`}
// //               >
// //                 <List size={16} />
// //                 {t.count}
// //               </button>

// //               <button
// //                 type="button"
// //                 onClick={() => setMode("percent")}
// //                 aria-pressed={mode === "percent"}
// //                 className={`inline-flex h-10 items-center gap-2 rounded-md px-3 text-sm font-semibold transition ${
// //                   mode === "percent"
// //                     ? "bg-[var(--color-navy)] text-white"
// //                     : "text-[var(--color-ink-soft)] hover:bg-[var(--color-paper)]"
// //                 }`}
// //               >
// //                 <LayoutGrid size={16} />
// //                 {t.percent}
// //               </button>
// //             </div>
// //           </div>
// //         </div>

// //         <div className="mt-10 overflow-hidden rounded-2xl border border-[var(--color-line)] bg-white">
// //           <div className="flex items-center justify-between gap-4 border-b border-[var(--color-line)] px-5 py-4 sm:px-6">
// //             <p className="text-sm font-semibold text-[var(--color-navy)]">
// //               {t.all}
// //             </p>
// //             <p className="text-sm tabular-nums text-[var(--color-ink-soft)]">
// //               {formatNumber(filteredCategories.length, locale)}
// //             </p>
// //           </div>

// //           {visibleCategories.length > 0 ? (
// //             <div className="grid gap-x-8 px-5 sm:grid-cols-2 sm:px-6 lg:grid-cols-3">
// //               {visibleCategories.map((category, index) => {
// //                 const percent =
// //                   total > 0 ? (category.count / total) * 100 : 0;
// //                 const displayName = isArabic
// //                   ? getArabicName(category.name)
// //                   : category.name;

// //                 return (
// //                   <div
// //                     key={category.name}
// //                     className={`py-5 ${
// //                       index < visibleCategories.length - 1
// //                         ? "border-b border-[var(--color-line)]"
// //                         : ""
// //                     }`}
// //                   >
// //                     <div className="mb-3 flex items-start justify-between gap-4">
// //                       <p className="text-sm font-semibold leading-6 text-[var(--color-ink)]">
// //                         {displayName}
// //                       </p>

// //                       <p className="shrink-0 text-sm font-semibold tabular-nums text-[var(--color-navy)]">
// //                         {mode === "count"
// //                           ? formatNumber(category.count, locale)
// //                           : `${percent.toFixed(1)}%`}
// //                       </p>
// //                     </div>

// //                     <div
// //                       className="h-2 overflow-hidden rounded-full bg-[var(--color-paper)]"
// //                       role="presentation"
// //                     >
// //                       <div
// //                         className="h-full rounded-full bg-[var(--color-gold)] transition-[width] duration-500"
// //                         style={{ width: `${Math.max(percent, 0)}%` }}
// //                       />
// //                     </div>
// //                   </div>
// //                 );
// //               })}
// //             </div>
// //           ) : (
// //             <p className="px-6 py-12 text-center text-sm text-[var(--color-ink-soft)]">
// //               {t.noResults}
// //             </p>
// //           )}

// //           {filteredCategories.length > 8 && (
// //             <div className="border-t border-[var(--color-line)] px-5 py-4 text-center sm:px-6">
// //               <button
// //                 type="button"
// //                 onClick={() => setShowAll((value) => !value)}
// //                 className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-navy)] transition hover:text-[var(--color-gold)]"
// //               >
// //                 {showAll ? t.showLess : t.showMore}
// //                 <ChevronDown
// //                   size={16}
// //                   className={showAll ? "rotate-180" : ""}
// //                 />
// //               </button>
// //             </div>
// //           )}
// //         </div>
// //       </div>
// //     </section>
// //   );
// // }


// "use client";

// import { useMemo, useState } from "react";
// import {
//   Search,
//   LayoutGrid,
//   List,
//   ChevronDown,
//   BookOpen,
//   ArrowUpRight,
// } from "lucide-react";

// type Category = {
//   name: string;
//   count: number;
// };

// type Props = {
//   categories: Category[];
//   locale: "en" | "ar";
// };

// const copy = {
//   en: {
//     search: "Search subjects...",
//     count: "Records",
//     all: "Subject distribution",
//     showMore: "Explore all subjects",
//     showLess: "Show fewer subjects",
//     noResults: "No subjects match your search.",
//     percent: "Share",
//     results: "subject areas",
//     total: "Total records",
//     clear: "Clear search",
//     display: "Display mode",
//   },
//   ar: {
//     search: "ابحث في التخصصات...",
//     count: "السجلات",
//     all: "توزيع التخصصات",
//     showMore: "استكشف جميع التخصصات",
//     showLess: "عرض تخصصات أقل",
//     noResults: "لا توجد تخصصات مطابقة لبحثك.",
//     percent: "النسبة",
//     results: "مجالات",
//     total: "إجمالي السجلات",
//     clear: "مسح البحث",
//     display: "طريقة العرض",
//   },
// };

// const arabicNames: Record<string, string> = {
//   "academic-professional": "أكاديمي ومهني",
//   "business-economics": "الأعمال والاقتصاد",
//   "computer-science-it": "علوم الحاسوب وتقنية المعلومات",
//   engineering: "الهندسة",
//   "medicine-health": "الطب والصحة",
//   law: "القانون",
//   education: "التعليم",
//   "social-sciences": "العلوم الاجتماعية",
//   "arts-humanities": "الفنون والعلوم الإنسانية",
//   "science-mathematics": "العلوم والرياضيات",
// };

// function getArabicName(name: string) {
//   const key = name
//     .toLowerCase()
//     .trim()
//     .replace(/&/g, "and")
//     .replace(/[\s_]+/g, "-")
//     .replace(/-+/g, "-");

//   return arabicNames[key] ?? name;
// }

// function formatNumber(value: number, locale: "en" | "ar") {
//   return new Intl.NumberFormat(
//     locale === "ar" ? "ar-AE" : "en-GB"
//   ).format(value);
// }

// export function CategoryOverview({ categories, locale }: Props) {
//   const [query, setQuery] = useState("");
//   const [showAll, setShowAll] = useState(false);
//   const [mode, setMode] = useState<"count" | "percent">("count");

//   const isArabic = locale === "ar";
//   const t = copy[locale];

//   const total = categories.reduce(
//     (sum, category) => sum + Math.max(0, category.count),
//     0
//   );

//   const filteredCategories = useMemo(() => {
//     const normalizedQuery = query.trim().toLowerCase();

//     return [...categories]
//       .filter((category) => {
//         if (!normalizedQuery) return true;

//         const name = isArabic
//           ? `${category.name} ${getArabicName(category.name)}`
//           : category.name;

//         return name.toLowerCase().includes(normalizedQuery);
//       })
//       .sort((a, b) => b.count - a.count);
//   }, [categories, isArabic, query]);

//   const visibleCategories = showAll
//     ? filteredCategories
//     : filteredCategories.slice(0, 8);

//   return (
//     <div dir={isArabic ? "rtl" : "ltr"}>

//       {/* Search and display controls */}
//       <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

//         <label className="group relative block min-w-0 flex-1 sm:max-w-md">
//           <Search
//             size={17}
//             aria-hidden="true"
//             className={`pointer-events-none absolute top-1/2 -translate-y-1/2 text-[var(--color-text-subtle)] transition-colors group-focus-within:text-[var(--color-primary)] ${
//               isArabic ? "right-4" : "left-4"
//             }`}
//           />

//           <input
//             type="search"
//             value={query}
//             onChange={(event) => {
//               setQuery(event.target.value);
//               setShowAll(false);
//             }}
//             placeholder={t.search}
//             aria-label={t.search}
//             className={`h-12 w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-background)] text-sm text-[var(--color-heading)] outline-none transition placeholder:text-[var(--color-text-subtle)] hover:border-[var(--color-border-strong)] focus:border-[var(--color-focus)] focus:ring-4 focus:ring-[var(--color-primary)]/10 ${
//               isArabic ? "pr-11 pl-4" : "pl-11 pr-4"
//             }`}
//           />
//         </label>

//         <div
//           className="flex h-12 w-fit shrink-0 items-center rounded-xl border border-[var(--color-border)] bg-[var(--color-background)] p-1"
//           role="group"
//           aria-label={t.display}
//         >
//           <button
//             type="button"
//             onClick={() => setMode("count")}
//             aria-pressed={mode === "count"}
//             className={`inline-flex h-10 items-center gap-2 rounded-lg px-3 text-xs font-semibold transition ${
//               mode === "count"
//                 ? "bg-[var(--color-plum-500)] text-white"
//                 : "text-[var(--color-text-muted)] hover:bg-[var(--color-background-soft)]"
//             }`}
//           >
//             <List size={15} />
//             {t.count}
//           </button>

//           <button
//             type="button"
//             onClick={() => setMode("percent")}
//             aria-pressed={mode === "percent"}
//             className={`inline-flex h-10 items-center gap-2 rounded-lg px-3 text-xs font-semibold transition ${
//               mode === "percent"
//                 ? "bg-[var(--color-plum-500)] text-white"
//                 : "text-[var(--color-text-muted)] hover:bg-[var(--color-background-soft)]"
//             }`}
//           >
//             <LayoutGrid size={15} />
//             {t.percent}
//           </button>
//         </div>
//       </div>

//       {/* Catalogue summary */}
//       <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-b border-[var(--color-border)] pb-5">
//         <div className="flex items-center gap-3">
//           <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--color-primary-soft)] text-[var(--color-primary-hover)]">
//             <BookOpen size={19} strokeWidth={1.8} />
//           </div>

//           <div>
//             <h3 className="text-sm font-semibold text-[var(--color-heading)]">
//               {t.all}
//             </h3>
//             <p className="mt-0.5 text-xs text-[var(--color-text-muted)]">
//               {formatNumber(filteredCategories.length, locale)} {t.results}
//             </p>
//           </div>
//         </div>

//         <div className="text-end">
//           <p className="text-[10px] font-semibold uppercase tracking-wider text-[var(--color-text-subtle)]">
//             {t.total}
//           </p>
//           <p className="mt-1 text-lg font-semibold tabular-nums text-[var(--color-heading)]">
//             {formatNumber(total, locale)}
//           </p>
//         </div>
//       </div>

//       {/* Category cards */}
//       {visibleCategories.length > 0 ? (
//         <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
//           {visibleCategories.map((category) => {
//             const safeCount = Math.max(0, category.count);
//             const percent = total > 0 ? (safeCount / total) * 100 : 0;

//             const displayName = isArabic
//               ? getArabicName(category.name)
//               : category.name;

//             return (
//               <article
//                 key={category.name}
//                 className="group relative rounded-2xl border border-[var(--color-border)] bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--color-primary)]/40 hover:shadow-[var(--shadow-card)]"
//               >
//                 <div className="flex items-start justify-between gap-3">
//                   <div className="flex min-w-0 items-start gap-3">
//                     <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--color-primary-soft)] text-[var(--color-primary-hover)] transition-colors group-hover:bg-[var(--color-primary-muted)]">
//                       <BookOpen size={18} strokeWidth={1.8} />
//                     </div>

//                     <h4 className="pt-1.5 text-sm font-semibold leading-6 text-[var(--color-heading)] transition-colors group-hover:text-[var(--color-primary-hover)]">
//                       {displayName}
//                     </h4>
//                   </div>

//                   <ArrowUpRight
//                     aria-hidden="true"
//                     size={16}
//                     className="mt-1 shrink-0 text-[var(--color-text-subtle)] opacity-0 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
//                   />
//                 </div>

//                 <div className="mt-7 flex items-end justify-between gap-3">
//                   <div>
//                     <p className="text-[10px] font-medium uppercase tracking-wider text-[var(--color-text-subtle)]">
//                       {mode === "count" ? t.count : t.percent}
//                     </p>

//                     <p className="mt-1 text-xl font-semibold tabular-nums tracking-tight text-[var(--color-heading)]">
//                       {mode === "count"
//                         ? formatNumber(safeCount, locale)
//                         : `${percent.toFixed(1)}%`}
//                     </p>
//                   </div>

//                   <span className="text-xs font-medium tabular-nums text-[var(--color-text-muted)]">
//                     {percent.toFixed(1)}%
//                   </span>
//                 </div>

//                 <div
//                   className="mt-4 h-1.5 overflow-hidden rounded-full bg-[var(--color-background-muted)]"
//                   role="progressbar"
//                   aria-label={`${displayName} share`}
//                   aria-valuenow={Number(percent.toFixed(1))}
//                   aria-valuemin={0}
//                   aria-valuemax={100}
//                 >
//                   <div
//                     className="h-full rounded-full bg-[var(--color-primary)] transition-[width] duration-700 ease-out"
//                     style={{
//                       width: `${Math.min(100, Math.max(0, percent))}%`,
//                     }}
//                   />
//                 </div>
//               </article>
//             );
//           })}
//         </div>
//       ) : (
//         <div className="flex flex-col items-center justify-center py-16 text-center">
//           <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--color-background-soft)] text-[var(--color-text-subtle)]">
//             <Search size={20} />
//           </div>

//           <p className="mt-4 text-sm font-medium text-[var(--color-heading)]">
//             {t.noResults}
//           </p>

//           <button
//             type="button"
//             onClick={() => setQuery("")}
//             className="mt-3 text-xs font-semibold text-[var(--color-primary-hover)] transition hover:underline"
//           >
//             {t.clear}
//           </button>
//         </div>
//       )}

//       {/* Expand and collapse */}
//       {filteredCategories.length > 8 && (
//         <div className="mt-8 flex justify-center">
//           <button
//             type="button"
//             onClick={() => setShowAll((value) => !value)}
//             aria-expanded={showAll}
//             className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-[var(--color-border)] px-5 py-2.5 text-xs font-semibold text-[var(--color-heading)] transition hover:border-[var(--color-primary)]/40 hover:bg-[var(--color-primary-soft)] hover:text-[var(--color-primary-hover)]"
//           >
//             {showAll ? t.showLess : t.showMore}

//             <ChevronDown
//               size={15}
//               className={`transition-transform duration-300 ${
//                 showAll ? "rotate-180" : ""
//               }`}
//             />
//           </button>
//         </div>
//       )}
//     </div>
//   );
// }


"use client";

import { useMemo, useState, useEffect, useRef } from "react";
import {
  Search,
  LayoutGrid,
  List,
  ChevronDown,
  BookOpen,
  ArrowUpRight,
} from "lucide-react";

type Category = {
  name: string;
  count: number;
};

type Props = {
  categories: Category[];
  locale: "en" | "ar";
};

const copy = {
  en: {
    search: "Search subjects...",
    count: "Records",
    all: "Subject distribution",
    showMore: "Explore all subjects",
    showLess: "Show fewer subjects",
    noResults: "No subjects match your search.",
    percent: "Share",
    results: "subject areas",
    total: "Total records",
    clear: "Clear search",
    display: "Display mode",
  },
  ar: {
    search: "ابحث في التخصصات...",
    count: "السجلات",
    all: "توزيع التخصصات",
    showMore: "استكشف جميع التخصصات",
    showLess: "عرض تخصصات أقل",
    noResults: "لا توجد تخصصات مطابقة لبحثك.",
    percent: "النسبة",
    results: "مجالات",
    total: "إجمالي السجلات",
    clear: "مسح البحث",
    display: "طريقة العرض",
  },
};

const arabicNames: Record<string, string> = {
  "academic-professional": "أكاديمي ومهني",
  "business-economics": "الأعمال والاقتصاد",
  "computer-science-it": "علوم الحاسوب وتقنية المعلومات",
  engineering: "الهندسة",
  "medicine-health": "الطب والصحة",
  law: "القانون",
  education: "التعليم",
  "social-sciences": "العلوم الاجتماعية",
  "arts-humanities": "الفنون والعلوم الإنسانية",
  "science-mathematics": "العلوم والرياضيات",
};

function getArabicName(name: string) {
  const key = name
    .toLowerCase()
    .trim()
    .replace(/&/g, "and")
    .replace(/[\s_]+/g, "-")
    .replace(/-+/g, "-");

  return arabicNames[key] ?? name;
}

function formatNumber(value: number, locale: "en" | "ar") {
  return new Intl.NumberFormat(
    locale === "ar" ? "ar-AE" : "en-GB"
  ).format(value);
}

export function CategoryOverview({ categories, locale }: Props) {
  const [query, setQuery] = useState("");
  const [showAll, setShowAll] = useState(false);
  const [mode, setMode] = useState<"count" | "percent">("count");
  const [isVisible, setIsVisible] = useState(false);

  const sectionRef = useRef<HTMLDivElement>(null);

  const isArabic = locale === "ar";
  const t = copy[locale];

  useEffect(() => {
    const element = sectionRef.current;
    if (!element) return;

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.08,
        rootMargin: "0px 0px -30px 0px",
      }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  const total = categories.reduce(
    (sum, category) => sum + Math.max(0, category.count),
    0
  );

  const filteredCategories = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return [...categories]
      .filter((category) => {
        if (!normalizedQuery) return true;

        const name = isArabic
          ? `${category.name} ${getArabicName(category.name)}`
          : category.name;

        return name.toLowerCase().includes(normalizedQuery);
      })
      .sort((a, b) => b.count - a.count);
  }, [categories, isArabic, query]);

  const visibleCategories = showAll
    ? filteredCategories
    : filteredCategories.slice(0, 8);

  return (
    <div
      ref={sectionRef}
      dir={isArabic ? "rtl" : "ltr"}
      className="w-full min-w-0"
    >
      {/* Search and display controls */}
      <div className="flex min-w-0 flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <label className="group relative block min-w-0 flex-1 sm:max-w-md">
          <Search
            size={17}
            aria-hidden="true"
            className={`pointer-events-none absolute top-1/2 -translate-y-1/2 text-[var(--color-text-subtle)] transition-colors duration-200 group-focus-within:text-[var(--color-primary)] ${
              isArabic ? "right-4" : "left-4"
            }`}
          />

          <input
            type="search"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setShowAll(false);
            }}
            placeholder={t.search}
            aria-label={t.search}
            className={`h-12 w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-background)] text-sm text-[var(--color-heading)] outline-none transition duration-200 placeholder:text-[var(--color-text-subtle)] hover:border-[var(--color-border-strong)] focus:border-[var(--color-focus)] focus:ring-4 focus:ring-[var(--color-primary)]/10 ${
              isArabic ? "pr-11 pl-4" : "pl-11 pr-4"
            }`}
          />
        </label>

        <div
          className="flex h-12 w-fit max-w-full shrink-0 items-center rounded-xl border border-[var(--color-border)] bg-[var(--color-background)] p-1"
          role="group"
          aria-label={t.display}
        >
          <button
            type="button"
            onClick={() => setMode("count")}
            aria-pressed={mode === "count"}
            className={`inline-flex h-10 items-center gap-2 rounded-lg px-3 text-xs font-semibold transition-colors duration-200 ${
              mode === "count"
                ? "bg-[var(--color-plum-500)] text-white"
                : "text-[var(--color-text-muted)] hover:bg-[var(--color-background-soft)]"
            }`}
          >
            <List size={15} />
            {t.count}
          </button>

          <button
            type="button"
            onClick={() => setMode("percent")}
            aria-pressed={mode === "percent"}
            className={`inline-flex h-10 items-center gap-2 rounded-lg px-3 text-xs font-semibold transition-colors duration-200 ${
              mode === "percent"
                ? "bg-[var(--color-plum-500)] text-white"
                : "text-[var(--color-text-muted)] hover:bg-[var(--color-background-soft)]"
            }`}
          >
            <LayoutGrid size={15} />
            {t.percent}
          </button>
        </div>
      </div>

      {/* Catalogue summary */}
      <div
        className={`mt-8 flex flex-wrap items-center justify-between gap-4 border-b border-[var(--color-border)] pb-5 transition-all duration-700 ${
          isVisible
            ? "translate-y-0 opacity-100"
            : "translate-y-3 opacity-0"
        }`}
      >
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--color-primary-soft)] text-[var(--color-primary-hover)]">
            <BookOpen size={19} strokeWidth={1.8} />
          </div>

          <div className="min-w-0">
            <h3 className="text-sm font-semibold text-[var(--color-heading)]">
              {t.all}
            </h3>
            <p className="mt-0.5 text-xs text-[var(--color-text-muted)]">
              {formatNumber(filteredCategories.length, locale)} {t.results}
            </p>
          </div>
        </div>

        <div className="text-end">
          <p className="text-[10px] font-semibold uppercase tracking-wider text-[var(--color-text-subtle)]">
            {t.total}
          </p>
          <p className="mt-1 text-lg font-semibold tabular-nums text-[var(--color-heading)]">
            {formatNumber(total, locale)}
          </p>
        </div>
      </div>

      {/* Category cards */}
      {visibleCategories.length > 0 ? (
        <div className="mt-6 grid min-w-0 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visibleCategories.map((category, index) => {
            const safeCount = Math.max(0, category.count);
            const percent = total > 0 ? (safeCount / total) * 100 : 0;

            const displayName = isArabic
              ? getArabicName(category.name)
              : category.name;

            return (
              <article
                key={category.name}
                className={`group relative min-w-0 rounded-2xl border border-[var(--color-border)] bg-white p-5 transition-[opacity,transform,border-color,box-shadow] duration-500 ease-out motion-reduce:transform-none motion-reduce:transition-none sm:p-6 ${
                  isVisible
                    ? "translate-y-0 opacity-100"
                    : "translate-y-5 opacity-0"
                } hover:-translate-y-1 hover:border-[var(--color-primary)]/40 hover:shadow-[var(--shadow-card)]`}
                style={{
                  transitionDelay: isVisible
                    ? `${Math.min(index, 7) * 65}ms`
                    : "0ms",
                }}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex min-w-0 items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--color-primary-soft)] text-[var(--color-primary-hover)] transition-colors duration-200 group-hover:bg-[var(--color-primary-muted)]">
                      <BookOpen size={18} strokeWidth={1.8} />
                    </div>

                    <h4 className="min-w-0 pt-1.5 text-sm font-semibold leading-6 text-[var(--color-heading)] transition-colors duration-200 group-hover:text-[var(--color-primary-hover)]">
                      {displayName}
                    </h4>
                  </div>

                  <ArrowUpRight
                    aria-hidden="true"
                    size={16}
                    className="mt-1 shrink-0 text-[var(--color-text-subtle)] opacity-0 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
                  />
                </div>

                <div className="mt-7 flex items-end justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-[10px] font-medium uppercase tracking-wider text-[var(--color-text-subtle)]">
                      {mode === "count" ? t.count : t.percent}
                    </p>

                    <p className="mt-1 text-xl font-semibold tabular-nums tracking-tight text-[var(--color-heading)]">
                      {mode === "count"
                        ? formatNumber(safeCount, locale)
                        : `${percent.toFixed(1)}%`}
                    </p>
                  </div>

                  <span className="shrink-0 text-xs font-medium tabular-nums text-[var(--color-text-muted)]">
                    {percent.toFixed(1)}%
                  </span>
                </div>

                <div
                  className="mt-4 h-1.5 overflow-hidden rounded-full bg-[var(--color-background-muted)]"
                  role="progressbar"
                  aria-label={`${displayName} share`}
                  aria-valuenow={Number(percent.toFixed(1))}
                  aria-valuemin={0}
                  aria-valuemax={100}
                >
                  <div
                    className="h-full rounded-full bg-[var(--color-primary)] transition-[width] duration-1000 ease-out motion-reduce:transition-none"
                    style={{
                      width: isVisible
                        ? `${Math.min(100, Math.max(0, percent))}%`
                        : "0%",
                      transitionDelay: `${Math.min(index, 7) * 65 + 150}ms`,
                    }}
                  />
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--color-background-soft)] text-[var(--color-text-subtle)]">
            <Search size={20} />
          </div>

          <p className="mt-4 text-sm font-medium text-[var(--color-heading)]">
            {t.noResults}
          </p>

          <button
            type="button"
            onClick={() => setQuery("")}
            className="mt-3 text-xs font-semibold text-[var(--color-primary-hover)] transition-colors hover:underline"
          >
            {t.clear}
          </button>
        </div>
      )}

      {/* Expand and collapse */}
      {filteredCategories.length > 8 && (
        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={() => setShowAll((value) => !value)}
            aria-expanded={showAll}
            className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-[var(--color-border)] px-5 py-2.5 text-xs font-semibold text-[var(--color-heading)] transition-[color,border-color,background-color] duration-200 hover:border-[var(--color-primary)]/40 hover:bg-[var(--color-primary-soft)] hover:text-[var(--color-primary-hover)]"
          >
            {showAll ? t.showLess : t.showMore}

            <ChevronDown
              size={15}
              className={`transition-transform duration-300 ${
                showAll ? "rotate-180" : ""
              }`}
            />
          </button>
        </div>
      )}
    </div>
  );
}
