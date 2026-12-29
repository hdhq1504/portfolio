import type { CSSProperties } from "react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { education } from "@/data/siteData";

const { degree, toeic, award } = education;

const rows = [
  {
    title: degree.title,
    details: [degree.detail, degree.date],
    result: String(degree.gpa),
    outOf: `/ ${degree.maxGpa.toFixed(1)} GPA`,
    share: degree.gpa / degree.maxGpa,
  },
  {
    title: toeic.title,
    details: [toeic.detail],
    result: String(toeic.score),
    outOf: `/ ${toeic.maxScore}`,
    share: toeic.score / toeic.maxScore,
  },
  {
    title: award.title,
    details: [award.detail, award.date],
    result: award.prize,
  },
];

/** One result per line; the rule under a score thickens as far as it reached. */
export default function Education() {
  return (
    <section>
      <SectionHeading>Education</SectionHeading>

      <ul className="mt-6 md:mt-8">
        {rows.map(({ title, details, result, outOf, share }) => (
          <li key={title}>
            <Reveal>
              <div className="flex flex-col justify-between gap-x-10 gap-y-6 pt-10 pb-6 md:flex-row md:items-end md:pt-16 md:pb-8">
                <div>
                  <h3 className="text-xl leading-tight font-semibold tracking-tight text-balance md:text-2xl">
                    {title}
                  </h3>
                  <div className="mt-2 text-lg leading-snug text-muted-foreground">
                    {details.map((detail) => (
                      <p key={detail}>{detail}</p>
                    ))}
                  </div>
                </div>
                <p className="shrink-0 text-[clamp(2.25rem,5vw,6rem)] leading-[0.8] font-semibold tracking-tight">
                  {result}
                  {outOf && (
                    <span className="ml-2 text-lg font-normal tracking-normal text-muted-foreground">
                      {outOf}
                    </span>
                  )}
                </p>
              </div>
              <div aria-hidden="true" className="flex h-1.5 items-end">
                <div className="h-px w-full bg-foreground" />
                {share && (
                  <div
                    className="score -ml-[100%] h-full w-full shrink-0 bg-foreground"
                    style={{ "--share": share.toFixed(4) } as CSSProperties}
                  />
                )}
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
