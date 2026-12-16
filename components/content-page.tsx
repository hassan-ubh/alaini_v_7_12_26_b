// // import Link from "next/link";
// // import type { ReactNode } from "react";

// // export function ActionLink({
// //   href,
// //   children,
// //   secondary = false,
// // }: {
// //   href: string;
// //   children: ReactNode;
// //   secondary?: boolean;
// // }) {
// //   return (
// //     <Link href={href} className={secondary ? "button button--secondary" : "button button--primary"}>
// //       {children}
// //     </Link>
// //   );
// // }

// // export function Section({
// //   eyebrow,
// //   title,
// //   children,
// //   tone = "white",
// // }: {
// //   eyebrow?: string;
// //   title: string;
// //   children: ReactNode;
// //   tone?: "white" | "soft" | "dark";
// // }) {
// //   return (
// //     <section className={`content-section content-section--${tone}`}>
// //       <div className="container-shell content-section__inner">
// //         {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
// //         <h2 className="section-title text-balance">{title}</h2>
// //         <div className="content-section__body">{children}</div>
// //       </div>
// //     </section>
// //   );
// // }

// // export function InfoCard({
// //   title,
// //   children,
// //   number,
// // }: {
// //   title: string;
// //   children: ReactNode;
// //   number?: string;
// // }) {
// //   return (
// //     <article className="info-card">
// //       {number ? <span className="info-card__number" aria-hidden="true">{number}</span> : null}
// //       <div>
// //         <h3 className="info-card__title">{title}</h3>
// //         <div className="info-card__description">{children}</div>
// //       </div>
// //     </article>
// //   );
// // }

// // export function PageCTA({
// //   title,
// //   description,
// //   label = "Discuss your project",
// //   href = "/en/contact",
// // }: {
// //   title: string;
// //   description: string;
// //   label?: string;
// //   href?: string;
// // }) {
// //   return (
// //     <section className="page-cta">
// //       <div className="container-shell page-cta__inner">
// //         <div>
// //           <p className="eyebrow page-cta__eyebrow">AlAinI</p>
// //           <h2 className="page-cta__title text-balance">{title}</h2>
// //           <p className="page-cta__description">{description}</p>
// //         </div>
// //         <ActionLink href={href}>{label}</ActionLink>
// //       </div>
// //     </section>
// //   );
// // }

// // import Link from "next/link";
// // import type { ReactNode } from "react";

// // export function ActionLink({
// //   href,
// //   children,
// //   secondary = false,
// // }: {
// //   href: string;
// //   children: ReactNode;
// //   secondary?: boolean;
// // }) {
// //   return (
// //     <Link
// //       href={href}
// //       className={`${secondary ? "button button--secondary" : "button button--primary"} text-sm font-semibold tracking-wide transition-colors focus-visible:outline-2 focus-visible:outline-offset-4`}
// //     >
// //       {children}
// //     </Link>
// //   );
// // }

// // export function Section({
// //   eyebrow,
// //   title,
// //   children,
// //   tone = "white",
// // }: {
// //   eyebrow?: string;
// //   title: string;
// //   children: ReactNode;
// //   tone?: "white" | "soft" | "dark";
// // }) {
// //   return (
// //     <section className={`content-section content-section--${tone}`}>
// //       <div className="container-shell content-section__inner">
// //         {eyebrow ? (
// //           <p className="eyebrow mb-3 text-xs font-semibold tracking-[0.14em]">
// //             {eyebrow}
// //           </p>
// //         ) : null}

// //         <h2 className="text-balance text-3xl font-semibold leading-tight tracking-tight text-[var(--color-heading)] sm:text-4xl">
// //           {title}
// //         </h2>

// //         <div className="content-section__body">{children}</div>
// //       </div>
// //     </section>
// //   );
// // }

// // export function InfoCard({
// //   title,
// //   children,
// //   number,
// // }: {
// //   title: string;
// //   children: ReactNode;
// //   number?: string;
// // }) {
// //   return (
// //     <article className="info-card">
// //       {number ? (
// //         <span
// //           className="info-card__number text-sm font-semibold tabular-nums"
// //           aria-hidden="true"
// //         >
// //           {number}
// //         </span>
// //       ) : null}

// //       <div className="min-w-0">
// //         <h3 className="text-lg font-semibold leading-snug text-[var(--color-heading)] sm:text-xl">
// //           {title}
// //         </h3>

