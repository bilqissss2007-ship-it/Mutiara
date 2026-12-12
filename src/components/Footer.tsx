import { useState, type FormEvent } from "react";
import { useToast } from "./Toast";

export default function Footer() {
  const [email, setEmail] = useState("");
  const toast = useToast();

  const subscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    toast("Terima kasih! Info koleksi baru akan dikirim ke email kamu.");
    setEmail("");
  };

  return (
    <footer className="pink-dotted-bg border-t-2 border-ink bg-ink text-paper">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <p className="font-display text-2xl font-semibold">
            Pustaka<span className="italic text-pink-300">Edu</span>
          </p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-paper/75">
            Perpustakaan digital untuk mahasiswa dan dosen. Dapatkan kabar koleksi baru dan jadwal kelas setiap bulan.
          </p>
          <form onSubmit={subscribe} className="mt-6 flex max-w-sm gap-2">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="email@kampus.ac.id"
              aria-label="Email"
              className="min-w-0 flex-1 rounded-full border-2 border-paper bg-transparent px-4 py-2.5 text-sm outline-none placeholder:text-paper/50 focus:border-butter-300"
            />
            <button type="submit" className="btn btn-light !px-5 !py-2.5">
              Langganan
            </button>
          </form>
        </div>
        <div>
          <p className="text-sm font-bold uppercase tracking-widest text-butter-300">Jelajahi</p>
          <ul className="mt-4 space-y-2 text-sm text-paper/80">
            <li><a href="#koleksi" className="hover:text-pink-300">Koleksi</a></li>
            <li><a href="#panduan" className="hover:text-pink-300">Panduan Riset</a></li>
            <li><a href="#acara" className="hover:text-pink-300">Kelas &amp; Acara</a></li>
            <li><a href="#faq" className="hover:text-pink-300">FAQ</a></li>
          </ul>
        </div>
        <div>
          <p className="text-sm font-bold uppercase tracking-widest text-butter-300">Jam Layanan</p>
          <ul className="mt-4 space-y-2 text-sm text-paper/80">
            <li>Senin–Jumat · 08.00–20.00</li>
            <li>Sabtu · 09.00–15.00</li>
            <li>Koleksi digital · 24 jam</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-paper/15 py-5 text-center text-xs text-paper/60">
        © {new Date().getFullYear()} PustakaEdu. Dibuat untuk civitas akademika.
      </div>
    </footer>
  );
}
