import Link from "next/link";
import type { ReactNode } from "react";

/** Shared editorial page primitives. Keep visual changes here and in globals.css. */
// export function ContentHero({
//   eyebrow,
//   title,
//   description,
//   actions,
//   variant = "platform",
// }: {
//   eyebrow: string;
//   title: string;
//   description: string;
//   actions?: ReactNode;
//   variant?: "platform" | "about" | "solutions" | "publishers" | "rights" | "licensing" | "contact";
// }) {
//   return (
//     <section className={`site-hero site-hero--${variant}`} data-hero-variant={variant}>
//       <div className="container-shell site-hero__inner">
//         <p className="eyebrow site-hero__eyebrow">{eyebrow}</p>
//         <h1 className="site-hero__title text-balance">{title}</h1>
//         <p className="site-hero__description">{description}</p>
//         {actions ? <div className="site-hero__actions">{actions}</div> : null}
//       </div>
//     </section>
//   );
// }

// export function ContentHero({
//   eyebrow,
//   title,
//   description,
//   actions,
//   variant = "platform",
// }: {
//   eyebrow: string;
//   title: string;
//   description: string;
//   actions?: ReactNode;
//   variant?: "platform" | "about" | "solutions" | "publishers" | "rights" | "licensing" | "contact";
// }) {
//   return (
//     <section
//       className={`site-hero site-hero--${variant}`}
//       data-hero-variant={variant}
//     >
//       <div className="container-shell site-hero__inner">
//         <p className="eyebrow site-hero__eyebrow">{eyebrow}</p>

//         <h1 className="site-hero__title text-balance">
//           {title}
//         </h1>

//         <p className="site-hero__description">
//           {description}
//         </p>

//         {actions ? (
//           <div className="site-hero__actions">
//             {actions}
//           </div>
//         ) : null}
//       </div>
//     </section>
//   );
// }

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
    <Link href={href} className={secondary ? "button button--secondary" : "button button--primary"}>
      {children}
    </Link>
  );
}

export function Section({
  eyebrow,
  title,
  children,
  tone = "white",
}: {
  eyebrow?: string;
  title: string;
  children: ReactNode;
  tone?: "white" | "soft" | "dark";
}) {
  return (
    <section className={`content-section content-section--${tone}`}>
      <div className="container-shell content-section__inner">
        {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
        <h2 className="section-title text-balance">{title}</h2>
        <div className="content-section__body">{children}</div>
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
    <article className="info-card">
      {number ? <span className="info-card__number" aria-hidden="true">{number}</span> : null}
      <div>
        <h3 className="info-card__title">{title}</h3>
        <div className="info-card__description">{children}</div>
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
    <section className="page-cta">
      <div className="container-shell page-cta__inner">
        <div>
          <p className="eyebrow page-cta__eyebrow">AlAinI</p>
          <h2 className="page-cta__title text-balance">{title}</h2>
          <p className="page-cta__description">{description}</p>
        </div>
        <ActionLink href={href}>{label}</ActionLink>
      </div>
    </section>
  );
}
