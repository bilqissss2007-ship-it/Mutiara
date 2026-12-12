import { useState } from "react";
import { useReveal } from "./useReveal";

const faqs = [
  {
    q: "Siapa saja yang bisa menjadi anggota?",
    a: "Seluruh mahasiswa aktif, dosen, dan tenaga kependidikan. Cukup masuk dengan akun kampus untuk mengaktifkan keanggotaan.",
  },
  {
    q: "Berapa lama masa peminjaman buku?",
    a: "Mahasiswa dapat meminjam hingga 3 buku selama 14 hari, dosen hingga 10 buku selama 30 hari. Perpanjangan bisa dilakukan sekali secara daring.",
  },
  {
    q: "Apakah ebook dan jurnal bisa diakses dari luar kampus?",
    a: "Bisa. Gunakan akun kampus untuk masuk; akses jarak jauh tersedia 24 jam untuk semua koleksi digital berlangganan.",
  },
  {
    q: "Bagaimana jika buku yang saya cari tidak tersedia?",
    a: "Ajukan usulan pengadaan atau layanan pinjam antarperpustakaan melalui meja informasi. Kami akan mengabari kamu lewat email.",
  },
];

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  const ref = useReveal();

  return (
    <section id="faq" className="scroll-mt-24">
      <div ref={ref} className="reveal mx-auto grid max-w-6xl gap-12 px-5 py-20 md:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="text-sm font-bold uppercase tracking-widest text-pink-600">FAQ</p>
          <h2 className="mt-2 font-display text-4xl font-semibold tracking-tight md:text-5xl">
            Pertanyaan yang <span className="hl italic">sering</span> muncul
          </h2>
          <p className="mt-4 text-ink-soft">Masih bingung? Hubungi pustakawan kami di meja informasi lantai 1.</p>
        </div>
        <div className="flex flex-col gap-4">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q} className={`rounded-2xl border-2 border-ink shadow-press-sm ${isOpen ? "bg-pink-50" : "bg-card"}`}>
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-bold"
                >
                  {f.q}
                  <span
                    className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border-2 border-ink bg-butter-200 transition-transform ${
                      isOpen ? "rotate-45" : ""
                    }`}
                  >
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </span>
                </button>
                <div className={`acc-body ${isOpen ? "open" : ""}`}>
                  <div>
                    <p className="px-5 pb-5 text-sm leading-relaxed text-ink-soft">{f.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
