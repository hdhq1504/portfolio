"use client";

import {
  useEffect,
  useRef,
  useState,
  ViewTransition,
  type CSSProperties,
  type KeyboardEvent,
  type MouseEvent,
} from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
  wrap,
  type AnimationPlaybackControls,
  type MotionValue,
  type PanInfo,
} from "motion/react";
import { projects, type Project } from "@/data/projectsData";
import { cn } from "@/lib/utils";
import SectionHeading from "./SectionHeading";

const count = projects.length;

// `--record` is the side of a sleeve; everything else scales from it.
const crateStyle = {
  "--record": "min(68vw, 52svh, 32rem)",
  height: "var(--record)",
  perspective: "calc(var(--record) * 3.2)",
} as CSSProperties;

// Survives client navigation, so coming back lands on the record you opened.
let lastActive = 0;

export default function Work() {
  const [active, setActive] = useState(lastActive);
  const reducedMotion = useReducedMotion();

  // Unbounded: 3.0 is the first record again after one full loop.
  const position = useMotionValue(lastActive);
  const spin = useMotionValue(0);

  const stageRef = useRef<HTMLUListElement>(null);
  const targetRef = useRef(lastActive);
  const slideRef = useRef<AnimationPlaybackControls>(null);
  const spinRef = useRef<AnimationPlaybackControls>(null);
  const wasDragged = useRef(false);
  const isInView = useInView(stageRef, { once: true, amount: 0.5 });

  // One push of the turntable that slowly runs down.
  const play = () => {
    if (reducedMotion) return;
    spinRef.current?.stop();
    spinRef.current = animate(spin, spin.get() + 540, {
      duration: 4.5,
      ease: [0.16, 1, 0.3, 1],
    });
  };

  useEffect(() => {
    if (!isInView || reducedMotion) return;
    const controls = animate(spin, 540, {
      duration: 4.5,
      ease: [0.16, 1, 0.3, 1],
    });
    spinRef.current = controls;
    return () => controls.stop();
  }, [isInView, reducedMotion, spin]);

  useEffect(() => {
    lastActive = active;
  }, [active]);

  const goTo = (target: number) => {
    targetRef.current = target;
    setActive(wrap(0, count, target));
    slideRef.current?.stop();
    if (reducedMotion) {
      position.set(target);
      return;
    }
    slideRef.current = animate(position, target, {
      type: "spring",
      stiffness: 110,
      damping: 21,
    });
    play();
  };

  const step = (direction: 1 | -1) => goTo(targetRef.current + direction);

  const select = (index: number) => {
    const distance = wrap(-count / 2, count / 2, index - targetRef.current);
    goTo(targetRef.current + Math.round(distance));
  };

  const recordWidth = () =>
    stageRef.current?.firstElementChild?.clientWidth ?? 1;

  const onPanStart = () => {
    wasDragged.current = true;
    slideRef.current?.stop();
  };

  const onPan = (_: PointerEvent, info: PanInfo) => {
    position.set(position.get() - info.delta.x / recordWidth());
  };

  const onPanEnd = (_: PointerEvent, info: PanInfo) => {
    const flung = position.get() - (info.velocity.x / recordWidth()) * 0.2;
    const current = targetRef.current;
    goTo(Math.min(current + 1, Math.max(current - 1, Math.round(flung))));
  };

  // A drag that ends on a sleeve must not count as a click on it.
  const onClickCapture = (event: MouseEvent) => {
    if (!wasDragged.current) return;
    event.preventDefault();
    event.stopPropagation();
  };

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === "ArrowRight") step(1);
    if (event.key === "ArrowLeft") step(-1);
  };

  const project = projects[active];

  return (
    <section
      id="work"
      className="page-x scroll-mt-16 overflow-x-clip pt-24 md:pt-28"
    >
      <div className="flex items-end justify-between">
        <SectionHeading>Work</SectionHeading>
        <div className="-mr-3 flex">
          <button
            type="button"
            onClick={() => step(-1)}
            aria-label="Previous project"
            className="cursor-pointer p-3 transition-transform duration-300 ease-out-expo hover:-translate-x-1"
          >
            <ArrowLeft className="size-6" strokeWidth={1.5} />
          </button>
          <button
            type="button"
            onClick={() => step(1)}
            aria-label="Next project"
            className="cursor-pointer p-3 transition-transform duration-300 ease-out-expo hover:translate-x-1"
          >
            <ArrowRight className="size-6" strokeWidth={1.5} />
          </button>
        </div>
      </div>

      <motion.ul
        ref={stageRef}
        onPointerDownCapture={() => {
          wasDragged.current = false;
        }}
        onPanStart={onPanStart}
        onPan={onPan}
        onPanEnd={onPanEnd}
        onClickCapture={onClickCapture}
        onKeyDown={onKeyDown}
        style={crateStyle}
        className="relative mt-10 cursor-grab touch-pan-y select-none active:cursor-grabbing md:mt-12"
      >
        {projects.map((item, index) => (
          <Record
            key={item.id}
            project={item}
            index={index}
            isActive={index === active}
            position={position}
            spin={spin}
            onSelect={() => select(index)}
            onPlay={play}
          />
        ))}
      </motion.ul>

      <div
        key={project.id}
        aria-live="polite"
        className="mt-10 grid min-h-52 content-start gap-6 duration-700 animate-in fade-in slide-in-from-bottom-3 md:mt-12 md:min-h-32 md:grid-cols-12"
      >
        <h3 className="sr-only">{project.title}</h3>
        <p className="max-w-[60ch] text-lg leading-relaxed md:col-span-8">
          {project.description}
        </p>
        <p className="text-lg md:col-span-4 md:text-right">
          <Link href={`/projects/${project.id}`} className="link">
            Open project
          </Link>
        </p>
      </div>
    </section>
  );
}

