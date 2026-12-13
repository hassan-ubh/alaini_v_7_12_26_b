import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { createPageMetadata } from "@/lib/metadata";
import { EditorialPage, type EditorialPageContent } from "@/components/editorial-page";
import { isLocale, type Locale } from "@/lib/i18n";

type PageProps = { params: Promise<{ locale: string }> };
const copy = {
  en: {
    eyebrow: "Publishers and rights holders",
    title: "Bring your Arabic publications to AI projects on agreed terms",
    highlightWord: "agreed terms",
    description: "AlAinI works with publishers, authors, universities, research institutions, and other rights holders to make Arabic knowledge available for authorized AI uses. You decide which titles to propose and which uses you are prepared to authorize.",
    primaryLabel: "Partner With AlAinI",
    sections: [
      { title: "How the partnership works", cards: [
        { title: "Share your catalogue", body: "Introduce the titles, disciplines, and formats you want us to consider." },
        { title: "Define the permissions", body: "Agree which uses may be licensed and what attribution, restrictions, and commercial terms apply." },
        { title: "Review relevant opportunities", body: "AlAinI assesses buyer requirements against the rights you have authorized." },
        { title: "Deliver within the agreed scope", body: "Approved material is shared under the applicable licence and delivery terms." },
      ] },
      { title: "What to include in your enquiry", tone: "soft", description: "Tell us about your organization, the disciplines you publish in, your available digital formats, and the rights you control. A catalogue or metadata list is enough to start the conversation." },
    ],
    ctaTitle: "Make your publications available for authorized AI uses",
    ctaDescription: "Start with your catalogue, disciplines, available formats, and the rights you control.",
    ctaLabel: "Partner With AlAinI",
  },
  ar: {
    eyebrow: "الناشرون وأصحاب الحقوق",
    title: "أتح محتواك العربي لمشروعات الذكاء الاصطناعي وفق شروط متفق عليها",
    highlightWord: "شروط متفق عليها",
    description: "تعمل العيني مع الناشرين والمؤلفين والجامعات والمؤسسات البحثية وأصحاب الحقوق الآخرين لإتاحة المعرفة العربية لاستخدامات الذكاء الاصطناعي المصرح بها. ويحدد صاحب الحقوق العناوين المقترحة والاستخدامات التي يرغب في التصريح بها.",
    primaryLabel: "شارك مع العيني",
    sections: [
      { title: "آلية الشراكة", cards: [
        { title: "شارك كتالوجك", body: "عرّفنا بالعناوين والتخصصات والصيغ التي ترغب في دراستها." },
        { title: "حدد الأذونات", body: "اتفق على الاستخدامات التي يمكن ترخيصها وشروط الإسناد والقيود والشروط التجارية." },
        { title: "راجع الفرص المناسبة", body: "تقيّم العيني متطلبات المشترين وفق الحقوق التي صرحت بها." },
        { title: "التسليم ضمن النطاق المتفق عليه", body: "تتم مشاركة المواد المعتمدة وفق الترخيص وشروط التسليم المطبقة." },
      ] },
      { title: "ما الذي ينبغي تضمينه في استفسارك", tone: "soft", description: "أخبرنا عن مؤسستك والتخصصات التي تنشر فيها والصيغ الرقمية المتاحة والحقوق التي تملكها. يكفي كتالوج أو قائمة بيانات وصفية لبدء النقاش." },
    ],
    ctaTitle: "أتح منشوراتك لاستخدامات الذكاء الاصطناعي المصرح بها",
    ctaDescription: "ابدأ بمشاركة كتالوجك والتخصصات والصيغ المتاحة والحقوق التي تملكها.",
    ctaLabel: "شارك مع العيني",
  },
} satisfies Record<Locale, EditorialPageContent>;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale: localeParam } = await params;
  if (!isLocale(localeParam)) return {};
  const page = copy[localeParam as Locale];
  return createPageMetadata({
    locale: localeParam as Locale,
    path: "/publishers",
    title: page.title,
    description: page.description,
    imageAlt: page.title,
  });
}

export default async function PublishersPage({ params }: PageProps) {
  const { locale: localeParam } = await params;
  if (!isLocale(localeParam)) notFound();
  const locale = localeParam as Locale;
  return <EditorialPage locale={locale} content={copy[locale]} heroVariant="publishers" />;
}
