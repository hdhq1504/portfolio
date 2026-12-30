"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import {
  motion,
  useInView,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "motion/react";
import SectionHeading from "./SectionHeading";
import SkillIcon, { skillColors } from "./SkillIcon";
import { skillGroups } from "@/data/siteData";
import { cn } from "@/lib/utils";

// Side of the icon, its distance from the pointer, and from the word, in px.
const ICON = 80;
const GAP = 20;
const LIFT = 8;
const FOLLOW = { stiffness: 220, damping: 26, mass: 0.7 };

// Colours too dark for black text.
const darkSkills = ["TypeScript", "CSS3", "PostgreSQL"];

const allSkills = skillGroups.flatMap(({ skills }) => skills);

// Index of the first skill of each group, counted over all skills.
const starts = skillGroups.map((_, g) =>
  skillGroups.slice(0, g).reduce((sum, { skills }) => sum + skills.length, 0),
);

/**
 * Skills as still type with one block that glides from word to word. It runs
 * through the list once on arrival, then goes wherever the pointer is. The
 * skill's icon trails the pointer.
 */
export default function Skills() {
  const [active, setActive] = useState(0);
  const [isShown, setIsShown] = useState(false);
  const x = useSpring(0, FOLLOW);
  const y = useSpring(0, FOLLOW);
  // Leans into the direction of travel.
  const rotate = useTransform(useVelocity(x), [-1800, 1800], [-14, 14]);
  const { scrollY } = useScroll();
  // Set by the first touch or hover, which ends the run through the list.
  const isTaken = useRef(false);
  const listRef = useRef<HTMLDListElement>(null);
  const blockRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(listRef, { once: true, amount: 0.4 });
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (
      !isInView ||
      isTaken.current ||
      reducedMotion ||
      active === allSkills.length - 1
    )
      return;
    const timer = setTimeout(
      () => {
        if (!isTaken.current) setActive(active + 1);
      },
      active ? 230 : 700,
    );
    return () => clearTimeout(timer);
  }, [active, isInView, reducedMotion]);

  useEffect(() => {
    const list = listRef.current;
    const block = blockRef.current;
    const word = list?.querySelector<HTMLElement>(`[data-skill="${active}"]`);
    if (!list || !block || !word) return;

    const place = () => {
      const from = list.getBoundingClientRect();
      const to = word.getBoundingClientRect();
      block.style.transform = `translate(${to.left - from.left}px, ${to.top - from.top}px)`;
      // Real sizes: a scaled-up pixel falls short on displays set to 125%.
      block.style.width = `${to.width}px`;
      block.style.height = `${to.height}px`;
    };
    place();
    const observer = new ResizeObserver(place);
    observer.observe(list);
    return () => observer.disconnect();
  }, [active]);

  const follow = (event: PointerEvent) => {
    const word = (event.target as Element).closest<HTMLElement>("[data-skill]");
    setIsShown(!!word);
    if (!word) return;
    isTaken.current = true;
    setActive(Number(word.dataset.skill));

    // Right of the pointer and on top of the word, kept on screen.
    const left = Math.min(
      event.clientX + GAP,
      document.documentElement.clientWidth - ICON - GAP,
    );
    const top = Math.max(word.getBoundingClientRect().top - ICON - LIFT, GAP);
    if (isShown && !reducedMotion) {
      x.set(left);
      y.set(top);
    } else {
      x.jump(left);
      y.jump(top);
    }
  };

  const hide = (event: PointerEvent) => {
    // A tap leaves at once; its icon stays until the page scrolls.
    if (event.pointerType === "mouse") setIsShown(false);
  };

  useMotionValueEvent(scrollY, "change", () => setIsShown(false));

  return (
    <section>
      <SectionHeading>Skills</SectionHeading>

      <dl
        ref={listRef}
        onPointerDown={follow}
        onPointerMove={follow}
        onPointerLeave={hide}
        className="relative isolate mt-10 cursor-default border-b border-foreground bg-background md:mt-14"
      >
        {skillGroups.map(({ title, skills }, g) => {
          const isCurrent =
            active >= starts[g] && active < starts[g] + skills.length;
          return (
            <div
              key={title}
              className="border-t border-foreground pt-4 pb-2 md:grid md:grid-cols-[22%_1fr] md:py-0"
            >
              <dt
                className={cn(
                  "text-lg transition-colors duration-300 md:self-center md:text-xl",
                  !isCurrent && "text-muted-foreground",
                )}
              >
                {title}
              </dt>
              <dd className="-ml-[0.2em] flex flex-wrap text-[2rem] leading-[1.2] font-semibold tracking-tight md:ml-0 md:border-l md:border-foreground md:text-[clamp(1.75rem,3.9vw,5rem)]">
                {skills.map((skill, i) => {
                  const isActive = starts[g] + i === active;
                  return (
                    <span
                      key={skill}
                      data-skill={starts[g] + i}
                      className={cn(
                        "px-[0.2em] py-[0.08em] transition-[opacity,color] duration-300 md:py-[0.2em]",
                        // Steps back so that the icon reads clearly on top.
                        isShown && !isActive && "opacity-15",
                        isActive &&
                          (!skillColors[skill]
                            ? "text-background"
                            : darkSkills.includes(skill)
                              ? "text-white"
                              : "text-black"),
                      )}
                    >
                      {skill}
                    </span>
                  );
                })}
              </dd>
            </div>
          );
        })}
        <div
          ref={blockRef}
          aria-hidden="true"
          style={{
            background: skillColors[allSkills[active]] ?? "var(--foreground)",
          }}
          className="pointer-events-none absolute top-0 left-0 -z-10 m-0! transition-[transform,width,height,background-color] duration-500 ease-out-expo"
        />
      </dl>

      <motion.div
        aria-hidden="true"
        style={{ x, y, rotate, width: ICON, height: ICON }}
        className="pointer-events-none fixed top-0 left-0 z-30"
      >
        {allSkills.map((skill, i) => (
          <div
            key={skill}
            style={{ color: skillColors[skill] }}
            className={cn(
              "absolute inset-0 origin-bottom-left transition-transform duration-400 ease-out-expo",
              // The delay on the way out bridges the gaps between words.
              i !== active
                ? "scale-0"
                : isShown
                  ? "scale-100"
                  : "scale-0 delay-100",
            )}
          >
            <SkillIcon skill={skill} className="size-full" />
          </div>
        ))}
      </motion.div>
    </section>
  );
}
