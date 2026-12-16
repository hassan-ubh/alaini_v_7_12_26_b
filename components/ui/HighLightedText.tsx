
// import type { ReactNode } from "react";

// export default function renderHighlightedTitle(
//   title: ReactNode,
//   highlightWord?: string
// ): ReactNode {
//   if (typeof title !== "string" || !highlightWord) {
//     return <span className="hero-title-base">{title}</span>;
//   }

//   const index = title.indexOf(highlightWord);

//   if (index === -1) {
//     return <span className="hero-title-base">{title}</span>;
//   }

//   const before = title.slice(0, index);
//   const after = title.slice(index + highlightWord.length);

//   return (
//     <>
//       {before && <span className="hero-title-base">{before}</span>}
//       <span className="hero-title-highlight">{highlightWord}</span>
//       {after && <span className="hero-title-base">{after}</span>}
//     </>
//   );
// }

import type { ReactNode } from "react";

export default function renderHighlightedTitle(
  title: ReactNode,
  highlightWord?: string
): ReactNode {
  if (typeof title !== "string" || !highlightWord) {
    return <span className="hero-title-base">{title}</span>;
  }

  const index = title.indexOf(highlightWord);

  if (index < 0) {
    return <span className="hero-title-base">{title}</span>;
  }

  return (
    <span className="hero-title-base">
      {title.slice(0, index)}
      <span className="hero-title-highlight">{highlightWord}</span>
      {title.slice(index + highlightWord.length)}
    </span>
  );
}
