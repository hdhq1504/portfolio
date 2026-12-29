"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

export interface Detail {
  text: string;
  /** Centre of the detail in percent of the image, and how far to zoom in. */
  x: number;
  y: number;
  zoom: number;
}

// Centres the detail without showing anything past the edge of the image.
const shift = (at: number, zoom: number) =>
  Math.min(0, Math.max(100 - 100 * zoom, 50 - at * zoom));

/** A screen that stays in place and moves to whatever the text is about. */
export default function Closeup({
  src,
  alt,
  details,
}: {
  src: string;
  alt: string;
  details: Detail[];
}) {
  const [active, setActive] = useState(0);
  const listRef = useRef<HTMLOListElement>(null);
  const { x, y, zoom } = details[active];

  useEffect(() => {
    const items = [...(listRef.current?.children ?? [])];
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries.find(({ isIntersecting }) => isIntersecting);
        if (entry) setActive(items.indexOf(entry.target));
      },
      // On phones the image covers the top, so the text is read lower down.
      {
        rootMargin: window.matchMedia("(width >= 64rem)").matches
          ? "-50% 0px"
          : "-65% 0px -35%",
      },
    );
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="lg:grid lg:grid-cols-10 lg:gap-6">
      <div className="sticky top-16 z-10 bg-background py-4 lg:top-[calc(50svh-15vw)] lg:col-span-7 lg:self-start lg:py-0">
        <div className="relative aspect-3/2 overflow-hidden border border-foreground bg-muted">
          <div
            className="absolute inset-0 origin-top-left transition-transform duration-1000 ease-out-expo"
            style={{
              transform: `translate(${shift(x, zoom)}%, ${shift(y, zoom)}%) scale(${zoom})`,
            }}
          >
            <Image src={src} alt={alt} fill sizes="150vw" />
          </div>
        </div>
      </div>

      <ol ref={listRef} className="lg:col-span-3">
        {details.map(({ text }, i) => (
          <li
            key={text}
            className="flex min-h-[38svh] items-center lg:min-h-[70svh]"
          >
            <p
              className={cn(
                "text-xl leading-snug font-medium text-balance transition-colors duration-500 md:text-2xl",
                i !== active && "text-muted-foreground/50",
              )}
            >
              {text}
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
}
