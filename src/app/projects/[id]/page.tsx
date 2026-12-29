import { ViewTransition, type ReactNode } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import CaseNav from "@/components/CaseNav";
import Closeup from "@/components/Closeup";
import PinUnderFooter from "@/components/PinUnderFooter";
import { getProjectById, projects } from "@/data/projectsData";

type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ id }) => ({ id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getProjectById((await params).id);
  return { title: project?.title, description: project?.description };
}

export default async function ProjectPage({ params }: Props) {
  const project = getProjectById((await params).id);
  if (!project) notFound();

  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  const facts = [
    ["Role", project.role],
    ["Duration", project.duration],
    ["Type", `${project.category}, ${project.year}`],
    ["Built with", project.tags.join(", ")],
  ].filter(([, value]) => value);
  const sections = [
    { id: "overview", title: "Overview" },
    { id: "closer-look", title: "Interface" },
    { id: "features", title: "Key features" },
    { id: "challenges", title: "Challenges" },
    { id: "screens", title: "More screens" },
  ].filter(({ id }) => id !== "challenges" || project.challenges);

  return (
    <PinUnderFooter>
      <article className="pt-16">
        <ViewTransition name={`project-${project.id}`} share="morph">
          <header className="page-x relative isolate flex min-h-[calc(82svh-4rem)] flex-col justify-end gap-8 overflow-hidden py-6 text-black md:py-10">
            <Image
              src={project.gradient}
              alt=""
              fill
              preload
              sizes="100vw"
              className="drift -z-10 object-cover"
            />
            <div aria-hidden="true" className="grain absolute inset-0 -z-10" />

            <h1 className="-ml-[0.05em] text-[clamp(3.25rem,9.4vw,12rem)] leading-[0.95] font-semibold tracking-tight text-balance">
              {project.title}
            </h1>
            <div className="flex flex-wrap gap-2">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-black bg-black px-5 py-3 font-medium text-white transition-opacity hover:opacity-80"
                >
                  Open live site
                </a>
              )}
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-black px-5 py-3 font-medium transition-colors hover:bg-black hover:text-white"
              >
                Source code
              </a>
            </div>
          </header>
        </ViewTransition>

        <div className="page-x pt-6 md:pt-8">
          <dl className="grid grid-cols-2 gap-x-6 gap-y-5 lg:grid-cols-4">
            {facts.map(([label, value]) => (
              <div key={label}>
                <dt className="text-muted-foreground">{label}</dt>
                <dd className="mt-0.5 text-lg leading-snug">{value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="page-x mt-20 md:mt-32 lg:grid lg:grid-cols-12 lg:gap-6">
          <CaseNav sections={sections} />

          <div className="space-y-24 md:space-y-40 lg:col-span-10">
            <Section id="overview" title="Overview">
              <p className="max-w-[58ch] text-xl leading-relaxed whitespace-pre-line md:text-2xl md:leading-relaxed">
                {project.longDescription}
              </p>
            </Section>

            <Section id="closer-look" title="Interface">
              <Closeup
                src={project.image}
                alt={`Details of ${project.title}`}
                details={project.details}
              />
            </Section>

            <Section id="features" title="Key features">
              <Rows items={project.features} />
            </Section>

            {project.challenges && (
              <Section id="challenges" title="Challenges">
                <Rows items={project.challenges} />
              </Section>
            )}

            <Section id="screens" title="More screens">
              <div className="grid items-end gap-x-6 gap-y-10 bg-muted p-5 sm:grid-cols-10 md:p-10">
                <Screen
                  {...project.screen}
                  width={2160}
                  height={1440}
                  sizes="(width >= 40rem) 60vw, 100vw"
                  className="sm:col-span-7"
                />
                <Screen
                  src={project.phone}
                  caption="Mobile view"
                  width={780}
                  height={1688}
                  sizes="(width >= 40rem) 25vw, 60vw"
                  className="w-3/5 sm:col-span-3 sm:w-full"
                />
              </div>
            </Section>
          </div>
        </div>

        <div className="page-x mt-24 md:mt-40">
          <Link
            href={`/projects/${next.id}`}
            className="group block border-t border-foreground pt-6 pb-20 md:pt-8 md:pb-28"
          >
            <span className="block text-lg">Next project</span>
            <span className="mt-6 flex items-center justify-between gap-6 text-[clamp(2.25rem,7vw,8rem)] leading-none font-semibold tracking-tight md:mt-10">
              <span className="text-balance">{next.title}</span>
              <ArrowRight
                strokeWidth={1.75}
                className="size-[0.9em] shrink-0 transition-transform duration-500 ease-out-expo group-hover:translate-x-[0.15em] group-focus-visible:translate-x-[0.15em]"
              />
            </span>
          </Link>
        </div>
      </article>
    </PinUnderFooter>
  );
}

function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-24">
      <h2 className="mb-8 text-3xl leading-none font-semibold tracking-tight md:mb-12 md:text-4xl">
        {title}
      </h2>
      {children}
    </section>
  );
}

function Rows({ items }: { items: string[] }) {
  return (
    <ul className="border-b border-foreground">
      {items.map((item) => (
        <li
          key={item}
          className="border-t border-foreground py-4 text-xl leading-snug font-medium tracking-tight text-balance md:py-6 md:text-3xl"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

function Screen({
  src,
  caption,
  width,
  height,
  sizes,
  className,
}: {
  src: string;
  caption: string;
  width: number;
  height: number;
  sizes: string;
  className: string;
}) {
  return (
    <figure className={className}>
      <Image
        src={src}
        alt=""
        width={width}
        height={height}
        sizes={sizes}
        className="h-auto w-full"
      />
      <figcaption className="mt-3 text-lg">{caption}</figcaption>
    </figure>
  );
}
