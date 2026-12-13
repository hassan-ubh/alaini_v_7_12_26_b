
"use client";

import { useState } from "react";
import type { Locale } from "@/lib/i18n";
import { EnquiryForm } from "./enquiry-form";

export function ContactEnquiryTabs({ locale }: { locale: Locale }) {
  const [active, setActive] = useState<"buyer" | "publisher">("buyer");
  const isArabic = locale === "ar";

  const labels = isArabic
    ? {
        buyer: "استفسار محتوى الذكاء الاصطناعي",
        publisher: "شراكة الناشرين",
        introduction: "نموذج الاستفسار",
        note: "يرجى تعبئة الحقول ذات الصلة حتى نتمكن من فهم احتياجاتكم ومتابعة طلبكم.",
      }
    : {
        buyer: "AI content enquiry",
        publisher: "Publisher partnership",
        introduction: "Enquiry form",
        note: "Complete the relevant fields so we can understand your requirements and follow up appropriately.",
      };

  return (
    <div>
      <div className="border-b border-[#d9d6d1]">
        <div className="grid grid-cols-2 gap-6">
          {(["buyer", "publisher"] as const).map((kind) => {
            const selected = active === kind;

            return (
              <button
                key={kind}
                type="button"
                onClick={() => setActive(kind)}
                aria-pressed={selected}
                className={`relative min-h-14 pb-4 text-start text-sm font-semibold transition-colors duration-200 ${
                  selected
                    ? "text-[#1B1228]"
                    : "text-slate-500 hover:text-[#1B1228]"
                }`}
              >
                {labels[kind]}
                <span
                  className={`absolute inset-x-0 bottom-0 h-[2px] transition-colors ${
                    selected ? "bg-[#C89438]" : "bg-transparent"
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>

      <div className="pt-8">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9A7135]">
          {labels.introduction}
        </p>
        <p className="mt-2 max-w-xl text-sm leading-7 text-slate-600">
          {labels.note}
        </p>

        <div className="mt-8">
          <EnquiryForm key={active} kind={active} locale={locale} />
        </div>
      </div>
    </div>
  );
}
