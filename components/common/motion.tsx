"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

type AnimatedCardProps = {
  children: ReactNode;
  index: number;
};

export function AnimatedCard({
  children,
  index,
}: AnimatedCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{
        once: true,
        amount: 0.2,
      }}
      transition={{
        duration: 0.5,
        delay: index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="
        group flex min-h-56 items-start gap-5
        rounded-2xl border border-slate-200
        bg-white p-5
        shadow-[0_10px_35px_rgba(40,25,80,.05)]
        transition-[transform,border-color,box-shadow]
        duration-300
        hover:-translate-y-1
        hover:border-amber-200
        hover:shadow-[0_18px_45px_rgba(63,37,125,.10)]
        sm:p-6
      "
    >
      {children}
    </motion.article>
  );
}

type MotionRevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
};

export function MotionReveal({
  children,
  className,
  delay = 0,
  duration = 0.55,
}: MotionRevealProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{
        once: true,
        amount: 0.2,
      }}
      transition={{
        duration,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}