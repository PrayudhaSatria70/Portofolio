"use client";

import { motion, useReducedMotion } from "framer-motion";

type ContentCardProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
};

export function ContentCard({ children, className = "", delay = 0 }: ContentCardProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.article
      initial={reduceMotion ? false : { opacity: 0, y: 36, scale: 0.98 }}
      whileInView={
        reduceMotion
          ? undefined
          : { opacity: 1, y: 0, scale: 1 }
      }
      viewport={{ once: false, amount: 0.2, margin: "-40px 0px -40px 0px" }}
      transition={{
        duration: 0.55,
        delay: reduceMotion ? 0 : delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={
        reduceMotion
          ? undefined
          : {
              y: -6,
              scale: 1.015,
              transition: { duration: 0.22 },
            }
      }
      className={`content-card terminal-border group relative overflow-hidden rounded-xl bg-panel/70 p-5 backdrop-blur-sm transition-[border-color,box-shadow,background-color] duration-300 md:p-6 ${className}`}
    >
      <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
        <div className="absolute inset-0 bg-gradient-to-br from-cyan/12 via-transparent to-signal/10" />
        <div className="absolute -top-10 -right-8 h-28 w-28 rounded-full bg-cyan/20 blur-2xl" />
      </div>
      <div className="relative z-10">{children}</div>
    </motion.article>
  );
}
