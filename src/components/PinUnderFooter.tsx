"use client";

import { useEffect, useRef, type FocusEvent } from "react";
import { motion, useMotionValue, useScroll, useTransform } from "motion/react";

/**
 * Holds the end of a page still while the footer slides up over it, fading it
 * back as it gets covered. Must be the last direct child of `<main>`, which has
 * `display: contents` so that the sticky range includes the footer.
 */
export default function PinUnderFooter({
  children,
}: {
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  const footerTop = useMotionValue(Infinity);
  const viewport = useMotionValue(1);

  const opacity = useTransform(() => {
    const covered = scrollY.get() + viewport.get() - footerTop.get();
    return 1 - 0.9 * Math.min(1, Math.max(0, covered / viewport.get()));
  });

  useEffect(() => {
    const pinned = ref.current;
    const footer = document.querySelector<HTMLElement>("body > footer");
    if (!pinned || !footer) return;

    const measure = () => {
      pinned.style.setProperty("--height", `${pinned.offsetHeight}px`);
      footerTop.set(footer.offsetTop);
      viewport.set(window.innerHeight);
    };
    const observer = new ResizeObserver(measure);
    observer.observe(pinned);
    observer.observe(document.body);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [footerTop, viewport]);

  // Tabbing back from the footer would otherwise focus a link underneath it.
  const uncover = (event: FocusEvent) => {
    const covered = window.scrollY + window.innerHeight - footerTop.get();
    if (covered <= 0 || !event.target.matches(":focus-visible")) return;
    window.scrollBy({ top: -covered, behavior: "instant" });
    event.target.scrollIntoView({ block: "nearest", behavior: "instant" });
  };

  return (
    <motion.div
      ref={ref}
      style={{ opacity }}
      onFocus={uncover}
      className="sticky top-[calc(100svh-var(--height))]"
    >
      {children}
    </motion.div>
  );
}
