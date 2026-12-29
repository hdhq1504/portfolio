"use client";

import { useState } from "react";
import { site } from "@/data/siteData";

export default function Contact() {
  const [isCopied, setIsCopied] = useState(false);

  const copyEmail = async () => {
    await navigator.clipboard.writeText(site.email);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    <footer
      id="contact"
      className="invert-theme page-x relative z-10 flex min-h-svh flex-col justify-between gap-20 rounded-t-[clamp(2rem,5.5vw,5.5rem)] pt-24 pb-6 md:pt-32"
    >
      <div>
        <h2 className="max-w-[18ch] text-4xl leading-[1.05] font-semibold tracking-tight text-balance md:text-6xl">
          Want to know more? Get in touch with me.
        </h2>
        <button
          type="button"
          onClick={copyEmail}
          className="link mt-8 cursor-pointer py-2 text-lg"
        >
          <span aria-live="polite">
            {isCopied ? "Email copied" : "Copy email"}
          </span>
        </button>
      </div>

      <div>
        <a
          href={`mailto:${site.email}`}
          aria-label={`Email ${site.email}`}
          className="@container block py-3 leading-none"
        >
          <span className="-ml-[0.055em] block text-[7.45cqw] font-semibold tracking-tight whitespace-nowrap">
            {site.email}
          </span>
        </a>
        <div className="mt-10 flex flex-wrap justify-between gap-x-10 gap-y-3 border-t border-foreground pt-5">
          <p>
            © {new Date().getFullYear()} {site.name}
          </p>
          <p>{site.location}</p>
          <a
            href={site.github}
            target="_blank"
            rel="noopener noreferrer"
            className="link"
          >
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}
