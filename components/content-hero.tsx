
// // // "use client";
// // // import type { ReactNode, ComponentType } from "react";
// // // import Link from "next/link";
// // // import {
// // //   ArrowRightIcon,
// // //   ArrowUpRightIcon,
// // //   BookOpenIcon,
// // //   BooksIcon,
// // //   BuildingsIcon,
// // //   GlobeIcon,
// // //   DatabaseIcon,
// // //   StackIcon,
// // //   CpuIcon,
// // //   FingerprintIcon,
// // //   ShieldCheckIcon,
// // //   FileTextIcon,
// // //   HandshakeIcon,
// // //   BrainIcon,
// // //   NetworkIcon,
// // //   ChatsCircleIcon,
// // //   UsersThreeIcon,
// // //   CertificateIcon,
// // //   ArrowsLeftRightIcon,
// // //   MagnifyingGlassIcon,
// // // } from "@phosphor-icons/react";

// // // type Locale = "en" | "ar";

// // // type HeroVariant =
// // //   | "platform"
// // //   | "about"
// // //   | "solutions"
// // //   | "publishers"
// // //   | "rights"
// // //   | "licensing"
// // //   | "contact";

// // // type HeroIcon = ComponentType<{
// // //   size?: number;
// // //   weight?: "light" | "regular" | "bold";
// // //   className?: string;
// // // }>;

// // // type HeroVisual = {
// // //   center: HeroIcon;
// // //   nodes: {
// // //     position: string;
// // //     icon: HeroIcon;
// // //   }[];
// // //   label: string;
// // // };

// // // const heroVisuals: Record<HeroVariant, HeroVisual> = {
// // //   platform: {
// // //     center: NetworkIcon,
// // //     label: "CONNECTED KNOWLEDGE INFRASTRUCTURE",
// // //     nodes: [
// // //       { position: "left-[13%] top-[24%]", icon: BookOpenIcon },
// // //       { position: "right-[11%] top-[23%]", icon: GlobeIcon },
// // //       { position: "bottom-[14%] left-[17%]", icon: DatabaseIcon },
// // //       { position: "bottom-[14%] right-[17%]", icon: StackIcon },
// // //       { position: "left-[47%] top-[1%]", icon: CpuIcon },
// // //       { position: "bottom-[1%] right-[47%]", icon: FingerprintIcon },
// // //     ],
// // //   },

// // //   about: {
// // //     center: BuildingsIcon,
// // //     label: "KNOWLEDGE · HERITAGE · TRUST",
// // //     nodes: [
// // //       { position: "left-[13%] top-[24%]", icon: BooksIcon },
// // //       { position: "right-[11%] top-[23%]", icon: GlobeIcon },
// // //       { position: "bottom-[14%] left-[17%]", icon: UsersThreeIcon },
// // //       { position: "bottom-[14%] right-[17%]", icon: CertificateIcon },
// // //       { position: "left-[47%] top-[1%]", icon: BookOpenIcon },
// // //       { position: "bottom-[1%] right-[47%]", icon: HandshakeIcon },
// // //     ],
// // //   },

// // //   solutions: {
// // //     center: BrainIcon,
// // //     label: "INTELLIGENT KNOWLEDGE PROCESSING",
// // //     nodes: [
// // //       { position: "left-[13%] top-[24%]", icon: DatabaseIcon },
// // //       { position: "right-[11%] top-[23%]", icon: MagnifyingGlassIcon },
// // //       { position: "bottom-[14%] left-[17%]", icon: CpuIcon },
// // //       { position: "bottom-[14%] right-[17%]", icon: NetworkIcon },
// // //       { position: "left-[47%] top-[1%]", icon: StackIcon },
// // //       { position: "bottom-[1%] right-[47%]", icon: FileTextIcon },
// // //     ],
// // //   },

// // //   publishers: {
// // //     center: BooksIcon,
// // //     label: "PUBLISHING PARTNERSHIPS",
// // //     nodes: [
// // //       { position: "left-[13%] top-[24%]", icon: BookOpenIcon },
// // //       { position: "right-[11%] top-[23%]", icon: BuildingsIcon },
// // //       { position: "bottom-[14%] left-[17%]", icon: FileTextIcon },
// // //       { position: "bottom-[14%] right-[17%]", icon: HandshakeIcon },
// // //       { position: "left-[47%] top-[1%]", icon: GlobeIcon },
// // //       { position: "bottom-[1%] right-[47%]", icon: StackIcon },
// // //     ],
// // //   },

// // //   rights: {
// // //     center: ShieldCheckIcon,
// // //     label: "RIGHTS · PROVENANCE · TRUST",
// // //     nodes: [
// // //       { position: "left-[13%] top-[24%]", icon: FingerprintIcon },
// // //       { position: "right-[11%] top-[23%]", icon: CertificateIcon },
// // //       { position: "bottom-[14%] left-[17%]", icon: FileTextIcon },
// // //       { position: "bottom-[14%] right-[17%]", icon: ShieldCheckIcon },
// // //       { position: "left-[47%] top-[1%]", icon: DatabaseIcon },
// // //       { position: "bottom-[1%] right-[47%]", icon: BookOpenIcon },
// // //     ],
// // //   },

// // //   licensing: {
// // //     center: ArrowsLeftRightIcon,
// // //     label: "CONTENT LICENSING & DISTRIBUTION",
// // //     nodes: [
// // //       { position: "left-[13%] top-[24%]", icon: FileTextIcon },
// // //       { position: "right-[11%] top-[23%]", icon: GlobeIcon },
// // //       { position: "bottom-[14%] left-[17%]", icon: BooksIcon },
// // //       { position: "bottom-[14%] right-[17%]", icon: HandshakeIcon },
// // //       { position: "left-[47%] top-[1%]", icon: ShieldCheckIcon },
// // //       { position: "bottom-[1%] right-[47%]", icon: DatabaseIcon },
// // //     ],
// // //   },

// // //   contact: {
// // //     center: ChatsCircleIcon,
// // //     label: "LET'S BUILD KNOWLEDGE TOGETHER",
// // //     nodes: [
// // //       { position: "left-[13%] top-[24%]", icon: UsersThreeIcon },
// // //       { position: "right-[11%] top-[23%]", icon: GlobeIcon },
// // //       { position: "bottom-[14%] left-[17%]", icon: ChatsCircleIcon },
// // //       { position: "bottom-[14%] right-[17%]", icon: HandshakeIcon },
// // //       { position: "left-[47%] top-[1%]", icon: BuildingsIcon },
// // //       { position: "bottom-[1%] right-[47%]", icon: BookOpenIcon },
// // //     ],
// // //   },
// // // };

// // // export function ContentHero({
// // //   eyebrow,
// // //   title,
// // //   description,
// // //   actions,
// // //   variant = "platform",
// // //   locale = "en",
// // // }: {
// // //   eyebrow: string;
// // //   title: string;
// // //   description: string;
// // //   actions?: ReactNode;
// // //   variant?: HeroVariant;
// // //   locale?: Locale;
// // // }) {
// // //   const visual = heroVisuals[variant];
// // //   const CenterIcon = visual.center;

// // //   return (
// // //     <section
// // //       dir={locale === "ar" ? "rtl" : "ltr"}
// // //       className="relative isolate overflow-hidden bg-[#1B1228] text-white"
// // //     >
// // //       {/* Background grid */}
// // //       <div
// // //         aria-hidden="true"
// // //         className="pointer-events-none absolute inset-0 opacity-[0.10]"
// // //         style={{
// // //           backgroundImage:
// // //             "linear-gradient(rgba(255,255,255,.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.15) 1px, transparent 1px)",
// // //           backgroundSize: "56px 56px",
// // //           maskImage: "linear-gradient(to bottom, black, transparent 92%)",
// // //         }}
// // //       />

// // //       {/* Ambient lighting */}
// // //       <div
// // //         aria-hidden="true"
// // //         className="pointer-events-none absolute -right-40 -top-48 h-[620px] w-[620px] rounded-full bg-[#7542C8]/25 blur-[130px]"
// // //       />

// // //       <div
// // //         aria-hidden="true"
// // //         className="pointer-events-none absolute -bottom-64 left-[18%] h-[520px] w-[520px] rounded-full bg-[#9A63EE]/15 blur-[130px]"
// // //       />

// // //       <div className="absolute left-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-violet-300/60 to-transparent" />

// // //       <div className="container-shell relative grid min-h-[580px] min-w-0 items-center gap-12 py-20 sm:py-24 lg:grid-cols-[1.08fr_0.92fr] lg:gap-8 lg:py-28">

// // //         {/* Text content */}
// // //         <div className="relative z-10 min-w-0">
// // //           <div
// // //             className="mb-8 inline-flex animate-[heroFadeUp_700ms_ease-out_both] items-center gap-3 rounded-full border border-violet-200/20 bg-white/[0.055] px-4 py-2 backdrop-blur"
// // //             style={{ animationDelay: "100ms" }}
// // //           >
// // //             <span className="h-2 w-2 rounded-full bg-violet-300 shadow-[0_0_12px_rgba(196,181,253,0.8)]" />

// // //             <span className="text-[10px] font-semibold tracking-[0.2em] text-violet-100/80">
// // //               {eyebrow}
// // //             </span>
// // //           </div>

// // //           <h1
// // //             className="max-w-3xl animate-[heroFadeUp_800ms_ease-out_both] text-4xl font-semibold leading-[1.12] tracking-[-0.045em] sm:text-5xl lg:text-[64px]"
// // //             style={{ animationDelay: "220ms" }}
// // //           >
// // //             {title}
// // //           </h1>

// // //           <p
// // //             className="mt-7 max-w-xl animate-[heroFadeUp_800ms_ease-out_both] text-base leading-8 text-white/60 sm:text-lg"
// // //             style={{ animationDelay: "360ms" }}
// // //           >
// // //             {description}
// // //           </p>

// // //           {actions && (
// // //             <div
// // //               className="mt-9 flex animate-[heroFadeUp_800ms_ease-out_both] flex-wrap gap-3"
// // //               style={{ animationDelay: "480ms" }}
// // //             >
// // //               {actions}
// // //             </div>
// // //           )}
// // //         </div>

// // //         {/* Page-specific visual */}
// // //         <div
// // //           aria-hidden="true"
// // //           className="relative mx-auto flex aspect-square w-full max-w-[480px] animate-[heroVisualIn_1200ms_cubic-bezier(0.16,1,0.3,1)_both] items-center justify-center motion-reduce:animate-none"
// // //           style={{ animationDelay: "200ms" }}
// // //         >
// // //           <div className="absolute inset-[5%] rounded-full border border-violet-200/10" />
// // //           <div className="absolute inset-[14%] rounded-full border border-dashed border-violet-300/25" />
// // //           <div className="absolute inset-[24%] rounded-full border border-white/10" />

