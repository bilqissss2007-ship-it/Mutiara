import { useEffect, useState } from "react";

const links = [
  { href: "#koleksi", label: "Koleksi" },
  { href: "#panduan", label: "Panduan Riset" },
  { href: "#acara", label: "Kelas & Acara" },
  { href: "#faq", label: "FAQ" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled ? "border-b-2 border-ink bg-paper/95 backdrop-blur" : "border-b-2 border-transparent bg-paper"
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4">
        <a href="#" className="flex items-center gap-2.5">
          <span className="grid h-10 w-10 place-items-center rounded-xl border-2 border-ink bg-pink-500 text-paper shadow-press-sm">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z" />
              <path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5" />
            </svg>
          </span>
          <span className="font-display text-xl font-semibold tracking-tight">
            Pustaka<span className="italic text-pink-600">Edu</span>
          </span>
        </a>

        <ul className="hidden items-center gap-8 text-sm font-semibold md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="nav-link">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a href="#koleksi" className="btn btn-primary hidden !px-5 !py-2.5 sm:inline-flex">
            Pinjam Buku
          </a>
          <button
            className="grid h-10 w-10 place-items-center rounded-xl border-2 border-ink bg-card md:hidden"
            aria-label={open ? "Tutup menu" : "Buka menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </nav>

      {open && (
        <ul className="pop-in mx-5 mb-4 flex flex-col gap-1 rounded-2xl border-2 border-ink bg-card p-3 font-semibold shadow-press md:hidden">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} onClick={() => setOpen(false)} className="block rounded-xl px-3 py-2.5 hover:bg-pink-50">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
