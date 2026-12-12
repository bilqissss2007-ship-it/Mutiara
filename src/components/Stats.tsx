import { useReveal } from "./useReveal";

const stats = [
  { value: "38.200+", label: "Judul buku & ebook", bg: "bg-pink-100" },
  { value: "1.450", label: "Jurnal terindeks", bg: "bg-butter-200" },
  { value: "12.900", label: "Anggota aktif", bg: "bg-card" },
  { value: "24/7", label: "Akses daring", bg: "bg-pink-200" },
];

export default function Stats() {
  const ref = useReveal();

  return (
    <section className="mx-auto max-w-6xl px-5 py-16">
      <div ref={ref} className="reveal grid grid-cols-2 gap-5 md:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className={`rounded-2xl border-2 border-ink p-6 shadow-press ${s.bg}`}>
            <p className="font-display text-4xl font-semibold tracking-tight">{s.value}</p>
            <p className="mt-2 text-sm font-semibold text-ink-soft">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