// // //           <div className="absolute inset-[5%] animate-[spin_38s_linear_infinite] rounded-full border-t border-violet-300/50 motion-reduce:animate-none" />

// // //           <div className="absolute inset-[17%] animate-[spin_54s_linear_infinite_reverse] rounded-full border-b border-fuchsia-200/30 motion-reduce:animate-none" />

// // //           <div className="absolute h-[70%] w-[70%] animate-[pulse_7s_ease-in-out_infinite] rounded-full bg-violet-500/20 blur-3xl motion-reduce:animate-none" />

// // //           {/* Center icon */}
// // //           <div className="relative z-10 flex h-32 w-32 items-center justify-center rounded-full border border-violet-200/40 bg-[#2B1D3B]/90 shadow-[0_0_80px_rgba(154,99,238,0.2)] sm:h-40 sm:w-40">
// // //             <div className="absolute inset-3 rounded-full border border-white/10" />
// // //             <CenterIcon size={56} weight="light" className="text-violet-200" />
// // //           </div>

// // //           {/* Supporting icons */}
// // //           {visual.nodes.map(({ position, icon: Icon }, index) => (
// // //             <span
// // //               key={`${variant}-${index}`}
// // //               className={`absolute ${position} flex h-11 w-11 animate-[heroFloat_5s_ease-in-out_infinite] items-center justify-center rounded-xl border border-violet-200/20 bg-[#2B1D3B]/90 text-violet-200 shadow-[0_12px_35px_rgba(0,0,0,0.25)] backdrop-blur motion-reduce:animate-none`}
// // //               style={{ animationDelay: `${index * -0.65}s` }}
// // //             >
// // //               <Icon size={19} weight="light" />
// // //             </span>
// // //           ))}

// // //           {/* Visual label */}
// // //           <div className="absolute bottom-[-1%] left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-white/10 bg-white/[0.045] px-4 py-2 text-[9px] font-semibold tracking-[0.16em] text-white/50 backdrop-blur">
// // //             ALAINI · {visual.label}
// // //           </div>
// // //         </div>
// // //       </div>

// // //       <div className="relative h-px bg-gradient-to-r from-transparent via-violet-300/50 to-transparent" />
// // //     </section>
// // //   );
// // // }

// // "use client";

// // import type { ReactNode, ComponentType } from "react";
// // import {
// //   BookOpenIcon,
// //   BooksIcon,
// //   BuildingsIcon,
// //   GlobeIcon,
// //   DatabaseIcon,
// //   StackIcon,
// //   CpuIcon,
// //   FingerprintIcon,
// //   ShieldCheckIcon,
// //   FileTextIcon,
// //   HandshakeIcon,
// //   BrainIcon,
// //   NetworkIcon,
// //   ChatsCircleIcon,
// //   UsersThreeIcon,
// //   CertificateIcon,
// //   ArrowsLeftRightIcon,
// //   MagnifyingGlassIcon,
// //   ChatCircleDotsIcon,
// //   SealCheckIcon,
// // } from "@phosphor-icons/react";
// // import renderHighlightedTitle from "./ui/HighLightedText";
// // type Locale = "en" | "ar";

// // type HeroVariant =
// //   | "platform"
// //   | "about"
// //   | "solutions"
// //   | "publishers"
// //   | "rights"
// //   | "licensing"
// //   | "contact";

// // type HeroIcon = ComponentType<{
// //   size?: number;
// //   weight?: "light" | "regular" | "bold";
// //   className?: string;
// // }>;

// // type HeroNode = {
// //   icon: HeroIcon;
// //   position: string;
// //   mobile?: boolean;
// // };

// // type HeroVisual = {
// //   center: HeroIcon;
// //   style:
// //     | "platform"
// //     | "architecture"
// //     | "network"
// //     | "editorial"
// //     | "security"
// //     | "distribution"
// //     | "communication";
// //   nodes: HeroNode[];
// // };

// // type HeroFooter = {
// //   statement: string;
// //   detail: string;
// // };

// // /* -------------------------------------------------------------------------- */
// // /* Page-specific visual compositions                                          */
// // /* -------------------------------------------------------------------------- */

// // const heroVisuals: Record<HeroVariant, HeroVisual> = {
// //   platform: {
// //     center: NetworkIcon,
// //     style: "platform",
// //     nodes: [
// //       { icon: BookOpenIcon, position: "start-[2%] top-[23%]", mobile: true },
// //       { icon: GlobeIcon, position: "end-[2%] top-[23%]", mobile: true },
// //       { icon: DatabaseIcon, position: "start-[9%] bottom-[15%]", mobile: true },
// //       { icon: StackIcon, position: "end-[9%] bottom-[15%]", mobile: true },
// //       { icon: CpuIcon, position: "start-[45%] top-[0%]" },
// //       { icon: FingerprintIcon, position: "start-[45%] bottom-[0%]" },
// //     ],
// //   },

// //   about: {
// //     center: BuildingsIcon,
// //     style: "architecture",
// //     nodes: [
// //       { icon: BooksIcon, position: "start-[1%] top-[20%]", mobile: true },
// //       { icon: GlobeIcon, position: "end-[1%] top-[20%]", mobile: true },
// //       { icon: UsersThreeIcon, position: "start-[5%] bottom-[17%]", mobile: true },
// //       { icon: CertificateIcon, position: "end-[5%] bottom-[17%]", mobile: true },
// //       { icon: BookOpenIcon, position: "start-[45%] top-[0%]" },
// //       { icon: HandshakeIcon, position: "start-[45%] bottom-[0%]" },
// //     ],
// //   },

// //   solutions: {
// //     center: BrainIcon,
// //     style: "network",
// //     nodes: [
// //       { icon: DatabaseIcon, position: "start-[0%] top-[18%]", mobile: true },
// //       { icon: MagnifyingGlassIcon, position: "end-[0%] top-[18%]", mobile: true },
// //       { icon: CpuIcon, position: "start-[4%] bottom-[17%]", mobile: true },
// //       { icon: NetworkIcon, position: "end-[4%] bottom-[17%]", mobile: true },
// //       { icon: StackIcon, position: "start-[45%] top-[0%]" },
// //       { icon: FileTextIcon, position: "start-[45%] bottom-[0%]" },
// //     ],
// //   },

// //   publishers: {
// //     center: BooksIcon,
// //     style: "editorial",
// //     nodes: [
// //       { icon: BookOpenIcon, position: "start-[0%] top-[20%]", mobile: true },
// //       { icon: BuildingsIcon, position: "end-[0%] top-[20%]", mobile: true },
// //       { icon: FileTextIcon, position: "start-[5%] bottom-[16%]", mobile: true },
// //       { icon: HandshakeIcon, position: "end-[5%] bottom-[16%]", mobile: true },
// //       { icon: GlobeIcon, position: "start-[45%] top-[0%]" },
// //       { icon: StackIcon, position: "start-[45%] bottom-[0%]" },
// //     ],
// //   },

// //   rights: {
// //     center: ShieldCheckIcon,
// //     style: "security",
// //     nodes: [
// //       { icon: FingerprintIcon, position: "start-[0%] top-[20%]", mobile: true },
// //       { icon: CertificateIcon, position: "end-[0%] top-[20%]", mobile: true },
// //       { icon: FileTextIcon, position: "start-[5%] bottom-[16%]", mobile: true },
// //       { icon: SealCheckIcon, position: "end-[5%] bottom-[16%]", mobile: true },
// //       { icon: DatabaseIcon, position: "start-[45%] top-[0%]" },
// //       { icon: BookOpenIcon, position: "start-[45%] bottom-[0%]" },
// //     ],
// //   },

// //   licensing: {
// //     center: ArrowsLeftRightIcon,
// //     style: "distribution",
// //     nodes: [
// //       { icon: FileTextIcon, position: "start-[0%] top-[20%]", mobile: true },
// //       { icon: GlobeIcon, position: "end-[0%] top-[20%]", mobile: true },
// //       { icon: BooksIcon, position: "start-[5%] bottom-[16%]", mobile: true },
// //       { icon: HandshakeIcon, position: "end-[5%] bottom-[16%]", mobile: true },
// //       { icon: ShieldCheckIcon, position: "start-[45%] top-[0%]" },
// //       { icon: DatabaseIcon, position: "start-[45%] bottom-[0%]" },
// //     ],
// //   },

// //   contact: {
// //     center: ChatsCircleIcon,
// //     style: "communication",
// //     nodes: [
// //       { icon: UsersThreeIcon, position: "start-[0%] top-[20%]", mobile: true },
// //       { icon: GlobeIcon, position: "end-[0%] top-[20%]", mobile: true },
// //       { icon: ChatCircleDotsIcon, position: "start-[5%] bottom-[16%]", mobile: true },
// //       { icon: HandshakeIcon, position: "end-[5%] bottom-[16%]", mobile: true },
// //       { icon: BuildingsIcon, position: "start-[45%] top-[0%]" },
// //       { icon: BookOpenIcon, position: "start-[45%] bottom-[0%]" },
// //     ],
// //   },
// // };

// // /* -------------------------------------------------------------------------- */
// // /* English and Arabic translations                                             */
// // /* -------------------------------------------------------------------------- */

// // const heroTranslations: Record<
// //   Locale,
// //   {
// //     explore: string;
// //     platformName: string;
// //     visuals: Record<
// //       HeroVariant,
// //       {
// //         label: string;
// //         nodes: string[];
// //       }
// //     >;
// //   }
// // > = {
// //   en: {
// //     explore: "Explore what is possible",
// //     platformName: "Knowledge platform",

// //     visuals: {
// //       platform: {
// //         label: "CONNECTED KNOWLEDGE INFRASTRUCTURE",
// //         nodes: [
// //           "Knowledge",
// //           "Global access",
// //           "Data",
// //           "Collections",
// //           "AI",
// //           "Trust",
// //         ],
// //       },

// //       about: {
// //         label: "KNOWLEDGE · HERITAGE · TRUST",
// //         nodes: [
// //           "Heritage",
// //           "Global reach",
// //           "Community",
// //           "Expertise",
// //           "Knowledge",
// //           "Partnership",
// //         ],
// //       },

// //       solutions: {
// //         label: "INTELLIGENT KNOWLEDGE PROCESSING",
// //         nodes: [
// //           "Data sources",
// //           "Retrieval",
// //           "Processing",
// //           "AI systems",
// //           "Knowledge",
// //           "Evaluation",
// //         ],
// //       },

// //       publishers: {
// //         label: "PUBLISHING PARTNERSHIPS",
// //         nodes: [
// //           "Books",
// //           "Publishers",
// //           "Content",
// //           "Partnerships",
// //           "Distribution",
// //           "Collections",
// //         ],
// //       },

