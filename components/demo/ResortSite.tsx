"use client";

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
  { label: "Kamar", href: "#kamar" },
  { label: "Fasilitas", href: "#fasilitas" },
  { label: "Galeri", href: "#galeri" },
  { label: "FAQ", href: "#faq" },
  { label: "Reservasi", href: "#kontak" },
];

export default function ResortSite({ data }: { data: DemoSiteData }) {
  const { theme, hero, values, services, slides, faq, contact } = data;
  const whatsAppUrl = getDemoWhatsAppUrl(data);

  return (
    <div className="demo-root min-h-screen" style={demoStyle(theme)}>
      <DemoNav data={data} links={LINKS} ctaLabel={hero.primaryCta} tone="glass" />

      {/* Hero tengah penuh foto + bar reservasi */}
      <section id="top" className="relative -mt-[68px] overflow-hidden">
        <HeroBackdrop image={hero.visual.image} art={hero.visual.art} label={hero.visual.alt} tone="center" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: `linear-gradient(180deg, transparent 55%, color-mix(in srgb, ${theme.ink} 55%, transparent) 100%)` }} />

        <div className="relative mx-auto w-full max-w-6xl px-5 sm:px-8">
          <Reveal className="flex min-h-[580px] flex-col items-center justify-center pt-32 pb-20 text-center text-white sm:min-h-[680px] sm:pb-24">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] backdrop-blur">
              <span className="demo-pulse-dot" aria-hidden="true" />
              {hero.badge}
            </p>
            <h1 className="demo-display mt-5 max-w-4xl text-[clamp(3rem,8vw,6.2rem)] leading-[0.9] tracking-[-0.03em] text-balance">
              {hero.titleTop}{" "}
              <span className="demo-serif block" style={{ color: theme.accent2 }}>{hero.titleItalic}</span>
            </h1>
            <p className="mt-5 max-w-xl text-base font-medium leading-snug text-white/95 sm:text-xl">{hero.titleBottom}</p>
            <p className="mt-2 max-w-lg text-sm leading-relaxed text-white/80 sm:text-base">{hero.text}</p>
            <div className="mt-7 flex flex-wrap justify-center gap-2.5">
              {hero.chips.map((chip) => (
                <span key={chip.label} className="rounded-2xl border border-white/20 bg-black/25 px-4 py-2.5 text-xs leading-tight text-white backdrop-blur">
                  <span className="block text-[9px] font-semibold uppercase tracking-[0.16em] text-white/60">{chip.label}</span>
                  <span className="mt-0.5 block font-bold">{chip.value}</span>
                </span>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              {whatsAppUrl ? (
                <a href={whatsAppUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 rounded-full px-6 py-3.5 text-sm font-bold text-[var(--d-on-accent)] shadow-lg transition-transform hover:-translate-y-0.5" style={{ background: theme.accent }}>
                  <WhatsAppIcon className="h-4 w-4" />
                  {hero.primaryCta}
                </a>
              ) : null}
              <a href="#kamar" className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-black/25 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur transition-colors hover:border-white/60">
                {hero.secondaryCta}
                <ArrowIcon className="h-4 w-4" />
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.14} className="relative z-10 -mt-14 px-1 pb-8 sm:-mt-16 sm:px-6">
            <div className="grid gap-3 rounded-[1.8rem] border border-[var(--d-line)] bg-white/95 p-4 shadow-[0_30px_70px_-38px_var(--d-glow)] backdrop-blur sm:grid-cols-[1fr_1fr_1fr_auto] sm:items-center">
              {[
                { label: "Check-in", value: "Pilih tanggal" },
                { label: "Check-out", value: "Pilih tanggal" },
                { label: "Tamu", value: "2 dewasa" },
              ].map((field) => (
                <div key={field.label} className="rounded-2xl px-4 py-2.5 sm:border-r sm:border-[var(--d-line)] sm:last:border-r-0">
                  <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-[var(--d-muted)]">{field.label}</p>
                  <p className="mt-0.5 text-sm font-semibold">{field.value}</p>
                </div>
              ))}
              {whatsAppUrl ? (
                <a href={whatsAppUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-2xl px-6 py-3.5 text-sm font-bold text-[var(--d-on-accent)] transition-transform hover:-translate-y-0.5" style={{ background: theme.accent }}>
                  <WhatsAppIcon className="h-4 w-4" />
                  {hero.primaryCta}
                </a>
              ) : null}
            </div>
          </Reveal>
        </div>
      </section>

      <DemoMarquee items={data.marquee} />

      {/* Fasilitas / keunggulan */}
      <section id="fasilitas" className="scroll-mt-28">
        <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[var(--d-accent)]">{values.eyebrow}</p>
            <h2 className="demo-display mt-3 text-4xl leading-[1.02] tracking-[-0.03em] sm:text-5xl">{values.title}</h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--d-muted)]">{values.text}</p>
          </Reveal>
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {values.items.map((item, index) => (
              <Reveal key={item.kicker} delay={index * 0.08}>
                <article className="demo-card flex h-full flex-col overflow-hidden rounded-[1.7rem]">
                  <ArtPanel
                    art={hero.visual.art}
                    image={item.image}
                    label={item.alt ?? item.title}
                    className="aspect-[4/3]"
                    sizes="(max-width: 640px) 92vw, 30vw"
                  />
                  <div className="flex flex-1 flex-col p-6">
                    <span className="inline-flex w-fit items-center gap-2 rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em]" style={{ background: `color-mix(in srgb, ${theme.accent} 12%, transparent)`, color: theme.accent }}>
                      {item.kicker}
                    </span>
                    <h3 className="mt-4 text-lg font-bold tracking-tight">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--d-muted)]">{item.text}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Kamar */}
      <section id="kamar" className="scroll-mt-28 border-y border-[var(--d-line)]" style={{ background: `color-mix(in srgb, ${theme.accent} 4%, var(--d-bg))` }}>
        <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
          <Reveal className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[var(--d-accent)]">{services.eyebrow}</p>
              <h2 className="demo-display mt-3 text-4xl leading-[1.02] tracking-[-0.03em] sm:text-5xl">{services.title}</h2>
            </div>
            <p className="max-w-xs text-sm text-[var(--d-muted)]">{services.text}</p>
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.items.map((item, index) => (
              <Reveal key={item.name} delay={Math.min(index * 0.05, 0.25)}>
                <article className="demo-card group relative flex h-full min-h-[420px] flex-col justify-end overflow-hidden rounded-[1.8rem] text-white">
                  <ArtPanel
                    art={slides.items[index % slides.items.length]?.art ?? ""}
                    image={slides.items[index % slides.items.length]?.image}
                    label={`${item.name} — ${hero.visual.alt}`}
                    className="absolute inset-0"
                    sizes="(max-width: 640px) 92vw, 30vw"
                  />
                  <div aria-hidden="true" className="absolute inset-0" style={{ background: `linear-gradient(180deg, color-mix(in srgb, ${theme.ink} 10%, transparent) 0%, color-mix(in srgb, ${theme.ink} 35%, transparent) 45%, color-mix(in srgb, ${theme.ink} 92%, transparent) 100%)` }} />
                  {item.tag ? (
                    <span className="absolute left-4 top-4 rounded-full px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--d-on-accent)]" style={{ background: theme.accent2 }}>
                      {item.tag}
                    </span>
                  ) : null}
                  <div className="relative flex flex-col p-6">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/70">{item.meta}</p>
                    <h3 className="demo-display mt-2 text-3xl leading-tight">{item.name}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/80">{item.desc}</p>
                    <div className="mt-5 flex items-end justify-between gap-3 border-t border-white/20 pt-4">
                      <div>
                        <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-white/60">Contoh tarif</p>
                        <p className="mt-0.5 text-2xl font-extrabold tracking-tight">{formatPrice(item.price)}</p>
                      </div>
                      {whatsAppUrl ? (
                        <a href={whatsAppUrl} target="_blank" rel="noopener noreferrer" aria-label={`${hero.primaryCta} — ${item.name}`} className="grid h-10 w-10 shrink-0 place-items-center rounded-full text-[var(--d-on-accent)] transition-transform hover:scale-105" style={{ background: theme.accent2 }}>
                          <ArrowIcon className="h-4 w-4 -rotate-45" />
                        </a>
                      ) : null}
                    </div>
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
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[var(--d-accent)]">{slides.eyebrow}</p>
              <h2 className="demo-display mt-3 text-4xl leading-[1.02] tracking-[-0.03em] sm:text-5xl">{slides.title}</h2>
            </div>
            <p className="max-w-sm text-sm text-[var(--d-muted)]">{slides.text}</p>
          </Reveal>
          <div className="mt-8 grid gap-4 sm:grid-cols-12">
            {slides.items.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.08} className={index === 0 ? "sm:col-span-7" : "sm:col-span-5"}>
                <figure className="demo-card relative overflow-hidden rounded-[1.7rem]">
                  <ArtPanel art={item.art} image={item.image} label={`${item.title} — ${item.caption}`} className={index === 0 ? "aspect-[4/3] sm:aspect-[16/10]" : "aspect-[4/3]"} sizes={index === 0 ? "(max-width: 640px) 92vw, 55vw" : "(max-width: 640px) 92vw, 40vw"} />
                  <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent p-5 text-white">
                    <h3 className="text-base font-bold">{item.title}</h3>
                    <p className="mt-1 text-xs opacity-85">{item.caption}</p>
                  </figcaption>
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
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[var(--d-accent)]">{faq.eyebrow}</p>
            <h2 className="demo-display mt-3 text-4xl leading-[1.02] tracking-[-0.03em] sm:text-5xl">{faq.title}</h2>
          </Reveal>
          <Reveal delay={0.08}>
            <DemoFaq data={data} />
          </Reveal>
        </div>
      </section>

      {/* Kontak / reservasi */}
      <section id="kontak" className="scroll-mt-28">
        <div className="mx-auto w-full max-w-6xl px-5 pb-16 sm:px-8">
          <Reveal>
            <div className="grid gap-8 rounded-[2.25rem] p-6 sm:p-12 lg:grid-cols-[1.05fr_0.7fr_0.8fr] lg:items-center" style={{ background: `linear-gradient(135deg, ${theme.accent} 0%, color-mix(in srgb, ${theme.accent} 55%, ${theme.ink}) 100%)`, color: "#ffffff" }}>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.22em] opacity-80">{contact.eyebrow}</p>
                <h2 className="demo-display mt-3 text-4xl leading-[1.02] tracking-[-0.03em] sm:text-5xl">{contact.title}</h2>
                <p className="mt-3 max-w-md text-sm leading-relaxed opacity-90">{contact.text}</p>
                <div className="mt-6 flex flex-wrap gap-x-8 gap-y-2 text-xs opacity-90">
                  {contact.hours.map((row) => (
                    <p key={row.label}>
                      <span className="opacity-75">{row.label}:</span> <strong>{row.value}</strong>
                    </p>
                  ))}
                  <p>{contact.address}</p>
                </div>
                <p className="mt-3 text-[11px] opacity-75">{contact.note}</p>
              </div>
              <div className="relative overflow-hidden rounded-[1.5rem] border border-white/25 shadow-2xl">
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
                  <a href={whatsAppUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 rounded-full bg-white px-6 py-3.5 text-sm font-bold text-[var(--d-ink)] shadow-xl transition-transform hover:-translate-y-0.5">
                    <WhatsAppIcon className="h-4 w-4" />
                    {hero.primaryCta}
                  </a>
                ) : null}
                <DemoBackLink className="text-current" />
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
