"use client";

import { useState } from "react";
import Reveal from "@/components/motion/Reveal";
import type { DemoService, DemoTheme } from "@/lib/data/demos";
import { ArtPanel, CheckIcon, formatPrice } from "./ui";

function HeartIcon({ filled, className = "h-4 w-4" }: { filled: boolean; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 20.5s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 2.7c0 5.6-7.5 10.2-7.5 10.2Z" />
    </svg>
  );
}

function PlusIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}

export default function ProductCatalog({
  items,
  categories,
  theme,
  art,
  fallbackImages,
  addedName,
  onAdd,
}: {
  items: DemoService[];
  /** Optional category filters. Omit to render the items as-is. */
  categories?: string[];
  theme: DemoTheme;
  art: string;
  fallbackImages: string[];
  addedName?: string | null;
  onAdd: (service: DemoService) => void;
}) {
  const [filter, setFilter] = useState("Semua");
  const [favorites, setFavorites] = useState<string[]>([]);
  const list = !categories || filter === "Semua" ? items : items.filter((item) => item.category === filter);

  function toggleFavorite(name: string) {
    setFavorites((current) => (current.includes(name) ? current.filter((item) => item !== name) : [...current, name]));
  }

  return (
    <div className="min-w-0">
      {categories ? (
        <div className="mb-6 flex flex-col gap-4 border-b border-[var(--d-line)] pb-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter kategori produk">
            {categories.map((item) => {
              const active = filter === item;
              return (
                <button
                  key={item}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(item)}
                  className="rounded-full border px-4 py-2 text-[11px] font-bold uppercase tracking-[0.12em] transition-colors"
                  style={{
                    borderColor: active ? theme.accent : theme.line,
                    background: active ? theme.accent : "transparent",
                    color: active ? theme.onAccent : theme.ink,
                  }}
                >
                  {item}
                </button>
              );
            })}
          </div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--d-muted)]">
            {list.length} item · {favorites.length} favorit
          </p>
        </div>
      ) : null}

      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
        {list.map((service, index) => {
          const isAdded = addedName === service.name;
          const isFavorite = favorites.includes(service.name);
          const image = service.image ?? fallbackImages[index % fallbackImages.length];
          return (
            <Reveal key={service.name} delay={Math.min(index * 0.05, 0.2)}>
              <article className="demo-card flex h-full flex-col overflow-hidden rounded-[1.4rem] sm:rounded-[1.6rem]">
                <div className="relative">
                  <ArtPanel art={art} image={image} label={service.name} className="aspect-[4/5]" sizes="(max-width: 640px) 46vw, 28vw" />
                  {service.discount ? (
                    <span className="absolute left-2.5 top-2.5 rounded-full px-2.5 py-1 text-[9px] font-bold sm:left-3 sm:top-3 sm:px-3 sm:py-1.5 sm:text-[10px]" style={{ background: "color-mix(in srgb, var(--d-ink) 78%, transparent)", color: "#fff" }}>
                      {service.discount}
                    </span>
                  ) : null}
                  <button
                    type="button"
                    aria-label={isFavorite ? `Hapus ${service.name} dari favorit` : `Simpan ${service.name} ke favorit`}
                    aria-pressed={isFavorite}
                    onClick={() => toggleFavorite(service.name)}
                    className="absolute right-2.5 top-2.5 grid h-8 w-8 place-items-center rounded-full bg-white/90 text-[var(--d-ink)] shadow-sm backdrop-blur transition-transform hover:scale-105 sm:right-3 sm:top-3 sm:h-9 sm:w-9"
                    style={isFavorite ? { color: theme.accent } : undefined}
                  >
                    <HeartIcon filled={isFavorite} className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  </button>
                  {service.color ? (
                    <span className="absolute bottom-2.5 left-2.5 max-w-[75%] truncate rounded-full bg-white/90 px-2.5 py-1 text-[8px] font-bold uppercase tracking-[0.1em] text-[var(--d-ink)] backdrop-blur sm:bottom-3 sm:left-3 sm:px-3 sm:text-[9px] sm:tracking-[0.12em]">
                      {service.color}
                    </span>
                  ) : null}
                </div>
                <div className="flex flex-1 flex-col p-3.5 sm:p-5">
                  <span className="text-[8px] font-semibold uppercase tracking-[0.16em] text-[var(--d-muted)] sm:text-[9px] sm:tracking-[0.18em]">{service.category ?? service.meta}</span>
                  <h3 className="demo-serif mt-1 text-base font-bold leading-tight tracking-tight sm:mt-1.5 sm:text-xl">{service.name}</h3>
                  <p className="mt-1.5 line-clamp-2 flex-1 text-[11px] leading-relaxed text-[var(--d-muted)] sm:text-xs">{service.desc}</p>
                  <div className="mt-3 flex items-center justify-between gap-2 sm:mt-4">
                    <span className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                      <span className="text-sm font-extrabold tracking-tight sm:text-lg">{formatPrice(service.price)}</span>
                      {service.oldPrice ? (
                        <span className="text-[10px] text-[var(--d-muted)] line-through sm:text-[11px]">{formatPrice(service.oldPrice)}</span>
                      ) : null}
                    </span>
                    <button
                      type="button"
                      onClick={() => onAdd(service)}
                      aria-label={`Tambah ${service.name} ke keranjang`}
                      className="grid h-8 w-8 shrink-0 place-items-center rounded-full transition-transform hover:-translate-y-0.5 sm:h-9 sm:w-9"
                      style={isAdded ? { background: theme.accent2, color: theme.ink } : { background: theme.accent, color: theme.onAccent }}
                    >
                      {isAdded ? <CheckIcon className="h-3.5 w-3.5 sm:h-4 sm:w-4" /> : <PlusIcon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />}
                    </button>
                  </div>
                  <p className="mt-2.5 text-[9px] text-[var(--d-muted)] sm:mt-3 sm:text-[10px]">
                    {service.reviews ?? 0} ulasan · {service.sold ?? 0} terjual · Stok {service.stock ?? 0}
                  </p>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </div>
  );
}