// //       rights: {
// //         label: "RIGHTS · PROVENANCE · TRUST",
// //         nodes: [
// //           "Ownership",
// //           "Verification",
// //           "Documentation",
// //           "Provenance",
// //           "Records",
// //           "Content",
// //         ],
// //       },

// //       licensing: {
// //         label: "CONTENT LICENSING & DISTRIBUTION",
// //         nodes: [
// //           "Licensing",
// //           "Distribution",
// //           "Collections",
// //           "Agreements",
// //           "Rights",
// //           "Access",
// //         ],
// //       },

// //       contact: {
// //         label: "LET'S BUILD KNOWLEDGE TOGETHER",
// //         nodes: [
// //           "People",
// //           "Global network",
// //           "Conversations",
// //           "Partnerships",
// //           "Organisations",
// //           "Knowledge",
// //         ],
// //       },
// //     },
// //   },

// //   ar: {
// //     explore: "اكتشف الإمكانات",
// //     platformName: "منصة المعرفة",

// //     visuals: {
// //       platform: {
// //         label: "بنية تحتية مترابطة للمعرفة",
// //         nodes: [
// //           "المعرفة",
// //           "الوصول العالمي",
// //           "البيانات",
// //           "المجموعات",
// //           "الذكاء الاصطناعي",
// //           "الثقة",
// //         ],
// //       },

// //       about: {
// //         label: "المعرفة · الإرث · الثقة",
// //         nodes: [
// //           "الإرث المعرفي",
// //           "الانتشار العالمي",
// //           "المجتمع",
// //           "الخبرة",
// //           "المعرفة",
// //           "الشراكات",
// //         ],
// //       },

// //       solutions: {
// //         label: "معالجة ذكية للمعرفة",
// //         nodes: [
// //           "مصادر البيانات",
// //           "استرجاع المعلومات",
// //           "المعالجة",
// //           "أنظمة الذكاء الاصطناعي",
// //           "المعرفة",
// //           "التقييم",
// //         ],
// //       },

// //       publishers: {
// //         label: "شراكات النشر",
// //         nodes: [
// //           "الكتب",
// //           "الناشرون",
// //           "المحتوى",
// //           "الشراكات",
// //           "التوزيع",
// //           "المجموعات",
// //         ],
// //       },

// //       rights: {
// //         label: "الحقوق · المصدر · الثقة",
// //         nodes: [
// //           "الملكية",
// //           "التحقق",
// //           "التوثيق",
// //           "مصدر المحتوى",
// //           "السجلات",
// //           "المحتوى",
// //         ],
// //       },

// //       licensing: {
// //         label: "ترخيص المحتوى وتوزيعه",
// //         nodes: [
// //           "الترخيص",
// //           "التوزيع",
// //           "المجموعات",
// //           "الاتفاقيات",
// //           "الحقوق",
// //           "الوصول",
// //         ],
// //       },

// //       contact: {
// //         label: "لنبني المعرفة معاً",
// //         nodes: [
// //           "الأفراد",
// //           "الشبكة العالمية",
// //           "الحوارات",
// //           "الشراكات",
// //           "المؤسسات",
// //           "المعرفة",
// //         ],
// //       },
// //     },
// //   },
// // };

// // /* -------------------------------------------------------------------------- */
// // /* Visual shape styles                                                         */
// // /* -------------------------------------------------------------------------- */

// // const visualStyles: Record<HeroVisual["style"], string> = {
// //   platform: "rounded-full",
// //   architecture: "rounded-[2.5rem]",
// //   network: "rounded-[2rem]",
// //   editorial: "rounded-[1.5rem]",
// //   security: "rounded-[2.5rem]",
// //   distribution: "rounded-full",
// //   communication: "rounded-[2.5rem]",
// // };

// // /* -------------------------------------------------------------------------- */
// // /* Content Hero                                                                */
// // /* -------------------------------------------------------------------------- */
// // export function ContentHero({
// //   eyebrow,
// //   title,
// //   highlightWord,
// //   description,
// //   actions,
// //   variant = "platform",
// //   locale = "en",
// //   footer,
// // }: {
// //   eyebrow: string;
// //   title: ReactNode;
// //   highlightWord?: string;
// //   description: string;
// //   actions?: ReactNode;
// //   variant?: HeroVariant;
// //   locale?: Locale;
// //   footer?: HeroFooter;
// // }) {
// //   const visual = heroVisuals[variant];
// //   const visualCopy = heroTranslations[locale].visuals[variant];
// //   const translations = heroTranslations[locale];

// //   const CenterIcon = visual.center;
// //   const isArabic = locale === "ar";

// //   return (
// //     <section
// //       dir={isArabic ? "rtl" : "ltr"}
// //       lang={locale}
// //       className="relative isolate overflow-hidden bg-[#171321] text-white"
// //     >
// //       {/* Background atmosphere */}
// //       <div
// //         aria-hidden="true"
// //         className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_78%_18%,rgba(154,99,238,0.19),transparent_38%),radial-gradient(ellipse_at_8%_88%,rgba(117,66,200,0.13),transparent_34%)]"
// //       />

// //       {/* Subtle background grid */}
// //       <div
// //         aria-hidden="true"
// //         className="pointer-events-none absolute inset-0 -z-10 opacity-[0.055] [background-image:linear-gradient(rgba(255,255,255,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.12)_1px,transparent_1px)] [background-size:64px_64px]"
// //         style={{
// //           maskImage: "linear-gradient(to bottom, black, transparent 95%)",
// //         }}
// //       />

// //       {/* Ambient lighting */}
// //       <div
// //         aria-hidden="true"
// //         className="pointer-events-none absolute -end-40 -top-48 -z-10 h-[36rem] w-[36rem] rounded-full bg-[#7542C8]/20 blur-[130px]"
// //       />

// //       <div
// //         aria-hidden="true"
// //         className="pointer-events-none absolute -bottom-64 start-[12%] -z-10 h-[30rem] w-[30rem] rounded-full bg-[#9A63EE]/10 blur-[130px]"
// //       />

// //       {/* Top highlight */}
// //       <div className="absolute start-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-violet-300/50 to-transparent" />

// //       {/* Main layout: predictable columns for both languages */}
// //       <div
// //         dir="ltr"
// //         className="container-shell relative grid min-h-[600px] min-w-0 items-center gap-12 py-16 sm:py-20 lg:min-h-[680px] lg:grid-cols-[1.08fr_0.92fr] lg:gap-8 lg:py-24"
// //       >
// //         {/* ---------------------------------------------------------------- */}
// //         {/* Hero content                                                     */}
// //         {/* ---------------------------------------------------------------- */}

// //         <div
// //           dir={isArabic ? "rtl" : "ltr"}
// //           className={`relative z-10 min-w-0 ${
// //             isArabic
// //               ? "order-1 text-right lg:order-2"
// //               : "order-1 text-left lg:order-1"
// //           }`}
// //         >
// //           {/* Eyebrow */}
// //           <div
// //             className="hero-enter inline-flex max-w-full items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.045] px-3.5 py-2 backdrop-blur"
// //             style={{ animationDelay: "100ms" }}
// //           >
// //             <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#C7A5FF] shadow-[0_0_12px_rgba(199,165,255,0.7)]" />

// //             <span
// //               className={`text-[9px] font-semibold text-white/75 sm:text-[10px] ${
// //                 isArabic
// //                   ? ""
// //                   : "uppercase tracking-[0.14em] sm:tracking-[0.16em]"
// //               }`}
// //             >
// //               {eyebrow}
// //             </span>
// //           </div>

// //           {/* Main heading */}
// //           <h1
// //             className={`hero-enter hero-delay-1 mt-7 max-w-3xl text-4xl font-semibold text-white sm:text-5xl lg:text-[4.25rem] ${
// //               isArabic
// //                 ? "text-right leading-[1.5] tracking-normal"
// //                 : "text-left leading-[1.12] tracking-[-0.04em]"
// //             }`}
// //             style={{ animationDelay: "220ms" }}
// //           >
// //             {renderHighlightedTitle(title, highlightWord)}
// //           </h1>

// //           {/* Description */}
// //         <p
// //   dir={isArabic ? "rtl" : "ltr"}
// //   className={`hero-enter hero-delay-2 relative mt-6 max-w-2xl bg-gradient-to-b from-white/90 to-white/60 bg-clip-text text-sm leading-7 text-transparent drop-shadow-[0_2px_12px_rgba(0,0,0,0.45)] transition-all duration-300 hover:from-white hover:to-white/75 sm:mt-7 sm:text-base sm:leading-8 before:pointer-events-none before:absolute before:top-[15%] before:bottom-[15%] before:w-[2px] before:rounded-full before:bg-[var(--color-primary)] before:shadow-[0_0_12px_var(--color-primary)] before:content-[''] ${
// //     isArabic
// //       ? "border-r-2 border-[var(--color-primary)]/40 pr-4 text-right tracking-normal before:-right-[2px]"
// //       : "border-l-2 border-[var(--color-primary)]/40 pl-4 text-left tracking-[0.015em] before:-left-[2px]"
// //   }`}
// //   style={{ animationDelay: "360ms" }}
// // >
// //   {description}
// // </p>

// //           {/* Actions */}
// //           {actions && (
// //             <div
// //               className="hero-enter hero-delay-3 mt-8 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap"
// //               style={{ animationDelay: "480ms" }}
// //             >
// //               {actions}
// //             </div>
// //           )}

// //           {/* Explore indicator */}
// //           <div
// //             className="hero-enter hero-delay-4 mt-10 inline-flex items-center gap-3 text-xs font-medium text-white/45 sm:mt-12"
// //             style={{ animationDelay: "600ms" }}
// //           >
// //             <span className="h-px w-8 bg-[#C7A5FF]/70" />

// //             <span>{translations.explore}</span>
// //           </div>
// //         </div>

// //         {/* ---------------------------------------------------------------- */}
// //         {/* Page-specific visual                                             */}
// //         {/* ---------------------------------------------------------------- */}

// //         <div
// //           aria-hidden="true"
// //           dir={isArabic ? "rtl" : "ltr"}
// //           className={`relative mx-auto flex aspect-square w-full max-w-[340px] items-center justify-center hero-enter sm:max-w-[400px] lg:max-w-[460px] ${
// //             isArabic
// //               ? "order-2 lg:order-1"
// //               : "order-2 lg:order-2"
// //           }`}
// //           style={{ animationDelay: "200ms" }}
// //         >
// //           {/* Platform composition */}
// //           {visual.style === "platform" && (
// //             <>
// //               <div className="absolute inset-[7%] rounded-full border border-white/[0.12]" />
// //               <div className="absolute inset-[19%] rounded-full border border-dashed border-white/[0.15]" />
// //               <div className="absolute inset-[29%] rounded-full border border-white/[0.08]" />
// //               <div className="absolute inset-[7%] rounded-full border-t border-[#C7A5FF]/50 motion-safe:animate-[spin_75s_linear_infinite] motion-reduce:animate-none" />
// //             </>
// //           )}

