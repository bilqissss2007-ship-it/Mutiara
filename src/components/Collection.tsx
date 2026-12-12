import { useMemo, useState, type RefObject } from "react";
import { useToast } from "./Toast";
import { useReveal } from "./useReveal";

type Item = {
  title: string;
  author: string;
  year: number;
  type: "Buku" | "Ebook" | "Jurnal";
  subject: string;
  call: string;
  available: boolean;
};

const items: Item[] = [
  { title: "Metodologi Penelitian Kualitatif", author: "Sugiyono", year: 2021, type: "Buku", subject: "Riset", call: "001.42 SUG m", available: true },
  { title: "Pengantar Algoritma & Struktur Data", author: "Rinaldi Munir", year: 2020, type: "Ebook", subject: "Ilmu Komputer", call: "005.1 MUN p", available: true },
  { title: "Jurnal Psikologi Pendidikan Indonesia", author: "HIMPSI", year: 2024, type: "Jurnal", subject: "Psikologi", call: "J-370.15 JPP", available: true },
  { title: "Hukum Perdata Indonesia", author: "Subekti", year: 2019, type: "Buku", subject: "Hukum", call: "346.598 SUB h", available: false },
  { title: "Ekonomi Mikro: Teori & Aplikasi", author: "Sadono Sukirno", year: 2022, type: "Buku", subject: "Ekonomi", call: "338.5 SUK e", available: true },
  { title: "Farmakologi Dasar dan Klinik", author: "Katzung", year: 2023, type: "Ebook", subject: "Kesehatan", call: "615.1 KAT f", available: true },
  { title: "Jurnal Teknik Sipil & Lingkungan", author: "FT Universitas", year: 2024, type: "Jurnal", subject: "Teknik", call: "J-624 JTS", available: true },
  { title: "Statistika untuk Penelitian", author: "Riduwan", year: 2018, type: "Buku", subject: "Riset", call: "519.5 RID s", available: false },
  { title: "Kecerdasan Buatan Modern", author: "Suyanto", year: 2023, type: "Ebook", subject: "Ilmu Komputer", call: "006.3 SUY k", available: true },
];

const filters = ["Semua", "Buku", "Ebook", "Jurnal"] as const;
type Filter = (typeof filters)[number];

const tones: Record<Item["type"], string> = {
  Buku: "bg-pink-100",
  Ebook: "bg-butter-200",
  Jurnal: "bg-card",
};

export default function Collection({ searchRef }: { searchRef: RefObject<HTMLInputElement | null> }) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Filter>("Semua");
  const toast = useToast();
  const ref = useReveal();

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter(
      (it) =>
        (filter === "Semua" || it.type === filter) &&
        (!q || [it.title, it.author, it.subject].some((v) => v.toLowerCase().includes(q)))
    );
  }, [query, filter]);

  return (
    <section id="koleksi" className="scroll-mt-24 border-y-2 border-ink bg-pink-50">
      <div ref={ref} className="reveal mx-auto max-w-6xl px-5 py-20">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-pink-600">Katalog</p>
            <h2 className="mt-2 font-display text-4xl font-semibold tracking-tight md:text-5xl">
              Cari di <span className="hl italic">koleksi</span> kami
            </h2>
          </div>
          <p className="max-w-sm text-ink-soft">Ketik judul, penulis, atau subjek. Simpan buku untuk dipinjam di meja sirkulasi.</p>
        </div>

        <div className="mt-10 flex flex-col gap-4 md:flex-row md:items-center">
          <label className="flex flex-1 items-center gap-3 rounded-full border-2 border-ink bg-card px-5 py-3 shadow-press-sm focus-within:bg-butter-100">
            <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round">
              <circle cx="11" cy="11" r="7" />
              <path d="M20 20l-3.5-3.5" />
            </svg>
            <input
              ref={searchRef}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Contoh: metodologi, Sugiyono, hukum…"
              className="w-full bg-transparent font-semibold outline-none placeholder:font-medium placeholder:text-ink-soft/70"
              aria-label="Cari koleksi"
            />
          </label>
          <div className="thin-scroll flex gap-2 overflow-x-auto pb-1">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`shrink-0 rounded-full border-2 border-ink px-4 py-2 text-sm font-bold transition-colors ${
                  filter === f ? "bg-ink text-paper" : "bg-card hover:bg-pink-100"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((it) => (
            <article
              key={it.title}
              className={`catalog-hole pop-in relative flex flex-col rounded-2xl border-2 border-ink p-6 shadow-press ${tones[it.type]}`}
            >
              <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider">
                <span className="rounded-full border-2 border-ink bg-paper px-2.5 py-0.5">{it.type}</span>
                <span className="font-mono text-ink-soft">{it.call}</span>
              </div>
              <h3 className="rule-lines mt-5 font-display text-xl font-semibold leading-7">{it.title}</h3>
              <p className="mt-2 text-sm text-ink-soft">
                {it.author} · {it.year} · {it.subject}
              </p>
              <div className="mt-6 flex items-center justify-between gap-3 pt-2">
                <span className={`text-xs font-bold ${it.available ? "text-pink-700" : "text-ink-soft"}`}>
                  {it.available ? "● Tersedia" : "○ Sedang dipinjam"}
                </span>
                <button
                  onClick={() =>
                    toast(
                      it.available ? `“${it.title}” disimpan ke daftar pinjam.` : `Kamu akan dikabari saat “${it.title}” kembali.`,
                      it.available ? "pink" : "butter"
                    )
                  }
                  className="btn btn-ghost !px-4 !py-2 !text-xs"
                >
                  {it.available ? "Simpan" : "Ingatkan saya"}
                </button>
              </div>
            </article>
          ))}
        </div>

        {results.length === 0 && (
          <div className="mt-10 rounded-2xl border-2 border-dashed border-ink/40 p-10 text-center">
            <p className="font-display text-2xl italic">Belum ketemu…</p>
            <p className="mt-2 text-ink-soft">Coba kata kunci lain, atau tanyakan langsung ke pustakawan kami.</p>
          </div>
        )}
      </div>
    </section>
  );
}
