"use client";

import { useRef, type ReactNode } from "react";
import {
  AppWindow,
  CodeXml,
  Hand,
  Puzzle,
  Server,
  Workflow,
} from "lucide-react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { about } from "@/data/siteData";
import { cn } from "@/lib/utils";

const words = about.split(" ");

const symbol = "size-[0.56em]";

// Icons that sit in the text, each in front of the word it stands for.
const icons: Record<string, { symbol: ReactNode; color: string }> = {
  developer: { symbol: <CodeXml className={symbol} />, color: "bg-blue" },
  // The flag of Vietnam.
  Ho: { symbol: <FlagStar />, color: "bg-[#da251d]" },
  problem: { symbol: <Puzzle className={symbol} />, color: "bg-orange" },
  interface: { symbol: <AppWindow className={symbol} />, color: "bg-purple" },
  code: { symbol: <Server className={symbol} />, color: "bg-green" },
  automating: { symbol: <Workflow className={symbol} />, color: "bg-yellow" },
  hand: { symbol: <Hand className={symbol} />, color: "bg-pink" },
};

function FlagStar() {
  return (
    <svg viewBox="-1 -1 2 2" className="size-[0.6em] fill-[#ffff00]">
      <path d="M0-1 .225-.309H.951L.363.118.588.809 0 .382-.588.809-.363.118-.951-.309H-.225Z" />
    </svg>
  );
}

export default function About() {
  const textRef = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: textRef,
    offset: ["start 0.85", "end 0.5"],
  });

  return (
    <section id="about" className="page-x scroll-mt-16 py-28 md:py-44">
      <h2 className="sr-only">About</h2>
      <p
        ref={textRef}
        className="text-3xl leading-[1.2] font-medium tracking-tight md:text-[clamp(2.25rem,5.2vw,6.25rem)]"
      >
        {words.map((word, i) => (
          <Word
            key={i}
            icon={icons[word.replace(/\W/g, "")]}
            progress={scrollYProgress}
            range={[i / words.length, (i + 1) / words.length]}
          >
            {word}
          </Word>
        ))}
      </p>
    </section>
  );
}

function Word({
  children,
  icon,
  progress,
  range,
}: {
  children: string;
  icon?: { symbol: ReactNode; color: string };
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.18, 1]);

  return (
    <>
      <span className="whitespace-nowrap">
        {icon && (
          <Badge
            progress={progress}
            at={range[0]}
            opacity={opacity}
            className={icon.color}
          >
            {icon.symbol}
          </Badge>
        )}
        <motion.span style={{ opacity }} className="read-word">
          {children}
        </motion.span>
      </span>{" "}
    </>
  );
}

/** A pill whose icon springs in when the reading reaches it. */
function Badge({
  children,
  progress,
  at,
  opacity,
  className,
}: {
  children: ReactNode;
  className: string;
  opacity: MotionValue<number>;
  progress: MotionValue<number>;
  at: number;
}) {
  const isReached = useTransform(progress, (value): number =>
    value > at ? 1 : 0,
  );
  const scale = useSpring(isReached, { stiffness: 260, damping: 17 });
  const rotate = useTransform(scale, [0, 1], [-90, 0]);

  return (
    <motion.span
      aria-hidden="true"
      style={{ opacity }}
      className={cn(
        "read-word relative -top-[0.07em] mr-[0.2em] inline-grid h-[0.84em] w-[1.35em] place-items-center rounded-full align-middle text-black",
        className,
      )}
    >
      <motion.span style={{ scale, rotate }} className="read-icon">
        {children}
      </motion.span>
    </motion.span>
  );
}
