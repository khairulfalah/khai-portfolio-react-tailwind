import { useState } from "react";
import { bootcamp } from "@/data/site";
import { SectionTitle } from "./SectionTitle";
import { cn } from "@/lib/utils";

export const AboutSection = () => {
  const [sel, setSel] = useState(0);
  return (
    <section id="about" className="mx-auto max-w-6xl px-5 py-14">
      <SectionTitle>About</SectionTitle>
      <div className="grid gap-8 md:grid-cols-2">
        <div className="space-y-4 leading-7 text-muted-foreground">
          <p>Saya lulusan Information Technology dari Universitas Bina Sarana Informatika (IPK 3.77 / 4.00, lulus 2025), dengan pengalaman di IT support, hardware, administrasi jaringan, dan operasional.</p>
          <p>Perjalanan saya dimulai dari troubleshooting perangkat dan jaringan, lalu bergerak ke Cloud Operations dan DevOps lewat bootcamp Cloud Engineer Digital Skola dan belajar mandiri: AWS dasar, Linux, Docker, Kubernetes, CI/CD, dan Infrastructure as Code.</p>
          <p>Yang saya pegang: pola pikir troubleshooting, keandalan infrastruktur, dokumentasi teknis, kerja sama tim, dan belajar terus-menerus.</p>
        </div>
        <div className="rounded-2xl border border-border bg-card p-5">
          <h3 className="font-semibold">Digital Skola: Cloud Engineer Bootcamp</h3>
          <p className="mt-1 text-xs text-muted-foreground">Kurikulum yang saya selesaikan</p>
          <div className="mt-4 flex flex-wrap gap-2" role="tablist" aria-label="Modul bootcamp">
            {bootcamp.map((m, i) => (
              <button key={m.title} role="tab" aria-selected={sel === i} onClick={() => setSel(i)}
                className={cn("rounded-lg px-3 py-1 text-xs transition-colors", sel === i ? "bg-primary text-background" : "bg-background text-muted-foreground hover:text-primary")}>
                {i + 1 === bootcamp.length ? "Final" : `M${i + 1}`}
              </button>
            ))}
          </div>
          <p className="mt-4 text-sm font-medium text-primary">{bootcamp[sel].title}</p>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted-foreground">
            {bootcamp[sel].items.map((x) => <li key={x}>{x}</li>)}
          </ul>
        </div>
      </div>
    </section>
  );
};
