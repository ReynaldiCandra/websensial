"use client";

import { useState } from "react";
import Image from "next/image";
import Reveal from "@/components/motion/Reveal";
import type { DemoSiteData } from "@/lib/data/demos";
import {
  ArtPanel,
  ArrowIcon,
  DemoBackLink,
  DemoFaq,
  FloatingWhatsApp,
  WhatsAppIcon,
  demoStyle,
  formatPrice,
  getDemoWhatsAppUrl,
} from "./ui";

const LINKS = [
  { label: "Beranda", href: "#top" },
  { label: "Properti", href: "#listing" },
  { label: "Keunggulan", href: "#keunggulan" },
  { label: "Galeri", href: "#galeri" },
  { label: "FAQ", href: "#faq" },
  { label: "Kontak", href: "#kontak" },
];

const TRUST_ICONS = [
  "M3 11.5 12 4l9 7.5M5.5 10v9h13v-9M9.5 19v-5h5v5",
  "M12 3 4.5 6v5.5c0 4.3 3 7.7 7.5 9.5 4.5-1.8 7.5-5.2 7.5-9.5V6L12 3Zm-3 9 2.2 2.2L15.5 10",
  "M12 3 4 8v4c0 4.6 3.2 7.9 8 9 4.8-1.1 8-4.4 8-9V8l-8-5Zm0 4.5 4 2v2.6c0 2.8-1.7 4.9-4 5.9-2.3-1-4-3.1-4-5.9V9.5l4-2Z",
  "M4 19V5M4 19h16M8 16v-4M12.5 16V8M17 16v-6",
  "M4 13a8 8 0 0 1 16 0M4 13v4a2 2 0 0 0 2 2h1v-6H6a2 2 0 0 0-2 2Zm16 0v4a2 2 0 0 1-2 2h-1v-6h1a2 2 0 0 1 2 2Z",
];

function SkylineLogo({ theme, compact = false }: { theme: DemoSiteData["theme"]; compact?: boolean }) {
  return (
    <a href="#top" className="flex items-center gap-2.5">
      <svg viewBox="0 0 36 36" className={compact ? "h-7 w-7" : "h-9 w-9"} fill="none" stroke={theme.accent} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M18 3 6 10v3h24v-3L18 3Z" />
        <path d="M9 13v16M14 13v16M22 13v16M27 13v16M11.5 13v9M18 8" />
      </svg>
      <span className="leading-none">
        <span className="block text-[15px] font-semibold uppercase tracking-[0.3em] text-[var(--d-ink)]">Skyline</span>
        <span className="mt-1 block text-[8px] font-medium uppercase tracking-[0.46em] text-[var(--d-muted)]">Properties</span>
      </span>
    </a>
  );
}

function SkylineNav({ data, ctaLabel }: { data: DemoSiteData; ctaLabel: string }) {
  const [open, setOpen] = useState(false);
  const whatsAppUrl = getDemoWhatsAppUrl(data);
  const { theme } = data;

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--d-line)] bg-[var(--d-bg)]/95 backdrop-blur-xl">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-5 sm:h-[72px] sm:px-8">
        <SkylineLogo theme={theme} />
        <nav aria-label="Navigasi utama" className="hidden items-center gap-1 lg:flex">
          {LINKS.map((link, index) => (
            <a
              key={link.href}
              href={link.href}
              className={`relative rounded-full px-3.5 py-2 text-xs font-medium transition-colors hover:text-[var(--d-ink)] ${
                index === 0 ? "text-[var(--d-ink)]" : "text-[var(--d-muted)]"
              }`}
            >
              {link.label}
              {index === 0 ? (
                <span aria-hidden="true" className="absolute bottom-0.5 left-1/2 h-px w-5 -translate-x-1/2" style={{ background: theme.accent }} />
              ) : null}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          {whatsAppUrl ? (
            <a
              href={whatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold text-white transition-transform hover:-translate-y-0.5 sm:inline-flex"
              style={{ background: theme.ink }}
            >
              {ctaLabel}
              <ArrowIcon className="h-3.5 w-3.5" />
            </a>
          ) : null}
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="skyline-mobile-menu"
            aria-label={open ? "Tutup menu" : "Buka menu"}
            className="grid h-9 w-9 place-items-center rounded-full border border-[var(--d-line)] lg:hidden"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>
      {open ? (
        <div id="skyline-mobile-menu" className="border-t border-[var(--d-line)] bg-[var(--d-bg)] px-5 py-3 lg:hidden">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block rounded-xl px-3 py-2.5 text-sm font-medium text-[var(--d-ink)]"
            >
              {link.label}
            </a>
          ))}
          {whatsAppUrl ? (
            <a
              href={whatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="mt-2 flex items-center justify-center gap-2 rounded-full px-4 py-3 text-sm font-semibold text-white"
              style={{ background: theme.ink }}
            >
              <WhatsAppIcon className="h-4 w-4" />
              {ctaLabel}
            </a>
          ) : null}
        </div>
      ) : null}
    </header>
  );
}

