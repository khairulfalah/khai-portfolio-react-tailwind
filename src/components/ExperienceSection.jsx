import { jobs } from "@/data/site";
import { SectionTitle } from "./SectionTitle";

export const ExperienceSection = () => (
  <section id="experience" className="mx-auto max-w-4xl px-5 py-14">
    <SectionTitle>Experience</SectionTitle>
    <ol className="border-l border-border">
      {jobs.map((j) => (
        <li key={j.title} className="relative pb-8 pl-6">
          <span className="absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full bg-primary" />
          <p className="font-mono text-xs text-muted-foreground">{j.period}</p>
          <h3 className="font-semibold">{j.title}</h3>
          <p className="text-sm text-primary">{j.org}</p>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted-foreground">{j.points.map((x) => <li key={x}>{x}</li>)}</ul>
        </li>
      ))}
    </ol>
  </section>
);
