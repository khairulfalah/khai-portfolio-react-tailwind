import { Link } from "react-router-dom";
import { Github, Linkedin, Mail, MapPin, User } from "lucide-react";
import { profile } from "@/data/site";

const btn = "rounded-xl border border-border bg-card px-4 py-2 text-sm transition-colors hover:border-primary";

export const HeroSection = () => (
  <section id="home" className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-[1.4fr_1fr]">
    <div>
      <p className="font-mono text-sm text-primary">$ whoami</p>
      <h1 className="mt-3 text-4xl font-bold md:text-5xl">{profile.name}</h1>
      <p className="mt-2 text-lg text-primary">IT Support Engineer · Cloud Operations · DevOps Enthusiast</p>
      <h2 className="mt-6 text-2xl font-semibold">Building Reliable IT Infrastructure, Exploring Cloud Engineering &amp; DevOps.</h2>
      <p className="mt-4 max-w-xl text-muted-foreground">
        IT Support professional with hands-on experience in hardware, networking, system administration, and IT operations.
        Building on that foundation with Cloud Engineering, containerization, automation, and DevOps practices.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <a href="/#projects" className="rounded-xl bg-primary px-4 py-2 text-sm font-medium text-background transition-opacity hover:opacity-90">Explore My Projects</a>
        <Link to="/blog" className={btn}>Read Technical Blog</Link>
        <a href={profile.cv} download className={btn}>Download CV</a>
        <a href="/#contact" className={btn}>Contact Me</a>
      </div>
      <div className="mt-6 flex items-center gap-4 text-muted-foreground">
        <a aria-label="GitHub" href={profile.github} target="_blank" rel="noreferrer" className="hover:text-primary"><Github /></a>
        {profile.linkedin && <a aria-label="LinkedIn" href={profile.linkedin} target="_blank" rel="noreferrer" className="hover:text-primary"><Linkedin /></a>}
        <a aria-label="Email" href={`mailto:${profile.email}`} className="hover:text-primary"><Mail /></a>
        <span className="flex items-center gap-1 text-sm"><MapPin size={16} />{profile.location}</span>
      </div>
    </div>
    <div className="mx-auto flex aspect-square w-56 items-center justify-center rounded-2xl border border-border bg-card text-muted-foreground md:w-72" role="img" aria-label="Foto profil (placeholder)">
      <User size={64} />
    </div>
  </section>
);
