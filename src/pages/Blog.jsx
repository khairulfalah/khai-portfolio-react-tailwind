import { useMemo, useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { BlogCard } from "../components/BlogCard";
import { BlogSidebar } from "../components/BlogSidebar";
import { sortedPosts, categories, allTags } from "../data/posts";

export const Blog = () => {
  const [sp, setSp] = useSearchParams();
  const [q, setQ] = useState("");
  const [n, setN] = useState(6);
  const cat = sp.get("category") || "";
  const tag = sp.get("tag") || "";
  useEffect(() => { document.title = "Blog | Khairul Falah"; }, []);

  const set = (k, v) => {
    const p = new URLSearchParams(sp);
    if (v) p.set(k, v); else p.delete(k);
    setSp(p);
  };
  const list = useMemo(
    () => sortedPosts().filter((p) => p.title.toLowerCase().includes(q.toLowerCase()) && (!cat || p.category === cat) && (!tag || p.tags.includes(tag))),
    [q, cat, tag]
  );
  const field = "rounded-xl border border-border bg-card px-3 py-2 text-sm";

  return (
    <div className="mx-auto flex max-w-7xl gap-6 px-5 py-8">
      <BlogSidebar />
      <section className="min-w-0 flex-1">
        <h1 className="border-l-4 border-primary pl-3 text-3xl font-bold">Archive</h1>
        <p className="mt-2 text-sm text-muted-foreground">Catatan teknis dan panduan langkah demi langkah seputar Linux, cloud, dan DevOps.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <input aria-label="Cari judul" placeholder="Cari judul…" value={q} onChange={(e) => setQ(e.target.value)} className={field + " min-w-40 flex-1"} />
          <select aria-label="Kategori" value={cat} onChange={(e) => set("category", e.target.value)} className={field}>
            <option value="">Semua kategori</option>
            {categories().map(([c]) => <option key={c} value={c}>{c}</option>)}
          </select>
          <select aria-label="Tag" value={tag} onChange={(e) => set("tag", e.target.value)} className={field}>
            <option value="">Semua tag</option>
            {allTags().map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {list.slice(0, n).map((p) => <BlogCard key={p.slug} post={p} />)}
        </div>
        {list.length === 0 && <p className="mt-6 text-muted-foreground">Tidak ada artikel yang cocok. Ubah kata kunci atau filter.</p>}
        {n < list.length && <button onClick={() => setN(n + 6)} className="mt-6 rounded-xl border border-border bg-card px-4 py-2 text-sm hover:border-primary">Muat lebih banyak</button>}
      </section>
    </div>
  );
};
