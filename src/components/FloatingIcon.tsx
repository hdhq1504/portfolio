"use client";

import { useSyncExternalStore } from "react";
import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import SkillIcon, { skillColors } from "./SkillIcon";
import { cn } from "@/lib/utils";

const finePointer = "(pointer: fine)";
const subscribe = (onChange: () => void) => {
  const query = window.matchMedia(finePointer);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
};

/** An icon around the headline. It can be pulled away and springs back. */
export default function FloatingIcon({
  skill,
  depth,
  rotate,
  className,
  pointerX,
  pointerY,
}: {
  skill: string;
  /** How far it moves with the pointer and the scroll, in px. */
  depth: number;
  rotate: number;
  className: string;
  /** Pointer position in the hero, from -1 to 1. */
  pointerX: MotionValue<number>;
  pointerY: MotionValue<number>;
}) {
  // Dragging by touch would get in the way of scrolling.
  const canDrag = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(finePointer).matches,
    () => false,
  );
  const { scrollY } = useScroll();
  const x = useTransform(() => pointerX.get() * depth);
  const y = useTransform(
    () => pointerY.get() * depth - (scrollY.get() * depth) / 200,
  );

  return (
    <motion.div
      aria-hidden="true"
      style={{ x, y, color: skillColors[skill] }}
      className={cn("absolute z-10 has-active:z-40", className)}
    >
      <motion.div
        drag={canDrag}
        dragSnapToOrigin
        dragTransition={{ bounceStiffness: 180, bounceDamping: 16 }}
        initial={{ opacity: 0, scale: 0.4, rotate: 0 }}
        animate={{ opacity: 1, scale: 1, rotate }}
        whileHover={{ rotate: 0, scale: 1.1 }}
        transition={{ type: "spring", stiffness: 150, damping: 16 }}
        className={cn(
          "aspect-square w-full",
          canDrag && "cursor-grab active:cursor-grabbing",
        )}
      >
        <SkillIcon skill={skill} className="size-full" />
      </motion.div>
    </motion.div>
  );
}
