import { useReveal } from "./useReveal";

const steps = [
  { n: "01", title: "Tentukan topik", body: "Persempit pertanyaan riset dan tulis kata kunci utama beserta sinonimnya." },
  { n: "02", title: "Telusuri sumber", body: "Gunakan katalog, basis data jurnal, dan operator Boolean (AND, OR, NOT)." },
  { n: "03", title: "Evaluasi kualitas", body: "Periksa kredibilitas penulis, tahun terbit, dan apakah artikel telah ditelaah sejawat." },
  { n: "04", title: "Kutip dengan benar", body: "Kelola referensi dengan Zotero atau Mendeley dan ikuti gaya APA atau IEEE." },
];

export default function ResearchGuide() {
  const ref = useReveal();

  return (
    <section id="panduan" className="scroll-mt-24">
      <div ref={ref} className="reveal mx-auto max-w-6xl px-5 py-20">
        <p className="text-sm font-bold uppercase tracking-widest text-pink-600">Panduan Riset</p>
        <h2 className="mt-2 max-w-2xl font-display text-4xl font-semibold tracking-tight md:text-5xl">
          Empat langkah menuju <span className="hl-pink italic">referensi</span> yang kuat
        </h2>
        <ol className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li
              key={s.n}
              className={`rounded-2xl border-2 border-ink p-6 shadow-press transition-transform hover:-translate-y-1 ${
                i % 2 ? "bg-butter-100" : "bg-card"
              }`}
            >
              <span className="font-display text-4xl font-semibold italic text-pink-500">{s.n}</span>
              <h3 className="mt-4 text-lg font-bold">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
