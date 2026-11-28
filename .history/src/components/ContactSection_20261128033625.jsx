import { Github, Linkedin, Mail, FileDown } from "lucide-react";
import { profile } from "@/data/site";
import { SectionTitle } from "./SectionTitle";

const b = "inline-flex items-center gap-2 rounded-xl border border-border bg-card px-4 py-2 text-sm transition-colors hover:border-primary";

export const ContactSection = () => (
  <section id="contact" className="mx-auto max-w-4xl px-5 py-14">
    <SectionTitle>Contact</SectionTitle>
    <p className="text-muted-foreground">{profile.name} · {profile.email}</p>
    <p className="text-muted-foreground">Portfolio: <a className="text-primary hover:underline" href={profile.site}>{profile.site}</a></p>
    <div className="mt-6 flex flex-wrap gap-3">
      <a className={b} href={`mailto:${profile.email}`}><Mail size={16} />Email</a>
      <a className={b} href={profile.github} target="_blank" rel="noreferrer"><Github size={16} />GitHub</a>
      {profile.linkedin
        ? <a className={b} href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={16} />LinkedIn</a>
        : <span className={b + " opacity-60"}><Linkedin size={16} /></span>}
      <a className={b} href={profile.cv} download><FileDown size={16} />Download CV</a>
    </div>
  </section>
);
