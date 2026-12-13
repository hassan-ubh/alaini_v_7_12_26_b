// "use client";

// import { createContext, useContext, useState } from "react";

// export type DistributionView = "count" | "share";

// type DistributionViewContextType = {
//   view: DistributionView;
//   setView: (view: DistributionView) => void;
// };

// const DistributionViewContext =
//   createContext<DistributionViewContextType | null>(null);

// export function DistributionViewProvider({
//   children,
// }: {
//   children: React.ReactNode;
// }) {
//   const [view, setView] = useState<DistributionView>("count");

//   return (
//     <DistributionViewContext.Provider value={{ view, setView }}>
//       {children}
//     </DistributionViewContext.Provider>
//   );
// }

// export function useDistributionView() {
//   const context = useContext(DistributionViewContext);

//   if (!context) {
//     throw new Error(
//       "useDistributionView must be used inside DistributionViewProvider"
//     );
//   }

//   return context;
// }"use client";

import { createContext, useCallback, useContext, useState } from "react";

export type DistributionView = "count" | "share";

type DistributionViewContextType = {
  view: DistributionView;
  setView: (view: DistributionView) => void;
  /** Increments every time the view changes to trigger smooth transitions */
  transitionTick: number;
};

const DistributionViewContext =
  createContext<DistributionViewContextType | null>(null);

export function DistributionViewProvider({
  children,
  defaultView = "count",
}: {
  children: React.ReactNode;
  defaultView?: DistributionView;
}) {
  const [view, setViewState] = useState<DistributionView>(defaultView);
  const [transitionTick, setTransitionTick] = useState(0);

  const setView = useCallback((nextView: DistributionView) => {
    setViewState((prev) => {
      if (prev !== nextView) {
        setTransitionTick((t) => t + 1);
      }
      return nextView;
    });
  }, []);

  return (
    <DistributionViewContext.Provider value={{ view, setView, transitionTick }}>
      {children}
    </DistributionViewContext.Provider>
  );
}

export function useDistributionView() {
  const context = useContext(DistributionViewContext);

  if (!context) {
    throw new Error(
      "useDistributionView must be used inside DistributionViewProvider"
    );
  }

  return context;
}
