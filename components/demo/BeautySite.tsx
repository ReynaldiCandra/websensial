"use client";

import { useState } from "react";
import Reveal from "@/components/motion/Reveal";
import type { DemoSiteData } from "@/lib/data/demos";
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
  { label: "Perawatan", href: "#perawatan" },
  { label: "Kenapa kami", href: "#kenapa" },
  { label: "Galeri", href: "#galeri" },
  { label: "FAQ", href: "#faq" },
  { label: "Kontak", href: "#kontak" },
];

export default function BeautySite({ data }: { data: DemoSiteData }) {
  const { theme, hero, values, services, slides, contact } = data;
  const whatsAppUrl = getDemoWhatsAppUrl(data);
  const [selected, setSelected] = useState(services.items[0]?.name ?? "");
  const selectedService = services.items.find((item) => item.name === selected) ?? services.items[0];

  return (
    <div className="demo-root min-h-screen" style={demoStyle(theme)}>
      <DemoNav data={data} links={LINKS} ctaLabel={hero.primaryCta} tone="plain" />

      {/* Hero: foto kanan berbentuk lengkung */}
      <section id="top" className="relative -mt-[68px] overflow-hidden">
        <HeroBackdrop image={hero.visual.image} art={hero.visual.art} label={hero.visual.alt} tone="light" />
        <div className="relative mx-auto grid w-full max-w-6xl items-center gap-10 px-5 pt-32 pb-14 sm:px-8 sm:pt-36 lg:grid-cols-[1fr_0.9fr]">
          <Reveal>
            <p className="inline-flex items-center gap-2 rounded-full border border-[var(--d-line)] bg-white/70 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--d-muted)] backdrop-blur">
              <span className="demo-pulse-dot" aria-hidden="true" />
              {hero.badge}
            </p>
            <h1 className="mt-6 text-[clamp(2.7rem,6.5vw,5rem)] font-bold leading-[0.94] tracking-[-0.05em]">
              {hero.titleTop}
              <span className="demo-serif block" style={{ color: theme.accent }}>{hero.titleItalic}</span>
            </h1>
            <p className="mt-4 max-w-lg text-lg font-medium leading-snug sm:text-2xl">{hero.titleBottom}</p>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-[var(--d-muted)] sm:text-base">{hero.text}</p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              {whatsAppUrl ? (
                <a href={whatsAppUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 rounded-full px-6 py-3.5 text-sm font-bold text-[var(--d-on-accent)] shadow-[0_18px_40px_-18px_var(--d-glow)] transition-transform hover:-translate-y-0.5" style={{ background: theme.accent }}>
                  <WhatsAppIcon className="h-4 w-4" />
                  {hero.primaryCta}
                </a>
              ) : null}
              <a href="#perawatan" className="inline-flex items-center gap-2 rounded-full border border-[var(--d-line)] bg-white/50 px-6 py-3.5 text-sm font-semibold backdrop-blur transition-colors hover:border-[var(--d-accent)]/60">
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
            <div className="relative mx-auto w-[80%]">
              <ArtPanel art={hero.visual.art} image={hero.visual.image} label={hero.visual.alt} priority sizes="38vw" className="aspect-[3/4] rounded-t-[10rem] rounded-b-[2rem] border border-[var(--d-line)] shadow-[0_36px_80px_-44px_var(--d-glow)]" />
              <span className="demo-glass absolute -left-10 top-16 rounded-full px-4 py-2 text-[11px] font-semibold" style={{ background: "color-mix(in srgb, var(--d-bg) 88%, transparent)" }}>
                Ruang privat · tenang
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      <DemoMarquee items={data.marquee} />

      {/* Perawatan */}
      <section id="perawatan" className="scroll-mt-28">
        <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
          <Reveal className="max-w-xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--d-accent)]">{services.eyebrow}</p>
            <h2 className="mt-3 text-3xl font-bold tracking-[-0.04em] sm:text-5xl">{services.title}</h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--d-muted)]">{services.text}</p>
          </Reveal>

          <div className="mt-10 grid gap-8 lg:grid-cols-[1.35fr_0.65fr]">
            <div className="grid gap-3 sm:grid-cols-2">
              {services.items.map((service, index) => {
                const active = selected === service.name;
                return (
                  <Reveal key={service.name} delay={Math.min(index * 0.05, 0.2)}>
                    <button
                      type="button"
                      onClick={() => setSelected(service.name)}
                      aria-pressed={active}
                      className="demo-card flex h-full w-full flex-col rounded-[1.5rem] p-5 text-left sm:p-6"
                      style={active ? { borderColor: theme.accent, background: `color-mix(in srgb, ${theme.accent} 8%, white)` } : undefined}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          {service.tag ? (
                            <span className="mb-2 inline-block rounded-full px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.12em]" style={{ background: `color-mix(in srgb, ${theme.accent} 14%, transparent)`, color: theme.accent }}>
                              {service.tag}
                            </span>
                          ) : null}
                          <h3 className="text-base font-bold tracking-tight">{service.name}</h3>
                        </div>
                        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-[var(--d-line)]" style={active ? { background: theme.accent, color: theme.onAccent } : undefined}>
                          {active ? <CheckIcon className="h-4 w-4" /> : <ArrowIcon className="h-3.5 w-3.5 -rotate-45" />}
                        </span>
                      </div>
                      <p className="mt-2 flex-1 text-xs leading-relaxed text-[var(--d-muted)] sm:text-sm">{service.desc}</p>
                      <div className="mt-4 flex items-baseline justify-between gap-2 border-t border-[var(--d-line)] pt-3">
                        <span className="text-base font-extrabold">{formatPrice(service.price)}</span>
                        <span className="text-[10px] uppercase tracking-[0.14em] text-[var(--d-muted)]">{service.meta}</span>
                      </div>
                    </button>
                  </Reveal>
                );
              })}
            </div>

            <Reveal delay={0.1}>
              <aside className="demo-glass sticky top-28 rounded-[1.8rem] p-6" style={{ background: "color-mix(in srgb, var(--d-bg) 86%, transparent)" }}>
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--d-accent)]">Pilihan Anda</p>
                <h3 className="mt-2 text-2xl font-bold tracking-tight">{selectedService?.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--d-muted)]">{selectedService?.desc}</p>
                <dl className="mt-5 space-y-2 border-t border-[var(--d-line)] pt-4 text-sm">
                  <div className="flex justify-between gap-3">
                    <dt className="text-[var(--d-muted)]">Estimasi</dt>
                    <dd className="font-semibold">{selectedService?.meta}</dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-[var(--d-muted)]">Biaya contoh</dt>
                    <dd className="font-bold">{selectedService ? formatPrice(selectedService.price) : ""}</dd>
                  </div>
                </dl>
                {whatsAppUrl ? (
                  <a href={whatsAppUrl} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3.5 text-sm font-bold text-[var(--d-on-accent)] transition-transform hover:-translate-y-0.5" style={{ background: theme.accent }}>
                    <WhatsAppIcon className="h-4 w-4" />
                    Buat janji untuk ini
                  </a>
                ) : null}
                <p className="mt-3 text-[10px] leading-relaxed text-[var(--d-muted)]">
                  Pilihan perawatan hanya contoh di browser. Jadwal dan biaya final dikonfirmasi admin.
                </p>
              </aside>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Kenapa kami */}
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
                  <article className="flex h-full flex-col">
                    <ArtPanel art={hero.visual.art} image={item.image} label={item.alt ?? item.title} className="aspect-[4/5] rounded-t-[5rem] rounded-b-[1.4rem] border border-[var(--d-line)]" sizes="(max-width: 640px) 92vw, 30vw" />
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

      {/* Galeri */}
      <section id="galeri" className="scroll-mt-28">
        <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <Reveal className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--d-accent)]">{slides.eyebrow}</p>
              <h2 className="mt-3 text-3xl font-bold tracking-[-0.04em] sm:text-4xl">{slides.title}</h2>
            </div>
            <p className="max-w-sm text-sm text-[var(--d-muted)]">{slides.text}</p>
          </Reveal>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {slides.items.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.08}>
                <figure className="demo-card overflow-hidden rounded-[1.6rem] bg-white/60">
                  <ArtPanel art={item.art} image={item.image} label={`${item.title} — ${item.caption}`} className="aspect-[4/3]" sizes="(max-width: 640px) 92vw, 30vw" />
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

      <div className="mx-auto w-full max-w-6xl px-5 pb-16 sm:px-8">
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
            <div className="grid items-center gap-8 rounded-[2.25rem] border border-[var(--d-line)] px-6 py-12 sm:px-12 lg:grid-cols-[1fr_0.7fr_0.6fr]" style={{ background: `linear-gradient(135deg, color-mix(in srgb, ${theme.accent} 14%, white), color-mix(in srgb, ${theme.accent2} 22%, white))` }}>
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
                  <a href={whatsAppUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 rounded-full px-6 py-3.5 text-sm font-bold text-[var(--d-on-accent)] shadow-[0_16px_36px_-18px_var(--d-glow)] transition-transform hover:-translate-y-0.5" style={{ background: theme.accent }}>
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
