import { useEffect, useState } from "react";

export const TableOfContents = ({ items, mobile = false }) => {
  const [active, setActive] = useState("");
  useEffect(() => {
    const onScroll = () => {
      let cur = "";
      for (const i of items) {
        const el = document.getElementById(i.id);
        if (el && el.getBoundingClientRect().top < 140) cur = i.id;
      }
      setActive(cur);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [items]);

  const list = (
    <ul className="space-y-2 text-sm">
      {items.map((i) => (
        <li key={i.id}><a href={`#${i.id}`} className={active === i.id ? "text-primary" : "text-muted-foreground hover:text-foreground"}>{i.text}</a></li>
      ))}
    </ul>
  );

  if (mobile) {
    return (
      <details className="rounded-xl border border-border bg-background p-4 xl:hidden">
        <summary className="cursor-pointer text-sm">Daftar isi</summary>
        <div className="mt-3">{list}</div>
      </details>
    );
  }
  return (
    <aside className="sticky top-24 hidden self-start xl:block">
      <p className="mb-3 border-l-4 border-primary pl-2 text-sm font-semibold">Daftar isi</p>
      {list}
    </aside>
  );
};
