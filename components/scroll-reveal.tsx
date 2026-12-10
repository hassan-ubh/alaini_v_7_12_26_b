
"use client";

import { useEffect, useRef } from "react";
import type { ReactNode } from "react";

type ScrollRevealProps = {
  children: ReactNode;
  className?: string;
  variant?: "up" | "left" | "right" | "stagger";
};

export function ScrollReveal({
  children,
  className = "",
  variant = "up",
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;

    if (!element) return;

    // Show content immediately if the browser does not support
    // IntersectionObserver.
    if (typeof IntersectionObserver === "undefined") {
      element.classList.add("is-visible");
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          element.classList.add("is-visible");
          observer.unobserve(element);
        }
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, []);

  const animationClass = {
    up: "reveal",
    left: "reveal-left",
    right: "reveal-right",
    stagger: "stagger",
  }[variant];

  return (
    <div
      ref={ref}
      className={`${animationClass} ${className}`.trim()}
    >
      {children}
    </div>
  );
}
