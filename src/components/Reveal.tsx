"use client";

import { useRef } from "react";
import { useInView } from "motion/react";

/** Marks itself `data-visible` once scrolled into view; CSS does the rest. */
export default function Reveal({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });

  return (
    <div ref={ref} data-visible={isInView} className={className}>
      {children}
    </div>
  );
}
