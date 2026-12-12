import { useEffect, useRef, useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import Collection from "./components/Collection";
import ResearchGuide from "./components/ResearchGuide";
import Events from "./components/Events";
import Faq from "./components/Faq";
import Footer from "./components/Footer";
import { ToastProvider } from "./components/Toast";

function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 640);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Kembali ke atas"
      className={`fixed bottom-6 right-6 z-40 grid h-12 w-12 place-items-center rounded-full border-2 border-ink bg-butter-300 shadow-press transition-all duration-300 hover:-translate-y-1 hover:bg-butter-200 ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 19V5M6 11l6-6 6 6" />
      </svg>
    </button>
  );
}

export default function App() {
  const searchRef = useRef<HTMLInputElement>(null);

  const exploreCollection = () => {
    document.getElementById("koleksi")?.scrollIntoView({ behavior: "smooth" });
    window.setTimeout(() => searchRef.current?.focus({ preventScroll: true }), 650);
  };

  return (
    <ToastProvider>
      <div className="min-h-screen bg-paper text-ink">
        <Navbar />
        <main>
          <Hero onExplore={exploreCollection} />
          <Stats />
          <Collection searchRef={searchRef} />
          <ResearchGuide />
          <Events />
          <Faq />
        </main>
        <Footer />
        <BackToTop />
      </div>
    </ToastProvider>
  );
}