// //         <div className="mt-2 text-sm leading-7 text-[var(--color-text-muted)]">
// //           {children}
// //         </div>
// //       </div>
// //     </article>
// //   );
// // }

// // export function PageCTA({
// //   title,
// //   description,
// //   label = "Discuss your project",
// //   href = "/en/contact",
// // }: {
// //   title: string;
// //   description: string;
// //   label?: string;
// //   href?: string;
// // }) {
// //   return (
// //     <section className="page-cta">
// //       <div className="container-shell page-cta__inner">
// //         <div className="min-w-0">
// //           <p className="eyebrow page-cta__eyebrow mb-3 text-xs font-semibold tracking-[0.14em]">
// //             AlAinI
// //           </p>

// //           <h2 className="text-balance text-3xl font-semibold leading-tight tracking-tight text-[var(--color-heading)] sm:text-4xl">
// //             {title}
// //           </h2>

// //           <p className="mt-4 max-w-2xl text-base leading-8 text-[var(--color-text-muted)]">
// //             {description}
// //           </p>
// //         </div>

// //         <ActionLink href={href}>{label}</ActionLink>
// //       </div>
// //     </section>
// //   );
// // }

// import Link from "next/link";
// import type { ReactNode } from "react";

// export function ActionLink({
//   href,
//   children,
//   secondary = false,
// }: {
//   href: string;
//   children: ReactNode;
//   secondary?: boolean;
// }) {
//   return (
//     <Link
//       href={href}
//       className={[
//         "inline-flex min-h-12 items-center justify-center",
//         "rounded-[var(--radius-button)] px-6 py-3",
//         "text-sm font-semibold tracking-wide",
//         "transition-colors duration-200",
//         "focus-visible:outline-2 focus-visible:outline-offset-4",
//         "focus-visible:outline-[var(--color-focus)]",
//         secondary
//           ? [
//               "border border-[var(--color-border-strong)]",
//               "bg-[var(--color-surface)]",
//               "text-[var(--color-heading)]",
//               "hover:border-[var(--color-primary)]",
//               "hover:bg-[var(--color-primary-soft)]",
//             ].join(" ")
//           : [
//               "border border-[var(--color-primary)]",
//               "bg-[var(--color-primary)]",
//               "text-white",
//               "hover:border-[var(--color-primary-hover)]",
//               "hover:bg-[var(--color-primary-hover)]",
//             ].join(" "),
//       ].join(" ")}
//     >
//       {children}
//     </Link>
//   );
// }

// export function Section({
//   eyebrow,
//   title,
//   children,
//   tone = "white",
// }: {
//   eyebrow?: string;
//   title: string;
//   children: ReactNode;
//   tone?: "white" | "soft" | "dark";
// }) {
//   const toneClasses = {
//     white: "bg-[var(--color-surface)]",
//     soft: "bg-[var(--color-background-soft)]",
//     dark: "bg-[var(--color-plum-deep)]",
//   };

//   const isDark = tone === "dark";

//   return (
//     <section
//       className={[
//         "w-full",
//         toneClasses[tone],
//       ].join(" ")}
//     >
//       <div className="container-shell mx-auto py-16 sm:py-20 lg:py-24">
//         {eyebrow ? (
//           <p
//             className={[
//               "mb-3 text-xs font-semibold uppercase",
//               "tracking-[0.14em]",
//               isDark
//                 ? "text-[var(--color-brand-300)]"
//                 : "text-[var(--color-primary)]",
//             ].join(" ")}
//           >
//             {eyebrow}
//           </p>
//         ) : null}

//         <h2
//           className={[
//             "max-w-4xl text-balance",
//             "font-[var(--font-heading)]",
//             "text-3xl font-semibold leading-[1.2]",
//             "tracking-tight sm:text-4xl lg:text-[2.75rem]",
//             isDark
//               ? "text-white"
//               : "text-[var(--color-heading)]",
//           ].join(" ")}
//         >
//           {title}
//         </h2>

//         <div
//           className={[
//             "mt-6",
//             "space-y-4",
//             isDark
//               ? "[&_p]:text-[var(--color-neutral-300)]"
//               : "[&_p]:text-[var(--color-text-muted)]",
//           ].join(" ")}
//         >
//           {children}
//         </div>
//       </div>
//     </section>
//   );
// }

