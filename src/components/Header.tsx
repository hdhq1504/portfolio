"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useMotionValueEvent, useScroll } from "motion/react";
import { cn } from "@/lib/utils";

const links = [
  { label: "Work", hash: "#work" },
  { label: "About", hash: "#about" },
  { label: "Resume", hash: "#resume" },
  { label: "Contact", hash: "#contact" },
];

export default function Header() {
  const pathname = usePathname();
  const [isHidden, setIsHidden] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => {
    const previous = scrollY.getPrevious() ?? 0;
    setIsHidden(y > 120 && y > previous);
  });

  const toggleTheme = () => {
    const isDark = document.documentElement.classList.toggle("dark");
    localStorage.setItem("portfolio-theme", isDark ? "dark" : "light");
  };

  return (
    <header
      style={{ viewTransitionName: "site-header" }}
      className={cn(
        "page-x fixed inset-x-0 top-0 z-40 flex h-16 items-center justify-between bg-background transition-transform duration-500 ease-out-expo focus-within:translate-y-0",
        isHidden && "-translate-y-full",
      )}
    >
      <Link
        href="/"
        aria-label="Ho Duc Hoang Quan, home"
        className="-ml-2 p-2 text-lg leading-none font-semibold tracking-tight"
      >
        HQ
      </Link>

      <nav aria-label="Main" className="flex items-center gap-1 max-[374px]:gap-0 sm:gap-4">
        {links.map(({ label, hash }) => (
          <Link
            key={hash}
            href={pathname === "/" || hash === "#contact" ? hash : `/${hash}`}
            className="px-2 py-3 text-[0.9375rem] underline-offset-4 hover:underline max-[374px]:px-1.5 max-[374px]:text-sm"
          >
            {label}
          </Link>
        ))}
        <button
          type="button"
          onClick={toggleTheme}
          aria-label="Switch between light and dark"
          className="-mr-3 cursor-pointer p-3"
        >
          <span className="block size-4 rounded-full border border-current bg-linear-to-r from-current from-50% to-transparent to-50% transition-transform duration-500 ease-out-expo dark:rotate-180" />
        </button>
      </nav>
    </header>
  );
}
