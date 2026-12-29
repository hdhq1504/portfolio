import Chat from "./Chat";
import SectionHeading from "./SectionHeading";
import { experiences } from "@/data/siteData";

export default function Experience() {
  return (
    <section>
      <SectionHeading>Experience</SectionHeading>

      {experiences.map((job, i) => (
        <article
          key={job.company}
          className="mt-10 grid gap-8 not-first-of-type:mt-20 md:mt-14 md:not-first-of-type:mt-28 lg:grid-cols-12 lg:gap-6"
        >
          <div className="self-start lg:sticky lg:top-24 lg:col-span-5">
            <h3 className="-ml-[0.05em] text-[clamp(2.75rem,5.4vw,6.5rem)] leading-[0.98] font-semibold tracking-tight">
              {job.role}
            </h3>
            <p className="mt-6 max-w-[30ch] text-lg leading-snug md:text-xl">
              {job.company}
            </p>
            <p className="mt-1 text-lg text-muted-foreground md:text-xl">
              {job.duration}
            </p>
          </div>

          <div className="lg:col-span-7">
            <Chat thread={job.thread} canReply={i === experiences.length - 1} />
          </div>
        </article>
      ))}
    </section>
  );
}
