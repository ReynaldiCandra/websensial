"use client";

import { useState } from "react";
import Reveal from "@/components/motion/Reveal";
import type { DemoSiteData, DemoService } from "@/lib/data/demos";
import {
  ArtPanel,
  ArrowIcon,
  CheckIcon,
  DemoBackLink,
  DemoBanner,
  DemoFaq,
  DemoFooter,
  DemoMarquee,
  DemoNav,
  FloatingWhatsApp,
  HeroBackdrop,
  WhatsAppIcon,
  demoStyle,
  formatPrice,
  getDemoWhatsAppUrl,
} from "./ui";

const LINKS = [
  { label: "Kenapa kami", href: "#kenapa" },
  { label: "Koleksi", href: "#koleksi" },
  { label: "Galeri", href: "#galeri" },
  { label: "FAQ", href: "#faq" },
  { label: "Kontak", href: "#kontak" },
];

function priceValue(price: string) {
  const digits = price.replace(/[^\d]/g, "");
  return digits ? Number(digits) : 0;
}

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

type CartItem = { name: string; price: string; qty: number };

export default function ShopSite({ data }: { data: DemoSiteData }) {
  const { theme, hero, values, services, slides, contact } = data;
  const whatsAppUrl = getDemoWhatsAppUrl(data);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [added, setAdded] = useState<string | null>(null);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [category, setCategory] = useState("Semua");

  const categories = [
    "Semua",
    ...Array.from(new Set(services.items.map((item) => item.category).filter((value): value is string => Boolean(value)))),
  ];
  const visibleItems = category === "Semua" ? services.items : services.items.filter((item) => item.category === category);

  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cart.reduce((sum, item) => sum + priceValue(item.price) * item.qty, 0);

  function addToCart(service: DemoService) {
    setCart((current) => {
      const existing = current.find((item) => item.name === service.name);
      if (existing) {
        return current.map((item) => (item.name === service.name ? { ...item, qty: item.qty + 1 } : item));
      }
      return [...current, { name: service.name, price: service.price, qty: 1 }];
    });
    setAdded(service.name);
    window.setTimeout(() => setAdded((name) => (name === service.name ? null : name)), 1600);
  }

  function changeQty(name: string, delta: number) {
    setCart((current) =>
      current
        .map((item) => (item.name === name ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0),
    );
  }

  function toggleFavorite(name: string) {
    setFavorites((current) => (current.includes(name) ? current.filter((item) => item !== name) : [...current, name]));
  }

  return (
    <div className="demo-root min-h-screen" style={demoStyle(theme)}>
      <DemoNav data={data} links={LINKS} ctaLabel={hero.primaryCta} tone="plain" />

      {/* Hero toko */}
      <section id="top" className="relative -mt-[68px] overflow-hidden">
        <HeroBackdrop image={hero.visual.image} art={hero.visual.art} label={hero.visual.alt} tone="light" />
        <div className="relative mx-auto grid min-h-[560px] w-full max-w-6xl items-center gap-8 px-5 pt-32 pb-16 sm:px-8 sm:pt-36 lg:grid-cols-[1.05fr_0.95fr]">
          <Reveal>
            <p className="inline-flex items-center gap-2 rounded-full border border-[var(--d-line)] bg-white/70 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--d-muted)] backdrop-blur">
              <span className="demo-pulse-dot" aria-hidden="true" />
              {hero.badge}
            </p>
            <h1 className="mt-6 text-[clamp(2.7rem,6.4vw,5rem)] font-bold leading-[0.94] tracking-[-0.055em]">
              {hero.titleTop}
              <span className="demo-serif block" style={{ color: theme.accent }}>{hero.titleItalic}</span>
            </h1>
            <p className="mt-4 max-w-lg text-base font-medium leading-snug sm:text-xl">{hero.titleBottom}</p>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-[var(--d-muted)] sm:text-base">{hero.text}</p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              {whatsAppUrl ? (
                <a href={whatsAppUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 rounded-full px-6 py-3.5 text-sm font-bold text-[var(--d-on-accent)] transition-transform hover:-translate-y-0.5" style={{ background: theme.accent }}>
                  <WhatsAppIcon className="h-4 w-4" />
                  {hero.primaryCta}
                </a>
              ) : null}
              <a href="#koleksi" className="inline-flex items-center gap-2 rounded-full border border-[var(--d-line)] bg-white/50 px-6 py-3.5 text-sm font-semibold backdrop-blur transition-colors hover:border-[var(--d-accent)]/60">
                {hero.secondaryCta}
                <ArrowIcon className="h-4 w-4" />
              </a>
            </div>
            <div className="mt-8 flex flex-wrap gap-2.5">
              {hero.chips.map((chip) => (
                <span key={chip.label} className="rounded-2xl border border-[var(--d-line)] bg-white/65 px-4 py-2.5 text-xs leading-tight backdrop-blur">
                  <span className="block text-[9px] font-semibold uppercase tracking-[0.16em] text-[var(--d-muted)]">{chip.label}</span>
                  <span className="mt-0.5 block font-bold">{chip.value}</span>
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1} className="hidden lg:block">
            <div className="relative ml-auto w-[88%]">
              <ArtPanel art={hero.visual.art} image={slides.items[1]?.image} label={slides.items[1]?.title ?? hero.visual.alt} sizes="40vw" className="aspect-[4/5] rounded-[2rem] border border-[var(--d-line)] shadow-[0_36px_80px_-44px_var(--d-glow)]" />
              <div className="demo-glass absolute -left-8 bottom-8 rounded-[1.4rem] p-4" style={{ background: "color-mix(in srgb, var(--d-bg) 88%, transparent)" }}>
                <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-[var(--d-muted)]">Edisi terbatas</p>
                <p className="mt-1 text-sm font-bold">Koleksi Golden Hour</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <DemoMarquee items={data.marquee} />

      {/* Kenapa kami */}
      <section id="kenapa" className="scroll-mt-28">
        <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--d-accent)]">{values.eyebrow}</p>
            <h2 className="mt-3 text-3xl font-bold tracking-[-0.04em] sm:text-5xl">{values.title}</h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--d-muted)]">{values.text}</p>
          </Reveal>
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {values.items.map((item, index) => (
              <Reveal key={item.kicker} delay={index * 0.08}>
                <article className="demo-card flex h-full flex-col overflow-hidden rounded-[1.6rem] bg-white/55">
                  <ArtPanel art={hero.visual.art} image={item.image} label={item.alt ?? item.title} className="aspect-[4/3]" sizes="(max-width: 640px) 92vw, 30vw" />
                  <div className="p-6">
                    <span className="demo-serif text-2xl" style={{ color: theme.accent }}>{item.kicker}</span>
                    <h3 className="mt-2 text-base font-bold tracking-tight">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--d-muted)]">{item.text}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Koleksi + keranjang demo */}
      <section id="koleksi" className="scroll-mt-28 border-y border-[var(--d-line)] bg-white/45">
        <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
          <Reveal className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-xl">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--d-accent)]">{services.eyebrow}</p>
              <h2 className="mt-3 text-3xl font-bold tracking-[-0.04em] sm:text-5xl">{services.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--d-muted)]">{services.text}</p>
            </div>
            <div className="flex items-center gap-3 rounded-full border border-[var(--d-line)] bg-white/70 px-5 py-3 backdrop-blur">
              <span className="grid h-9 w-9 place-items-center rounded-full text-[var(--d-on-accent)]" style={{ background: theme.accent }}>
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M6 7h12l1 13H5L6 7Z" /><path d="M9 7V5a3 3 0 0 1 6 0v2" />
                </svg>
              </span>
              <span className="text-xs leading-tight">
                <span className="block font-bold">{totalQty} item</span>
                <span className="text-[var(--d-muted)]">{formatPrice(totalPrice.toLocaleString("id-ID"))}</span>
              </span>
            </div>
          </Reveal>

          <div className="mt-8 flex flex-col gap-4 border-b border-[var(--d-line)] pb-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter kategori produk">
              {categories.map((item) => {
                const active = category === item;
                return (
                  <button
                    key={item}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setCategory(item)}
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
              {visibleItems.length} item · {favorites.length} favorit
            </p>
          </div>

          <div className="mt-8 grid gap-8 lg:grid-cols-[1.5fr_0.8fr]">
            <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
              {visibleItems.map((service, index) => {
                const isAdded = added === service.name;
                const isFavorite = favorites.includes(service.name);
                const image = service.image ?? values.items[index % values.items.length]?.image ?? hero.visual.image;
                return (
                  <Reveal key={service.name} delay={Math.min(index * 0.05, 0.2)}>
                    <article className="demo-card flex h-full flex-col overflow-hidden rounded-[1.4rem] bg-white/70 sm:rounded-[1.6rem]">
                      <div className="relative">
                        <ArtPanel art={hero.visual.art} image={image} label={service.name} className="aspect-[4/5]" sizes="(max-width: 640px) 46vw, 28vw" />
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
                            onClick={() => addToCart(service)}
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

            <Reveal delay={0.1}>
              <aside className="demo-glass sticky top-28 rounded-[1.8rem] p-6" style={{ background: "color-mix(in srgb, var(--d-bg) 86%, transparent)" }}>
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--d-accent)]">Keranjang demo</p>
                <h3 className="mt-2 text-xl font-bold tracking-tight">Pilihan Anda</h3>
                {cart.length === 0 ? (
                  <p className="mt-4 text-sm leading-relaxed text-[var(--d-muted)]">
                    Keranjang masih kosong. Tekan tombol <strong>+</strong> pada produk untuk mencoba alur belanja.
                  </p>
                ) : (
                  <ul className="mt-4 space-y-3">
                    {cart.map((item) => (
                      <li key={item.name} className="flex items-center justify-between gap-3 border-b border-[var(--d-line)] pb-3">
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold">{item.name}</p>
                          <p className="text-xs text-[var(--d-muted)]">{formatPrice(item.price)}</p>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <button type="button" aria-label={`Kurangi ${item.name}`} onClick={() => changeQty(item.name, -1)} className="grid h-7 w-7 place-items-center rounded-full border border-[var(--d-line)] text-sm font-bold">−</button>
                          <span className="w-5 text-center text-xs font-bold tabular-nums">{item.qty}</span>
                          <button type="button" aria-label={`Tambah ${item.name}`} onClick={() => changeQty(item.name, 1)} className="grid h-7 w-7 place-items-center rounded-full border border-[var(--d-line)] text-sm font-bold">+</button>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
                <div className="mt-4 flex items-center justify-between text-sm font-bold">
                  <span>Total</span>
                  <span>{formatPrice(totalPrice.toLocaleString("id-ID"))}</span>
                </div>
                <div className="mt-5 flex flex-col gap-2">
                  {whatsAppUrl ? (
                    <a href={whatsAppUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-xs font-bold text-[var(--d-on-accent)] transition-transform hover:-translate-y-0.5" style={{ background: theme.accent }}>
                      <WhatsAppIcon className="h-3.5 w-3.5" />
                      Tanya &amp; pesan via WhatsApp
                    </a>
                  ) : null}
                  {cart.length > 0 ? (
                    <button type="button" onClick={() => setCart([])} className="rounded-full border border-[var(--d-line)] px-5 py-2.5 text-xs font-semibold text-[var(--d-muted)] transition-colors hover:text-[var(--d-ink)]">
                      Kosongkan keranjang
                    </button>
                  ) : null}
                </div>
                <p className="mt-4 text-[10px] leading-relaxed text-[var(--d-muted)]">
                  Simulasi keranjang di browser. Belum ada pembayaran online atau pesanan nyata di demo ini.
                </p>
              </aside>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Galeri */}
      <section id="galeri" className="scroll-mt-28">
        <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
          <Reveal className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--d-accent)]">{slides.eyebrow}</p>
              <h2 className="mt-3 text-3xl font-bold tracking-[-0.04em] sm:text-5xl">{slides.title}</h2>
            </div>
            <p className="max-w-sm text-sm text-[var(--d-muted)]">{slides.text}</p>
          </Reveal>
          <div className="mt-9 grid gap-4 sm:grid-cols-3">
            {slides.items.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.08}>
                <figure className={index === 1 ? "sm:mt-8" : undefined}>
                  <ArtPanel art={item.art} image={item.image} label={`${item.title} — ${item.caption}`} className={`rounded-[1.6rem] border border-[var(--d-line)] ${index === 1 ? "aspect-[3/4]" : "aspect-[4/5]"}`} sizes="(max-width: 640px) 92vw, 30vw" />
                  <figcaption className="mt-3 flex items-baseline justify-between gap-3 border-t border-[var(--d-line)] pt-3">
                    <span className="text-sm font-bold">{item.title}</span>
                    <span className="text-[10px] tabular-nums text-[var(--d-muted)]">0{index + 1}</span>
                  </figcaption>
                  <p className="mt-1 text-xs text-[var(--d-muted)]">{item.caption}</p>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto w-full max-w-6xl px-5 pb-16 sm:px-8">
        <Reveal>
          <DemoBanner data={data} />
        </Reveal>
      </div>

      <section id="faq" className="scroll-mt-28 border-y border-[var(--d-line)] bg-white/45">
        <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--d-accent)]">{data.faq.eyebrow}</p>
            <h2 className="mt-3 text-3xl font-bold tracking-[-0.04em] sm:text-5xl">{data.faq.title}</h2>
          </Reveal>
          <Reveal delay={0.08}>
            <DemoFaq data={data} />
          </Reveal>
        </div>
      </section>

      <section id="kontak" className="scroll-mt-28">
        <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8">
          <Reveal>
            <div className="grid items-center gap-8 rounded-[2.25rem] border border-[var(--d-line)] bg-white/60 px-6 py-12 sm:px-12 lg:grid-cols-[1fr_0.7fr_0.6fr]">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--d-accent)]">{contact.eyebrow}</p>
                <h2 className="mt-3 text-3xl font-bold leading-tight tracking-[-0.04em] sm:text-5xl">{contact.title}</h2>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-[var(--d-muted)]">{contact.text}</p>
                <div className="mt-6 flex flex-wrap gap-x-8 gap-y-2 text-xs text-[var(--d-muted)]">
                  {contact.hours.map((row) => (
                    <p key={row.label}>
                      <span className="opacity-75">{row.label}:</span> <strong className="text-[var(--d-ink)]">{row.value}</strong>
                    </p>
                  ))}
                  <p>{contact.address}</p>
                </div>
                <p className="mt-3 text-[11px] text-[var(--d-muted)]">{contact.note}</p>
              </div>
              <ArtPanel art={hero.visual.art} image={contact.image} label={contact.alt ?? `${data.brand} — ${data.category}`} className="aspect-[4/3] rounded-[1.6rem] border border-[var(--d-line)]" sizes="(max-width: 1024px) 92vw, 30vw" />
              <div className="flex flex-col items-start gap-4 lg:items-end">
                {whatsAppUrl ? (
                  <a href={whatsAppUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 rounded-full px-6 py-3.5 text-sm font-bold text-[var(--d-on-accent)] transition-transform hover:-translate-y-0.5" style={{ background: theme.accent }}>
                    <WhatsAppIcon className="h-4 w-4" />
                    {hero.primaryCta}
                  </a>
                ) : null}
                <DemoBackLink />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <DemoFooter data={data} />
      <FloatingWhatsApp data={data} label={hero.primaryCta} />
    </div>
  );
}