// //           {/* Architecture composition */}
// //           {visual.style === "architecture" && (
// //             <>
// //               <div className="absolute inset-[9%] rounded-[2.5rem] border border-white/10" />
// //               <div className="absolute inset-[17%] rounded-[2rem] border border-dashed border-violet-200/20" />
// //               <div className="absolute inset-y-[12%] start-1/2 w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-white/15 to-transparent" />
// //               <div className="absolute inset-x-[12%] top-1/2 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
// //               <div className="absolute inset-[25%] rounded-[1.5rem] border border-violet-200/10" />
// //             </>
// //           )}

// //           {/* Network composition */}
// //           {visual.style === "network" && (
// //             <>
// //               <div className="absolute inset-[9%] rounded-full border border-white/10" />
// //               <div className="absolute inset-[20%] rounded-full border border-dashed border-violet-200/25" />
// //               <div className="absolute h-px w-[85%] rotate-45 bg-gradient-to-r from-transparent via-violet-200/30 to-transparent" />
// //               <div className="absolute h-px w-[85%] -rotate-45 bg-gradient-to-r from-transparent via-violet-200/30 to-transparent" />
// //               <div className="absolute h-[85%] w-px bg-gradient-to-b from-transparent via-white/15 to-transparent" />
// //               <div className="absolute h-px w-[85%] bg-gradient-to-r from-transparent via-white/15 to-transparent" />
// //             </>
// //           )}

// //           {/* Editorial composition */}
// //           {visual.style === "editorial" && (
// //             <>
// //               <div className="absolute inset-[10%] rounded-[2rem] border border-white/10" />
// //               <div className="absolute inset-[17%] rounded-[1.5rem] border border-violet-200/20" />
// //               <div className="absolute start-[23%] top-[27%] h-[46%] w-[22%] -rotate-6 rounded-s-lg border border-violet-200/20 bg-violet-300/[0.05]" />
// //               <div className="absolute end-[23%] top-[27%] h-[46%] w-[22%] rotate-6 rounded-e-lg border border-violet-200/20 bg-white/[0.04]" />
// //             </>
// //           )}

// //           {/* Security composition */}
// //           {visual.style === "security" && (
// //             <>
// //               <div className="absolute inset-[12%] rotate-45 rounded-[2rem] border border-violet-200/20" />
// //               <div className="absolute inset-[22%] rotate-45 rounded-[1.5rem] border border-dashed border-white/15" />
// //               <div className="absolute inset-[8%] rounded-full border border-white/10" />
// //               <div className="absolute inset-[30%] rounded-full border border-violet-200/15" />
// //             </>
// //           )}

// //           {/* Distribution composition */}
// //           {visual.style === "distribution" && (
// //             <>
// //               <div className="absolute inset-[8%] rounded-full border border-white/10" />
// //               <div className="absolute inset-[18%] rounded-full border border-dashed border-violet-200/25" />
// //               <div className="absolute inset-[29%] rounded-full border border-white/10" />
// //               <div className="absolute inset-[8%] rounded-full border-b border-[#C7A5FF]/50 motion-safe:animate-[spin_65s_linear_infinite_reverse] motion-reduce:animate-none" />
// //               <div className="absolute h-px w-[80%] bg-gradient-to-r from-transparent via-violet-200/25 to-transparent" />
// //             </>
// //           )}

// //           {/* Communication composition */}
// //           {visual.style === "communication" && (
// //             <>
// //               <div className="absolute inset-[10%] rounded-[3rem] border border-white/10" />
// //               <div className="absolute inset-[20%] rounded-[2.5rem] border border-dashed border-violet-200/20" />
// //               <div className="absolute start-[16%] top-[30%] h-[28%] w-[32%] rounded-2xl border border-violet-200/20 bg-violet-300/[0.04]" />
// //               <div className="absolute end-[16%] bottom-[30%] h-[28%] w-[32%] rounded-2xl border border-white/15 bg-white/[0.035]" />
// //             </>
// //           )}

// //           {/* Central identity */}
// //           <div
// //             className={`group relative z-10 flex h-28 w-28 flex-col items-center justify-center border border-[#C7A5FF]/30 bg-[#2A2139]/95 shadow-[0_0_65px_rgba(154,99,238,0.18)] backdrop-blur-xl transition-transform duration-700 hover:scale-[1.04] motion-reduce:transform-none sm:h-36 sm:w-36 ${visualStyles[visual.style]}`}
// //           >
// //             <div
// //               className={`absolute inset-2 border border-white/10 ${visualStyles[visual.style]}`}
// //             />

// //             <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#9A63EE]/20 text-[#D8C2FF] transition-transform duration-500 group-hover:rotate-6 sm:h-12 sm:w-12">
// //               <CenterIcon
// //                 size={27}
// //                 weight="light"
// //                 className="sm:hidden"
// //               />

// //               <CenterIcon
// //                 size={32}
// //                 weight="light"
// //                 className="hidden sm:block"
// //               />
// //             </div>

// //             <span className="mt-2.5 text-xs font-semibold tracking-wide text-white sm:mt-3">
// //               AlAinI
// //             </span>

// //             <span className="mt-1 max-w-[90%] text-center text-[8px] text-white/50 sm:text-[9px]">
// //               {translations.platformName}
// //             </span>
// //           </div>

// //           {/* Floating information nodes */}
// //           {visual.nodes.map(({ icon: Icon, position, mobile }, index) => (
// //             <div
// //               key={`${variant}-${index}`}
// //               dir={isArabic ? "rtl" : "ltr"}
// //               className={`ambient-float absolute ${position} flex-row items-center gap-2 rounded-xl border border-white/15 bg-[#252033]/95 px-2.5 py-2 shadow-xl backdrop-blur-xl transition-all duration-500 hover:scale-105 hover:border-[#C7A5FF]/40 sm:px-3 sm:py-2.5 ${
// //                 mobile ? "flex" : "hidden sm:flex"
// //               }`}
// //               style={{
// //                 animationDelay: `${index * 450}ms`,
// //                 animationDuration: `${8 + index * 1.2}s`,
// //               }}
// //             >
// //               <Icon
// //                 size={16}
// //                 weight="light"
// //                 className="shrink-0 text-[#C7A5FF]"
// //               />

// //               <span
// //                 className={`whitespace-nowrap text-[9px] font-medium text-white/80 sm:text-[10px] ${
// //                   isArabic ? "text-right" : "text-left"
// //                 }`}
// //               >
// //                 {visualCopy.nodes[index]}
// //               </span>
// //             </div>
// //           ))}

// //           {/* Ambient particles */}
// //           <div className="absolute end-[18%] top-[7%] h-2 w-2 rounded-full bg-[#C7A5FF] shadow-[0_0_18px_#C7A5FF] motion-safe:animate-pulse motion-reduce:animate-none" />

// //           <div className="absolute bottom-[23%] start-[3%] h-1.5 w-1.5 rounded-full bg-white/70 motion-safe:animate-pulse motion-reduce:animate-none" />

// //           <div className="absolute bottom-[8%] end-[38%] h-1.5 w-1.5 rounded-full bg-[#9A63EE] shadow-[0_0_12px_#9A63EE] motion-safe:animate-pulse motion-reduce:animate-none" />

// //           {/* Visual label */}
// //           <div
// //             dir={isArabic ? "rtl" : "ltr"}
// //             className={`absolute bottom-[-1%] start-1/2 max-w-[95%] -translate-x-1/2 rounded-full border border-white/10 bg-white/[0.045] px-3 py-2 text-center text-[8px] font-semibold text-white/50 backdrop-blur sm:px-4 sm:text-[9px] ${
// //               isArabic
// //                 ? "whitespace-normal leading-5"
// //                 : "whitespace-nowrap tracking-[0.12em] sm:tracking-[0.16em]"
// //             }`}
// //           >
// //             {isArabic
// //               ? `${visualCopy.label} · ALAINI`
// //               : `ALAINI · ${visualCopy.label}`}
// //           </div>
// //         </div>
// //       </div>

// //       {/* Optional bottom statement */}
// //       {footer && (
// //         <div className="border-t border-white/10 bg-white/[0.025]">
// //           <div
// //             dir={isArabic ? "rtl" : "ltr"}
// //             className="container-shell flex flex-col gap-2 py-5 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
// //           >
// //             <p className="text-xs font-semibold text-white/85">
// //               {footer.statement}
// //             </p>

// //             <p className="text-xs leading-5 text-white/50">
// //               {footer.detail}
// //             </p>
// //           </div>
// //         </div>
// //       )}

// //       {/* Bottom highlight */}
// //       <div className="relative h-px bg-gradient-to-r from-transparent via-violet-300/40 to-transparent" />
// //     </section>
// //   );
// // }

// // // function renderHighlightedTitle(
// // //   title: ReactNode,
// // //   highlightWord?: string
// // // ): ReactNode {
// // //   if (typeof title !== "string" || !highlightWord) {
// // //     return title;
// // //   }

// // //   const index = title.indexOf(highlightWord);

// // //   if (index === -1) {
// // //     return title;
// // //   }

// // //   return (
// // //     <>
// // //       {title.slice(0, index)}
// // //       <span className="hero-title-highlight">
// // //         {highlightWord}
// // //       </span>
// // //       {title.slice(index + highlightWord.length)}
// // //     </>
// // //   );
// // // }


// "use client";

// import type { ReactNode, ComponentType } from "react";
// import {
//   BookOpenIcon,
//   BooksIcon,
//   BuildingsIcon,
//   GlobeIcon,
//   DatabaseIcon,
//   StackIcon,
//   CpuIcon,
//   FingerprintIcon,
//   ShieldCheckIcon,
//   FileTextIcon,
//   HandshakeIcon,
//   BrainIcon,
//   NetworkIcon,
//   UsersThreeIcon,
//   CertificateIcon,
//   ArrowsLeftRightIcon,
//   SealCheckIcon,
//   ChatsCircleIcon,
//   TranslateIcon,
//   FilePdfIcon,
//   CheckCircleIcon,
//   SparkleIcon,
// } from "@phosphor-icons/react";
// import renderHighlightedTitle from "./ui/HighLightedText";

// type Locale = "en" | "ar";

// type HeroVariant =
//   | "platform"
//   | "about"
//   | "solutions"
//   | "publishers"
//   | "rights"
//   | "licensing"
//   | "contact";

// type HeroIcon = ComponentType<{
//   size?: number;
//   weight?: "thin" | "light" | "regular" | "bold" | "fill";
//   className?: string;
// }>;

