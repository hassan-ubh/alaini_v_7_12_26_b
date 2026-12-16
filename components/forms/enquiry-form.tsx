// "use client";

// import { useState, type FormEvent } from "react";
// import type { Locale } from "@/lib/i18n";

// const inputClass = "w-full rounded-md border border-slate-300 bg-white px-3.5 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-[#2d7187] focus:ring-2 focus:ring-[#2d7187]/15";

// type Field = { name: string; label: string; type?: "email" | "text"; multiline?: boolean; required?: boolean };

// const fields: Record<Locale, Record<"buyer" | "publisher", Field[]>> = {
//   en: {
//     buyer: [
//       { name: "Name", label: "Name", required: true },
//       { name: "Work email", label: "Work email", type: "email", required: true },
//       { name: "Organization", label: "Organization", required: true },
//       { name: "End-user organization (if different)", label: "End-user organization (if different)" },
//       { name: "Intended AI use", label: "Intended AI use", multiline: true, required: true },
//       { name: "Subjects of interest", label: "Subjects of interest", multiline: true },
//       { name: "Preferred file format", label: "Preferred file format" },
//       { name: "Estimated volume", label: "Estimated volume" },
//       { name: "Project timeline", label: "Project timeline" },
//     ],
//     publisher: [
//       { name: "Name", label: "Name", required: true },
//       { name: "Work email", label: "Work email", type: "email", required: true },
//       { name: "Organization", label: "Organization", required: true },
//       { name: "Catalogue link or description", label: "Catalogue link or description", multiline: true },
//       { name: "Main disciplines", label: "Main disciplines", multiline: true },
//       { name: "Available formats", label: "Available formats" },
//       { name: "AI uses you are interested in discussing", label: "AI uses you are interested in discussing", multiline: true },
//     ],
//   },
//   ar: {
//     buyer: [
//       { name: "Name", label: "الاسم", required: true },
//       { name: "Work email", label: "البريد الإلكتروني للعمل", type: "email", required: true },
//       { name: "Organization", label: "المؤسسة", required: true },
//       { name: "End-user organization (if different)", label: "المؤسسة المستخدمة النهائية إن كانت مختلفة" },
//       { name: "Intended AI use", label: "الاستخدام المقصود للذكاء الاصطناعي", multiline: true, required: true },
//       { name: "Subjects of interest", label: "المجالات الموضوعية المطلوبة", multiline: true },
//       { name: "Preferred file format", label: "صيغة الملف المفضلة" },
//       { name: "Estimated volume", label: "الحجم التقديري" },
//       { name: "Project timeline", label: "الجدول الزمني للمشروع" },
//     ],
//     publisher: [
//       { name: "Name", label: "الاسم", required: true },
//       { name: "Work email", label: "البريد الإلكتروني للعمل", type: "email", required: true },
//       { name: "Organization", label: "المؤسسة", required: true },
//       { name: "Catalogue link or description", label: "رابط الكتالوج أو وصفه", multiline: true },
//       { name: "Main disciplines", label: "التخصصات الرئيسية", multiline: true },
//       { name: "Available formats", label: "الصيغ المتاحة" },
//       { name: "AI uses you are interested in discussing", label: "استخدامات الذكاء الاصطناعي التي ترغب في مناقشتها", multiline: true },
//     ],
//   },
// };

// const formText = {
//   en: { buyerSubject: "AlAinI content and sample enquiry", publisherSubject: "AlAinI publisher partnership enquiry", buyerButton: "Send a Content Enquiry", publisherButton: "Send a Partnership Enquiry", helper: "This form prepares an email to cs@alaini.ae. It does not upload files or submit data to a server.", opened: "Your email application should open with the enquiry details. Send the message there to complete your request.", placeholder: "Enter your answer" },
//   ar: { buyerSubject: "استفسار محتوى وعينة من العيني", publisherSubject: "استفسار شراكة ناشر مع العيني", buyerButton: "إرسال استفسار محتوى", publisherButton: "إرسال استفسار شراكة", helper: "ينشئ هذا النموذج رسالة بريد إلكتروني إلى cs@alaini.ae. لا يرفع ملفات أو يرسل البيانات إلى خادم.", opened: "يفترض أن يفتح تطبيق البريد الإلكتروني مع تفاصيل الاستفسار. أرسل الرسالة من التطبيق لإكمال الطلب.", placeholder: "اكتب إجابتك" },
// } as const;

