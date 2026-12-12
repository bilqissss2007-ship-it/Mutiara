import { useState } from "react";
import { useToast } from "./Toast";
import { useReveal } from "./useReveal";

const events = [
  { day: "16", month: "Des", title: "Kelas Literasi Informasi", meta: "Ruang Seminar Lt. 2 · 09.00–11.00", seats: 12 },
  { day: "18", month: "Des", title: "Workshop Mendeley untuk Skripsi", meta: "Lab Komputer Perpustakaan · 13.00–15.00", seats: 5 },
  { day: "21", month: "Des", title: "Klinik Menulis Artikel Jurnal", meta: "Daring via Zoom · 19.00–20.30", seats: 40 },
];

export default function Events() {
  const [joined, setJoined] = useState<string[]>([]);
  const toast = useToast();
  const ref = useReveal();

  const join = (title: string) => {
    if (joined.includes(title)) return;
    setJoined((list) => [...list, title]);
    toast(`Kamu terdaftar di “${title}”.`, "butter");
  };

  return (
    <section id="acara" className="scroll-mt-24 border-y-2 border-ink bg-butter-100">
      <div ref={ref} className="reveal mx-auto max-w-6xl px-5 py-20">
        <p className="text-sm font-bold uppercase tracking-widest text-pink-600">Kelas &amp; Acara</p>
        <h2 className="mt-2 font-display text-4xl font-semibold tracking-tight md:text-5xl">
          Belajar bareng <span className="hl-pink italic">pustakawan</span>
        </h2>
        <ul className="mt-12 flex flex-col gap-5">
          {events.map((e) => {
            const done = joined.includes(e.title);
            return (
              <li
                key={e.title}
                className="flex flex-col gap-5 rounded-2xl border-2 border-ink bg-card p-5 shadow-press sm:flex-row sm:items-center"
              >
                <div className="grid h-20 w-20 shrink-0 place-items-center rounded-xl border-2 border-ink bg-pink-200 text-center leading-none">
                  <div>
                    <p className="font-display text-3xl font-semibold">{e.day}</p>
                    <p className="mt-1 text-xs font-bold uppercase tracking-wider">{e.month}</p>
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold">{e.title}</h3>
                  <p className="mt-1 text-sm text-ink-soft">{e.meta}</p>
                  <p className="mt-1 text-xs font-bold text-pink-700">Sisa {done ? e.seats - 1 : e.seats} kursi</p>
                </div>
                <button onClick={() => join(e.title)} className={`btn ${done ? "btn-ghost" : "btn-light"}`} disabled={done}>
                  {done ? "Terdaftar ✓" : "Daftar"}
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