// type HeroNode = {
//   icon: HeroIcon;
//   en: string;
//   ar: string;
//   position: string;
//   mobile?: boolean;
// };

// type HeroFooter = {
//   statement: string;
//   detail: string;
// };

// type HeroContent = {
//   center: HeroIcon;
//   centerEn: string;
//   centerAr: string;
//   labelEn: string;
//   labelAr: string;
//   nodes: HeroNode[];
//   visual: "books" | "heritage" | "training" | "publishing" | "rights" | "licensing" | "contact";
// };

// const heroVisuals: Record<HeroVariant, HeroContent> = {
//   platform: {
//     center: BrainIcon,
//     centerEn: "AI Training",
//     centerAr: "تدريب الذكاء الاصطناعي",
//     labelEn: "LICENSED KNOWLEDGE FOR AI",
//     labelAr: "معرفة مرخصة للذكاء الاصطناعي",
//     visual: "books",
//     nodes: [
//       { icon: BookOpenIcon, en: "Arabic books", ar: "كتب عربية", position: "start-[0%] top-[22%]", mobile: true },
//       { icon: GlobeIcon, en: "Multiple languages", ar: "لغات متعددة", position: "end-[0%] top-[22%]", mobile: true },
//       { icon: DatabaseIcon, en: "Licensed content", ar: "محتوى مرخص", position: "start-[2%] bottom-[22%]", mobile: true },
//       { icon: StackIcon, en: "Book collections", ar: "مجموعات الكتب", position: "end-[2%] bottom-[22%]", mobile: true },
//       { icon: FileTextIcon, en: "Digital content", ar: "محتوى رقمي", position: "start-[38%] top-[1%]" },
//       { icon: CpuIcon, en: "AI models", ar: "نماذج الذكاء الاصطناعي", position: "start-[38%] bottom-[1%]" },
//     ],
//   },

//   about: {
//     center: BuildingsIcon,
//     centerEn: "AlAinI",
//     centerAr: "العيني",
//     labelEn: "KNOWLEDGE · HERITAGE · INNOVATION",
//     labelAr: "المعرفة · الإرث · الابتكار",
//     visual: "heritage",
//     nodes: [
//       { icon: BooksIcon, en: "Arabic heritage", ar: "التراث العربي", position: "start-[0%] top-[22%]", mobile: true },
//       { icon: GlobeIcon, en: "Global knowledge", ar: "المعرفة العالمية", position: "end-[0%] top-[22%]", mobile: true },
//       { icon: UsersThreeIcon, en: "Research community", ar: "المجتمع البحثي", position: "start-[0%] bottom-[22%]", mobile: true },
//       { icon: CertificateIcon, en: "Trusted expertise", ar: "خبرات موثوقة", position: "end-[0%] bottom-[22%]", mobile: true },
//       { icon: BookOpenIcon, en: "Published knowledge", ar: "المعرفة المنشورة", position: "start-[38%] top-[1%]" },
//       { icon: HandshakeIcon, en: "Partnerships", ar: "الشراكات", position: "start-[38%] bottom-[1%]" },
//     ],
//   },

//   solutions: {
//     center: BrainIcon,
//     centerEn: "AI Models",
//     centerAr: "نماذج الذكاء الاصطناعي",
//     labelEn: "FROM LICENSED BOOKS TO AI TRAINING",
//     labelAr: "من الكتب المرخصة إلى تدريب الذكاء الاصطناعي",
//     visual: "training",
//     nodes: [
//       { icon: BooksIcon, en: "Licensed books", ar: "الكتب المرخصة", position: "start-[0%] top-[22%]", mobile: true },
//       { icon: TranslateIcon, en: "Arabic content", ar: "المحتوى العربي", position: "end-[0%] top-[22%]", mobile: true },
//       { icon: FileTextIcon, en: "Digital publications", ar: "المنشورات الرقمية", position: "start-[0%] bottom-[22%]", mobile: true },
//       { icon: DatabaseIcon, en: "Training data", ar: "بيانات التدريب", position: "end-[0%] bottom-[22%]", mobile: true },
//       { icon: StackIcon, en: "Content collections", ar: "مجموعات المحتوى", position: "start-[38%] top-[1%]" },
//       { icon: CpuIcon, en: "Model learning", ar: "تعلّم النماذج", position: "start-[38%] bottom-[1%]" },
//     ],
//   },

//   publishers: {
//     center: BooksIcon,
//     centerEn: "Publishers",
//     centerAr: "الناشرون",
//     labelEn: "PUBLISHING PARTNERSHIPS",
//     labelAr: "شراكات النشر",
//     visual: "publishing",
//     nodes: [
//       { icon: BookOpenIcon, en: "Published books", ar: "الكتب المنشورة", position: "start-[0%] top-[22%]", mobile: true },
//       { icon: BuildingsIcon, en: "Publishing houses", ar: "دور النشر", position: "end-[0%] top-[22%]", mobile: true },
//       { icon: FileTextIcon, en: "Digital editions", ar: "الإصدارات الرقمية", position: "start-[0%] bottom-[22%]", mobile: true },
//       { icon: HandshakeIcon, en: "Partnerships", ar: "الشراكات", position: "end-[0%] bottom-[22%]", mobile: true },
//       { icon: GlobeIcon, en: "Global reach", ar: "الانتشار العالمي", position: "start-[38%] top-[1%]" },
//       { icon: DatabaseIcon, en: "Licensed collections", ar: "المجموعات المرخصة", position: "start-[38%] bottom-[1%]" },
//     ],
//   },

//   rights: {
//     center: ShieldCheckIcon,
//     centerEn: "Content Rights",
//     centerAr: "حقوق المحتوى",
//     labelEn: "OWNERSHIP · PERMISSION · TRUST",
//     labelAr: "الملكية · الإذن · الثقة",
//     visual: "rights",
//     nodes: [
//       { icon: FingerprintIcon, en: "Ownership", ar: "الملكية", position: "start-[0%] top-[22%]", mobile: true },
//       { icon: CertificateIcon, en: "Verification", ar: "التحقق", position: "end-[0%] top-[22%]", mobile: true },
//       { icon: FileTextIcon, en: "Agreements", ar: "الاتفاقيات", position: "start-[0%] bottom-[22%]", mobile: true },
//       { icon: SealCheckIcon, en: "Permission", ar: "التصريح", position: "end-[0%] bottom-[22%]", mobile: true },
//       { icon: DatabaseIcon, en: "Content records", ar: "سجلات المحتوى", position: "start-[38%] top-[1%]" },
//       { icon: BookOpenIcon, en: "Protected works", ar: "المصنفات المحمية", position: "start-[38%] bottom-[1%]" },
//     ],
//   },

//   licensing: {
//     center: ArrowsLeftRightIcon,
//     centerEn: "Licensing",
//     centerAr: "الترخيص",
//     labelEn: "LICENSED CONTENT FOR AI TRAINING",
//     labelAr: "محتوى مرخص لتدريب الذكاء الاصطناعي",
//     visual: "licensing",
//     nodes: [
//       { icon: FileTextIcon, en: "License agreement", ar: "اتفاقية الترخيص", position: "start-[0%] top-[22%]", mobile: true },
//       { icon: ShieldCheckIcon, en: "Usage rights", ar: "حقوق الاستخدام", position: "end-[0%] top-[22%]", mobile: true },
//       { icon: BooksIcon, en: "Book collections", ar: "مجموعات الكتب", position: "start-[0%] bottom-[22%]", mobile: true },
//       { icon: HandshakeIcon, en: "Agreed terms", ar: "الشروط المتفق عليها", position: "end-[0%] bottom-[22%]", mobile: true },
//       { icon: DatabaseIcon, en: "Licensed content", ar: "المحتوى المرخص", position: "start-[38%] top-[1%]" },
//       { icon: CpuIcon, en: "AI training", ar: "تدريب الذكاء الاصطناعي", position: "start-[38%] bottom-[1%]" },
//     ],
//   },

//   contact: {
//     center: ChatsCircleIcon,
//     centerEn: "Let's Connect",
//     centerAr: "لنتواصل",
//     labelEn: "KNOWLEDGE PARTNERSHIPS",
//     labelAr: "شراكات المعرفة",
//     visual: "contact",
//     nodes: [
//       { icon: UsersThreeIcon, en: "AI developers", ar: "مطورو الذكاء الاصطناعي", position: "start-[0%] top-[22%]", mobile: true },
//       { icon: BuildingsIcon, en: "Publishers", ar: "الناشرون", position: "end-[0%] top-[22%]", mobile: true },
//       { icon: BookOpenIcon, en: "Content owners", ar: "مالكو المحتوى", position: "start-[0%] bottom-[22%]", mobile: true },
//       { icon: GlobeIcon, en: "Organisations", ar: "المؤسسات", position: "end-[0%] bottom-[22%]", mobile: true },
//       { icon: HandshakeIcon, en: "Partnerships", ar: "الشراكات", position: "start-[38%] top-[1%]" },
//       { icon: FileTextIcon, en: "Licensing enquiries", ar: "استفسارات الترخيص", position: "start-[38%] bottom-[1%]" },
//     ],
//   },
// };

// const visualShapes: Record<HeroContent["visual"], string> = {
//   books: "rounded-full",
//   heritage: "rounded-[2.5rem]",
//   training: "rounded-[2rem]",
//   publishing: "rounded-[1.5rem]",
//   rights: "rounded-[2.5rem]",
//   licensing: "rounded-full",
//   contact: "rounded-[2.5rem]",
// };

// function HeroArtwork({
//   variant,
//   locale,
// }: {
//   variant: HeroVariant;
//   locale: Locale;
// }) {
//   const content = heroVisuals[variant];
//   const CenterIcon = content.center;
//   const isArabic = locale === "ar";
//   const shape = visualShapes[content.visual];

//   return (
//     <div
//       aria-hidden="true"
//       className="relative mx-auto flex aspect-square w-full max-w-[340px] items-center justify-center sm:max-w-[420px] lg:max-w-[500px]"
//     >
//       {/* Background glow */}
//       <div className="absolute inset-[15%] rounded-full bg-violet-500/10 blur-[70px]" />
//       <div className="absolute inset-[5%] rounded-full border border-white/[0.08]" />
//       <div className="absolute inset-[14%] rounded-full border border-dashed border-violet-200/15 motion-safe:animate-[spin_90s_linear_infinite] motion-reduce:animate-none" />
//       <div className="absolute inset-[25%] rounded-full border border-white/[0.08]" />

