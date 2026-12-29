"use client";

import { useState } from "react";
import Reveal from "@/components/motion/Reveal";
import type { DemoSiteData, DemoService } from "@/lib/data/demos";
import ProductCatalog from "./ProductCatalog";
import {
  ArtPanel,
  ArrowIcon,
  DemoBackLink,
  DemoBanner,
  DemoFaq,
  DemoFooter,
  DemoMarquee,
  DemoNav,
  FloatingWhatsApp,
  WhatsAppIcon,
  demoStyle,
  formatPrice,
  getDemoWhatsAppUrl,
} from "./ui";

const LINKS = [
  { label: "Kenapa Glowra", href: "#kenapa" },
  { label: "Produk", href: "#produk" },
  { label: "Suasana", href: "#suasana" },
  { label: "FAQ", href: "#faq" },
  { label: "Kontak", href: "#kontak" },
];

const FILTERS = ["Semua", "Wajah", "Perlindungan", "Tubuh", "Set"];

function priceValue(price: string) {
  const digits = price.replace(/[^\d]/g, "");
  return digits ? Number(digits) : 0;
}

type CartItem = { name: string; price: string; qty: number };

export default function SkincareSite({ data }: { data: DemoSiteData }) {
  const { theme, hero, values, services, slides, contact } = data;
  const whatsAppUrl = getDemoWhatsAppUrl(data);
  const [filter, setFilter] = useState("Semua");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [added, setAdded] = useState<string | null>(null);
  const products = filter === "Semua" ? services.items : services.items.filter((item) => item.category === filter);
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cart.reduce((sum, item) => sum + priceValue(item.price) * item.qty, 0);
  const fallbackImages = values.items.map((item) => item.image).filter((image): image is string => Boolean(image));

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

  return (
    <div className="demo-root min-h-screen" style={demoStyle(theme)}>
      <DemoMarquee items={data.marquee} className="fixed inset-x-0 top-0 z-[60]" />
      <div className="pt-12">
        <DemoNav data={data} links={LINKS} ctaLabel={hero.primaryCta} tone="plain" />
      </div>

      {/* Hero split: teks kiri, foto produk kanan */}
      <section id="top" className="relative overflow-hidden">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 bg-cover bg-[position:78%_center]" style={{ backgroundImage: `url(${hero.background ?? hero.visual.image})` }} />
          <div className="absolute inset-0" style={{ background: `linear-gradient(100deg, var(--d-bg) 0%, color-mix(in srgb, var(--d-bg) 90%, transparent) 36%, color-mix(in srgb, var(--d-bg) 45%, transparent) 64%, color-mix(in srgb, var(--d-bg) 12%, transparent) 100%), linear-gradient(to top, var(--d-bg), transparent 26%)` }} />
          <div className="demo-grain absolute inset-0 opacity-40" />
          <div className="demo-blob demo-blob-a -left-24 top-10 h-72 w-72 opacity-20" />
          <div className="demo-blob demo-blob-b -right-16 bottom-0 h-80 w-80 opacity-25" />
        </div>
        <div className="relative mx-auto grid w-full max-w-6xl items-center gap-10 px-5 pt-10 pb-16 sm:px-8 sm:pt-16 lg:grid-cols-[1.05fr_0.95fr]">
          <Reveal>
            <p className="inline-flex items-center gap-2 rounded-full border border-[var(--d-line)] bg-white/70 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--d-muted)]">
              <span className="demo-pulse-dot" aria-hidden="true" />
              {hero.badge}
            </p>
            <h1 className="mt-5 text-[clamp(2.6rem,6vw,4.7rem)] font-bold leading-[0.95] tracking-[-0.05em]">
              {hero.titleTop}
              <span className="demo-serif block" style={{ color: theme.accent }}>{hero.titleItalic}</span>
            </h1>
            <p className="mt-4 max-w-lg text-base font-medium leading-snug sm:text-xl">{hero.titleBottom}</p>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-[var(--d-muted)] sm:text-base">{hero.text}</p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              {whatsAppUrl ? (
                <a href={whatsAppUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 rounded-full px-6 py-3.5 text-sm font-bold text-[var(--d-on-accent)] transition-transform hover:-translate-y-0.5" style={{ background: theme.accent }}>
                  <WhatsAppIcon className="h-4 w-4" />
                  {hero.primaryCta}
                </a>
              ) : null}
              <a href="#produk" className="inline-flex items-center gap-2 rounded-full border border-[var(--d-line)] px-6 py-3.5 text-sm font-semibold transition-colors hover:border-[var(--d-accent)]/60">
                {hero.secondaryCta}
                <ArrowIcon className="h-4 w-4" />
              </a>
            </div>
            <div className="mt-8 flex flex-wrap gap-2.5">
              {hero.chips.map((chip) => (
                <span key={chip.label} className="rounded-2xl border border-[var(--d-line)] bg-white/60 px-4 py-2.5 text-xs leading-tight">
                  <span className="block text-[9px] font-semibold uppercase tracking-[0.16em] text-[var(--d-muted)]">{chip.label}</span>
                  <span className="mt-0.5 block font-bold">{chip.value}</span>
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="relative">
              <ArtPanel
                art={hero.visual.art}
                image={hero.visual.image}
                label={hero.visual.alt}
                priority
                sizes="(max-width: 1024px) 92vw, 46vw"
                className="demo-hero-visual aspect-[4/5] rounded-[2.2rem] border border-[var(--d-line)] shadow-[0_36px_80px_-48px_var(--d-glow)] sm:aspect-[5/5]"
              />
              <div className="demo-glass absolute bottom-5 left-5 right-5 flex items-center justify-between gap-3 rounded-[1.4rem] p-4" style={{ background: "color-mix(in srgb, var(--d-bg) 84%, transparent)" }}>
                <div>
                  <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-[var(--d-muted)]">Rutinitas pagi</p>
                  <p className="mt-0.5 text-sm font-bold">Cleanser · Serum · Moisturizer · SPF</p>
                </div>
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full text-[var(--d-on-accent)]" style={{ background: theme.accent }}>
                  <ArrowIcon className="h-4 w-4 -rotate-45" />
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Kenapa Glowra */}
      <section id="kenapa" className="scroll-mt-28 border-y border-[var(--d-line)] bg-white/45">
        <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
            <Reveal>
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--d-accent)]">{values.eyebrow}</p>
              <h2 className="mt-3 text-3xl font-bold leading-[1.03] tracking-[-0.04em] sm:text-5xl">{values.title}</h2>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-[var(--d-muted)] sm:text-base">{values.text}</p>
            </Reveal>
            <div className="grid gap-4 sm:grid-cols-3">
              {values.items.map((item, index) => (
                <Reveal key={item.kicker} delay={index * 0.08}>
                  <article className="demo-card flex h-full flex-col overflow-hidden rounded-[1.6rem] bg-white/55">
                    <ArtPanel art={hero.visual.art} image={item.image} label={item.alt ?? item.title} className="aspect-[4/3]" sizes="(max-width: 640px) 92vw, 30vw" />
                    <div className="flex flex-1 flex-col p-5">
                      <span className="demo-serif text-2xl" style={{ color: theme.accent }}>{item.kicker}</span>
                      <h3 className="mt-2 text-base font-bold tracking-tight">{item.title}</h3>
                      <p className="mt-2 text-xs leading-relaxed text-[var(--d-muted)]">{item.text}</p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Produk + filter */}
      <section id="produk" className="scroll-mt-28">
        <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
          <Reveal className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-xl">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--d-accent)]">{services.eyebrow}</p>
              <h2 className="mt-3 text-3xl font-bold tracking-[-0.04em] sm:text-5xl">{services.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--d-muted)]">{services.text}</p>
            </div>
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter produk">
              {FILTERS.map((name) => {
                const active = filter === name;
                return (
                  <button
                    key={name}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(name)}
                    className="rounded-full border px-4 py-2 text-xs font-semibold transition-colors"
                    style={{
                      borderColor: active ? theme.accent : theme.line,
                      background: active ? theme.accent : "transparent",
                      color: active ? theme.onAccent : theme.ink,
                    }}
                  >
                    {name}
                  </button>
                );
              })}
            </div>
          </Reveal>

          <div className="mt-10 grid gap-8 lg:grid-cols-[1.5fr_0.8fr]">
            <ProductCatalog
              items={products}
              theme={theme}
              art={hero.visual.art}
              fallbackImages={fallbackImages}
              addedName={added}
              onAdd={addToCart}
            />

            <aside className="demo-glass sticky top-28 h-fit rounded-[1.8rem] p-6" style={{ background: "color-mix(in srgb, var(--d-bg) 86%, transparent)" }}>
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--d-accent)]">Keranjang demo</p>
              <h3 className="mt-2 text-xl font-bold tracking-tight">Pilihan Anda · {totalQty} item</h3>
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
          </div>
          <p className="mt-5 text-[11px] text-[var(--d-muted)]">Contoh konsep. Harga, diskon, dan produk dapat diganti dengan katalog resmi Anda.</p>
        </div>
      </section>

      {/* Galeri */}
      <section id="suasana" className="scroll-mt-28 border-y border-[var(--d-line)] bg-white/45">
        <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <Reveal className="max-w-xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--d-accent)]">{slides.eyebrow}</p>
            <h2 className="mt-3 text-3xl font-bold tracking-[-0.04em] sm:text-4xl">{slides.title}</h2>
            <p className="mt-3 text-sm text-[var(--d-muted)]">{slides.text}</p>
          </Reveal>
          <div className="mt-9 grid gap-4 sm:grid-cols-3">
            {slides.items.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.08}>
                <figure className="demo-card overflow-hidden rounded-[1.6rem] bg-white/70">
                  <ArtPanel art={item.art} image={item.image} label={`${item.title} — ${item.caption}`} className={index === 0 ? "aspect-[4/3]" : "aspect-[4/5]"} sizes="(max-width: 640px) 92vw, 30vw" />
                  <figcaption className="p-5">
                    <h3 className="text-sm font-bold">{item.title}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--d-muted)]">{item.caption}</p>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8">
        <Reveal>
          <DemoBanner data={data} />
        </Reveal>
      </div>

      <section id="faq" className="scroll-mt-28 border-t border-[var(--d-line)]">
        <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--d-accent)]">{data.faq.eyebrow}</p>
            <h2 className="mt-3 text-3xl font-bold tracking-[-0.04em] sm:text-4xl">{data.faq.title}</h2>
          </Reveal>
          <Reveal delay={0.08}>
            <DemoFaq data={data} />
          </Reveal>
        </div>
      </section>

      <section id="kontak" className="scroll-mt-28">
        <div className="mx-auto w-full max-w-6xl px-5 pb-16 sm:px-8">
          <Reveal>
            <div className="grid items-center gap-8 rounded-[2.25rem] border border-[var(--d-line)] px-6 py-12 sm:px-12 lg:grid-cols-[1fr_0.7fr_0.6fr]" style={{ background: `linear-gradient(135deg, color-mix(in srgb, ${theme.accent} 14%, white), color-mix(in srgb, ${theme.accent2} 20%, white))` }}>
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
