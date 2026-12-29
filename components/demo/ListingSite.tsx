"use client";

import Reveal from "@/components/motion/Reveal";
import type { DemoSiteData } from "@/lib/data/demos";
import {
  ArtPanel,
  ArrowIcon,
  DemoBackLink,
  DemoFaq,
  DemoFooter,
  DemoMarquee,
  DemoBanner,
  DemoNav,
  FloatingWhatsApp,
  WhatsAppIcon,
  demoStyle,
  formatPrice,
  getDemoWhatsAppUrl,
} from "./ui";

const LINKS = [
  { label: "Listing", href: "#listing" },
  { label: "Keunggulan", href: "#keunggulan" },
  { label: "Galeri", href: "#galeri" },
  { label: "FAQ", href: "#faq" },
  { label: "Kontak", href: "#kontak" },
];

export default function ListingSite({ data }: { data: DemoSiteData }) {
  const { theme, hero, values, services, slides, faq, contact } = data;
  const whatsAppUrl = getDemoWhatsAppUrl(data);
  const [featured, ...rest] = services.items;
  const restImages = [slides.items[1]?.image, "/demo/properti-g3.jpg", values.items[0]?.image, values.items[1]?.image, contact.image];

  return (
    <div className="demo-root min-h-screen" style={demoStyle(theme)}>
      <DemoNav data={data} links={LINKS} ctaLabel={hero.primaryCta} tone="glass" />

      {/* Hero editorial terang: teks kiri, foto kanan */}
      <section id="top" className="relative overflow-hidden">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 bg-cover bg-[position:80%_center]" style={{ backgroundImage: `url(${hero.background ?? hero.visual.image})` }} />
          <div className="absolute inset-0" style={{ background: `linear-gradient(100deg, var(--d-bg) 0%, color-mix(in srgb, var(--d-bg) 90%, transparent) 36%, color-mix(in srgb, var(--d-bg) 42%, transparent) 66%, color-mix(in srgb, var(--d-bg) 8%, transparent) 100%), linear-gradient(to top, var(--d-bg), transparent 26%)` }} />
          <div className="absolute inset-0" style={{ background: `radial-gradient(90% 70% at 8% 0%, color-mix(in srgb, ${theme.accent} 12%, transparent), transparent 62%), radial-gradient(70% 60% at 100% 20%, color-mix(in srgb, ${theme.accent2} 22%, transparent), transparent 65%)` }} />
          <div className="demo-grain absolute inset-0 opacity-50" />
        </div>

        <div className="relative mx-auto w-full max-w-6xl px-5 pt-10 pb-16 sm:px-8 sm:pt-14 sm:pb-20">
          <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
            <Reveal>
              <p className="flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.22em] text-[var(--d-accent)]">
                <span className="h-px w-8 bg-[var(--d-accent)]" aria-hidden="true" />
                {hero.badge}
              </p>
              <h1 className="demo-display mt-5 text-[clamp(3rem,7vw,5.6rem)] leading-[0.92] tracking-[-0.03em] text-balance">
                {hero.titleTop}{" "}
                <span className="demo-serif block" style={{ color: theme.accent }}>{hero.titleItalic}</span>
              </h1>
              <p className="mt-6 max-w-lg text-lg font-semibold leading-snug sm:text-xl">{hero.titleBottom}</p>
              <p className="mt-3 max-w-lg text-sm leading-relaxed text-[var(--d-muted)] sm:text-base">{hero.text}</p>
              <div className="mt-7 flex flex-wrap gap-3">
                {whatsAppUrl ? (
                  <a href={whatsAppUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 rounded-full px-6 py-3.5 text-sm font-bold text-[var(--d-on-accent)] transition-transform hover:-translate-y-0.5" style={{ background: theme.accent }}>
                    <WhatsAppIcon className="h-4 w-4" />
                    {hero.primaryCta}
                  </a>
                ) : null}
                <a href="#listing" className="inline-flex items-center gap-2 rounded-full border border-[var(--d-line)] bg-white/60 px-6 py-3.5 text-sm font-semibold transition-colors hover:border-[var(--d-accent)]/60">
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
                  className="aspect-[4/5] rounded-[2.2rem] border border-[var(--d-line)] shadow-[0_40px_80px_-48px_var(--d-glow)]"
                />
                <div className="demo-glass absolute bottom-5 left-5 right-5 flex items-center justify-between gap-3 rounded-[1.4rem] p-4" style={{ background: "color-mix(in srgb, white 84%, transparent)" }}>
                  <div>
                    <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-[var(--d-muted)]">Tur properti</p>
                    <p className="mt-0.5 text-sm font-bold">Foto, denah, dan harga dalam satu halaman</p>
                  </div>
                  <a href="#listing" aria-label="Lihat listing" className="grid h-10 w-10 shrink-0 place-items-center rounded-full text-[var(--d-on-accent)]" style={{ background: theme.accent }}>
                    <ArrowIcon className="h-4 w-4 -rotate-45" />
                  </a>
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.16} className="mt-10">
            <div className="grid gap-3 rounded-[1.6rem] border border-[var(--d-line)] bg-white/80 p-3 shadow-[0_28px_60px_-42px_var(--d-glow)] backdrop-blur sm:grid-cols-[1.2fr_1fr_1fr_auto] sm:items-center">
              {[
                { label: "Lokasi", value: "Kota atau area" },
                { label: "Tipe properti", value: "Rumah / ruko / tanah" },
                { label: "Budget", value: "Pilih kisaran harga" },
              ].map((field) => (
                <div key={field.label} className="rounded-2xl px-4 py-3 sm:border-r sm:border-[var(--d-line)] sm:last:border-r-0">
                  <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-[var(--d-muted)]">{field.label}</p>
                  <p className="mt-0.5 text-sm font-semibold">{field.value}</p>
                </div>
              ))}
              <a href="#listing" className="inline-flex items-center justify-center gap-2 rounded-2xl px-6 py-3.5 text-sm font-bold text-[var(--d-on-accent)]" style={{ background: theme.accent }}>
                Cari listing
                <ArrowIcon className="h-4 w-4" />
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <DemoMarquee items={data.marquee} />

      {/* Listing unggulan */}
      <section id="listing" className="scroll-mt-28">
        <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <Reveal className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--d-accent)]">
                <span className="h-px w-8 bg-[var(--d-accent)]" aria-hidden="true" />
                {services.eyebrow}
              </p>
              <h2 className="demo-display mt-3 text-4xl leading-[1.02] tracking-[-0.03em] sm:text-5xl">{services.title}</h2>
            </div>
            <p className="max-w-xs text-sm text-[var(--d-muted)]">{services.text}</p>
          </Reveal>

          <div className="mt-9 grid gap-5">
            {featured ? (
              <Reveal>
                <article className="demo-card grid overflow-hidden rounded-[2rem] lg:grid-cols-[1.1fr_1fr]">
                  <ArtPanel art={slides.items[0]?.art ?? ""} image={slides.items[0]?.image} label={hero.visual.alt} className="min-h-[260px] lg:min-h-[420px]" sizes="(max-width: 1024px) 92vw, 50vw">
                    {featured.tag ? (
                      <span className="absolute left-5 top-5 rounded-full px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--d-on-accent)]" style={{ background: theme.accent }}>
                        {featured.tag}
                      </span>
                    ) : null}
                  </ArtPanel>
                  <div className="flex flex-col justify-between gap-6 p-6 sm:p-8">
                    <div>
                      {featured.meta ? <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--d-muted)]">{featured.meta}</span> : null}
                      <h3 className="demo-display mt-3 text-4xl leading-[1.02] sm:text-5xl">{featured.name}</h3>
                      <p className="mt-3 max-w-md text-sm leading-relaxed text-[var(--d-muted)]">{featured.desc}</p>
                    </div>
                    <div className="flex flex-wrap items-end justify-between gap-4 border-t border-[var(--d-line)] pt-5">
                      <div>
                        <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--d-muted)]">Harga contoh</p>
                        <p className="mt-1 text-3xl font-extrabold tracking-tight">{formatPrice(featured.price)}</p>
                      </div>
                      {whatsAppUrl ? (
                        <a href={whatsAppUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full px-5 py-3 text-xs font-bold text-[var(--d-on-accent)] transition-transform hover:-translate-y-0.5" style={{ background: theme.accent }}>
                          {hero.primaryCta}
                          <ArrowIcon className="h-3.5 w-3.5" />
                        </a>
                      ) : null}
                    </div>
                  </div>
                </article>
              </Reveal>
            ) : null}

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {rest.map((item, index) => (
                <Reveal key={item.name} delay={Math.min(index * 0.05, 0.25)}>
                  <article className="demo-card flex h-full flex-col overflow-hidden rounded-[1.6rem]">
                    <div className="relative">
                      <ArtPanel
                        art={hero.visual.art}
                        image={restImages[index % restImages.length]}
                        label={`${item.name} — contoh tampilan`}
                        className="aspect-[4/3]"
                        sizes="(max-width: 640px) 92vw, 30vw"
                      />
                      <span className="absolute right-3 top-3 rounded-full bg-white/90 px-3 py-1 text-[10px] font-bold text-[var(--d-ink)] backdrop-blur">{formatPrice(item.price)}</span>
                    </div>
                    <div className="flex flex-1 flex-col p-5 sm:p-6">
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-[10px] font-semibold tabular-nums text-[var(--d-muted)]">{String(index + 2).padStart(2, "0")}</span>
                        {item.meta ? <span className="rounded-full border border-[var(--d-line)] px-2.5 py-1 text-[10px] font-medium text-[var(--d-muted)]">{item.meta}</span> : null}
                      </div>
                      <h3 className="mt-4 text-lg font-bold tracking-tight">{item.name}</h3>
                      <p className="mt-2 flex-1 text-xs leading-relaxed text-[var(--d-muted)] sm:text-sm">{item.desc}</p>
                      <div className="mt-5 flex items-center justify-between border-t border-[var(--d-line)] pt-4">
                        <span className="text-xs font-semibold text-[var(--d-muted)]">Lihat detail</span>
                        <span aria-hidden="true" className="grid h-9 w-9 place-items-center rounded-full text-[var(--d-on-accent)]" style={{ background: theme.accent }}>
                          <ArrowIcon className="h-4 w-4 -rotate-45" />
                        </span>
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Keunggulan */}
      <section id="keunggulan" className="scroll-mt-28 border-y border-[var(--d-line)]" style={{ background: `color-mix(in srgb, ${theme.accent} 5%, var(--d-bg))` }}>
        <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <Reveal className="max-w-2xl">
            <p className="flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--d-accent)]">
              <span className="h-px w-8 bg-[var(--d-accent)]" aria-hidden="true" />
              {values.eyebrow}
            </p>
            <h2 className="demo-display mt-3 text-4xl leading-[1.02] tracking-[-0.03em] sm:text-5xl">{values.title}</h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--d-muted)]">{values.text}</p>
          </Reveal>
          <div className="mt-10 grid gap-5 sm:grid-cols-3">
            {values.items.map((item, index) => (
              <Reveal key={item.kicker} delay={index * 0.08}>
                <article className="demo-card flex h-full flex-col overflow-hidden rounded-[1.6rem] bg-white/60">
                  <ArtPanel art={hero.visual.art} image={item.image} label={item.alt ?? item.title} className="aspect-[4/3]" sizes="(max-width: 640px) 92vw, 30vw" />
                  <div className="flex flex-1 flex-col p-6">
                    <span className="demo-display text-3xl" style={{ color: theme.accent }}>{item.kicker}</span>
                    <h3 className="mt-2 text-lg font-bold tracking-tight">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--d-muted)]">{item.text}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Galeri */}
      <section id="galeri" className="scroll-mt-28">
        <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <Reveal className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--d-accent)]">
                <span className="h-px w-8 bg-[var(--d-accent)]" aria-hidden="true" />
                {slides.eyebrow}
              </p>
              <h2 className="demo-display mt-3 text-4xl leading-[1.02] tracking-[-0.03em] sm:text-5xl">{slides.title}</h2>
            </div>
            <p className="max-w-sm text-sm text-[var(--d-muted)]">{slides.text}</p>
          </Reveal>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {slides.items.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.08}>
                <figure>
                  <ArtPanel art={item.art} image={item.image} label={`${item.title} — ${item.caption}`} className="aspect-[4/3] rounded-[1.6rem] border border-[var(--d-line)]" sizes="(max-width: 640px) 92vw, 30vw" />
                  <figcaption className="mt-3 flex items-baseline justify-between gap-3">
                    <span className="text-sm font-bold">{item.title}</span>
                    <span className="text-[10px] tabular-nums text-[var(--d-muted)]">{String(index + 1).padStart(2, "0")}</span>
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

      {/* FAQ */}
      <section id="faq" className="scroll-mt-28 border-t border-[var(--d-line)]">
        <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <p className="flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--d-accent)]">
              <span className="h-px w-8 bg-[var(--d-accent)]" aria-hidden="true" />
              {faq.eyebrow}
            </p>
            <h2 className="demo-display mt-3 text-4xl leading-[1.02] tracking-[-0.03em] sm:text-5xl">{faq.title}</h2>
          </Reveal>
          <Reveal delay={0.08}>
            <DemoFaq data={data} />
          </Reveal>
        </div>
      </section>

      {/* Kontak */}
      <section id="kontak" className="scroll-mt-28">
        <div className="mx-auto w-full max-w-6xl px-5 pb-16 sm:px-8">
          <Reveal>
            <div
              className="relative overflow-hidden rounded-[2.25rem] px-6 py-12 sm:px-12 sm:py-14"
              style={{ background: `linear-gradient(125deg, ${theme.ink} 0%, color-mix(in srgb, ${theme.accent} 55%, ${theme.ink}) 100%)`, color: theme.bg }}
            >
              <div aria-hidden="true" className="absolute -right-20 -top-20 h-64 w-64 rounded-full border border-white/10" />
              <div className="relative grid gap-8 lg:grid-cols-[1.05fr_0.7fr_0.8fr] lg:items-center">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] opacity-70">{contact.eyebrow}</p>
                  <h2 className="demo-display mt-3 text-4xl leading-[1.02] tracking-[-0.03em] sm:text-5xl">{contact.title}</h2>
                  <p className="mt-3 max-w-md text-sm leading-relaxed opacity-80">{contact.text}</p>
                </div>
                <div className="relative overflow-hidden rounded-[1.5rem] border border-white/15 shadow-2xl">
                  <ArtPanel
                    art={hero.visual.art}
                    image={contact.image}
                    label={contact.alt ?? `${data.brand} — ${data.category}`}
                    className="aspect-[4/3]"
                    sizes="(max-width: 1024px) 92vw, 30vw"
                  />
                </div>
                <div className="flex flex-col items-start gap-3 lg:items-end">
                  {whatsAppUrl ? (
                    <a href={whatsAppUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 rounded-full px-6 py-3.5 text-sm font-bold text-[var(--d-on-accent)]" style={{ background: theme.accent2 }}>
                      <WhatsAppIcon className="h-4 w-4" />
                      {hero.primaryCta}
                    </a>
                  ) : null}
                  <DemoBackLink className="text-[var(--d-bg)]" />
                </div>
              </div>
              <div className="relative mt-8 flex flex-wrap gap-x-8 gap-y-3 border-t border-white/15 pt-5 text-xs opacity-85">
                {contact.hours.map((row) => (
                  <p key={row.label}>
                    <span className="opacity-70">{row.label}:</span> <strong>{row.value}</strong>
                  </p>
                ))}
                <p>{contact.address}</p>
              </div>
            </div>
          </Reveal>
          <p className="mt-4 text-[11px] text-[var(--d-muted)]">{contact.note}</p>
        </div>
      </section>

      <DemoFooter data={data} />
      <FloatingWhatsApp data={data} label={hero.primaryCta} />
    </div>
  );
}