//       {/* Visual-specific composition */}
//       {content.visual === "books" && (
//         <>
//           <div className="absolute left-[23%] top-[28%] h-[42%] w-[25%] -rotate-12 rounded-l-xl border border-violet-200/30 bg-gradient-to-br from-violet-300/20 to-violet-950/40 shadow-2xl" />
//           <div className="absolute right-[23%] top-[28%] h-[42%] w-[25%] rotate-12 rounded-r-xl border border-white/20 bg-gradient-to-bl from-white/10 to-violet-950/50 shadow-2xl" />
//           <div className="absolute left-1/2 top-[28%] h-[42%] w-px -translate-x-1/2 bg-white/20" />
//           <div className="absolute inset-[19%] rounded-full border border-violet-300/10" />
//         </>
//       )}

//       {content.visual === "heritage" && (
//         <>
//           <div className="absolute inset-[13%] rounded-[2.5rem] border border-violet-200/15" />
//           <div className="absolute inset-[22%] rounded-[2rem] border border-dashed border-white/15" />
//           <div className="absolute left-[25%] top-[27%] h-[46%] w-[22%] -rotate-6 rounded-lg border border-violet-200/20 bg-violet-300/[0.06]" />
//           <div className="absolute right-[25%] top-[27%] h-[46%] w-[22%] rotate-6 rounded-lg border border-white/15 bg-white/[0.04]" />
//           <div className="absolute left-1/2 top-[24%] h-[52%] w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-violet-200/30 to-transparent" />
//         </>
//       )}

//       {content.visual === "training" && (
//         <>
//           <div className="absolute inset-[12%] rounded-full border border-violet-200/20" />
//           <div className="absolute inset-[22%] rounded-full border border-dashed border-white/15" />
//           <div className="absolute h-px w-[85%] rotate-45 bg-gradient-to-r from-transparent via-violet-200/35 to-transparent" />
//           <div className="absolute h-px w-[85%] -rotate-45 bg-gradient-to-r from-transparent via-violet-200/35 to-transparent" />
//           <div className="absolute h-[85%] w-px bg-gradient-to-b from-transparent via-white/15 to-transparent" />
//           <div className="absolute h-px w-[85%] bg-gradient-to-r from-transparent via-white/15 to-transparent" />
//           <div className="absolute inset-[31%] rounded-full border border-violet-300/20" />
//         </>
//       )}

//       {content.visual === "publishing" && (
//         <>
//           <div className="absolute inset-[11%] rounded-[2rem] border border-white/10" />
//           <div className="absolute inset-[19%] rounded-[1.5rem] border border-violet-200/20" />
//           <div className="absolute left-[26%] top-[29%] h-[42%] w-[21%] -rotate-6 rounded-l-lg border border-violet-200/20 bg-violet-300/[0.07]" />
//           <div className="absolute right-[26%] top-[29%] h-[42%] w-[21%] rotate-6 rounded-r-lg border border-white/15 bg-white/[0.05]" />
//         </>
//       )}

//       {content.visual === "rights" && (
//         <>
//           <div className="absolute inset-[15%] rotate-45 rounded-[2rem] border border-violet-200/20" />
//           <div className="absolute inset-[24%] rotate-45 rounded-[1.5rem] border border-dashed border-white/15" />
//           <div className="absolute inset-[10%] rounded-full border border-white/10" />
//           <div className="absolute inset-[32%] rounded-full border border-violet-200/20" />
//         </>
//       )}

//       {content.visual === "licensing" && (
//         <>
//           <div className="absolute inset-[8%] rounded-full border border-white/10" />
//           <div className="absolute inset-[18%] rounded-full border border-dashed border-violet-200/25" />
//           <div className="absolute inset-[29%] rounded-full border border-white/10" />
//           <div className="absolute inset-[8%] rounded-full border-b border-violet-300/60 motion-safe:animate-[spin_65s_linear_infinite_reverse] motion-reduce:animate-none" />
//           <div className="absolute h-px w-[80%] bg-gradient-to-r from-transparent via-violet-200/30 to-transparent" />
//         </>
//       )}

//       {content.visual === "contact" && (
//         <>
//           <div className="absolute inset-[10%] rounded-[3rem] border border-white/10" />
//           <div className="absolute inset-[20%] rounded-[2.5rem] border border-dashed border-violet-200/20" />
//           <div className="absolute left-[15%] top-[30%] h-[28%] w-[32%] rounded-2xl border border-violet-200/20 bg-violet-300/[0.05]" />
//           <div className="absolute bottom-[30%] right-[15%] h-[28%] w-[32%] rounded-2xl border border-white/15 bg-white/[0.035]" />
//         </>
//       )}

//       {/* Central identity */}
//       <div
//         className={`group relative z-10 flex h-28 w-28 flex-col items-center justify-center border border-violet-200/30 bg-[#292037]/95 shadow-[0_0_80px_rgba(154,99,238,0.2)] backdrop-blur-2xl transition-transform duration-700 hover:scale-105 sm:h-36 sm:w-36 ${shape}`}
//       >
//         <div className={`absolute inset-2 border border-white/10 ${shape}`} />

//         <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-violet-200/20 bg-violet-400/15 text-violet-200 transition-transform duration-500 group-hover:rotate-6">
//           <CenterIcon size={30} weight="light" />
//         </div>

//         <span className="mt-2.5 text-sm font-semibold tracking-wide text-white">
//           {content.centerEn === "AlAinI" ? "AlAinI" : isArabic ? "AlAinI" : "AlAinI"}
//         </span>

//         <span className="mt-1 max-w-[90%] text-center text-[8px] leading-4 text-white/55 sm:text-[9px]">
//           {isArabic ? content.centerAr : content.centerEn}
//         </span>
//       </div>

//       {/* Floating information nodes */}
//       {content.nodes.map((node, index) => {
//         const NodeIcon = node.icon;

//         return (
//           <div
//             key={`${variant}-${index}`}
//             className={`absolute ${node.position} z-20 flex max-w-[48%] items-center gap-2 rounded-xl border border-white/15 bg-[#252033]/95 px-2.5 py-2 shadow-xl backdrop-blur-xl transition-all duration-500 hover:scale-105 hover:border-violet-300/40 sm:px-3 sm:py-2.5 ${
//               node.mobile ? "flex" : "hidden sm:flex"
//             }`}
//             style={{
//               animationDelay: `${index * 350}ms`,
//             }}
//           >
//             <NodeIcon
//               size={16}
//               weight="light"
//               className="shrink-0 text-violet-300"
//             />

//             <span className="whitespace-nowrap text-[8px] font-medium text-white/85 sm:text-[10px]">
//               {isArabic ? node.ar : node.en}
//             </span>
//           </div>
//         );
//       })}

//       {/* Animated particles */}
//       <span className="absolute right-[18%] top-[9%] h-2 w-2 rounded-full bg-violet-300 shadow-[0_0_18px_#C7A5FF] motion-safe:animate-pulse motion-reduce:animate-none" />
//       <span className="absolute bottom-[20%] left-[8%] h-1.5 w-1.5 rounded-full bg-white/70 motion-safe:animate-pulse motion-reduce:animate-none" />
//       <span className="absolute bottom-[9%] right-[38%] h-1.5 w-1.5 rounded-full bg-violet-400 shadow-[0_0_12px_#9A63EE] motion-safe:animate-pulse motion-reduce:animate-none" />

//       {/* Visual label */}
//       <div className="absolute -bottom-[1%] left-1/2 max-w-[95%] -translate-x-1/2 rounded-full border border-white/10 bg-white/[0.045] px-3 py-2 text-center text-[8px] font-semibold tracking-[0.12em] text-white/50 backdrop-blur sm:px-4 sm:text-[9px]">
//         {isArabic ? content.labelAr : content.labelEn}
//       </div>
//     </div>
//   );
// }

// export function ContentHero({
//   eyebrow,
//   title,
//   highlightWord,
//   description,
//   actions,
//   variant = "platform",
//   locale = "en",
//   footer,
// }: {
//   eyebrow: string;
//   title: ReactNode;
//   highlightWord?: string;
//   description: string;
//   actions?: ReactNode;
//   variant?: HeroVariant;
//   locale?: Locale;
//   footer?: HeroFooter;
// }) {
//   const isArabic = locale === "ar";

//   return (
//     <section
//       dir={isArabic ? "rtl" : "ltr"}
//       lang={locale}
//       className="relative isolate overflow-hidden bg-[#171321] text-white"
//     >
//       {/* Background atmosphere */}
//       <div
//         aria-hidden="true"
//         className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_78%_18%,rgba(154,99,238,0.2),transparent_38%),radial-gradient(ellipse_at_8%_88%,rgba(117,66,200,0.15),transparent_34%)]"
//       />

//       {/* Subtle grid */}
//       <div
//         aria-hidden="true"
//         className="pointer-events-none absolute inset-0 -z-10 opacity-[0.045] [background-image:linear-gradient(rgba(255,255,255,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.12)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:linear-gradient(to_bottom,black,transparent_95%)]"
//       />

//       {/* Ambient light */}
//       <div className="pointer-events-none absolute -end-40 -top-48 -z-10 h-[36rem] w-[36rem] rounded-full bg-violet-600/20 blur-[130px]" />
//       <div className="pointer-events-none absolute -bottom-64 start-[12%] -z-10 h-[30rem] w-[30rem] rounded-full bg-violet-500/10 blur-[130px]" />

//       {/* Top border light */}
//       <div className="absolute start-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-violet-300/50 to-transparent" />

//       {/* Main layout */}
//       <div
//         dir="ltr"
//         className="container-shell relative grid min-h-[600px] min-w-0 items-center gap-12 py-16 sm:py-20 lg:min-h-[680px] lg:grid-cols-[1.05fr_0.95fr] lg:gap-8 lg:py-24"
//       >
//         {/* Text content */}
//         <div
//           dir={isArabic ? "rtl" : "ltr"}
//           className={`relative z-10 min-w-0 ${
//             isArabic
//               ? "order-1 text-right lg:order-2"
//               : "order-1 text-left lg:order-1"
//           }`}
//         >
//           {/* Eyebrow */}
//           <div
//             className="hero-enter inline-flex max-w-full items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.045] px-3.5 py-2 backdrop-blur"
//             style={{ animationDelay: "100ms" }}
//           >
//             <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-violet-300 shadow-[0_0_12px_rgba(199,165,255,0.7)]" />

//             <span
//               className={`text-[9px] font-semibold text-white/75 sm:text-[10px] ${
//                 isArabic ? "" : "uppercase tracking-[0.14em] sm:tracking-[0.16em]"
//               }`}
//             >
//               {eyebrow}
//             </span>
//           </div>

//           {/* Heading */}
//           <h1
//             className={`hero-enter mt-7 max-w-3xl text-4xl font-semibold text-white sm:text-5xl lg:text-[4.25rem] ${
//               isArabic
//                 ? "text-right leading-[1.5] tracking-normal"
//                 : "text-left leading-[1.12] tracking-[-0.04em]"
//             }`}
//             style={{ animationDelay: "220ms" }}
//           >
//             {renderHighlightedTitle(title, highlightWord)}
//           </h1>