// export function EnquiryForm({ kind = "buyer", locale = "en" }: { kind?: "buyer" | "publisher"; locale?: Locale }) {
//   const [opened, setOpened] = useState(false);
//   const buyer = kind === "buyer";
//   const t = formText[locale];

//   function submit(event: FormEvent<HTMLFormElement>) {
//     event.preventDefault();
//     const data = new FormData(event.currentTarget);
//     const subject = buyer ? t.buyerSubject : t.publisherSubject;
//     const body = fields[locale][kind].map((field) => `${field.label}: ${String(data.get(field.name) ?? "")}`).join("\n");
//     window.location.href = `mailto:cs@alaini.ae?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
//     setOpened(true);
//   }

//   return (
//     <form onSubmit={submit} className="grid gap-5 rounded-xl border border-slate-200 bg-white p-5 sm:p-7">
//       <div className="grid gap-4 sm:grid-cols-2">
//         {fields[locale][kind].map((field) => (
//           <label className={`grid gap-2 text-sm font-medium text-slate-700 ${field.multiline ? "sm:col-span-2" : ""}`} key={field.name}>
//             {field.label}
//             {field.multiline ? (
//               <textarea className={inputClass} name={field.name} rows={3} required={field.required} placeholder={formText[locale].placeholder} />
//             ) : (
//               <input className={inputClass} name={field.name} type={field.type ?? "text"} required={field.required} placeholder={formText[locale].placeholder} />
//             )}
//           </label>
//         ))}
//       </div>
//       <button className="inline-flex min-h-12 items-center justify-center rounded-md bg-[#9A63EE] px-6 py-3 text-sm font-semibold text-[#172a37] transition hover:bg-[#8547DD] sm:w-fit" type="submit">
//         {buyer ? t.buyerButton : t.publisherButton}
//       </button>
//       <p className="text-xs leading-5 text-slate-500" role={opened ? "status" : undefined}>{opened ? t.opened : t.helper}</p>
//     </form>
//   );
// }

"use client";

import { useState, type FormEvent } from "react";
import type { Locale } from "@/lib/i18n";

type EnquiryKind = "buyer" | "publisher";

type Field = {
  name: string;
  label: string;
  type?: "email" | "text";
  multiline?: boolean;
  required?: boolean;
  autoComplete?: string;
  fullWidth?: boolean;
};

