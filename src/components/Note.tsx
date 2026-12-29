"use client";

import { motion } from "motion/react";

/**
 * A scribbled remark whose arrow lands on the element it is placed in. Sized in
 * em, so it keeps its place at any headline size.
 */
export default function Note({ children }: { children: string }) {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute bottom-full left-[0.2em] font-normal tracking-normal"
    >
      <svg
        viewBox="0 0 100 92"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="block h-[1.2em] w-[1.3em] overflow-visible stroke-current stroke-[2.75]"
      >
        <motion.path
          d="M97 17C76 2 45 4 45 24c0 17 25 16 22-1C63 1 13 18 21 86"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{
            pathLength: { duration: 0.8, delay: 1, ease: "easeInOut" },
            opacity: { duration: 0.01, delay: 1 },
          }}
        />
        <motion.path
          d="M5 68c6 5 12 11 16 18c4-8 9-14 16-20"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{
            pathLength: { duration: 0.25, delay: 1.8 },
            opacity: { duration: 0.01, delay: 1.8 },
          }}
        />
      </svg>
      <motion.span
        initial={{ clipPath: "inset(-20% 100% -20% 0%)" }}
        animate={{ clipPath: "inset(-20% -5% -20% 0%)" }}
        transition={{ duration: 0.8, delay: 2, ease: "linear" }}
        className="absolute top-[-0.1em] left-[1.4em] -rotate-3 font-(family-name:--font-handwriting) whitespace-nowrap"
      >
        <span className="block text-[max(1.5rem,0.6em)] leading-[0.8]">
          {children}
        </span>
      </motion.span>
    </span>
  );
}
