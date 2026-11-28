import { projects } from "@/data/site";
import { SectionTitle } from "./SectionTitle";

export const ProjectCard = ({ title, desc, tech, status }) => (
  <article className="flex flex-col rounded-2xl border border-border bg-card p-5 transition-colors hover:border-primary">
    <div className="flex items-start justify-between gap-2">
      <h3 className="font-semibold">{title}</h3>
      {status && <span className="shrink-0 rounded-md bg-background px-2 py-0.5 text-xs text-primary">{status}</span>}
    </div>
    <p className="mt-2 text-sm text-muted-foreground">{desc}</p>
    <ul className="mt-4 flex flex-wrap gap-2">
      {tech.map((t) => <li key={t} className="rounded-md bg-background px-2 py-1 font-mono text-xs text-muted-foreground">{t}</li>)}
    </ul>
  </article>
);

export const ProjectSection = () => (
  <section id="projects" className="mx-auto max-w-6xl px-5 py-14">
    <SectionTitle sub="">Projects</SectionTitle>
    <div className="grid gap-4 md:grid-cols-2">
      {projects.map((p) => <ProjectCard key={p.title} {...p} />)}
    </div>
  </section>
);
