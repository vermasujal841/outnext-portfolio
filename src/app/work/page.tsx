import { CtaBand } from "@/components/cta-band";
import { ProjectRow } from "@/components/project-card";
import { PageHeader } from "@/components/section";
import { projects } from "@/content/projects";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Our work: case studies",
  description:
    "Case studies of websites, mobile apps, SaaS platforms, AI systems and automations built by Outnext: the problem, the solution and the technology behind it.",
  path: "/work",
});

export default function WorkPage() {
  const list = projects.filter((p) => p.ready);

  return (
    <>
      <PageHeader
        crumbs={[{ name: "Work", path: "/work" }]}
        title="Our work"
        intro="Each project shows the business problem, what we built, the technology behind it and the hard parts we solved along the way."
      />

      <section className="container-x section" aria-label="Projects">
        {list.length ? (
          <div className="space-y-20 md:space-y-28">
            {list.map((p, i) => (
              <ProjectRow key={p.slug} project={p} index={i} />
            ))}
          </div>
        ) : (
          <div className="max-w-[56ch]">
            <h2 className="t-h3">Case studies are being prepared</h2>
            <p className="mt-3 text-muted">
              We&apos;re writing up recent projects. In the meantime, we&apos;re happy to walk you through relevant work on a call.
            </p>
          </div>
        )}
      </section>

      <CtaBand
        title="Want to see work like yours?"
        text="Tell us what you're building. We'll share the most relevant examples and how we'd approach your project."
        primary={{ href: "/contact", label: "Talk to our team" }}
      />
    </>
  );
}