export default function ListingSite({ data }: { data: DemoSiteData }) {
  const { theme, hero, values, services, slides, faq, contact, banner, footer } = data;
  const whatsAppUrl = getDemoWhatsAppUrl(data);
  const featured = services.items[0];
  const rest = services.items.slice(1);
  const galleryImages = [
    slides.items[0]?.image,
    slides.items[1]?.image,
    slides.items[2]?.image,
    values.items[0]?.image,
    contact.image,
    footer?.image,
  ].filter((image): image is string => Boolean(image));
  const projects = slides.items.slice(0, 3);

  return (
    <div className="demo-root min-h-screen" style={demoStyle(theme)}>
      <SkylineNav data={data} ctaLabel={hero.primaryCta} />

      {/* Hero: background foto penuh, teks di kiri */}
      <section id="top" className="relative overflow-hidden" style={{ background: theme.ink }}>
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 bg-cover bg-[position:75%_center]" style={{ backgroundImage: `url(${hero.background ?? hero.visual.image})` }} />
          <div
            className="absolute inset-0 sm:hidden"
            style={{ background: `linear-gradient(180deg, color-mix(in srgb, ${theme.ink} 86%, transparent) 0%, color-mix(in srgb, ${theme.ink} 62%, transparent) 100%)` }}
          />
          <div
            className="absolute inset-0 hidden sm:block"
            style={{
              background: `linear-gradient(95deg, ${theme.ink} 0%, color-mix(in srgb, ${theme.ink} 90%, transparent) 30%, color-mix(in srgb, ${theme.ink} 55%, transparent) 58%, color-mix(in srgb, ${theme.ink} 8%, transparent) 100%)`,
            }}
          />
          <div className="absolute inset-x-0 bottom-0 h-28" style={{ background: `linear-gradient(to top, ${theme.ink}, transparent)` }} />
        </div>

        <div className="relative mx-auto flex min-h-[600px] w-full max-w-6xl items-center px-5 py-20 sm:px-8 sm:py-28 lg:min-h-[680px]">
          <Reveal className="max-w-2xl">
            <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.24em]" style={{ color: theme.accent }}>
              <span className="h-px w-8" style={{ background: theme.accent }} aria-hidden="true" />
              {hero.badge}
            </p>
            <h1 className="demo-display mt-6 text-[clamp(2.9rem,7vw,5.4rem)] leading-[0.98] text-white">
              {hero.titleTop}
              <span className="block" style={{ color: theme.accent }}>{hero.titleItalic}</span>
            </h1>
            <p className="mt-6 max-w-lg text-lg font-medium leading-snug text-white/90 sm:text-xl">{hero.titleBottom}</p>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-white/70 sm:text-base">{hero.text}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              {whatsAppUrl ? (
                <a
                  href={whatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-full px-7 py-4 text-sm font-semibold text-[var(--d-on-accent)] transition-transform hover:-translate-y-0.5"
                  style={{ background: theme.accent }}
                >
                  {hero.primaryCta}
                  <ArrowIcon className="h-4 w-4" />
                </a>
              ) : null}
              <a href="#listing" className="inline-flex items-center gap-2.5 rounded-full border border-white/35 px-7 py-4 text-sm font-medium text-white transition-colors hover:bg-white/10">
                <span aria-hidden="true" className="grid h-6 w-6 place-items-center rounded-full border border-white/50">
                  <svg viewBox="0 0 24 24" className="h-3 w-3 translate-x-px" fill="currentColor"><path d="M7 5v14l12-7L7 5Z" /></svg>
                </span>
                {hero.secondaryCta}
              </a>
            </div>
            <div className="mt-8 flex flex-wrap gap-2.5">
              {hero.chips.map((chip) => (
                <span key={chip.label} className="rounded-xl border border-white/15 bg-white/10 px-4 py-2.5 text-xs leading-tight text-white backdrop-blur">
                  <span className="block text-[9px] font-medium uppercase tracking-[0.18em] text-white/60">{chip.label}</span>
                  <span className="mt-0.5 block font-semibold">{chip.value}</span>
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Strip kepercayaan */}
      <section aria-label="Layanan singkat" className="border-b border-[var(--d-line)] bg-[var(--d-bg)]">
        <div className="mx-auto grid w-full max-w-6xl grid-cols-2 gap-x-6 gap-y-7 px-5 py-9 sm:grid-cols-3 sm:px-8 lg:grid-cols-5">
          {data.marquee.map((item, index) => (
            <div key={item} className="flex items-start gap-3">
              <svg
                viewBox="0 0 24 24"
                className="mt-0.5 h-6 w-6 shrink-0"
                fill="none"
                stroke={theme.accent2}
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d={TRUST_ICONS[index % TRUST_ICONS.length]} />
              </svg>
              <div>
                <p className="text-sm font-semibold leading-tight text-[var(--d-ink)]">{item}</p>
                <p className="mt-1 text-[11px] leading-snug text-[var(--d-muted)]">Contoh layanan konsep</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Listing unggulan */}
      <section id="listing" className="scroll-mt-24 bg-[var(--d-bg)]">
        <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <Reveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em]" style={{ color: theme.accent }}>{services.eyebrow}</p>
              <h2 className="demo-display mt-3 text-4xl leading-[1.02] sm:text-5xl">{services.title}</h2>
            </div>
            <div className="max-w-sm">
              <p className="text-sm leading-relaxed text-[var(--d-muted)]">{services.text}</p>
              <a
                href="#kontak"
                className="mt-4 inline-flex items-center gap-2 rounded-full px-5 py-3 text-xs font-semibold text-white transition-transform hover:-translate-y-0.5"
                style={{ background: theme.ink }}
              >
                {hero.primaryCta}
                <ArrowIcon className="h-3.5 w-3.5" />
              </a>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.items.map((item, index) => (
              <Reveal key={item.name} delay={Math.min(index * 0.05, 0.25)}>
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--d-line)] bg-white shadow-[0_18px_40px_-32px_rgba(16,35,28,0.45)] transition-transform duration-300 hover:-translate-y-1">
                  <div className="relative">
                    <ArtPanel
                      art={hero.visual.art}
                      image={galleryImages[index % galleryImages.length]}
                      label={`${item.name} — contoh tampilan`}
                      className="aspect-[4/3]"
                      sizes="(max-width: 640px) 92vw, 30vw"
                    />
                    {item.tag ? (
                      <span className="absolute right-3 top-3 rounded-full px-3 py-1 text-[10px] font-semibold text-white" style={{ background: theme.ink }}>
                        {item.tag}
                      </span>
                    ) : null}
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="demo-display text-2xl leading-tight">{item.name}</h3>
                    {item.meta ? <p className="mt-1 text-[11px] font-medium uppercase tracking-[0.12em] text-[var(--d-muted)]">{item.meta}</p> : null}
                    <p className="mt-3 flex-1 text-xs leading-relaxed text-[var(--d-muted)] sm:text-sm">{item.desc}</p>
                    <div className="mt-5 flex items-end justify-between gap-3 border-t border-[var(--d-line)] pt-4">
                      <div>
                        <p className="text-[9px] font-medium uppercase tracking-[0.16em] text-[var(--d-muted)]">Harga contoh</p>
                        <p className="mt-0.5 text-xl font-semibold tracking-tight">{formatPrice(item.price)}</p>
                      </div>
                      <a
                        href="#kontak"
                        aria-label={`Tanya ${item.name}`}
                        className="grid h-10 w-10 shrink-0 place-items-center rounded-full text-white transition-transform group-hover:scale-105"
                        style={{ background: theme.ink }}
                      >
                        <ArrowIcon className="h-4 w-4 -rotate-45" />
                      </a>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Pita hijau tua: investasi + proyek + kartu konsultasi */}
      <section style={{ background: theme.ink, color: theme.bg }}>
        <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          <Reveal>
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em]" style={{ color: theme.accent }}>{banner.eyebrow}</p>
            <h2 className="demo-display mt-3 max-w-md text-4xl leading-[1.02] sm:text-5xl">{banner.title}</h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-white/70">{banner.text}</p>
            <p className="mt-8 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/50">Contoh proyek</p>
            <div className="mt-4 grid gap-4 sm:grid-cols-3">
              {projects.map((item) => (
                <figure key={item.title}>
                  <div className="overflow-hidden rounded-xl border border-white/10">
                    <ArtPanel art={item.art} image={item.image} label={`${item.title} — ${item.caption}`} className="aspect-[4/3]" sizes="(max-width: 640px) 92vw, 20vw" />
                  </div>
                  <figcaption className="mt-2 flex items-center justify-between gap-2 text-xs font-medium text-white/85">
                    {item.title}
                    <ArrowIcon className="h-3.5 w-3.5" />
                  </figcaption>
                </figure>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="rounded-3xl p-7 sm:p-9" style={{ background: theme.bg, color: theme.ink }}>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em]" style={{ color: theme.accent }}>{contact.eyebrow}</p>
              <h3 className="demo-display mt-3 text-3xl leading-[1.05] sm:text-4xl">{contact.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--d-muted)]">{contact.text}</p>
              {whatsAppUrl ? (
                <a
                  href={whatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold text-[var(--d-on-accent)] transition-transform hover:-translate-y-0.5"
                  style={{ background: theme.accent }}
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  {hero.primaryCta}
                </a>
              ) : null}
              <div className="mt-6 space-y-1.5 border-t border-[var(--d-line)] pt-4 text-xs text-[var(--d-muted)]">
                {contact.hours.map((row) => (
                  <p key={row.label}>
                    <span className="opacity-70">{row.label}:</span> <strong className="font-semibold text-[var(--d-ink)]">{row.value}</strong>
                  </p>
                ))}
                <p>{contact.address}</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Keunggulan */}
      <section id="keunggulan" className="scroll-mt-24 bg-[var(--d-bg)]">
        <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <Reveal className="max-w-2xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em]" style={{ color: theme.accent }}>{values.eyebrow}</p>
            <h2 className="demo-display mt-3 text-4xl leading-[1.02] sm:text-5xl">{values.title}</h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--d-muted)]">{values.text}</p>
          </Reveal>
          <div className="mt-10 grid gap-5 sm:grid-cols-3">
            {values.items.map((item, index) => (
              <Reveal key={item.kicker} delay={index * 0.08}>
                <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--d-line)] bg-white">
                  <ArtPanel art={hero.visual.art} image={item.image} label={item.alt ?? item.title} className="aspect-[4/3]" sizes="(max-width: 640px) 92vw, 30vw" />
                  <div className="flex flex-1 flex-col p-6">
                    <span className="demo-display text-3xl" style={{ color: theme.accent }}>{item.kicker}</span>
                    <h3 className="mt-1 text-lg font-semibold tracking-tight">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--d-muted)]">{item.text}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Galeri */}
      <section id="galeri" className="scroll-mt-24 border-y border-[var(--d-line)]" style={{ background: `color-mix(in srgb, ${theme.accent} 6%, ${theme.bg})` }}>
        <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <Reveal className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em]" style={{ color: theme.accent }}>{slides.eyebrow}</p>
              <h2 className="demo-display mt-3 text-4xl leading-[1.02] sm:text-5xl">{slides.title}</h2>
            </div>
            <p className="max-w-sm text-sm text-[var(--d-muted)]">{slides.text}</p>
          </Reveal>
          <div className="mt-9 grid gap-5 sm:grid-cols-3">
            {slides.items.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.08}>
                <figure>
                  <ArtPanel art={item.art} image={item.image} label={`${item.title} — ${item.caption}`} className="aspect-[4/3] rounded-2xl border border-[var(--d-line)]" sizes="(max-width: 640px) 92vw, 30vw" />
                  <figcaption className="mt-3 flex items-baseline justify-between gap-3">
                    <span className="text-sm font-semibold">{item.title}</span>
                    <span className="text-[10px] tabular-nums text-[var(--d-muted)]">{String(index + 1).padStart(2, "0")}</span>
                  </figcaption>
                  <p className="mt-1 text-xs text-[var(--d-muted)]">{item.caption}</p>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-24 bg-[var(--d-bg)]">
        <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em]" style={{ color: theme.accent }}>{faq.eyebrow}</p>
            <h2 className="demo-display mt-3 text-4xl leading-[1.02] sm:text-5xl">{faq.title}</h2>
          </Reveal>
          <Reveal delay={0.08}>
            <DemoFaq data={data} />
          </Reveal>
        </div>
      </section>

      {/* Kontak */}
      <section id="kontak" className="scroll-mt-24 bg-[var(--d-bg)]">
        <div className="mx-auto w-full max-w-6xl px-5 pb-16 sm:px-8">
          <Reveal>
            <div className="relative overflow-hidden rounded-[2rem] px-6 py-12 sm:px-12 sm:py-14" style={{ background: theme.ink, color: theme.bg }}>
              <div aria-hidden="true" className="absolute -right-24 -top-24 h-72 w-72 rounded-full border" style={{ borderColor: `color-mix(in srgb, ${theme.accent} 25%, transparent)` }} />
              <div className="relative grid gap-8 lg:grid-cols-[1.05fr_0.7fr_0.8fr] lg:items-center">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.22em]" style={{ color: theme.accent }}>{contact.eyebrow}</p>
                  <h2 className="demo-display mt-3 text-4xl leading-[1.02] sm:text-5xl">{contact.title}</h2>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-white/70">{contact.text}</p>
                </div>
                <div className="relative overflow-hidden rounded-2xl border border-white/15 shadow-2xl">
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
                    <a
                      href={whatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2.5 rounded-full px-6 py-3.5 text-sm font-semibold text-[var(--d-on-accent)]"
                      style={{ background: theme.accent }}
                    >
                      <WhatsAppIcon className="h-4 w-4" />
                      {hero.primaryCta}
                    </a>
                  ) : null}
                  <DemoBackLink className="text-white" />
                </div>
              </div>
              <div className="relative mt-8 flex flex-wrap gap-x-8 gap-y-3 border-t border-white/15 pt-5 text-xs text-white/80">
                {contact.hours.map((row) => (
                  <p key={row.label}>
                    <span className="text-white/60">{row.label}:</span> <strong className="font-semibold text-white">{row.value}</strong>
                  </p>
                ))}
                <p>{contact.address}</p>
              </div>
            </div>
          </Reveal>
          <p className="mt-4 text-[11px] text-[var(--d-muted)]">{contact.note}</p>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ background: theme.ink, color: theme.bg }}>
        <div className="relative overflow-hidden">
          {footer?.image ? (
            <Image src={footer.image} alt={footer.alt ?? `${data.brand} — ${data.category}`} fill sizes="100vw" className="object-cover opacity-20" />
          ) : null}
          <div aria-hidden="true" className="absolute inset-0" style={{ background: `linear-gradient(90deg, ${theme.ink} 0%, color-mix(in srgb, ${theme.ink} 80%, transparent) 60%, color-mix(in srgb, ${theme.ink} 55%, transparent) 100%)` }} />
          <div className="relative mx-auto flex w-full max-w-6xl flex-col gap-6 px-5 py-12 sm:flex-row sm:items-end sm:justify-between sm:px-8">
            <div>
              <SkylineLogo theme={{ ...theme, ink: theme.bg }} />
              <p className="mt-4 max-w-md text-sm leading-relaxed text-white/70">{contact.address}</p>
              <div className="mt-3 flex flex-wrap gap-x-6 gap-y-1.5 text-xs text-white/60">
                {contact.hours.map((row) => (
                  <p key={row.label}>
                    <span className="text-white/45">{row.label}:</span> <strong className="font-semibold text-white/85">{row.value}</strong>
                  </p>
                ))}
              </div>
            </div>
            <div className="flex flex-col items-start gap-3 sm:items-end">
              {whatsAppUrl ? (
                <a
                  href={whatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full px-5 py-3 text-xs font-semibold text-[var(--d-on-accent)]"
                  style={{ background: theme.accent }}
                >
                  <WhatsAppIcon className="h-3.5 w-3.5" />
                  {hero.primaryCta}
                </a>
              ) : null}
              <DemoBackLink className="text-white" />
            </div>
          </div>
        </div>
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-5 py-5 text-[11px] text-white/50 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>Bukan bisnis nyata. Demo konsep oleh WEBSENSIAL — konten contoh untuk ilustrasi desain.</p>
          <p className="uppercase tracking-[0.16em]">{data.category}</p>
        </div>
      </footer>

      <FloatingWhatsApp data={data} label={hero.primaryCta} />
    </div>
  );
}
