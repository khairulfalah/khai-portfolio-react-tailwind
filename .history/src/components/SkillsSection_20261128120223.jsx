import { skills } from "@/data/site";
import { SectionTitle } from "./SectionTitle";

export const SkillSection = () => (
  <section id="skills" className="mx-auto max-w-6xl px-5 py-14">
    <SectionTitle sub="Dibangun dari pengalaman kerja di IT support dan jaringan, lalu diperluas ke cloud dan DevOps .">Skills</SectionTitle>
    <div className="grid gap-4 md:grid-cols-2">
      {Object.entries(skills).map(([g, items]) => (
        <div key={g} className="rounded-2xl border border-border bg-card p-5">
          <h3 className="font-medium text-primary">{g}</h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {items.map((i) => <li key={i} className="rounded-md bg-background px-2 py-1 font-mono text-xs text-muted-foreground">{i}</li>)}
          </ul>
        </div>
      ))}
    </div>
  </section>
);
