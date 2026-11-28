import { Link } from "react-router-dom";
import { Github, Linkedin, Mail, User } from "lucide-react";
import { categories, allTags } from "@/data/posts";
import { profile } from "@/data/site";

const box = "rounded-2xl border border-border bg-card p-4";

export const BlogSidebar = () => (
  <aside className="hidden w-64 shrink-0 space-y-4 lg:block">
    <div className={box + " text-center"}>
      <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-xl bg-background text-muted-foreground" role="img" aria-label="Foto profil (placeholder)"><User size={36} /></div>
      <p className="mt-3 font-semibold">{profile.name}</p>
      <p className="text-xs text-muted-foreground">{profile.tagline}</p>
      <div className="mt-3 flex justify-center gap-3 text-muted-foreground">
        <a aria-label="GitHub" href={profile.github} target="_blank" rel="noreferrer" className="hover:text-primary"><Github size={18} /></a>
        {profile.linkedin && <a aria-label="LinkedIn" href={profile.linkedin} target="_blank" rel="noreferrer" className="hover:text-primary"><Linkedin size={18} /></a>}
        <a aria-label="Email" href={`mailto:${profile.email}`} className="hover:text-primary"><Mail size={18} /></a>
      </div>
    </div>
    <div className={box}>
      <p className="mb-2 border-l-4 border-primary pl-2 text-sm font-semibold">Categories</p>
      <ul className="space-y-1 text-sm">
        {categories().map(([c, n]) => (
          <li key={c}><Link className="flex justify-between text-muted-foreground hover:text-primary" to={`/blog?category=${encodeURIComponent(c)}`}><span>{c}</span><span>{n}</span></Link></li>
        ))}
      </ul>
    </div>
    <div className={box}>
      <p className="mb-2 border-l-4 border-primary pl-2 text-sm font-semibold">Tags</p>
      <div className="flex flex-wrap gap-2 text-xs">
        {allTags().map((t) => (
          <Link key={t} to={`/blog?tag=${encodeURIComponent(t)}`} className="rounded-md bg-background px-2 py-1 text-muted-foreground hover:text-primary">{t}</Link>
        ))}
      </div>
    </div>
  </aside>
);