const fields: Record<Locale, Record<EnquiryKind, Field[]>> = {
  en: {
    buyer: [
      {
        name: "Name",
        label: "Your name",
        required: true,
        autoComplete: "name",
      },
      {
        name: "Work email",
        label: "Work email",
        type: "email",
        required: true,
        autoComplete: "email",
      },
      {
        name: "Organization",
        label: "Organization",
        required: true,
        autoComplete: "organization",
      },
      {
        name: "End-user organization (if different)",
        label: "End-user organization",
        autoComplete: "organization",
      },
      {
        name: "Intended AI use",
        label: "How do you intend to use the content?",
        multiline: true,
        required: true,
        fullWidth: true,
      },
      {
        name: "Subjects of interest",
        label: "Subjects or disciplines of interest",
        multiline: true,
        fullWidth: true,
      },
      {
        name: "Preferred file format",
        label: "Preferred file format",
      },
      {
        name: "Estimated volume",
        label: "Estimated content volume",
      },
      {
        name: "Project timeline",
        label: "Project timeline",
        fullWidth: true,
      },
    ],

    publisher: [
      {
        name: "Name",
        label: "Your name",
        required: true,
        autoComplete: "name",
      },
      {
        name: "Work email",
        label: "Work email",
        type: "email",
        required: true,
        autoComplete: "email",
      },
      {
        name: "Organization",
        label: "Publisher or organization",
        required: true,
        autoComplete: "organization",
      },
      {
        name: "Catalogue link or description",
        label: "Catalogue link or description",
        multiline: true,
        fullWidth: true,
      },
      {
        name: "Main disciplines",
        label: "Main disciplines",
        multiline: true,
        fullWidth: true,
      },
      {
        name: "Available formats",
        label: "Available content formats",
      },
      {
        name: "AI uses you are interested in discussing",
        label: "AI uses you are interested in discussing",
        multiline: true,
        fullWidth: true,
      },
    ],
  },

  ar: {
    buyer: [
      {
        name: "Name",
        label: "الاسم",
        required: true,
        autoComplete: "name",
      },
      {
        name: "Work email",
        label: "البريد الإلكتروني للعمل",
        type: "email",
        required: true,
        autoComplete: "email",
      },
      {
        name: "Organization",
        label: "المؤسسة",
        required: true,
        autoComplete: "organization",
      },
      {
        name: "End-user organization (if different)",
        label: "المؤسسة المستخدمة النهائية إن كانت مختلفة",
        autoComplete: "organization",
      },
      {
        name: "Intended AI use",
        label: "كيف تنوي استخدام المحتوى؟",
        multiline: true,
        required: true,
        fullWidth: true,
      },
      {
        name: "Subjects of interest",
        label: "المجالات والتخصصات المطلوبة",
        multiline: true,
        fullWidth: true,
      },
      {
        name: "Preferred file format",
        label: "صيغة الملف المفضلة",
      },
      {
        name: "Estimated volume",
        label: "الحجم التقديري للمحتوى",
      },
      {
        name: "Project timeline",
        label: "الجدول الزمني للمشروع",
        fullWidth: true,
      },
    ],

    publisher: [
      {
        name: "Name",
        label: "الاسم",
        required: true,
        autoComplete: "name",
      },
      {
        name: "Work email",
        label: "البريد الإلكتروني للعمل",
        type: "email",
        required: true,
        autoComplete: "email",
      },
      {
        name: "Organization",
        label: "دار النشر أو المؤسسة",
        required: true,
        autoComplete: "organization",
      },
      {
        name: "Catalogue link or description",
        label: "رابط الكتالوج أو وصفه",
        multiline: true,
        fullWidth: true,
      },
      {
        name: "Main disciplines",
        label: "التخصصات الرئيسية",
        multiline: true,
        fullWidth: true,
      },
      {
        name: "Available formats",
        label: "صيغ المحتوى المتاحة",
      },
      {
        name: "AI uses you are interested in discussing",
        label: "استخدامات الذكاء الاصطناعي التي ترغب في مناقشتها",
        multiline: true,
        fullWidth: true,
      },
    ],
  },
};

const formText = {
  en: {
    buyerSubject: "AlAinI content and sample enquiry",
    publisherSubject: "AlAinI publisher partnership enquiry",
    buyerButton: "Send content enquiry",
    publisherButton: "Send partnership enquiry",
    helper:
      "Your email application will be used to send this enquiry to cs@alaini.ae. No information or files are uploaded by this form.",
    opened:
      "Your email application has been requested. If it opens, review the message and send it to complete your enquiry.",
    placeholder: "Enter your answer",
    requiredNote: "Fields marked with * are required.",
  },

  ar: {
    buyerSubject: "استفسار محتوى وعينة من العيني",
    publisherSubject: "استفسار شراكة ناشر مع العيني",
    buyerButton: "إرسال استفسار المحتوى",
    publisherButton: "إرسال استفسار الشراكة",
    helper:
      "سيتم استخدام تطبيق البريد الإلكتروني لإرسال الاستفسار إلى cs@alaini.ae. لا يقوم هذا النموذج برفع البيانات أو الملفات.",
    opened:
      "تم طلب فتح تطبيق البريد الإلكتروني. إذا فُتح التطبيق، راجع الرسالة وأرسلها لإكمال استفسارك.",
    placeholder: "اكتب إجابتك هنا",
    requiredNote: "الحقول التي تحمل علامة * مطلوبة.",
  },
} as const;

const fieldClass = `
  w-full min-w-0 rounded-lg
  border border-[var(--contact-border,#E9E3EF)]
  bg-[#FCFBFD] px-4 py-3.5
  text-sm leading-6 text-[var(--contact-ink,#1B1228)]
  outline-none transition-all duration-200
  placeholder:text-slate-400
  hover:border-[#CFC3DF]
  focus:border-[var(--contact-accent,#9A63EE)]
  focus:bg-white
  focus:ring-4 focus:ring-[var(--contact-accent,#9A63EE)]/10
  disabled:cursor-not-allowed disabled:opacity-60
`;

