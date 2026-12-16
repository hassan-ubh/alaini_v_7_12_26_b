
// "use client";

// import { useState } from "react";
// import type { Locale } from "@/lib/i18n";
// import { EnquiryForm } from "./enquiry-form";

// export function ContactEnquiryTabs({ locale }: { locale: Locale }) {
//   const [active, setActive] = useState<"buyer" | "publisher">("buyer");
//   const isArabic = locale === "ar";

//   const labels = isArabic
//     ? {
//         buyer: "استفسار محتوى الذكاء الاصطناعي",
//         publisher: "شراكة الناشرين",
//         introduction: "نموذج الاستفسار",
//         note: "يرجى تعبئة الحقول ذات الصلة حتى نتمكن من فهم احتياجاتكم ومتابعة طلبكم.",
//       }
//     : {
//         buyer: "AI content enquiry",
//         publisher: "Publisher partnership",
//         introduction: "Enquiry form",
//         note: "Complete the relevant fields so we can understand your requirements and follow up appropriately.",
//       };

//   return (
//     <div>
//       <div className="border-b border-[#d9d6d1]">
//         <div className="grid grid-cols-2 gap-6">
//           {(["buyer", "publisher"] as const).map((kind) => {
//             const selected = active === kind;

//             return (
//               <button
//                 key={kind}
//                 type="button"
//                 onClick={() => setActive(kind)}
//                 aria-pressed={selected}
//                 className={`relative min-h-14 pb-4 text-start text-sm font-semibold transition-colors duration-200 ${
//                   selected
//                     ? "text-[#1B1228]"
//                     : "text-slate-500 hover:text-[#1B1228]"
//                 }`}
//               >
//                 {labels[kind]}
//                 <span
//                   className={`absolute inset-x-0 bottom-0 h-[2px] transition-colors ${
//                     selected ? "bg-[#C89438]" : "bg-transparent"
//                   }`}
//                 />
//               </button>
//             );
//           })}
//         </div>
//       </div>

//       <div className="pt-8">
//         <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9A7135]">
//           {labels.introduction}
//         </p>
//         <p className="mt-2 max-w-xl text-sm leading-7 text-slate-600">
//           {labels.note}
//         </p>

//         <div className="mt-8">
//           <EnquiryForm key={active} kind={active} locale={locale} />
//         </div>
//       </div>
//     </div>
//   );
// }

"use client";

import { useState } from "react";
import type { Locale } from "@/lib/i18n";
import { EnquiryForm } from "./enquiry-form";

type EnquiryKind = "buyer" | "publisher";

export function ContactEnquiryTabs({ locale }: { locale: Locale }) {
  const [active, setActive] = useState<EnquiryKind>("buyer");
  const isArabic = locale === "ar";

  const labels = isArabic
    ? {
        buyer: "فرق الذكاء الاصطناعي",
        publisher: "الناشرون وأصحاب الحقوق",
        buyerShort: "استفسار محتوى",
        publisherShort: "شراكة نشر",
        buyerDescription:
          "شاركنا تفاصيل مشروعك واحتياجاتك من المحتوى.",
        publisherDescription:
          "عرّفنا بمنشوراتك وفرص الترخيص التي ترغب في مناقشتها.",
        selected: "النوع المحدد",
      }
    : {
        buyer: "AI teams",
        publisher: "Publishers & rights holders",
        buyerShort: "Content enquiry",
        publisherShort: "Publisher partnership",
        buyerDescription:
          "Tell us about your project and content requirements.",
        publisherDescription:
          "Introduce your publications and the licensing opportunities you would like to discuss.",
        selected: "Selected enquiry type",
      };

  const tabs: {
    id: EnquiryKind;
    number: string;
    title: string;
    subtitle: string;
  }[] = [
    {
      id: "buyer",
      number: "01",
      title: labels.buyer,
      subtitle: labels.buyerShort,
    },
    {
      id: "publisher",
      number: "02",
      title: labels.publisher,
      subtitle: labels.publisherShort,
    },
  ];

  const activeDescription =
    active === "buyer"
      ? labels.buyerDescription
      : labels.publisherDescription;

  return (
    <div>
      {/* Enquiry type selector */}
      <div
        role="tablist"
        aria-label={isArabic ? "نوع الاستفسار" : "Enquiry type"}
        className="grid grid-cols-1 gap-3 sm:grid-cols-2"
      >
        {tabs.map((tab) => {
          const selected = active === tab.id;

          return (
            <button
              key={tab.id}
              id={`contact-tab-${tab.id}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls="contact-enquiry-panel"
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(tab.id)}
              className={`
                group relative flex min-h-28 flex-col
                items-start justify-between overflow-hidden
                rounded-xl border p-5 text-start
                transition-all duration-200
                focus-visible:outline-2
                focus-visible:outline-offset-2
                focus-visible:outline-[var(--contact-accent)]
                ${
                  selected
                    ? "border-[var(--contact-accent)] bg-[var(--contact-soft)] shadow-[0_5px_20px_rgba(154,99,238,0.09)]"
                    : "border-[var(--contact-border)] bg-white hover:border-[var(--contact-accent)]/50 hover:bg-[#FCFAFE]"
                }
              `}
            >
              <span className="flex w-full items-center justify-between gap-3">
                <span
                  className={`
                    text-xs font-semibold tracking-[0.14em]
                    ${
                      selected
                        ? "text-[var(--contact-accent)]"
                        : "text-slate-400"
                    }
                  `}
                >
                  {tab.number}
                </span>

                <span
                  aria-hidden="true"
                  className={`
                    flex h-5 w-5 items-center justify-center
                    rounded-full border text-[10px]
                    transition-all
                    ${
                      selected
                        ? "border-[var(--contact-accent)] bg-[var(--contact-accent)] text-white"
                        : "border-slate-300 text-transparent"
                    }
                  `}
                >
                  ✓
                </span>
              </span>

              <span className="mt-5">
                <span
                  className={`
                    block text-sm font-semibold leading-6
                    ${
                      selected
                        ? "text-[var(--contact-ink)]"
                        : "text-slate-600"
                    }
                  `}
                >
                  {tab.title}
                </span>

                <span className="mt-1 block text-xs text-[var(--contact-muted)]">
                  {tab.subtitle}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      {/* Selected enquiry form */}
      <div
        id="contact-enquiry-panel"
        role="tabpanel"
        aria-labelledby={`contact-tab-${active}`}
        className="mt-8"
      >
        <div className="mb-6">
          <p className="text-xs font-semibold tracking-[0.15em] text-[var(--contact-accent)]">
            {labels.selected}
          </p>

          <p className="mt-2 text-sm leading-7 text-[var(--contact-muted)]">
            {activeDescription}
          </p>
        </div>

        <EnquiryForm
          key={`${active}-${locale}`}
          kind={active}
          locale={locale}
        />
      </div>
    </div>
  );
}
