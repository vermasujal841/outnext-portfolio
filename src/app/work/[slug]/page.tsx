import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/cta-band";
import { ProjectVideo } from "@/components/project-video";
import { PageHeader } from "@/components/section";
import { testimonialCaption, testimonials } from "@/content/company";
import { getProject, projects } from "@/content/projects";
import { getServiceCategory } from "@/content/services";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.filter((p) => p.ready).map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p || !p.ready) return {};
  return pageMetadata({
    title: `${p.title ?? "Project"} case study`,
    description: p.summary ?? "Outnext case study.",
    path: `/work/${p.slug}`,
  });
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-4 border-t border-line py-10 md:grid-cols-12 md:gap-10 md:py-14">
      <h2 className="t-h3 md:col-span-4">{title}</h2>
      <div className="text-muted md:col-span-8">{children}</div>
    </section>
  );
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p || !p.ready) notFound();

  const title = p.title ?? "Project";
  const quote = testimonials.find((t) => t.project === p.slug);
  const category = p.category ? getServiceCategory(p.category) : undefined;
  const meta = [
    { label: "Client", value: p.client },
    { label: "Industry", value: p.industry },
    { label: "Project type", value: category?.name ?? p.projectType },
    { label: "Year", value: p.year },
  ].filter((m): m is { label: string; value: string } => Boolean(m.value));

  return (
    <>
      <PageHeader
        crumbs={[
          { name: "Work", path: "/work" },
          { name: title, path: `/work/${p.slug}` },
        ]}
        title={title}
        intro={p.summary ?? undefined}
      >
        <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-line pt-6 md:grid-cols-5">
          {meta.map((m) => (
            <div key={m.label}>
              <dt className="t-label">{m.label}</dt>
              <dd className="mt-1.5 t-small text-ink">{m.value}</dd>
            </div>
          ))}
          {p.url ? (
            <div>
              <dt className="t-label">Live site</dt>
              <dd className="mt-1.5 t-small">
                <a href={p.url} target="_blank" rel="noopener noreferrer" className="text-ink underline decoration-line-strong underline-offset-4 hover:text-signal">
                  Visit project
                </a>
              </dd>
            </div>
          ) : null}
        </dl>
      </PageHeader>

      <div className="container-x">
        {p.video || p.cover ? (
          <div
            className={`relative my-12 overflow-hidden rounded-[var(--radius-panel)] border border-line bg-surface md:my-16 ${p.video ? "" : "aspect-[16/9]"}`}
            style={p.video ? { aspectRatio: `${p.video.width} / ${p.video.height}` } : undefined}
          >
            {p.video ? (
              <ProjectVideo
                mp4={p.video.mp4}
                webm={p.video.webm}
                poster={p.cover ?? undefined}
                label={`${title} website walkthrough`}
                className="absolute inset-0 size-full object-cover"
              />
            ) : (
              <Image src={p.cover!} alt={`${title} cover`} fill loading="eager" fetchPriority="high" sizes="(min-width: 1240px) 1160px, 100vw" className="object-cover" />
            )}
          </div>
        ) : null}

        {p.problem ? (
          <Block title="The problem">
            <p className="max-w-[64ch]">{p.problem}</p>
          </Block>
        ) : null}
        {p.solution ? (
          <Block title="Our solution">
            <p className="max-w-[64ch]">{p.solution}</p>
          </Block>
        ) : null}
        {p.features.length ? (
          <Block title="Features developed">
            <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
              {p.features.map((f) => (
                <li key={f} className="border-l border-signal/50 pl-4 text-ink/90">
                  {f}
                </li>
              ))}
            </ul>
          </Block>
        ) : null}
        {p.stack.length ? (
          <Block title="Technology stack">
            <ul className="flex flex-wrap gap-2">
              {p.stack.map((t) => (
                <li key={t} className="rounded-[var(--radius-chip)] border border-line px-2.5 py-1 t-small">
                  {t}
                </li>
              ))}
            </ul>
          </Block>
        ) : null}

        {p.screenshots.length ? (
          <section className="border-t border-line py-10 md:py-14" aria-labelledby="screens-title">
            <h2 id="screens-title" className="t-h3">
              Screenshots
            </h2>
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {p.screenshots.map((s) => (
                <div key={s.src} className="overflow-hidden rounded-[10px] border border-line bg-surface">
                  <Image src={s.src} alt={s.alt} width={s.width} height={s.height} sizes="(min-width: 768px) 50vw, 100vw" className="h-auto w-full" loading="lazy" />
                </div>
              ))}
            </div>
          </section>
        ) : null}

        {p.challenges ? (
          <Block title="Development challenges">
            <p className="max-w-[64ch]">{p.challenges}</p>
          </Block>
        ) : null}

        {p.results.length ? (
          <Block title="Outcomes">
            <dl className="grid gap-8 sm:grid-cols-3">
              {p.results.map((r) => (
                <div key={r.label}>
                  <dt className="t-small text-muted">{r.label}</dt>
                  <dd className="mt-1 text-[2rem] font-medium tracking-[-0.03em] text-ink">{r.value}</dd>
                </div>
              ))}
            </dl>
          </Block>
        ) : null}

        {quote ? (
          <Block title="What the client says">
            <figure className="max-w-[64ch]">
              <blockquote className="text-[1.125rem] leading-relaxed text-ink">“{quote.quote}”</blockquote>
              <figcaption className="mt-4 t-small text-muted">{testimonialCaption(quote)}</figcaption>
            </figure>
          </Block>
        ) : null}

        <div className="border-t border-line py-10">
          <Link href="/work" className="t-small text-ink underline decoration-line-strong underline-offset-4 hover:text-signal">
            Back to all work
          </Link>
        </div>
      </div>

      <CtaBand title="Have a similar problem?" primary={{ href: "/contact", label: "Discuss your idea" }} />
    </>
  );
}
