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
  { label: "Koleksi", href: "#koleksi" },
  { label: "Lookbook", href: "#lookbook" },
  { label: "Kenapa kami", href: "#kenapa" },
  { label: "FAQ", href: "#faq" },
  { label: "Kontak", href: "#kontak" },
];

const SIZES = ["S", "M", "L", "Custom"];

function priceValue(price: string) {
  const digits = price.replace(/[^\d]/g, "");
  return digits ? Number(digits) : 0;
}

type CartItem = { name: string; price: string; qty: number };

export default function FashionSite({ data }: { data: DemoSiteData }) {
  const { theme, hero, values, services, slides, contact } = data;
  const whatsAppUrl = getDemoWhatsAppUrl(data);
  const [size, setSize] = useState("M");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [added, setAdded] = useState<string | null>(null);
  const categories = ["Semua", ...Array.from(new Set(services.items.map((item) => item.category).filter((value): value is string => Boolean(value))))];
  const fallbackImages = [hero.visual.image, ...values.items.map((item) => item.image)].filter((image): image is string => Boolean(image));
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

  return (
    <div className="demo-root min-h-screen" style={demoStyle(theme)}>
      <DemoNav data={data} links={LINKS} ctaLabel={hero.primaryCta} tone="glass" />

      {/* Hero editorial terang: teks kiri, foto kanan */}
      <section id="top" className="relative overflow-hidden">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 bg-cover bg-[position:82%_center]" style={{ backgroundImage: `url(${hero.background ?? hero.visual.image})` }} />
          <div className="absolute inset-0" style={{ background: `linear-gradient(100deg, var(--d-bg) 0%, color-mix(in srgb, var(--d-bg) 88%, transparent) 36%, color-mix(in srgb, var(--d-bg) 40%, transparent) 66%, color-mix(in srgb, var(--d-bg) 8%, transparent) 100%), linear-gradient(to top, var(--d-bg), transparent 26%)` }} />
          <div className="absolute inset-0" style={{ background: `radial-gradient(85% 65% at 5% 0%, color-mix(in srgb, ${theme.accent} 13%, transparent), transparent 62%), radial-gradient(65% 60% at 100% 15%, color-mix(in srgb, ${theme.accent2} 26%, transparent), transparent 65%)` }} />
          <div className="demo-grain absolute inset-0 opacity-45" />
        </div>
        <div className="relative mx-auto grid w-full max-w-6xl items-center gap-10 px-5 pt-10 pb-14 sm:px-8 sm:pt-14 sm:pb-20 lg:grid-cols-[1.05fr_0.95fr]">
          <Reveal>
            <p className="inline-flex items-center gap-2.5 rounded-full border border-[var(--d-line)] bg-white/70 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--d-muted)] backdrop-blur">
              <span className="demo-pulse-dot" aria-hidden="true" />
              {hero.badge}
            </p>
            <h1 className="demo-display mt-6 text-[clamp(3.2rem,8vw,6.4rem)] leading-[0.88] tracking-[-0.03em]">
              {hero.titleTop}
              <span className="demo-serif block" style={{ color: theme.accent }}>{hero.titleItalic}</span>
            </h1>
            <p className="mt-6 max-w-lg text-lg font-semibold leading-snug sm:text-2xl">{hero.titleBottom}</p>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-[var(--d-muted)] sm:text-base">{hero.text}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              {whatsAppUrl ? (
                <a href={whatsAppUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 rounded-full px-6 py-3.5 text-sm font-bold text-[var(--d-on-accent)] transition-transform hover:-translate-y-0.5" style={{ background: theme.accent }}>
                  <WhatsAppIcon className="h-4 w-4" />
                  {hero.primaryCta}
                </a>
              ) : null}
              <a href="#koleksi" className="inline-flex items-center gap-2 rounded-full border border-[var(--d-line)] bg-white/60 px-6 py-3.5 text-sm font-semibold transition-colors hover:border-[var(--d-accent)]/60">
                {hero.secondaryCta}
                <ArrowIcon className="h-4 w-4" />
              </a>
            </div>
            <div className="mt-8 flex flex-wrap gap-2.5">
              {hero.chips.map((chip) => (
                <span key={chip.label} className="rounded-2xl border border-[var(--d-line)] bg-white/70 px-4 py-2.5 text-xs leading-tight backdrop-blur">
                  <span className="block text-[9px] font-semibold uppercase tracking-[0.18em] text-[var(--d-muted)]">{chip.label}</span>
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
                className="aspect-[4/5] rounded-[2.2rem] border border-[var(--d-line)] shadow-[0_38px_80px_-48px_var(--d-glow)]"
              />
              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between gap-3 rounded-[1.4rem] border border-white/40 bg-white/80 p-4 backdrop-blur">
                <div>
                  <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-[var(--d-muted)]">Edisi terbaru</p>
                  <p className="mt-0.5 text-sm font-bold">Lookbook musim ini</p>
                </div>
                <a href="#lookbook" aria-label="Lihat lookbook" className="grid h-10 w-10 shrink-0 place-items-center rounded-full text-[var(--d-on-accent)]" style={{ background: theme.accent }}>
                  <ArrowIcon className="h-4 w-4 -rotate-45" />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <DemoMarquee items={data.marquee} />

      {/* Koleksi + pemilih ukuran */}
      <section id="koleksi" className="scroll-mt-28">
        <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
          <Reveal className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-xl">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--d-accent)]">{services.eyebrow}</p>
              <h2 className="mt-3 text-3xl font-bold tracking-[-0.04em] sm:text-5xl">{services.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--d-muted)]">{services.text}</p>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-8 lg:grid-cols-[1.5fr_0.8fr]">
            <ProductCatalog
              items={services.items}
              categories={categories}
              theme={theme}
              art={hero.visual.art}
              fallbackImages={fallbackImages}
              addedName={added}
              onAdd={addToCart}
            />

            <Reveal delay={0.1}>
              <aside className="demo-glass sticky top-28 rounded-[1.8rem] p-6" style={{ background: "color-mix(in srgb, var(--d-bg) 88%, transparent)" }}>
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
                <div className="mt-5 border-t border-[var(--d-line)] pt-4">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--d-muted)]">Pilih ukuran</p>
                  <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Pilih ukuran">
                    {SIZES.map((item) => {
                      const active = size === item;
                      return (
                        <button
                          key={item}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setSize(item)}
                          className="rounded-full border px-4 py-2 text-xs font-bold transition-colors"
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
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-[var(--d-line)] pt-4 text-sm font-bold">
                  <span>Total</span>
                  <span>{formatPrice(totalPrice.toLocaleString("id-ID"))}</span>
                </div>
                <div className="mt-5 flex flex-col gap-2">
                  {whatsAppUrl ? (
                    <a href={whatsAppUrl} target="_blank" rel="noopener noreferrer" className="inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3.5 text-sm font-bold text-[var(--d-on-accent)] transition-transform hover:-translate-y-0.5" style={{ background: theme.accent }}>
                      <WhatsAppIcon className="h-4 w-4" />
                      Tanya stok ukuran {size}
                    </a>
                  ) : null}
                  {cart.length > 0 ? (
                    <button type="button" onClick={() => setCart([])} className="rounded-full border border-[var(--d-line)] px-5 py-2.5 text-xs font-semibold text-[var(--d-muted)] transition-colors hover:text-[var(--d-ink)]">
                      Kosongkan keranjang
                    </button>
                  ) : null}
                </div>
                <p className="mt-3 text-[10px] leading-relaxed text-[var(--d-muted)]">
                  Pilihan produk dan ukuran adalah simulasi. Belum ada transaksi online di demo ini.
                </p>
              </aside>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Lookbook */}
      <section id="lookbook" className="scroll-mt-28 border-y border-[var(--d-line)]" style={{ background: `color-mix(in srgb, ${theme.accent} 4%, var(--d-bg))` }}>
        <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
          <Reveal className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--d-accent)]">{slides.eyebrow}</p>
              <h2 className="mt-3 text-3xl font-bold tracking-[-0.04em] sm:text-5xl">{slides.title}</h2>
            </div>
            <p className="max-w-sm text-sm text-[var(--d-muted)]">{slides.text}</p>
          </Reveal>
          <div className="mt-9 grid gap-4 sm:grid-cols-12">
            {slides.items.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.08} className={index === 0 ? "sm:col-span-7" : index === 1 ? "sm:col-span-5" : "sm:col-span-12"}>
                <figure className="demo-card group relative overflow-hidden rounded-[1.6rem]">
                  <ArtPanel art={item.art} image={item.image} label={`${item.title} — ${item.caption}`} className={index === 2 ? "aspect-[16/7]" : "aspect-[4/5]"} sizes={index === 0 ? "(max-width: 640px) 92vw, 55vw" : "(max-width: 640px) 92vw, 40vw"} />
                  <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
                  <figcaption className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-7">
                    <span className="demo-serif text-base" style={{ color: theme.accent2 }}>0{index + 1}</span>
                    <h3 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">{item.title}</h3>
                    <p className="mt-1 max-w-md text-xs text-white/75 sm:text-sm">{item.caption}</p>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Kenapa kami */}
      <section id="kenapa" className="scroll-mt-28">
        <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
            <Reveal>
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--d-accent)]">{values.eyebrow}</p>
              <h2 className="mt-3 text-3xl font-bold leading-[1.03] tracking-[-0.04em] sm:text-5xl">{values.title}</h2>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-[var(--d-muted)] sm:text-base">{values.text}</p>
            </Reveal>
            <div className="grid gap-4 sm:grid-cols-3">
              {values.items.map((item, index) => (
                <Reveal key={item.kicker} delay={index * 0.08}>
                  <article className="flex h-full flex-col">
                    <ArtPanel art={hero.visual.art} image={item.image} label={item.alt ?? item.title} className="aspect-[4/5] rounded-[1.4rem] border border-[var(--d-line)]" sizes="(max-width: 640px) 92vw, 30vw" />
                    <span className="demo-serif mt-4 text-2xl" style={{ color: theme.accent }}>{item.kicker}</span>
                    <h3 className="mt-1 text-base font-bold tracking-tight">{item.title}</h3>
                    <p className="mt-2 text-xs leading-relaxed text-[var(--d-muted)] sm:text-sm">{item.text}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto w-full max-w-6xl px-5 pb-16 sm:px-8">
        <Reveal>
          <DemoBanner data={data} />
        </Reveal>
      </div>

      <section id="faq" className="scroll-mt-28 border-y border-[var(--d-line)]" style={{ background: `color-mix(in srgb, ${theme.accent} 4%, var(--d-bg))` }}>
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
            <div className="grid items-center gap-8 overflow-hidden rounded-[2.25rem] border border-[var(--d-line)] px-6 py-12 sm:px-12 lg:grid-cols-[1.05fr_0.7fr_0.6fr]" style={{ background: `linear-gradient(135deg, color-mix(in srgb, ${theme.accent} 16%, var(--d-bg)), color-mix(in srgb, ${theme.accent2} 8%, var(--d-bg)))` }}>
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
