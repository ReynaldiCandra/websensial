import type { Metadata } from "next";
import Link from "next/link";
import { demoSites } from "@/lib/data/demos";

export const metadata: Metadata = {
  title: "Demo Konsep Website — WEBSENSIAL",
  description: "Pilih contoh konsep website per kategori bisnis.",
  robots: { index: false, follow: false },
};

const priority = [
  "klinik",
  "properti",
  "travel",
  "interior",
  "dealer",
  "hotel-villa",
  "barbershop",
  "kafe",
  "glowra-skincare",
  "sora-soul",
  "lumiere-beauty",
  "peakwell-fitness",
  "eduloop-elearning",
  "seraphine-fashion",
];

export default function DemoIndexPage() {
  const ordered = [...demoSites].sort(
    (a, b) => priority.indexOf(a.slug) - priority.indexOf(b.slug),
  );

  return (
    <div className="min-h-screen bg-[#08080b] text-white">
      <div className="mx-auto w-full max-w-5xl px-5 py-14 sm:px-8 sm:py-20">
        <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-white/50">WEBSENSIAL · Demo konsep</p>
        <h1 className="mt-4 text-4xl font-bold leading-[1.02] tracking-[-0.045em] sm:text-6xl">
          Pilih kategori bisnisnya.
        </h1>
        <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/60 sm:text-base">
          Setiap tautan membuka contoh website lengkap dengan animasi, slider, dan tombol WhatsApp.
          Semua merek dan konten adalah contoh — bisa diganti dengan data bisnis Anda.
        </p>

        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {ordered.map((demo) => (
            <Link
              key={demo.slug}
              href={`/demo/${demo.slug}`}
              className="group relative overflow-hidden rounded-[1.75rem] border border-white/10 p-6 transition-transform duration-500 hover:-translate-y-1.5"
              style={{
                background: `radial-gradient(120% 100% at 15% 0%, color-mix(in srgb, ${demo.theme.accent} 38%, transparent), transparent 60%), linear-gradient(160deg, #1a1a20, #0d0d12)`,
              }}
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/30 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/70 backdrop-blur">
                <span className="h-1.5 w-1.5 rounded-full" style={{ background: demo.theme.accent }} />
                {demo.category}
              </span>
              <h2 className="mt-6 text-2xl font-bold tracking-tight">{demo.brand}</h2>
              <p className="mt-2 text-xs leading-relaxed text-white/60">{demo.hero.titleTop} {demo.hero.titleItalic}</p>
              <span className="mt-8 inline-flex items-center gap-2 text-sm font-semibold" style={{ color: demo.theme.accent }}>
                Buka demo
                <svg viewBox="0 0 24 24" className="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14" />
                  <path d="m13 6 6 6-6 6" />
                </svg>
              </span>
            </Link>
          ))}
        </div>

        <p className="mt-10 text-xs text-white/40">Demo konsep untuk penawaran klien. Bukan bisnis nyata.</p>
      </div>
    </div>
  );
}