export function EnquiryForm({
  kind = "buyer",
  locale = "en",
}: {
  kind?: EnquiryKind;
  locale?: Locale;
}) {
  const [opened, setOpened] = useState(false);

  const isArabic = locale === "ar";
  const buyer = kind === "buyer";

  const t = formText[locale];
  const currentFields = fields[locale][kind];

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const data = new FormData(event.currentTarget);

    const subject = buyer
      ? t.buyerSubject
      : t.publisherSubject;

    const body = currentFields
      .map(
        (field) =>
          `${field.label}: ${String(data.get(field.name) ?? "")}`
      )
      .join("\n");

    const mailtoUrl =
      `mailto:cs@alaini.ae?subject=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(body)}`;

    window.location.href = mailtoUrl;

    setOpened(true);
  }

  return (
    <form
      onSubmit={submit}
      dir={isArabic ? "rtl" : "ltr"}
      className="space-y-6"
    >
      <div className="grid grid-cols-1 gap-x-4 gap-y-5 sm:grid-cols-2">
        {currentFields.map((field) => {
          const fieldId = `${kind}-${field.name
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, "-")}`;

          return (
            <div
              key={field.name}
              className={
                field.fullWidth || field.multiline
                  ? "sm:col-span-2"
                  : ""
              }
            >
              <label
                htmlFor={fieldId}
                className="mb-2 block text-sm font-medium leading-6 text-[var(--contact-ink,#1B1228)]"
              >
                {field.label}

                {field.required ? (
                  <span
                    aria-hidden="true"
                    className="ms-1 text-[var(--contact-accent,#9A63EE)]"
                  >
                    *
                  </span>
                ) : null}
              </label>

              {field.multiline ? (
                <textarea
                  id={fieldId}
                  name={field.name}
                  rows={4}
                  required={field.required}
                  dir="auto"
                  placeholder={t.placeholder}
                  className={`${fieldClass} min-h-28 resize-y`}
                />
              ) : (
                <input
                  id={fieldId}
                  name={field.name}
                  type={field.type ?? "text"}
                  required={field.required}
                  autoComplete={field.autoComplete}
                  dir={field.type === "email" ? "ltr" : "auto"}
                  placeholder={t.placeholder}
                  className={fieldClass}
                />
              )}
            </div>
          );
        })}
      </div>

      <div className="border-t border-[var(--contact-border,#E9E3EF)] pt-5">
        <p className="mb-5 text-xs leading-6 text-[var(--contact-muted,#716A7C)]">
          {t.requiredNote}
        </p>

        <button
          type="submit"
          className="
            group inline-flex min-h-12 w-full
            items-center justify-center gap-3
            rounded-lg bg-[var(--contact-accent,#9A63EE)]
            px-6 py-3.5 text-sm font-semibold text-white
            shadow-[0_8px_20px_rgba(154,99,238,0.18)]
            transition-all duration-200
            hover:-translate-y-0.5
            hover:bg-[var(--contact-accent-hover,#8547DD)]
            hover:shadow-[0_12px_26px_rgba(154,99,238,0.24)]
            focus-visible:outline-2
            focus-visible:outline-offset-4
            focus-visible:outline-[var(--contact-accent,#9A63EE)]
            sm:w-fit
          "
        >
          {buyer ? t.buyerButton : t.publisherButton}

          <span
            aria-hidden="true"
            className="transition-transform duration-200 group-hover:translate-x-1 rtl:group-hover:-translate-x-1"
          >
            →
          </span>
        </button>

        <p className="mt-5 text-xs leading-6 text-[var(--contact-muted,#716A7C)]">
          {t.helper}
        </p>

        {opened ? (
          <p
            className="mt-3 rounded-lg bg-[var(--contact-soft,#F5F0FB)] p-4 text-sm leading-6 text-[var(--contact-ink,#1B1228)]"
            role="status"
            aria-live="polite"
          >
            {t.opened}
          </p>
        ) : null}
      </div>
    </form>
  );
}
