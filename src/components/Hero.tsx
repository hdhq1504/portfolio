"use client";

import type { PointerEvent, ReactNode } from "react";
import { AppWindow, CodeXml } from "lucide-react";
import {
  motion,
  MotionConfig,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import FloatingIcon from "./FloatingIcon";
import Note from "./Note";
import { site } from "@/data/siteData";

// Phones keep them above and below the text, wider screens all around it.
const icons = [
  {
    skill: "ReactJS",
    depth: 26,
    rotate: -10,
    className:
      "top-[15%] left-[7%] w-[clamp(2.5rem,5.6vw,6.5rem)] md:top-[17%] md:left-[9%]",
  },
  {
    skill: "TypeScript",
    depth: 12,
    rotate: 7,
    className:
      "top-[22%] left-[31%] w-[clamp(1.75rem,3.2vw,3.75rem)] md:top-[47%] md:left-[5%]",
  },
  {
    skill: "PostgreSQL",
    depth: 20,
    rotate: 9,
    className:
      "bottom-[13%] left-[8%] w-[clamp(2.25rem,5vw,5.75rem)] md:bottom-[13%] md:left-[13%]",
  },
  {
    skill: "HTML5",
    depth: 10,
    rotate: -8,
    className:
      "bottom-[5%] left-[32%] w-[clamp(1.75rem,3.2vw,3.75rem)] md:bottom-[7%] md:left-[34%]",
  },
  {
    skill: "CSS3",
    depth: 15,
    rotate: 6,
    className:
      "right-[30%] bottom-[14%] w-[clamp(1.75rem,3.2vw,3.75rem)] md:right-[31%] md:bottom-[9%]",
  },
  {
    skill: "Next.js",
    depth: 22,
    rotate: 9,
    className:
      "top-[14%] right-[8%] w-[clamp(2.25rem,5vw,5.75rem)] md:top-[14%] md:right-[11%]",
  },
  {
    skill: "Laravel",
    depth: 14,
    rotate: -7,
    className:
      "top-[16%] right-[33%] w-[clamp(2rem,3.8vw,4.25rem)] md:top-[44%] md:right-[5%]",
  },
  {
    skill: "Git",
    depth: 28,
    rotate: -9,
    className:
      "right-[7%] bottom-[6%] w-[clamp(2.25rem,5vw,5.75rem)] md:right-[10%] md:bottom-[14%]",
  },
];

const follow = { stiffness: 60, damping: 18 };

export default function Hero() {
  const isStill = useReducedMotion();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, follow);
  const smoothY = useSpring(pointerY, follow);

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    if (isStill || event.pointerType !== "mouse") return;
    pointerX.set((event.clientX / window.innerWidth) * 2 - 1);
    pointerY.set((event.clientY / window.innerHeight) * 2 - 1);
  };

  return (
    <MotionConfig reducedMotion="user">
      <section
        onPointerMove={handlePointerMove}
        className="dotted page-x relative isolate flex min-h-svh flex-col items-center justify-center overflow-clip py-48 text-center md:py-28"
      >
        <Framed>
          <h1 className="text-[7.4vw] leading-[1.16] font-semibold tracking-tight whitespace-nowrap md:text-[clamp(2rem,4.9vw,5.75rem)]">
            I&apos;m{" "}
            <span className="relative inline-block">
              <Tile order={0}>
                <span className="size-full rounded-[0.24em] bg-yellow bg-[url(/portrait.webp)] bg-size-[130%] bg-position-[50%_10%]" />
              </Tile>
              <Note>Yep, that&apos;s me :))</Note>
            </span>{" "}
            Hoang Quan,
            <br />a{" "}
            <Tile order={1}>
              <CodeXml className="size-full" />
            </Tile>{" "}
            developer
            <br />
            who builds{" "}
            <Tile order={2}>
              <AppWindow className="size-full" />
            </Tile>{" "}
            web apps
          </h1>
        </Framed>

        <div className="mt-10 flex gap-2 md:mt-12">
          <a
            href="#work"
            className="rounded-full border border-foreground bg-background px-5 py-3 font-medium transition-colors hover:bg-muted"
          >
            See my work
          </a>
          <a
            href={`mailto:${site.email}`}
            className="rounded-full border border-foreground bg-foreground px-5 py-3 font-medium text-background transition-opacity hover:opacity-80"
          >
            Email me
          </a>
        </div>

        {icons.map((icon) => (
          <FloatingIcon
            key={icon.skill}
            {...icon}
            pointerX={smoothX}
            pointerY={smoothY}
          />
        ))}
      </section>
    </MotionConfig>
  );
}

/** Marks out the headline like a selected frame. */
function Framed({ children }: { children: ReactNode }) {
  return (
    <div className="relative px-3 py-1 md:px-6 md:py-3">
      {children}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, scale: 1.08 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="pointer-events-none absolute inset-0"
      >
        {[
          "top-0 left-0 border-t border-l",
          "top-0 right-0 border-t border-r",
          "bottom-0 left-0 border-b border-l",
          "right-0 bottom-0 border-r border-b",
        ].map((corner) => (
          <span
            key={corner}
            className={`absolute size-4 border-foreground md:size-6 ${corner}`}
          />
        ))}
      </motion.div>
    </div>
  );
}

/** A small picture that sits in the headline like a letter. */
function Tile({ children, order }: { children: ReactNode; order: number }) {
  return (
    <motion.span
      aria-hidden="true"
      initial={{ scale: 0, rotate: -40 }}
      animate={{ scale: 1, rotate: order % 2 ? 6 : -6 }}
      transition={{
        type: "spring",
        stiffness: 240,
        damping: 14,
        delay: order * 0.15,
      }}
      className="relative -top-[0.07em] inline-grid size-[0.88em] align-middle"
    >
      {children}
    </motion.span>
  );
}
