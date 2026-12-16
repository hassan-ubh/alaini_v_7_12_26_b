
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
import { AnimatedMetric } from "../ui/AnimatedMetric";

import { useDistributionView } from "../collections/distribution-view-provider";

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
  // const [mode, setMode] = useState<"count" | "percent">("count");

  const { view } = useDistributionView();

const isShare = view === "share";
  const [isVisible, setIsVisible] = useState(false);
  const [barAnimationKey, setBarAnimationKey] = useState(0);

useEffect(() => {
  if (isVisible) {
    setBarAnimationKey((key) => key + 1);
  }
}, [view, isVisible]);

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
      
{/* Catalogue summary */}
<div
  className={`mt-8 flex flex-wrap items-center justify-between gap-4 border-b border-[var(--color-border)] pb-5 transition-all duration-700 ${
    isVisible
      ? "translate-y-0 opacity-100"
      : "translate-y-3 opacity-0"
  }`}
>
  <div className="min-w-0">
    <div className="flex items-center gap-2">
      <h3 className="text-base font-semibold tracking-tight text-[var(--color-heading)]">
        {t.all}
      </h3>

      <span className="rounded-full bg-[var(--color-primary-soft)] px-2.5 py-1 text-[10px] font-semibold tabular-nums text-[var(--color-primary-hover)]">
        {formatNumber(filteredCategories.length, locale)}
      </span>
    </div>

    <p className="mt-1 text-xs text-[var(--color-text-muted)]">
      {isArabic
        ? "استكشف توزيع السجلات عبر المجالات المعرفية"
        : "Explore how records are distributed across knowledge areas"}
    </p>
  </div>

  <div className="text-end">
    <p className="text-[10px] font-semibold uppercase tracking-wider text-[var(--color-text-subtle)]">
      {t.total}
    </p>

    <p className="mt-1 text-xl font-semibold tracking-tight tabular-nums text-[var(--color-heading)]">
      {formatNumber(total, locale)}
    </p>
  </div>
</div>


      {/* Category cards */}
      
{/* Category cards */}
{visibleCategories.length > 0 ? (
  <div className="mt-7 grid min-w-0 gap-4 sm:grid-cols-2 lg:grid-cols-3">
    {visibleCategories.map((category, index) => {
      const safeCount = Math.max(0, category.count);
      const percent = total > 0 ? (safeCount / total) * 100 : 0;

      const displayName = isArabic
        ? getArabicName(category.name)
        : category.name;

      return (
        <article
          key={category.name}
          className={`group relative min-w-0 overflow-hidden rounded-2xl border border-[var(--color-border)] bg-white p-5 transition-all duration-500 ease-out hover:-translate-y-1 hover:border-[var(--color-primary)]/40 hover:shadow-[var(--shadow-card)] sm:p-6 ${
            isVisible
              ? "translate-y-0 opacity-100"
              : "translate-y-5 opacity-0"
          }`}
          style={{
            transitionDelay: isVisible
              ? `${Math.min(index, 7) * 65}ms`
              : "0ms",
          }}
        >
          {/* Top section */}
          <div className="flex items-start justify-between gap-3">
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--color-primary-soft)] text-[var(--color-primary-hover)] transition-colors duration-300 group-hover:bg-[var(--color-primary-muted)]">
                <BookOpen size={19} strokeWidth={1.8} />
              </div>

              <div className="min-w-0">
                <h4 className="text-sm font-semibold leading-6 text-[var(--color-heading)] transition-colors group-hover:text-[var(--color-primary-hover)]">
                  {displayName}
                </h4>
                <p className="mt-0.5 text-[10px] font-medium uppercase tracking-wider text-[var(--color-text-subtle)]">
                  {isArabic ? "مجال معرفي" : "Knowledge area"}
                </p>
              </div>
            </div>

            <ArrowUpRight
              size={16}
              aria-hidden="true"
              className="mt-1 shrink-0 text-[var(--color-text-subtle)] opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
            />
          </div>

          {/* Main metric */}
          <div className="mt-8">
            <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--color-text-subtle)]">
              {isShare ? t.percent : t.count}
            </p>

            <div className="mt-1.5 flex items-baseline gap-2">
              {/* <span className="text-3xl font-semibold tracking-tight tabular-nums text-[var(--color-heading)]">
                {isShare
                  ? `${percent.toFixed(1)}%`
                  : formatNumber(safeCount, locale)}
              </span> */}
              
<span
  className="text-3xl font-semibold tracking-tight text-[var(--color-heading)]"
  aria-live="polite"
>
  <AnimatedMetric
  locale={locale}
  value={
    isShare
      ? `${percent.toFixed(1)}%`
      : formatNumber(safeCount, locale)
  }
/>
</span>


              <span className="text-xs font-medium text-[var(--color-text-muted)]">
                {isShare
                  ? (isArabic ? "من الإجمالي" : "of total")
                  : (isArabic ? "سجل" : "records")}
              </span>
            </div>
          </div>

          {/* Distribution bar */}
          <div className="mt-6">
            <div className="mb-2 flex items-center justify-between gap-2">
              <span className="text-[10px] font-medium text-[var(--color-text-muted)]">
                {isArabic ? "التوزيع" : "Distribution"}
              </span>

              {/* <span className="text-xs font-semibold tabular-nums text-[var(--color-heading)]">
                <AnimatedMetric value={`${percent.toFixed(1)}%`} locale={locale} />
              </span> */}
            </div>

            <div
              className="h-1.5 overflow-hidden rounded-full bg-[var(--color-background-muted)]"
              role="progressbar"
              aria-label={`${displayName} share`}
              aria-valuenow={Number(percent.toFixed(1))}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div
  key={`${barAnimationKey}-${category.name}`}
  className="h-full rounded-full bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-primary-hover)]"
  style={{
    "--bar-target-width": `${Math.min(100, Math.max(0, percent))}%`,
    width: "var(--bar-target-width)",
    animation: isVisible
      ? `distributionBarFill 1000ms cubic-bezier(0.22, 1, 0.36, 1) ${Math.min(index, 7) * 65 + 150}ms both`
      : "none",
  } as React.CSSProperties}
/>
            </div>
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
