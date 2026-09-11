import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/lib/projects";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();
  const index = projects.findIndex((p) => p.slug === slug);
  const next = projects[(index + 1) % projects.length];

  return (
    <main className="project-page">
      <section className="project-hero shell">
        <p className="section-number">{project.category} / Selected work</p>
        <h1>{project.title}</h1>
        <div className="project-facts">
          <div><span>Story</span><p>{project.category}</p></div>
          <div><span>Location</span><p>{project.location}</p></div>
          <div><span>Coverage</span><p>Pan India</p></div>
        </div>
      </section>

      <div className="project-cover">
        <Image src={project.cover} alt={project.title} fill priority sizes="100vw" />
      </div>

      <section className="project-description shell">
        <p className="section-number">About the gallery</p>
        <p>{project.blurb}</p>
      </section>

      <section className="project-gallery shell">
        {project.images.slice(1).map((src, i) => (
          <div className={`gallery-item gallery-${(i % 3) + 1}`} key={src}>
            <Image src={src} alt={`${project.title} photograph ${i + 2}`} fill sizes="(max-width: 800px) 100vw, 70vw" />
          </div>
        ))}
      </section>

      <section className="next-project shell">
        <span>Next gallery</span>
        <Link href={`/work/${next.slug}`}>{next.title} <b>↗</b></Link>
      </section>
    </main>
  );
}