//           {/* Description */}
//           <p
//             dir={isArabic ? "rtl" : "ltr"}
//             className={`hero-enter mt-6 max-w-2xl border-[var(--color-primary)]/40 bg-gradient-to-b from-white/90 to-white/60 bg-clip-text text-sm leading-7 text-transparent drop-shadow-[0_2px_12px_rgba(0,0,0,0.45)] transition-all duration-300 hover:from-white hover:to-white/75 sm:mt-7 sm:text-base sm:leading-8 ${
//               isArabic
//                 ? "border-r-2 pr-4 text-right"
//                 : "border-l-2 pl-4 text-left tracking-[0.015em]"
//             }`}
//             style={{ animationDelay: "360ms" }}
//           >
//             {description}
//           </p>

//           {/* Actions */}
//           {actions && (
//             <div
//               className="hero-enter mt-8 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap"
//               style={{ animationDelay: "480ms" }}
//             >
//               {actions}
//             </div>
//           )}

//           {/* Explore indicator */}
//           <div
//             className="hero-enter mt-10 inline-flex items-center gap-3 text-xs font-medium text-white/45 sm:mt-12"
//             style={{ animationDelay: "600ms" }}
//           >
//             <span className="h-px w-8 bg-violet-300/70" />
//             <span>
//               {isArabic ? "اكتشف الإمكانات" : "Explore what is possible"}
//             </span>
//           </div>
//         </div>

//         {/* Page-specific artwork */}
//         <div
//           className={`relative mx-auto w-full min-w-0 ${
//             isArabic
//               ? "order-2 lg:order-1"
//               : "order-2 lg:order-2"
//           }`}
//           style={{ animationDelay: "200ms" }}
//         >
//           <HeroArtwork variant={variant} locale={locale} />
//         </div>
//       </div>

//       {/* Optional footer */}
//       {footer && (
//         <div className="border-t border-white/10 bg-white/[0.025]">
//           <div
//             dir={isArabic ? "rtl" : "ltr"}
//             className="container-shell flex flex-col gap-2 py-5 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
//           >
//             <p className="text-xs font-semibold text-white/85">
//               {footer.statement}
//             </p>

//             <p className="text-xs leading-5 text-white/50">
//               {footer.detail}
//             </p>
//           </div>
//         </div>
//       )}

//       {/* Bottom highlight */}
//       <div className="relative h-px bg-gradient-to-r from-transparent via-violet-300/40 to-transparent" />
//     </section>
//   );
// }


"use client";

import type { ReactNode, ComponentType } from "react";

import {
  BookOpenIcon,
  BooksIcon,
  BuildingsIcon,
  GlobeIcon,
  DatabaseIcon,
  CpuIcon,
  FingerprintIcon,
  ShieldCheckIcon,
  FileTextIcon,
  HandshakeIcon,
  BrainIcon,
  NetworkIcon,
  UsersThreeIcon,
  CertificateIcon,
  ArrowsLeftRightIcon,
  SealCheckIcon,
  ChatsCircleIcon,
  ChatCircleDotsIcon,
  CopyrightIcon,
  BookBookmarkIcon,
} from "@phosphor-icons/react";

import renderHighlightedTitle from "./ui/HighLightedText";

type Locale = "en" | "ar";

type HeroVariant =
  | "platform"
  | "about"
  | "solutions"
  | "publishers"
  | "rights"
  | "licensing"
  | "contact";

type HeroIcon = ComponentType<{
  size?: number;
  weight?: "light" | "regular" | "bold";
  className?: string;
}>;

type HeroNode = {
  icon: HeroIcon;
  position: string;
  mobile?: boolean;
};

type HeroVisual = {
  center: HeroIcon;
  style:
    | "platform"
    | "architecture"
    | "training"
    | "editorial"
    | "security"
    | "licensing"
    | "communication";
  nodes: HeroNode[];
};

type HeroFooter = {
  statement: string;
  detail: string;
};

const heroVisuals: Record<HeroVariant, HeroVisual> = {
  platform: {
    center: NetworkIcon,
    style: "platform",
    nodes: [
      { icon: BooksIcon, position: "left-[2%] top-[23%]", mobile: true },
      { icon: GlobeIcon, position: "right-[2%] top-[23%]", mobile: true },
      { icon: DatabaseIcon, position: "left-[8%] bottom-[17%]", mobile: true },
      { icon: CpuIcon, position: "right-[8%] bottom-[17%]", mobile: true },
      { icon: FingerprintIcon, position: "left-[44%] top-[1%]" },
      { icon: ShieldCheckIcon, position: "left-[44%] bottom-[1%]" },
    ],
  },

  about: {
    center: BuildingsIcon,
    style: "architecture",
    nodes: [
      { icon: BooksIcon, position: "left-[1%] top-[20%]", mobile: true },
      { icon: GlobeIcon, position: "right-[1%] top-[20%]", mobile: true },
      { icon: UsersThreeIcon, position: "left-[5%] bottom-[17%]", mobile: true },
      { icon: CertificateIcon, position: "right-[5%] bottom-[17%]", mobile: true },
      { icon: BookOpenIcon, position: "left-[44%] top-[1%]" },
      { icon: HandshakeIcon, position: "left-[44%] bottom-[1%]" },
    ],
  },

  solutions: {
    center: BrainIcon,
    style: "training",
    nodes: [
      { icon: BooksIcon, position: "left-[0%] top-[18%]", mobile: true },
      { icon: FileTextIcon, position: "right-[0%] top-[18%]", mobile: true },
      { icon: DatabaseIcon, position: "left-[4%] bottom-[17%]", mobile: true },
      { icon: CpuIcon, position: "right-[4%] bottom-[17%]", mobile: true },
      { icon: BookBookmarkIcon, position: "left-[44%] top-[0%]" },
      { icon: NetworkIcon, position: "left-[44%] bottom-[0%]" },
    ],
  },

  publishers: {
    center: BooksIcon,
    style: "editorial",
    nodes: [
      { icon: BookOpenIcon, position: "left-[0%] top-[20%]", mobile: true },
      { icon: BuildingsIcon, position: "right-[0%] top-[20%]", mobile: true },
      { icon: FileTextIcon, position: "left-[5%] bottom-[16%]", mobile: true },
      { icon: HandshakeIcon, position: "right-[5%] bottom-[16%]", mobile: true },
      { icon: GlobeIcon, position: "left-[44%] top-[0%]" },
      { icon: StackIconFallback, position: "left-[44%] bottom-[0%]" },
    ],
  },

  rights: {
    center: ShieldCheckIcon,
    style: "security",
    nodes: [
      { icon: FingerprintIcon, position: "left-[0%] top-[20%]", mobile: true },
      { icon: CertificateIcon, position: "right-[0%] top-[20%]", mobile: true },
      { icon: FileTextIcon, position: "left-[5%] bottom-[16%]", mobile: true },
      { icon: SealCheckIcon, position: "right-[5%] bottom-[16%]", mobile: true },
      { icon: CopyrightIcon, position: "left-[44%] top-[0%]" },
      { icon: BookOpenIcon, position: "left-[44%] bottom-[0%]" },
    ],
  },

  licensing: {
    center: ArrowsLeftRightIcon,
    style: "licensing",
    nodes: [
      { icon: FileTextIcon, position: "left-[0%] top-[20%]", mobile: true },
      { icon: GlobeIcon, position: "right-[0%] top-[20%]", mobile: true },
      { icon: BooksIcon, position: "left-[5%] bottom-[16%]", mobile: true },
      { icon: HandshakeIcon, position: "right-[5%] bottom-[16%]", mobile: true },
      { icon: ShieldCheckIcon, position: "left-[44%] top-[0%]" },
      { icon: DatabaseIcon, position: "left-[44%] bottom-[0%]" },
    ],
  },

  contact: {
    center: ChatsCircleIcon,
    style: "communication",
    nodes: [
      { icon: UsersThreeIcon, position: "left-[0%] top-[20%]", mobile: true },
      { icon: GlobeIcon, position: "right-[0%] top-[20%]", mobile: true },
      { icon: ChatCircleDotsIcon, position: "left-[5%] bottom-[16%]", mobile: true },
      { icon: HandshakeIcon, position: "right-[5%] bottom-[16%]", mobile: true },
      { icon: BuildingsIcon, position: "left-[44%] top-[0%]" },
      { icon: BookOpenIcon, position: "left-[44%] bottom-[0%]" },
    ],
  },
};

// Use a simple icon component for the editorial collection.
function StackIconFallback(props: {
  size?: number;
  weight?: "light" | "regular" | "bold";
  className?: string;
}) {
  return <BooksIcon {...props} />;
}

const heroTranslations = {
  en: {
    explore: "Explore what is possible",
    brand: "AlAinI",
    platformName: "Licensed knowledge for AI",
    visuals: {
      platform: {
        label: "CONNECTED KNOWLEDGE INFRASTRUCTURE",
        nodes: ["Book collections", "Global reach", "Content data", "AI models", "Rights", "Trust"],
      },
      about: {
        label: "KNOWLEDGE · HERITAGE · TRUST",
        nodes: ["Publishing heritage", "Global reach", "Community", "Expertise", "Knowledge", "Partnership"],
      },
      solutions: {
        label: "LICENSED BOOKS · AI MODEL TRAINING",
        nodes: ["Books", "Digital content", "Structured data", "AI training", "Publications", "Models"],
      },
      publishers: {
        label: "PUBLISHING PARTNERSHIPS",
        nodes: ["Books", "Publishers", "Content", "Partnerships", "Global reach", "Collections"],
      },
      rights: {
        label: "OWNERSHIP · PERMISSIONS · PROVENANCE",
        nodes: ["Ownership", "Verification", "Documentation", "Permissions", "Rights records", "Content"],
      },
      licensing: {
        label: "AGREED RIGHTS · CONTROLLED LICENSING",
        nodes: ["Agreement", "Authorisation", "Collections", "Delivery", "Rights", "Access"],
      },
      contact: {
        label: "BUILDING KNOWLEDGE PARTNERSHIPS",
        nodes: ["People", "Global network", "Enquiries", "Partnerships", "Organisations", "Knowledge"],
      },
    },
  },

  ar: {
    explore: "اكتشف الإمكانات",
    brand: "AlAinI",
    platformName: "معرفة مرخصة للذكاء الاصطناعي",
    visuals: {
      platform: {
        label: "بنية تحتية مترابطة للمعرفة",
        nodes: ["مجموعات الكتب", "انتشار عالمي", "بيانات المحتوى", "نماذج الذكاء الاصطناعي", "الحقوق", "الثقة"],
      },
      about: {
        label: "المعرفة · الإرث · الثقة",
        nodes: ["إرث النشر", "الانتشار العالمي", "المجتمع", "الخبرة", "المعرفة", "الشراكات"],
      },
      solutions: {
        label: "كتب مرخصة · تدريب نماذج الذكاء الاصطناعي",
        nodes: ["الكتب", "المحتوى الرقمي", "البيانات المنظمة", "تدريب الذكاء الاصطناعي", "المنشورات", "النماذج"],
      },
      publishers: {
        label: "شراكات النشر",
        nodes: ["الكتب", "الناشرون", "المحتوى", "الشراكات", "الانتشار العالمي", "المجموعات"],
      },
      rights: {
        label: "الملكية · الأذونات · مصدر المحتوى",
        nodes: ["الملكية", "التحقق", "التوثيق", "الأذونات", "سجلات الحقوق", "المحتوى"],
      },
      licensing: {
        label: "حقوق متفق عليها · ترخيص منظم",
        nodes: ["الاتفاقية", "التصريح", "المجموعات", "التسليم", "الحقوق", "الوصول"],
      },
      contact: {
        label: "بناء شراكات معرفية",
        nodes: ["الأفراد", "الشبكة العالمية", "الاستفسارات", "الشراكات", "المؤسسات", "المعرفة"],
      },
    },
  },
} satisfies Record<Locale, {
  explore: string;
  brand: string;
  platformName: string;
  visuals: Record<HeroVariant, { label: string; nodes: string[] }>;
}>;