// export function InfoCard({
//   title,
//   children,
//   number,
// }: {
//   title: string;
//   children: ReactNode;
//   number?: string;
// }) {
//   return (
//     <article
//       className={[
//         "flex h-full min-w-0 flex-col items-start",
//         "rounded-[var(--radius-card)]",
//         "border border-[var(--color-border)]",
//         "bg-[var(--color-surface)]",
//         "p-6 sm:p-7",
//         "shadow-[var(--shadow-soft)]",
//         "transition-all duration-200",
//         "hover:-translate-y-0.5",
//         "hover:shadow-[var(--shadow-card)]",
//       ].join(" ")}
//     >
//       {number ? (
//         <span
//           className={[
//             "mb-5 inline-flex size-10 shrink-0",
//             "items-center justify-center rounded-full",
//             "bg-[var(--color-primary-soft)]",
//             "text-sm font-semibold tabular-nums",
//             "text-[var(--color-primary)]",
//           ].join(" ")}
//           aria-hidden="true"
//         >
//           {number}
//         </span>
//       ) : null}

//       <div className="min-w-0">
//         <h3
//           className={[
//             "font-[var(--font-heading)]",
//             "text-lg font-semibold leading-snug",
//             "text-[var(--color-heading)] sm:text-xl",
//           ].join(" ")}
//         >
//           {title}
//         </h3>

//         <div
//           className={[
//             "mt-3 text-sm leading-7",
//             "text-[var(--color-text-muted)]",
//           ].join(" ")}
//         >
//           {children}
//         </div>
//       </div>
//     </article>
//   );
// }

// export function PageCTA({
//   title,
//   description,
//   label = "Discuss your project",
//   href = "/en/contact",
// }: {
//   title: string;
//   description: string;
//   label?: string;
//   href?: string;
// }) {
//   return (
//     <section
//       className={[
//         "w-full",
//         "bg-[var(--color-plum-deep)]",
//         "text-white",
//       ].join(" ")}
//     >
//       <div
//         className={[
//           "container-shell mx-auto",
//           "flex flex-col items-start justify-between",
//           "gap-8 py-16 sm:py-20",
//           "md:flex-row md:items-center",
//         ].join(" ")}
//       >
//         <div className="min-w-0 max-w-3xl">
//           <p
//             className={[
//               "mb-3 text-xs font-semibold uppercase",
//               "tracking-[0.14em]",
//               "text-[var(--color-brand-300)]",
//             ].join(" ")}
//           >
//             AlAinI
//           </p>

//           <h2
//             className={[
//               "font-[var(--font-heading)]",
//               "text-balance text-3xl font-semibold",
//               "leading-[1.2] tracking-tight text-white",
//               "sm:text-4xl",
//             ].join(" ")}
//           >
//             {title}
//           </h2>

//           <p
//             className={[
//               "mt-4 max-w-2xl text-base leading-8",
//               "text-[var(--color-neutral-300)]",
//             ].join(" ")}
//           >
//             {description}
//           </p>
//         </div>

//         <div className="shrink-0">
//           <ActionLink href={href}>
//             {label}
//           </ActionLink>
//         </div>
//       </div>
//     </section>
//   );
// }

import Link from "next/link";
import type { ReactNode } from "react";

export function ActionLink({
  href,
  children,
  secondary = false,
}: {
  href: string;
  children: ReactNode;
  secondary?: boolean;
}) {
  return (
    <Link
      href={href}
      className={[
        "inline-flex min-h-12 items-center justify-center",
        "rounded-[var(--radius-button)] px-6 py-3",
        "text-sm font-semibold leading-5",
        "transition-all duration-300",
        "focus-visible:outline-2 focus-visible:outline-offset-4",
        "focus-visible:outline-[var(--color-focus)]",
        secondary
          ? [
              "border border-white/25",
              "bg-white/[0.04] text-white",
              "hover:border-white/50",
              "hover:bg-white/10",
            ].join(" ")
          : [
              "border border-[var(--color-primary)]",
              "bg-[var(--color-primary)] text-white",
              "hover:border-[var(--color-primary-hover)]",
              "hover:bg-[var(--color-primary-hover)]",
              "hover:shadow-[var(--shadow-purple)]",
            ].join(" "),
      ].join(" ")}
    >
      {children}
    </Link>
  );
}

