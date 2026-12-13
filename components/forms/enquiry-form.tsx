"use client";

import { useState, type FormEvent } from "react";
import type { Locale } from "@/lib/i18n";

const inputClass = "w-full rounded-md border border-slate-300 bg-white px-3.5 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-[#2d7187] focus:ring-2 focus:ring-[#2d7187]/15";

type Field = { name: string; label: string; type?: "email" | "text"; multiline?: boolean; required?: boolean };

const fields: Record<Locale, Record<"buyer" | "publisher", Field[]>> = {
  en: {
    buyer: [
      { name: "Name", label: "Name", required: true },
      { name: "Work email", label: "Work email", type: "email", required: true },
      { name: "Organization", label: "Organization", required: true },
      { name: "End-user organization (if different)", label: "End-user organization (if different)" },
      { name: "Intended AI use", label: "Intended AI use", multiline: true, required: true },
      { name: "Subjects of interest", label: "Subjects of interest", multiline: true },
      { name: "Preferred file format", label: "Preferred file format" },
      { name: "Estimated volume", label: "Estimated volume" },
      { name: "Project timeline", label: "Project timeline" },
    ],
    publisher: [
      { name: "Name", label: "Name", required: true },
      { name: "Work email", label: "Work email", type: "email", required: true },
      { name: "Organization", label: "Organization", required: true },
      { name: "Catalogue link or description", label: "Catalogue link or description", multiline: true },
      { name: "Main disciplines", label: "Main disciplines", multiline: true },
      { name: "Available formats", label: "Available formats" },
      { name: "AI uses you are interested in discussing", label: "AI uses you are interested in discussing", multiline: true },
    ],
  },
  ar: {
    buyer: [
      { name: "Name", label: "الاسم", required: true },
      { name: "Work email", label: "البريد الإلكتروني للعمل", type: "email", required: true },
      { name: "Organization", label: "المؤسسة", required: true },
      { name: "End-user organization (if different)", label: "المؤسسة المستخدمة النهائية إن كانت مختلفة" },
      { name: "Intended AI use", label: "الاستخدام المقصود للذكاء الاصطناعي", multiline: true, required: true },
      { name: "Subjects of interest", label: "المجالات الموضوعية المطلوبة", multiline: true },
      { name: "Preferred file format", label: "صيغة الملف المفضلة" },
      { name: "Estimated volume", label: "الحجم التقديري" },
      { name: "Project timeline", label: "الجدول الزمني للمشروع" },
    ],
    publisher: [
      { name: "Name", label: "الاسم", required: true },
      { name: "Work email", label: "البريد الإلكتروني للعمل", type: "email", required: true },
      { name: "Organization", label: "المؤسسة", required: true },
      { name: "Catalogue link or description", label: "رابط الكتالوج أو وصفه", multiline: true },
      { name: "Main disciplines", label: "التخصصات الرئيسية", multiline: true },
      { name: "Available formats", label: "الصيغ المتاحة" },
      { name: "AI uses you are interested in discussing", label: "استخدامات الذكاء الاصطناعي التي ترغب في مناقشتها", multiline: true },
    ],
  },
};

const formText = {
  en: { buyerSubject: "AlAinI content and sample enquiry", publisherSubject: "AlAinI publisher partnership enquiry", buyerButton: "Send a Content Enquiry", publisherButton: "Send a Partnership Enquiry", helper: "This form prepares an email to cs@alaini.ae. It does not upload files or submit data to a server.", opened: "Your email application should open with the enquiry details. Send the message there to complete your request.", placeholder: "Enter your answer" },
  ar: { buyerSubject: "استفسار محتوى وعينة من العيني", publisherSubject: "استفسار شراكة ناشر مع العيني", buyerButton: "إرسال استفسار محتوى", publisherButton: "إرسال استفسار شراكة", helper: "ينشئ هذا النموذج رسالة بريد إلكتروني إلى cs@alaini.ae. لا يرفع ملفات أو يرسل البيانات إلى خادم.", opened: "يفترض أن يفتح تطبيق البريد الإلكتروني مع تفاصيل الاستفسار. أرسل الرسالة من التطبيق لإكمال الطلب.", placeholder: "اكتب إجابتك" },
} as const;

export function EnquiryForm({ kind = "buyer", locale = "en" }: { kind?: "buyer" | "publisher"; locale?: Locale }) {
  const [opened, setOpened] = useState(false);
  const buyer = kind === "buyer";
  const t = formText[locale];

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = buyer ? t.buyerSubject : t.publisherSubject;
    const body = fields[locale][kind].map((field) => `${field.label}: ${String(data.get(field.name) ?? "")}`).join("\n");
    window.location.href = `mailto:cs@alaini.ae?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  }

  return (
    <form onSubmit={submit} className="grid gap-5 rounded-xl border border-slate-200 bg-white p-5 sm:p-7">
      <div className="grid gap-4 sm:grid-cols-2">
        {fields[locale][kind].map((field) => (
          <label className={`grid gap-2 text-sm font-medium text-slate-700 ${field.multiline ? "sm:col-span-2" : ""}`} key={field.name}>
            {field.label}
            {field.multiline ? (
              <textarea className={inputClass} name={field.name} rows={3} required={field.required} placeholder={formText[locale].placeholder} />
            ) : (
              <input className={inputClass} name={field.name} type={field.type ?? "text"} required={field.required} placeholder={formText[locale].placeholder} />
            )}
          </label>
        ))}
      </div>
      <button className="inline-flex min-h-12 items-center justify-center rounded-md bg-[#9A63EE] px-6 py-3 text-sm font-semibold text-[#172a37] transition hover:bg-[#8547DD] sm:w-fit" type="submit">
        {buyer ? t.buyerButton : t.publisherButton}
      </button>
      <p className="text-xs leading-5 text-slate-500" role={opened ? "status" : undefined}>{opened ? t.opened : t.helper}</p>
    </form>
  );
}