const shapeClasses: Record<HeroVisual["style"], string> = {
  platform: "rounded-full",
  architecture: "rounded-[2.5rem]",
  training: "rounded-[2rem]",
  editorial: "rounded-[1.5rem]",
  security: "rounded-[2.5rem]",
  licensing: "rounded-full",
  communication: "rounded-[2.5rem]",
};

export function ContentHero({
  eyebrow,
  title,
  highlightWord,
  description,
  actions,
  variant = "platform",
  locale = "en",
  footer,
}: {
  eyebrow: string;
  title: ReactNode;
  highlightWord?: string;
  description: string;
  actions?: ReactNode;
  variant?: HeroVariant;
  locale?: Locale;
  footer?: HeroFooter;
}) {
  const visual = heroVisuals[variant];
  const copy = heroTranslations[locale].visuals[variant];
  const translations = heroTranslations[locale];

  const CenterIcon = visual.center;
  const isArabic = locale === "ar";
  const shape = shapeClasses[visual.style];

  return (
    <section
      dir={isArabic ? "rtl" : "ltr"}
      lang={locale}
      className={`alaini-hero alaini-hero--${variant} relative isolate overflow-hidden text-white`}
    >
      {/* Background atmosphere */}
      <div aria-hidden="true" className="alaini-hero__glow" />
      <div aria-hidden="true" className="alaini-hero__grid" />
      <div aria-hidden="true" className="alaini-hero__orb alaini-hero__orb--one" />
      <div aria-hidden="true" className="alaini-hero__orb alaini-hero__orb--two" />

      <div
  className={`container-shell relative z-10 grid min-h-[570px] items-center gap-12 py-16 sm:py-20 lg:min-h-[650px] lg:grid-cols-2 lg:gap-10 lg:py-24 ${
    isArabic ? "lg:[direction:rtl]" : "lg:[direction:ltr]"
  }`}
>

        {/* Text content */}
        <div
          dir={isArabic ? "rtl" : "ltr"}
         className={`relative z-10 min-w-0 ${
  isArabic ? "text-right" : "text-left"
}`}
        >
          <div className="alaini-hero__eyebrow hero-enter">
            <span className="alaini-hero__eyebrow-dot" />
            <span>{eyebrow}</span>
          </div>

          <h1
            className={`hero-enter mt-7 max-w-3xl text-4xl font-semibold text-white sm:text-5xl lg:text-[4.15rem] ${
              isArabic
                ? "leading-[1.5] tracking-normal"
                : "leading-[1.12] tracking-[-0.045em]"
            }`}
            style={{ animationDelay: "120ms" }}
          >
            {renderHighlightedTitle(title, highlightWord)}
          </h1>

          <p
            className={`hero-enter mt-6 max-w-2xl text-sm leading-8 text-white/70 sm:mt-7 sm:text-base sm:leading-8 ${
              isArabic
                ? "border-r-2 border-violet-300/50 pr-4"
                : "border-l-2 border-violet-300/50 pl-4"
            }`}
            style={{ animationDelay: "240ms" }}
          >
            {description}
          </p>

          {actions && (
            <div
              className="hero-enter mt-8 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap"
              style={{ animationDelay: "360ms" }}
            >
              {actions}
            </div>
          )}

          <div
            className="hero-enter mt-10 inline-flex items-center gap-3 text-xs font-medium text-white/45 sm:mt-12"
            style={{ animationDelay: "480ms" }}
          >
            <span className="h-px w-8 bg-violet-300/70" />
            <span>{translations.explore}</span>
          </div>
        </div>

        {/* Page-specific artwork */}
        <div
          aria-hidden="true"
          className="alaini-hero__art relative mx-auto flex aspect-square w-full max-w-[340px] items-center justify-center sm:max-w-[400px] lg:max-w-[460px]"
        >
          {/* Base rings */}
          <div className="alaini-hero__ring alaini-hero__ring--outer" />
          <div className="alaini-hero__ring alaini-hero__ring--middle" />
          <div className="alaini-hero__ring alaini-hero__ring--inner" />

          {/* Architecture: institutional heritage */}
          {visual.style === "architecture" && (
            <div className="alaini-art-architecture">
              <div className="alaini-art-architecture__frame" />
              <div className="alaini-art-architecture__column alaini-art-architecture__column--one" />
              <div className="alaini-art-architecture__column alaini-art-architecture__column--two" />
              <div className="alaini-art-architecture__column alaini-art-architecture__column--three" />
              <div className="alaini-art-architecture__line" />
            </div>
          )}

          {/* Training: books become AI training data */}
          {visual.style === "training" && (
            <div className="alaini-art-training">
              <div className="alaini-art-training__book">
                <BookOpenIcon size={42} weight="light" />
                <span />
                <span />
                <span />
              </div>

              <div className="alaini-art-training__stream">
                <i />
                <i />
                <i />
                <i />
                <i />
              </div>

              <div className="alaini-art-training__data">
                <span />
                <span />
                <span />
                <span />
                <span />
                <span />
                <span />
                <span />
                <span />
              </div>

              <div className="alaini-art-training__beam" />
            </div>
          )}

          {/* Editorial: layered books */}
          {visual.style === "editorial" && (
            <div className="alaini-art-editorial">
              <div className="alaini-art-editorial__book alaini-art-editorial__book--back">
                <span />
                <span />
                <span />
              </div>
              <div className="alaini-art-editorial__book alaini-art-editorial__book--front">
                <BookOpenIcon size={38} weight="light" />
                <span />
                <span />
              </div>
              <div className="alaini-art-editorial__page" />
            </div>
          )}

          {/* Security: rights and provenance */}
          {visual.style === "security" && (
            <div className="alaini-art-security">
              <div className="alaini-art-security__shield">
                <ShieldCheckIcon size={76} weight="thin" />
              </div>
              <div className="alaini-art-security__scan" />
              <div className="alaini-art-security__document">
                <FileTextIcon size={25} weight="light" />
                <span />
                <span />
                <span />
              </div>
              <div className="alaini-art-security__seal">
                <SealCheckIcon size={24} weight="light" />
              </div>
            </div>
          )}

          {/* Licensing: controlled agreement and delivery */}
          {visual.style === "licensing" && (
            <div className="alaini-art-licensing">
              <div className="alaini-art-licensing__document">
                <FileTextIcon size={34} weight="light" />
                <span />
                <span />
                <span />
              </div>
              <div className="alaini-art-licensing__path">
                <i />
                <i />
                <i />
              </div>
              <div className="alaini-art-licensing__approval">
                <ShieldCheckIcon size={38} weight="light" />
              </div>
            </div>
          )}

          {/* Contact: partnership connections */}
          {visual.style === "communication" && (
            <div className="alaini-art-contact">
              <div className="alaini-art-contact__connection alaini-art-contact__connection--one" />
              <div className="alaini-art-contact__connection alaini-art-contact__connection--two" />
              <div className="alaini-art-contact__node alaini-art-contact__node--one">
                <BuildingsIcon size={26} weight="light" />
              </div>
              <div className="alaini-art-contact__node alaini-art-contact__node--two">
                <BooksIcon size={26} weight="light" />
              </div>
              <div className="alaini-art-contact__node alaini-art-contact__node--three">
                <HandshakeIcon size={26} weight="light" />
              </div>
            </div>
          )}

          {/* Central identity */}
          <div className={`alaini-hero__core ${shape}`}>
            <div className={`alaini-hero__core-inner ${shape}`}>
              <div className="alaini-hero__core-icon">
                <CenterIcon size={36} weight="light" />
              </div>
              <span className="mt-3 text-sm font-semibold tracking-wide text-white">
                {translations.brand}
              </span>
              <span className="mt-1 max-w-[125px] text-center text-[9px] leading-4 text-white/50">
                {translations.platformName}
              </span>
            </div>
          </div>

          {/* Floating labels */}
          {visual.nodes.map(({ icon: Icon, position, mobile }, index) => (
            <div
              key={`${variant}-${index}`}
              dir={isArabic ? "rtl" : "ltr"}
              className={`alaini-hero__node absolute ${position} ${
                mobile ? "flex" : "hidden sm:flex"
              }`}
              style={{
                animationDelay: `${index * 350}ms`,
                animationDuration: `${7 + index}s`,
              }}
            >
              <Icon size={17} weight="light" className="shrink-0 text-violet-200" />
              <span>{copy.nodes[index]}</span>
            </div>
          ))}

          {/* Small light particles */}
          <span className="alaini-hero__particle alaini-hero__particle--one" />
          <span className="alaini-hero__particle alaini-hero__particle--two" />
          <span className="alaini-hero__particle alaini-hero__particle--three" />

          {/* Visual caption */}
          <div className="alaini-hero__caption">
            {isArabic
              ? `${copy.label} · ALAINI`
              : `ALAINI · ${copy.label}`}
          </div>
        </div>
      </div>

      {/* Optional footer */}
      {footer && (
        <div className="border-t border-white/10 bg-white/[0.025]">
          <div
            dir={isArabic ? "rtl" : "ltr"}
            className="container-shell flex flex-col gap-2 py-5 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
          >
            <p className="text-xs font-semibold text-white/85">
              {footer.statement}
            </p>
            <p className="text-xs leading-5 text-white/50">
              {footer.detail}
            </p>
          </div>
        </div>
      )}

      <div className="relative h-px bg-gradient-to-r from-transparent via-violet-300/40 to-transparent" />
    </section>
  );
}
