"use client";

import { useState } from "react";
import Reveal from "@/components/motion/Reveal";
import type { DemoSiteData } from "@/lib/data/demos";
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
  HeroBackdrop,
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

export default function FashionSite({ data }: { data: DemoSiteData }) {
  const { theme, hero, values, services, slides, contact } = data;
  const whatsAppUrl = getDemoWhatsAppUrl(data);
  const [size, setSize] = useState("M");
  const [picked, setPicked] = useState(services.items[0]?.name ?? "");
  const pickedService = services.items.find((item) => item.name === picked) ?? services.items[0];

  return (
    <div className="demo-root min-h-screen" style={demoStyle(theme)}>
      <DemoNav data={data} links={LINKS} ctaLabel={hero.primaryCta} tone="glass" />

      {/* Hero editorial penuh */}
      <section id="top" className="relative -mt-[68px] overflow-hidden">
        <HeroBackdrop image={hero.visual.image} art={hero.visual.art} label={hero.visual.alt} tone="dark" />
        <div className="relative mx-auto flex min-h-[620px] w-full max-w-6xl flex-col justify-end px-5 pt-32 pb-14 sm:min-h-[720px] sm:px-8 sm:pb-20">
          <Reveal className="max-w-3xl">
            <p className="demo-glass inline-flex items-center gap-2.5 rounded-full px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-white/75">
              <span className="demo-pulse-dot" aria-hidden="true" />
              {hero.badge}
            </p>
            <h1 className="mt-6 text-[clamp(3rem,9vw,7rem)] font-bold leading-[0.86] tracking-[-0.055em] text-white">
              {hero.titleTop}
              <span className="demo-serif block" style={{ color: theme.accent }}>{hero.titleItalic}</span>
            </h1>
            <div className="mt-8 grid gap-6 border-t border-white/15 pt-6 sm:grid-cols-[1fr_auto] sm:items-end">
              <div>
                <p className="max-w-lg text-lg font-medium leading-snug text-white sm:text-2xl">{hero.titleBottom}</p>
                <p className="mt-2 max-w-lg text-sm leading-relaxed text-white/70">{hero.text}</p>
              </div>
              <div className="flex flex-wrap gap-3">
                {whatsAppUrl ? (
                  <a href={whatsAppUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 rounded-full px-6 py-3.5 text-sm font-bold text-[var(--d-on-accent)] transition-transform hover:-translate-y-0.5" style={{ background: theme.accent }}>
                    <WhatsAppIcon className="h-4 w-4" />
                    {hero.primaryCta}
                  </a>
                ) : null}
                <a href="#koleksi" className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/30 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur transition-colors hover:border-[var(--d-accent)]/60">
                  {hero.secondaryCta}
                  <ArrowIcon className="h-4 w-4" />
                </a>
              </div>
            </div>
            <div className="mt-8 flex flex-wrap gap-2.5">
              {hero.chips.map((chip) => (
                <span key={chip.label} className="rounded-2xl border border-white/15 bg-black/35 px-4 py-2.5 text-xs leading-tight text-white backdrop-blur">
                  <span className="block text-[9px] font-semibold uppercase tracking-[0.16em] text-white/55">{chip.label}</span>
                  <span className="mt-0.5 block font-bold">{chip.value}</span>
                </span>
              ))}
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

          <div className="mt-10 grid gap-8 lg:grid-cols-[1.4fr_0.7fr]">
            <div className="grid gap-4 sm:grid-cols-2">
              {services.items.map((service, index) => {
                const active = picked === service.name;
                const image = values.items[index % values.items.length]?.image ?? hero.visual.image;
                return (
                  <Reveal key={service.name} delay={Math.min(index * 0.05, 0.2)}>
                    <button
                      type="button"
                      onClick={() => setPicked(service.name)}
                      aria-pressed={active}
                      className="demo-card flex h-full w-full flex-col overflow-hidden rounded-[1.6rem] text-left"
                      style={active ? { borderColor: theme.accent } : undefined}
                    >
                      <ArtPanel art={hero.visual.art} image={image} label={service.name} className="aspect-[4/5]" sizes="(max-width: 640px) 92vw, 34vw" />
                      <div className="flex flex-1 flex-col p-5 sm:p-6">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--d-muted)]">{service.meta}</span>
                          {service.tag ? (
                            <span className="rounded-full px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.12em]" style={{ background: `color-mix(in srgb, ${theme.accent} 18%, transparent)`, color: theme.accent }}>
                              {service.tag}
                            </span>
                          ) : null}
                        </div>
                        <h3 className="mt-2 text-lg font-bold tracking-tight">{service.name}</h3>
                        <p className="mt-1.5 flex-1 text-xs leading-relaxed text-[var(--d-muted)] sm:text-sm">{service.desc}</p>
                        <div className="mt-4 flex items-center justify-between border-t border-[var(--d-line)] pt-4">
                          <span className="text-lg font-extrabold tracking-tight">{formatPrice(service.price)}</span>
                          <span className="inline-flex items-center gap-1.5 text-xs font-bold" style={{ color: active ? theme.accent : theme.muted }}>
                            {active ? "Dipilih" : "Lihat"}
                            <ArrowIcon className="h-3.5 w-3.5 -rotate-45" />
                          </span>
                        </div>
                      </div>
                    </button>
                  </Reveal>
                );
              })}
            </div>

            <Reveal delay={0.1}>
              <aside className="demo-glass sticky top-28 rounded-[1.8rem] p-6" style={{ background: "color-mix(in srgb, var(--d-ink) 55%, transparent)" }}>
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--d-accent)]">Pilihan Anda</p>
                <h3 className="mt-2 text-xl font-bold tracking-tight">{pickedService?.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--d-muted)]">{pickedService?.desc}</p>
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
                <div className="mt-5 flex items-center justify-between border-t border-[var(--d-line)] pt-4 text-sm">
                  <span className="text-[var(--d-muted)]">Harga contoh</span>
                  <span className="font-extrabold">{pickedService ? formatPrice(pickedService.price) : ""}</span>
                </div>
                {whatsAppUrl ? (
                  <a href={whatsAppUrl} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3.5 text-sm font-bold text-[var(--d-on-accent)] transition-transform hover:-translate-y-0.5" style={{ background: theme.accent }}>
                    <WhatsAppIcon className="h-4 w-4" />
                    Tanya stok ukuran {size}
                  </a>
                ) : null}
                <p className="mt-3 text-[10px] leading-relaxed text-[var(--d-muted)]">
                  Pilihan produk dan ukuran adalah simulasi. Belum ada transaksi online di demo ini.
                </p>
              </aside>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Lookbook */}
      <section id="lookbook" className="scroll-mt-28 border-y border-[var(--d-line)] bg-white/[0.03]">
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

      <section id="faq" className="scroll-mt-28 border-y border-[var(--d-line)] bg-white/[0.03]">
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
