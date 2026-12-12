import type { CSSProperties } from "react";

const subjects = [
  "Ilmu Komputer",
  "Kedokteran",
  "Hukum",
  "Ekonomi & Bisnis",
  "Psikologi",
  "Teknik Sipil",
  "Sastra Indonesia",
  "Pendidikan",
  "Farmasi",
  "Arsitektur",
];

const books = [
  { title: "Metodologi Penelitian", color: "bg-pink-300", tilt: "-6deg", delay: "0s" },
  { title: "Statistika Dasar", color: "bg-butter-300", tilt: "4deg", delay: "0.8s" },
  { title: "Menulis Ilmiah", color: "bg-pink-100", tilt: "-2deg", delay: "1.6s" },
];

export default function Hero({ onExplore }: { onExplore: () => void }) {
  return (
    <section className="relative overflow-hidden">
      <div className="dotted-bg absolute inset-0 opacity-60" aria-hidden />
      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 pb-16 pt-14 md:grid-cols-[1.1fr_0.9fr] md:pt-20">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-butter-200 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider">
            <span className="h-2 w-2 rounded-full bg-pink-500" /> Buka 24 jam, di mana saja
          </span>
          <h1 className="mt-6 font-display text-5xl font-semibold leading-[1.05] tracking-tight md:text-6xl">
            Perpustakaan digital untuk <span className="hl italic">mahasiswa</span> &amp;{" "}
            <span className="hl-pink italic">dosen</span>.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft">
            Jelajahi 38.200+ judul buku, ebook, dan jurnal. Temukan referensi lebih cepat, susun skripsi dengan panduan
            riset, dan ikuti kelas literasi informasi bersama pustakawan kami.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <button onClick={onExplore} className="btn btn-primary">
              Jelajahi Koleksi
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </button>
            <a href="#panduan" className="btn btn-ghost">
              Panduan Riset
            </a>
          </div>
        </div>

        <div className="relative mx-auto h-80 w-full max-w-sm md:h-96" aria-hidden>
          <div className="spin-slower absolute -right-6 -top-6 h-28 w-28 rounded-full border-2 border-dashed border-pink-400" />
          {books.map((b, i) => (
            <div
              key={b.title}
              className={`floaty absolute flex h-56 w-40 flex-col justify-between rounded-r-2xl rounded-l-md border-2 border-ink p-4 shadow-press ${b.color}`}
              style={
                {
                  left: `${i * 26}%`,
                  top: `${[18, 4, 30][i]}%`,
                  "--tilt": b.tilt,
                  animationDelay: b.delay,
                } as CSSProperties
              }
            >
              <div className="h-1.5 w-10 rounded-full bg-ink/70" />
              <p className="font-display text-xl font-semibold leading-tight">{b.title}</p>
              <p className="text-[11px] font-bold uppercase tracking-widest text-ink-soft">PustakaEdu</p>
            </div>
          ))}
          <div className="stamp-in absolute bottom-2 right-0 grid h-24 w-24 place-items-center rounded-full border-2 border-ink bg-card text-center font-display text-sm font-semibold leading-tight shadow-press-sm">
            Gratis
            <br />
            untuk
            <br />
            civitas
          </div>
        </div>
      </div>

      <div className="relative overflow-hidden border-y-2 border-ink bg-pink-500 py-3 text-paper">
        <div className="marquee-track">
          {[...subjects, ...subjects].map((s, i) => (
            <span key={i} className="mx-6 flex items-center gap-6 font-display text-lg italic">
              {s} <span className="text-butter-300">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