export function Section({
  eyebrow,
  title,
  description,
  children,
  tone = "white",
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  children: ReactNode;
  tone?: "white" | "soft" | "dark";
}) {
  const tones = {
    white: "bg-white",
    soft: "bg-[var(--color-paper)]",
    dark: "bg-[var(--color-plum-deep)] text-white",
  };

  const isDark = tone === "dark";

  return (
    <section className={["relative w-full", tones[tone]].join(" ")}>
      <div className="container-shell mx-auto py-16 sm:py-20 lg:py-24">

        <div className="max-w-3xl">

          {eyebrow && (
            <p
              className={[
                "eyebrow",
                "mb-4",
                isDark
                  ? "text-[var(--color-brand-300)]"
                  : "text-[var(--color-primary)]",
              ].join(" ")}
            >
              {eyebrow}
            </p>
          )}

          <h2
            className={[
              "max-w-3xl",
              "font-[var(--font-heading)]",
              "text-3xl font-medium leading-[1.2]",
              "tracking-tight text-balance",
              "sm:text-4xl lg:text-[2.75rem]",
              isDark
                ? "text-white"
                : "text-[var(--color-heading)]",
            ].join(" ")}
          >
            {title}
          </h2>

          {description && (
            <p
              className={[
                "mt-5 max-w-2xl",
                "text-base leading-8",
                isDark
                  ? "text-white/70"
                  : "text-[var(--color-text-muted)]",
              ].join(" ")}
            >
              {description}
            </p>
          )}
        </div>

        {children && (
          <div className="mt-10 sm:mt-12">
            {children}
          </div>
        )}

      </div>
    </section>
  );
}

export function InfoCard({
  title,
  children,
  number,
}: {
  title: string;
  children: ReactNode;
  number?: string;
}) {
  return (
    <article
      className={[
        "premium-card group relative flex h-full min-w-0 flex-col",
        "overflow-hidden rounded-[var(--radius-card)]",
        "border border-[var(--color-line)]",
        "bg-white p-6 sm:p-8",
        "shadow-[var(--shadow-soft)]",
        "hover:border-[var(--color-brand-200)]",
        "hover:shadow-[var(--shadow-card)]",
      ].join(" ")}
    >
      <div className="mb-6 flex items-center justify-between gap-4">

        {number && (
          <span
            className={[
              "text-xs font-semibold tabular-nums",
              "tracking-[0.16em]",
              "text-[var(--color-primary)]",
            ].join(" ")}
            aria-hidden="true"
          >
            {number}
          </span>
        )}

        <span
          aria-hidden="true"
          className={[
            "h-px flex-1",
            "bg-[var(--color-line)]",
            "transition-colors duration-300",
            "group-hover:bg-[var(--color-brand-300)]",
          ].join(" ")}
        />
      </div>

      <h3
        className={[
          "font-[var(--font-heading)]",
          "text-xl font-semibold leading-snug",
          "text-[var(--color-heading)]",
          "transition-colors duration-300",
          "group-hover:text-[var(--color-primary-hover)]",
          "sm:text-2xl",
        ].join(" ")}
      >
        {title}
      </h3>

      <div
        className={[
          "mt-4 max-w-xl",
          "text-sm leading-8",
          "text-[var(--color-text-muted)]",
        ].join(" ")}
      >
        {children}
      </div>
    </article>
  );
}

export function PageCTA({
  title,
  description,
  label = "Discuss your project",
  href = "/en/contact",
}: {
  title: string;
  description: string;
  label?: string;
  href?: string;
}) {
  return (
    <section
      className={[
        "relative isolate overflow-hidden",
        "bg-[var(--color-plum-deep)]",
        "text-white",
      ].join(" ")}
    >
      <div className="container-shell relative mx-auto py-16 sm:py-20 lg:py-24">

        <div
          className={[
            "flex flex-col items-start justify-between",
            "gap-8 lg:flex-row lg:items-center",
          ].join(" ")}
        >
          <div className="max-w-3xl">

            <p className="eyebrow text-[var(--color-brand-300)]">
              AlAinI
            </p>

            <h2
              className={[
                "mt-4",
                "font-[var(--font-heading)]",
                "text-3xl font-medium leading-tight",
                "tracking-tight text-balance",
                "sm:text-4xl lg:text-5xl",
              ].join(" ")}
            >
              {title}
            </h2>

            <p className="mt-5 max-w-2xl text-base leading-8 text-white/70">
              {description}
            </p>
          </div>

          <div className="shrink-0">
            <ActionLink href={href}>
              {label}
            </ActionLink>
          </div>

        </div>
      </div>
    </section>
  );
}
