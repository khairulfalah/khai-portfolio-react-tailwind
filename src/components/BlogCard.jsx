import { Link } from "react-router-dom";
import { fmt } from "@/lib/utils";
import { readingTime } from "@/data/posts";

export const BlogCard = ({ post }) => (
  <article className="rounded-2xl border border-border bg-card p-5 transition-colors hover:border-primary">
    <p className="font-mono text-xs text-muted-foreground">{fmt(post.date)} · {readingTime(post)} menit baca</p>
    <h3 className="mt-2 border-l-4 border-primary pl-3 text-lg font-semibold">
      <Link to={`/blog/${post.slug}`}>{post.title}</Link>
    </h3>
    <p className="mt-2 text-sm text-muted-foreground">{post.description}</p>
    <p className="mt-3 text-xs">
      <span className="text-primary">{post.category}</span>{" "}
      <span className="text-muted-foreground">{post.tags.map((t) => `#${t}`).join(" ")}</span>
    </p>
  </article>
);
