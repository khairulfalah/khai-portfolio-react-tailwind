import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { ImageIcon } from "lucide-react";
import { sortedPosts, slugify, readingTime } from "../data/posts";
import { fmt } from "../lib/utils";
import { BlogSidebar } from "../components/BlogSidebar";
import { BlogCard } from "../components/BlogCard";
import { CodeBlock } from "../components/CodeBlock";
import { TableOfContents } from "../components/TableOfContents";
import { ReadingProgress } from "../components/ReadingProgress";

export const Article = () => {
  const { slug } = useParams();
  const sorted = sortedPosts();
  const i = sorted.findIndex((p) => p.slug === slug);
  const post = sorted[i];

  useEffect(() => { document.title = post ? `${post.title} | Khairul Falah` : "Artikel tidak ditemukan"; }, [post]);

  if (!post) {
    return <p className="p-10 text-center">Artikel tidak ditemukan. <Link className="text-primary" to="/blog">Kembali ke blog</Link></p>;
  }
  const prev = sorted[i + 1], next = sorted[i - 1];
  const toc = post.content.filter((b) => b.t === "h2").map((b) => ({ id: slugify(b.text), text: b.text }));
  const related = sorted.filter((p) => p.slug !== slug && (p.category === post.category || p.tags.some((t) => post.tags.includes(t)))).slice(0, 2);

  return (
    <div className="mx-auto flex max-w-7xl gap-6 px-5 py-8">
      <ReadingProgress />
      <BlogSidebar />
      <div className="grid min-w-0 flex-1 gap-8 xl:grid-cols-[1fr_220px]">
        <article className="min-w-0 rounded-2xl border border-border bg-card p-6">
          <p className="font-mono text-xs text-muted-foreground">{readingTime(post)} menit baca</p>
          <h1 className="mt-2 text-3xl font-bold">{post.title}</h1>
          <p className="mt-3 flex flex-wrap items-center gap-x-2 text-sm text-muted-foreground">
            <time dateTime={post.date}>{fmt(post.date)}</time><span>/</span>
            <Link className="text-primary hover:underline" to={`/blog?category=${encodeURIComponent(post.category)}`}>{post.category}</Link>
            {post.tags.map((t) => (
              <span key={t} className="flex gap-2"><span>/</span><Link className="text-primary hover:underline" to={`/blog?tag=${encodeURIComponent(t)}`}>{t}</Link></span>
            ))}
          </p>
          <div className="mt-5 flex aspect-[2/1] items-center justify-center rounded-xl bg-background text-muted-foreground" role="img" aria-label="Gambar sampul (placeholder)"><ImageIcon size={40} /></div>
          <div className="mt-6 xl:hidden"><TableOfContents items={toc} mobile /></div>

          <div className="mt-6 space-y-4 leading-7">
            {post.content.map((b, k) => {
              if (b.t === "h2") return <h2 key={k} id={slugify(b.text)} className="border-l-4 border-primary pl-3 pt-4 text-2xl font-semibold">{b.text}</h2>;
              if (b.t === "code") return <CodeBlock key={k} code={b.code} lang={b.lang} />;
              if (b.t === "note") return <blockquote key={k} className="rounded-r-lg border-l-4 border-primary bg-background px-4 py-2 text-muted-foreground">{b.text}</blockquote>;
              return <p key={k}>{b.text}</p>;
            })}
          </div>

          <div className="mt-10 rounded-xl border border-border bg-background p-4 text-sm">
            <p className="font-semibold">{post.title}</p>
            <p className="text-muted-foreground">Penulis: Khairul Falah · Dipublikasikan {fmt(post.date)}</p>
            <p className="mt-1 text-xs text-muted-foreground">Contoh tutorial edukasi. Sesuaikan IP, path, dan versi dengan lingkungan Anda.</p>
          </div>
          <nav className="mt-6 grid gap-4 sm:grid-cols-2" aria-label="Artikel lain">
            {prev ? <Link to={`/blog/${prev.slug}`} className="rounded-xl border border-border p-4 text-sm hover:border-primary"><span className="text-muted-foreground">Sebelumnya</span><br />{prev.title}</Link> : <span />}
            {next ? <Link to={`/blog/${next.slug}`} className="rounded-xl border border-border p-4 text-right text-sm hover:border-primary"><span className="text-muted-foreground">Berikutnya</span><br />{next.title}</Link> : <span />}
          </nav>
          {related.length > 0 && (
            <>
              <h2 className="mt-10 text-xl font-semibold">Artikel terkait</h2>
              <div className="mt-4 grid gap-4 md:grid-cols-2">{related.map((p) => <BlogCard key={p.slug} post={p} />)}</div>
            </>
          )}
        </article>
        <TableOfContents items={toc} />
      </div>
    </div>
  );
};
