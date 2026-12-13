
// "use client";

// import type { ReactNode } from "react";
// import { DistributionViewProvider } from "./distribution-view-provider";

// export default function CollectionsDistributionProvider({
//   children,
// }: {
//   children: ReactNode;
// }) {
//   return (
//     <DistributionViewProvider>
//       {children}
//     </DistributionViewProvider>
//   );
// }

"use client";

import type { ReactNode } from "react";
import {
  DistributionViewProvider,
  type DistributionView,
} from "./distribution-view-provider";

export default function CollectionsDistributionProvider({
  children,
  defaultView = "count",
}: {
  children: ReactNode;
  defaultView?: DistributionView;
}) {
  return (
    <DistributionViewProvider defaultView={defaultView}>
      {children}
    </DistributionViewProvider>
  );
}
