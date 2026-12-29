"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

/** Lists the parts of a project page and marks the one being read. */
export default function CaseNav({
  sections,
}: {
  sections: { id: string; title: string }[];
}) {
  const [active, setActive] = useState(sections[0].id);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries.find(({ isIntersecting }) => isIntersecting);
        if (entry) setActive(entry.target.id);
      },
      { rootMargin: "-40% 0px -60%" },
    );
    for (const { id } of sections) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, [sections]);

  return (
    <nav
      aria-label="On this page"
      className="sticky top-24 hidden self-start lg:col-span-2 lg:block"
    >
      <ul className="space-y-2 text-lg">
        {sections.map(({ id, title }) => (
          <li key={id}>
            <a
              href={`#${id}`}
              aria-current={id === active ? "true" : undefined}
              className={cn(
                "flex items-center transition-colors duration-300 hover:text-foreground",
                id !== active && "text-muted-foreground",
              )}
            >
              <span
                aria-hidden="true"
                className={cn(
                  "h-px origin-left bg-foreground transition-[width,margin] duration-500 ease-out-expo",
                  id === active ? "mr-3 w-6" : "w-0",
                )}
              />
              {title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
