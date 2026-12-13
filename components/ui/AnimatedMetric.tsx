
"use client";

import { useEffect, useRef, useState } from "react";

export function AnimatedMetric({
  value,
  locale = "en",
}: {
  value: string;
  locale?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [count, setCount] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);

  const match = value.trim().match(/^([\d,.]+)\s*([KMBkmb]?)\s*(.*)$/);

  const numericPart = match?.[1]?.replace(/,/g, "") ?? "0";
  const suffix = match?.[2]?.toUpperCase() ?? "";
  const trailingText = match?.[3] ?? "";

  const multiplier =
    suffix === "K" ? 1_000 :
    suffix === "M" ? 1_000_000 :
    suffix === "B" ? 1_000_000_000 : 1;

  const target = (Number(numericPart) || 0) * multiplier;
  const decimals = numericPart.split(".")[1]?.length ?? 0;

  const formatter = new Intl.NumberFormat(locale, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });

  // useEffect(() => {
  //   const element = ref.current;
  //   if (!element) return;

  //   if (
  //     window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
  //     typeof IntersectionObserver === "undefined"
  //   ) {
  //     setCount(target);
  //     return;
  //   }

  //   const observer = new IntersectionObserver(
  //     ([entry]) => {
  //       if (entry.isIntersecting) {
  //         setHasStarted(true);
  //         observer.disconnect();
  //       }
  //     },
  //     { threshold: 0.5 }
  //   );

  //   observer.observe(element);

  //   return () => observer.disconnect();
  // }, [target]);

  // useEffect(() => {
  //   if (!hasStarted) return;

  //   const duration = 2200;
  //   const startTime = performance.now();
  //   let frameId: number;

  //   const animate = (now: number) => {
  //     const progress = Math.min((now - startTime) / duration, 1);
  //     const eased = 1 - Math.pow(1 - progress, 4);

  //     setCount(eased * target);

  //     if (progress < 1) {
  //       frameId = requestAnimationFrame(animate);
  //     } else {
  //       setCount(target);
  //     }
  //   };

  //   frameId = requestAnimationFrame(animate);

  //   return () => cancelAnimationFrame(frameId);
  // }, [hasStarted, target]);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      typeof IntersectionObserver === "undefined"
    ) {
      setCount(target);
      setHasStarted(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!hasStarted) return;

    const duration = 500;
    const startValue = count;
    const difference = target - startValue;
    const startTime = performance.now();

    let frameId: number;

    const animate = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4);

      setCount(startValue + difference * eased);

      if (progress < 1) {
        frameId = requestAnimationFrame(animate);
      } else {
        setCount(target);
      }
    };

    frameId = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(frameId);
  }, [hasStarted, target]);


  return (
    <span
      ref={ref}
      className="inline-block tabular-nums tracking-tight"
      aria-label={`${value.trim()}`}
    >
      {suffix
        ? `${formatter.format(count / multiplier)}${suffix}`
        : formatter.format(count)}
      {trailingText}
    </span>
  );
}
