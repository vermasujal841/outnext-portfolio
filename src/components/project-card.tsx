import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/content/projects";
import { getServiceCategory } from "@/content/services";
import { ProjectVideo } from "./project-video";

/** Large project row used on the homepage and the Work page. Alternates image side. */
export function ProjectRow({ project, index }: { project: Project; index: number }) {
  const flip = index % 2 === 1;
  const category = project.category ? getServiceCategory(project.category) : undefined;
  const href = `/work/${project.slug}`;

  return (
    <article className="group grid items-center gap-8 md:grid-cols-12 md:gap-10">
      <Link
        href={href}
        className={`relative block overflow-hidden rounded-[var(--radius-panel)] border border-line bg-surface md:col-span-7 ${project.video ? "" : "aspect-[16/10]"} ${flip ? "md:order-2" : ""}`}
        style={project.video ? { aspectRatio: `${project.video.width} / ${project.video.height}` } : undefined}
        aria-hidden
        tabIndex={-1}
      >
        {project.video ? (
          <ProjectVideo
            mp4={project.video.mp4}
            webm={project.video.webm}
            poster={project.cover ?? undefined}
            label={`${project.title} website walkthrough`}
            className="absolute inset-0 size-full object-cover transition-transform duration-700 ease-[var(--ease-out-quart)] group-hover:scale-[1.025]"
          />
        ) : project.cover ? (
          <Image
            src={project.cover}
            alt={project.title ? `${project.title} cover` : ""}
            fill
            sizes="(min-width: 768px) 58vw, 100vw"
            className="object-cover transition-transform duration-700 ease-[var(--ease-out-quart)] group-hover:scale-[1.025]"
          />
        ) : (
          <div className="absolute inset-0 bg-grid" />
        )}
      </Link>

      <div className={`md:col-span-5 ${flip ? "md:order-1" : ""}`}>
        <dl className="flex flex-wrap gap-x-6 gap-y-2 t-small">
          {project.industry ? (
            <div>
              <dt className="sr-only">Industry</dt>
              <dd className="text-faint">{project.industry}</dd>
            </div>
          ) : null}
          {category?.name ?? project.projectType ? (
            <div>
              <dt className="sr-only">Project type</dt>
              <dd className="text-faint">{category?.name ?? project.projectType}</dd>
            </div>
          ) : null}
        </dl>
        <h3 className="t-h3 mt-4">
          <Link href={href} className="hover:text-signal">
            {project.title ?? `Project ${index + 1}`}
          </Link>
        </h3>
        {project.summary ? <p className="mt-3 text-muted">{project.summary}</p> : null}
        {project.stack.length ? (
          <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Technologies used">
            {project.stack.map((t) => (
              <li key={t} className="rounded-[var(--radius-chip)] border border-line px-2 py-0.5 text-[0.8125rem] text-muted">
                {t}
              </li>
            ))}
          </ul>
        ) : null}
        <Link href={href} className="mt-6 inline-flex t-small text-ink underline decoration-line-strong underline-offset-4 hover:text-signal">
          Read the case study
        </Link>
      </div>
    </article>
  );
}