const STOPS = [-1.5, -1, 0, 1, 1.5];

function Record({
  project,
  index,
  isActive,
  position,
  spin,
  onSelect,
  onPlay,
}: {
  project: Project;
  index: number;
  isActive: boolean;
  position: MotionValue<number>;
  spin: MotionValue<number>;
  onSelect: () => void;
  onPlay: () => void;
}) {
  // 0 is front and centre, -1 and 1 are the neighbours, 1.5 is out of sight.
  const offset = useTransform(position, (value) =>
    wrap(-count / 2, count / 2, index - value),
  );
  const x = useTransform(offset, STOPS, [
    "-155%",
    "-124%",
    "-16%",
    "124%",
    "155%",
  ]);
  const rotateY = useTransform(offset, STOPS, [62, 56, 0, -56, -62]);
  const scale = useTransform(offset, STOPS, [0.7, 0.82, 1, 0.82, 0.7]);
  const opacity = useTransform(offset, STOPS, [0, 1, 1, 1, 0]);
  const zIndex = useTransform(offset, (d) => 10 - Math.round(Math.abs(d) * 4));
  const visibility = useTransform(opacity, (o) =>
    o > 0 ? "visible" : "hidden",
  );

  const discX = useTransform(offset, [-0.6, 0, 0.6], ["0%", "58%", "0%"]);
  const discRotate = useTransform(() => position.get() * -240 + spin.get());

  return (
    <motion.li
      style={{
        x,
        rotateY,
        scale,
        opacity,
        zIndex,
        visibility,
      }}
      className="absolute inset-y-0 left-1/2 -ml-[calc(var(--record)/2)] w-(--record)"
    >
      <Link
        href={`/projects/${project.id}`}
        aria-label={project.title}
        style={{ "--project": project.color } as CSSProperties}
        draggable={false}
        onClick={(event) => {
          if (isActive) return;
          event.preventDefault();
          onSelect();
        }}
        onFocus={(event) => {
          if (!isActive && event.currentTarget.matches(":focus-visible"))
            onSelect();
        }}
        onMouseEnter={() => isActive && onPlay()}
        className="group block size-full cursor-[inherit]"
      >
        <motion.div
          aria-hidden="true"
          style={{ x: discX }}
          className="absolute inset-[3%]"
        >
          <div className="vinyl relative size-full rounded-full transition-transform duration-700 ease-out-expo group-hover:translate-x-[5%]">
            <motion.div
              style={{ rotate: discRotate }}
              className="absolute inset-[31%] rounded-full bg-(--project) text-black"
            >
              <Label project={project} />
            </motion.div>
          </div>
        </motion.div>

        <div className="relative size-full">
          <ViewTransition name={`project-${project.id}`} share="morph">
            <div className="absolute inset-0 isolate">
              {/* Black and white trade places along with the theme. */}
              <Image
                src={project.cover}
                alt=""
                fill
                draggable={false}
                loading="eager"
                className="dark:invert"
              />
              {/* Multiplying prints the white parts in the project's colour. */}
              <span className="absolute inset-0 bg-(--project) mix-blend-multiply" />
            </div>
          </ViewTransition>
          <div
            className={cn(
              "absolute inset-x-0 top-0 flex h-1/3 flex-col justify-between border border-b-0 border-transparent px-[5%] pt-[4%]",
              project.coverTone === "black"
                ? "text-(--project) dark:text-black"
                : "text-black dark:text-(--project)",
            )}
          >
            <p className="flex justify-between text-xs md:text-sm">
              <span>{project.category}</span>
              <span>{project.year}</span>
            </p>
            <div className="@container">
              <p
                className="text-center leading-[1.3] font-semibold tracking-tight whitespace-nowrap"
                style={{
                  fontSize: `${Math.min(24, 180 / project.title.length)}cqw`,
                }}
              >
                {project.title}
              </p>
            </div>
          </div>
          <span className="pointer-events-none absolute inset-0 border border-foreground" />
        </div>
      </Link>
    </motion.li>
  );
}

function Label({ project }: { project: Project }) {
  const id = `label-${project.id}`;
  return (
    <svg viewBox="0 0 100 100" className="size-full fill-current">
      <path
        id={id}
        d="M50 50m-36 0a36 36 0 1 1 72 0a36 36 0 1 1-72 0"
        fill="none"
      />
      <text fontSize="10" fontWeight="600">
        <textPath href={`#${id}`} textLength="215" lengthAdjust="spacing">
          {`${project.tags.slice(0, 3).join(", ")}, `}
        </textPath>
      </text>
      <circle cx="50" cy="50" r="4" />
    </svg>
  );
}
