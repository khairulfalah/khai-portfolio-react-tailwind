import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X, Terminal } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";

const links = [
  ["Home", "/"], ["About", "/#about"], ["Skills", "/#skills"], ["Experience", "/#experience"],
  ["Projects", "/#projects"], ["Certifications", "/#certifications"], ["Blog", "/blog"], ["Contact", "/#contact"],
];

export const Navbar = () => {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 px-3 pt-3">
      <div className="mx-auto max-w-6xl rounded-2xl border border-border bg-card shadow-sm transition-colors duration-300">
        <nav className="flex items-center justify-between gap-4 px-5 py-3" aria-label="Main">
          <Link to="/" className="flex items-center gap-2 font-semibold text-primary"><Terminal size={18} />Khairul Falah</Link>
          <ul className="hidden gap-5 text-sm font-medium lg:flex">
            {links.map(([l, h]) => (
              <li key={h}><Link to={h} className="transition-colors hover:text-primary">{l}</Link></li>
            ))}
          </ul>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <button className="rounded-lg bg-background p-2 lg:hidden" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>
        {open && (
          <ul className="border-t border-border px-5 pb-3 lg:hidden">
            {links.map(([l, h]) => (
              <li key={h}><Link to={h} onClick={() => setOpen(false)} className="block py-2 text-muted-foreground hover:text-primary">{l}</Link></li>
            ))}
          </ul>
        )}
      </div>
    </header>
  );
};
