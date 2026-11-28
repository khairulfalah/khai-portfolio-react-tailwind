import { Award } from "lucide-react";
import { certs } from "@/data/site";
import { SectionTitle } from "./SectionTitle";

export const CertificationSection = () => (
  <section id="certifications" className="mx-auto max-w-6xl px-5 py-14">
    <SectionTitle>Certifications</SectionTitle>
    <div className="grid gap-4 md:grid-cols-2">
      {certs.map((c) => (
        <article key={c.title} className="rounded-2xl border border-border bg-card p-5">
          <div className="flex aspect-video items-center justify-center rounded-xl bg-background text-muted-foreground" role="img" aria-label="Gambar sertifikat (placeholder)"><Award size={40} /></div>
          <h3 className="mt-4 font-semibold">{c.title}</h3>
          <p className="text-sm text-primary">{c.org}</p>
          <p className="font-mono text-xs text-muted-foreground">{c.year}</p>
        </article>
      ))}
    </div>
  </section>
);
