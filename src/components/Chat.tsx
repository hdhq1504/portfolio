"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";
import { ArrowUp } from "lucide-react";
import { site, type Job } from "@/data/siteData";
import { cn } from "@/lib/utils";

const QUESTION_PAUSE = 450;
const TYPING_TIME = 750;

/** Work told as a chat, sent message by message once it scrolls into view. */
export default function Chat({
  thread,
  canReply,
}: {
  thread: Job["thread"];
  /** Ends the chat with a link to write an email. */
  canReply?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.25 });
  const reducedMotion = useReducedMotion();
  const [sent, setSent] = useState(0);

  const messages = thread.flatMap(({ question, answers }) => [
    { isMine: false, content: question },
    ...answers.map((content) => ({ isMine: true, content })),
  ]);
  const isTyping = isInView && !!messages[sent]?.isMine;
  const isDone = sent >= messages.length;

  useEffect(() => {
    if (!isInView || isDone) return;
    const timer = setTimeout(
      () => setSent(sent + 1),
      reducedMotion ? 0 : isTyping ? TYPING_TIME : QUESTION_PAUSE,
    );
    return () => clearTimeout(timer);
  }, [isInView, isDone, isTyping, reducedMotion, sent]);

  return (
    <div
      ref={ref}
      className="rounded-[2rem] border border-foreground p-4 md:rounded-[2.5rem] md:p-8"
    >
      <ol className="flex flex-col gap-2 text-lg leading-snug md:text-xl">
        {messages.map(({ isMine, content }, i) => (
          <li
            key={i}
            className={cn(
              "relative w-fit max-w-[85%] md:max-w-[75%]",
              isMine ? "self-end" : "mt-6 self-start first:mt-0",
            )}
          >
            <div
              className={cn(
                "rounded-3xl px-5 py-3 transition duration-500 ease-out-expo",
                isMine
                  ? "origin-bottom-right rounded-br-md bg-foreground text-background"
                  : "origin-bottom-left rounded-bl-md bg-muted",
                i >= sent && "scale-75 opacity-0",
              )}
            >
              {content}
            </div>
            {isTyping && i === sent && (
              <div
                aria-hidden="true"
                className="absolute right-0 bottom-0 flex gap-1.5 rounded-3xl rounded-br-md bg-foreground px-5 py-4"
              >
                {[0, 1, 2].map((dot) => (
                  <span
                    key={dot}
                    style={{ animationDelay: `${dot * 120}ms` }}
                    className="typing-dot size-2 rounded-full bg-background"
                  />
                ))}
              </div>
            )}
          </li>
        ))}
      </ol>

      {canReply && (
        <a
          href={`mailto:${site.email}`}
          className="group mt-8 flex items-center justify-between rounded-full border border-foreground py-1.5 pr-1.5 pl-5 text-lg md:mt-12"
        >
          Ask me something else
          <span className="grid size-10 place-items-center rounded-full bg-foreground text-background transition-transform duration-500 ease-out-expo group-hover:-rotate-45">
            <ArrowUp className="size-5" />
          </span>
        </a>
      )}
    </div>
  );
}
