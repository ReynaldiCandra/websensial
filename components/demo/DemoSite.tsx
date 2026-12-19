"use client";

import { useEffect, useState, type CSSProperties, type MouseEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import Reveal from "@/components/motion/Reveal";
import { getWhatsAppUrl, siteConfig } from "@/lib/data/site";
import type { DemoSiteData } from "@/lib/data/demos";
import { DemoBanner } from "./ui";
import "./demo.css";

type ArrowProps = { className?: string };

function ArrowIcon({ className = "h-4 w-4" }: ArrowProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

function SparkIcon({ className = "h-5 w-5" }: ArrowProps) {
  return (
    <svg viewBox="0 0 32 32" className={className} fill="currentColor" aria-hidden="true">
      <path d="M16 1.5c.7 7.4 3.1 11.6 6.4 13.1-3.3 1.5-5.7 5.7-6.4 13.1-.7-7.4-3.1-11.6-6.4-13.1 3.3-1.5 5.7-5.7 6.4-13.1 5.7-5.7 3.3-11.6 6.4-13.1Z" />
    </svg>
  );
}

function WhatsAppIcon({ className = "h-4 w-4" }: ArrowProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M12.04 2a9.9 9.9 0 0 0-8.4 15.13L2 22l5.02-1.6A9.9 9.9 0 1 0 12.04 2Zm0 18.03c-1.5 0-2.97-.4-4.25-1.16l-.3-.18-2.98.95.96-2.9-.2-.31a8.03 8.03 0 1 1 6.77 3.6Zm4.4-5.99c-.24-.12-1.42-.7-1.64-.78-.22-.08-.38-.12-.54.12-.16.24-.62.78-.76.94-.14.16-.28.18-.52.06-.24-.12-1.02-.38-1.94-1.2-.72-.64-1.2-1.43-1.34-1.67-.14-.24-.02-.37.1-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.2-.47-.4-.4-.54-.41h-.46c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2 0 1.18.86 2.32.98 2.48.12.16 1.7 2.6 4.12 3.64.58.25 1.03.4 1.38.51.58.18 1.11.16 1.53.1.47-.07 1.42-.58 1.62-1.14.2-.56.2-1.04.14-1.14-.06-.1-.22-.16-.46-.28Z" />
    </svg>
  );
}

function ArtPanel({ art, label, className = "" }: { art: string; label: string; className?: string }) {
  return (
    <div role="img" aria-label={label} className={`relative overflow-hidden ${className}`} style={{ background: art }}>
      <div aria-hidden="true" className="demo-grid-lines absolute inset-0" />
      <svg aria-hidden="true" viewBox="0 0 400 400" className="absolute -right-16 -bottom-20 h-[115%] w-auto opacity-25" fill="none" stroke="currentColor" strokeWidth="1">
        <circle cx="260" cy="280" r="70" />
        <circle cx="260" cy="280" r="130" />
        <circle cx="260" cy="280" r="190" />
        <circle cx="260" cy="280" r="250" />
        <path d="M0 280h400M260 0v400" />
      </svg>
    </div>
  );
}

export default function DemoSite({ data }: { data: DemoSiteData }) {
  const { theme, hero, values, services, slides, faq, contact } = data;
  const reduceMotion = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);
  const [slide, setSlide] = useState(0);
  const [slidesPaused, setSlidesPaused] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });

  const whatsAppMessage = `Halo Websensial, saya melihat demo website ${data.category} (${data.brand}). Boleh minta info paket pembuatannya?`;
  const whatsAppUrl = getWhatsAppUrl(siteConfig.contact.whatsapp, whatsAppMessage);

  const slideCount = slides.items.length;
  useEffect(() => {
    if (reduceMotion || slidesPaused || slideCount < 2) return;
    const timer = window.setInterval(() => setSlide((current) => (current + 1) % slideCount), 5200);
    return () => window.clearInterval(timer);
  }, [reduceMotion, slidesPaused, slideCount]);

  const rootStyle = {
    "--d-bg": theme.bg,
    "--d-ink": theme.ink,
    "--d-muted": theme.muted,
    "--d-line": theme.line,
    "--d-accent": theme.accent,
    "--d-accent-2": theme.accent2,
    "--d-on-accent": theme.onAccent,
    "--d-glow": theme.glow,
  } as CSSProperties;

  const navLinks = [
    { label: "Layanan", href: "#layanan" },
    { label: "Harga", href: "#layanan" },
    { label: "Suasana", href: "#suasana" },
    { label: "FAQ", href: "#faq" },
    { label: "Kontak", href: "#kontak" },
  ];

  function spotlight(event: MouseEvent<HTMLElement>) {
    const target = event.currentTarget;
    const rect = target.getBoundingClientRect();
    target.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    target.style.setProperty("--my", `${event.clientY - rect.top}px`);
  }

  return (
    <div className="demo-root min-h-screen" style={rootStyle}>
      <motion.div
        aria-hidden="true"
        style={{ scaleX: progress, background: `linear-gradient(90deg, ${theme.accent}, ${theme.accent2})` }}
        className="fixed inset-x-0 top-0 z-[70] h-[3px] origin-left"
      />

      {/* ── Nav ─────────────────────────────────────────────────────────── */}
      <header className="sticky top-0 z-50 px-4 pt-4 sm:px-6">
        <div className="demo-glass mx-auto flex w-full max-w-6xl items-center justify-between gap-3 rounded-full px-4 py-2.5 sm:px-5">
          <a href="#top" className="flex items-center gap-2.5">
            <span className="grid h-8 w-8 place-items-center rounded-full text-[var(--d-on-accent)]" style={{ background: `linear-gradient(135deg, ${theme.accent}, ${theme.accent2})` }}>
              <SparkIcon className="h-2.5 w-2.5" />
            </span>
            <span className="leading-none">
              <span className="block text-sm font-extrabold tracking-tight">{data.brand}</span>
              <span className="mt-0.5 block text-[9px] font-medium uppercase tracking-[0.22em] text-[var(--d-muted)]">{data.brandSub}</span>
            </span>
          </a>

          <nav aria-label="Navigasi utama" className="hidden items-center gap-1 md:flex">
            {navLinks.map((link, index) => (
              <a
                key={`${link.href}-${index}`}
                href={link.href}
                className="rounded-full px-3.5 py-2 text-xs font-semibold text-[var(--d-muted)] transition-colors hover:bg-white/5 hover:text-[var(--d-ink)]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            {whatsAppUrl ? (
              <a
                href={whatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold text-[var(--d-on-accent)] transition-transform hover:-translate-y-0.5 sm:inline-flex"
                style={{ background: `linear-gradient(120deg, ${theme.accent}, ${theme.accent2})` }}
              >
                <WhatsAppIcon className="h-3.5 w-3.5" />
                {hero.primaryCta}
              </a>
            ) : null}
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-controls="demo-mobile-menu"
              aria-label={menuOpen ? "Tutup menu" : "Buka menu"}
              className="demo-glass grid h-9 w-9 place-items-center rounded-full md:hidden"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                {menuOpen ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
              </svg>
            </button>
          </div>
        </div>

        {menuOpen ? (
          <div id="demo-mobile-menu" className="demo-glass mx-auto mt-2 w-full max-w-6xl rounded-3xl p-2 md:hidden">
            {navLinks.map((link, index) => (
              <a
                key={`${link.href}-${index}`}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="block rounded-2xl px-4 py-3 text-sm font-semibold text-[var(--d-ink)] hover:bg-white/5"
              >
                {link.label}
              </a>
            ))}
            {whatsAppUrl ? (
              <a
                href={whatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="mt-1 flex items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm font-bold text-[var(--d-on-accent)]"
                style={{ background: `linear-gradient(120deg, ${theme.accent}, ${theme.accent2})` }}
              >
                <WhatsAppIcon className="h-4 w-4" />
                {hero.primaryCta}
              </a>
            ) : null}
          </div>
        ) : null}
      </header>

      {/* ── Hero ────────────────────────────────────────────────────────── */}
      <section id="top" className="relative overflow-hidden">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="demo-blob demo-blob-a -top-24 -left-24 h-[420px] w-[420px] opacity-30" />
          <div className="demo-blob demo-blob-b top-1/3 -right-32 h-[380px] w-[380px] opacity-20" />
          <div className="demo-grid-lines absolute inset-0" />
        </div>

        <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-5 pt-12 pb-16 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:pt-20 lg:pb-24">
          <Reveal>
            <p className="demo-glass inline-flex items-center gap-2.5 rounded-full px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--d-muted)]">
              <span className="demo-pulse-dot" aria-hidden="true" />
              {hero.badge}
            </p>

            <h1 className="mt-6 text-[clamp(2.75rem,6.5vw,5.25rem)] font-bold leading-[0.95] tracking-[-0.055em] text-balance">
              {hero.titleTop}{" "}
              <span className="demo-serif block bg-clip-text text-transparent" style={{ backgroundImage: `linear-gradient(100deg, ${theme.accent}, ${theme.accent2})` }}>
                {hero.titleItalic}
              </span>
            </h1>

            <p className="mt-5 max-w-md text-base font-medium leading-snug text-[var(--d-ink)]/85 sm:text-lg">{hero.titleBottom}</p>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-[var(--d-muted)] sm:text-base">{hero.text}</p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              {whatsAppUrl ? (
                <a
                  href={whatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-3 rounded-full py-2 pr-2 pl-6 text-sm font-bold text-[var(--d-on-accent)] shadow-[0_18px_40px_-18px_var(--d-glow)] transition-transform hover:-translate-y-1"
                  style={{ background: `linear-gradient(120deg, ${theme.accent}, ${theme.accent2})` }}
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  {hero.primaryCta}
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-[var(--d-on-accent)]/15 transition-transform group-hover:translate-x-1">
                    <ArrowIcon className="h-4 w-4" />
                  </span>
                </a>
              ) : null}
              <a href="#layanan" className="demo-glass inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold text-[var(--d-ink)] transition-colors hover:border-[var(--d-accent)]/50">
                {hero.secondaryCta}
              </a>
            </div>

            <p className="mt-6 text-[11px] leading-relaxed text-[var(--d-muted)]">
              Contoh konsep tampilan. Nama, foto, harga, dan konten akan diganti dengan data bisnis Anda.
            </p>
          </Reveal>

          <Reveal delay={0.12} className="relative">
            <div className="demo-hero-visual relative overflow-hidden rounded-[2rem] border border-[var(--d-line)] shadow-[0_40px_90px_-40px_var(--d-glow)]">
              <div className="relative aspect-[4/3] lg:aspect-[4/4.4]">
                {hero.visual.image ? (
                  <Image src={hero.visual.image} alt={hero.visual.alt} fill priority sizes="(max-width: 1024px) 92vw, 44vw" className="object-cover" />
                ) : (
                  <ArtPanel art={hero.visual.art} label={hero.visual.alt} className="absolute inset-0" />
                )}
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                <div aria-hidden="true" className="demo-shine" />
              </div>

              <div className="absolute right-4 top-4 sm:right-5 sm:top-5">
                <div className="demo-glass demo-float-slow flex items-center gap-3 rounded-2xl px-3.5 py-2.5">
                  <span className="grid h-8 w-8 place-items-center rounded-full text-[var(--d-on-accent)]" style={{ background: `linear-gradient(135deg, ${theme.accent}, ${theme.accent2})` }}>
                    <SparkIcon className="h-3 w-3" />
                  </span>
                  <span className="leading-tight">
                    <span className="block text-[9px] font-semibold uppercase tracking-[0.16em] text-[var(--d-muted)]">{hero.chips[0]?.label}</span>
                    <span className="block text-xs font-bold">{hero.chips[0]?.value}</span>
                  </span>
                </div>
              </div>

              <div className="absolute bottom-4 left-4 sm:bottom-5 sm:left-5">
                <div className="demo-glass demo-float-fast flex items-center gap-3 rounded-2xl px-3.5 py-2.5">
                  <span className="relative grid h-8 w-8 place-items-center rounded-full bg-[var(--d-ink)]/10">
                    <WhatsAppIcon className="h-3.5 w-3.5" />
                  </span>
                  <span className="leading-tight">
                    <span className="block text-[9px] font-semibold uppercase tracking-[0.16em] text-[var(--d-muted)]">{hero.chips[1]?.label}</span>
                    <span className="block text-xs font-bold">{hero.chips[1]?.value}</span>
                  </span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Marquee ─────────────────────────────────────────────────────── */}
      <div className="demo-marquee relative py-4 sm:py-5">
        <p className="sr-only">{data.marquee.join(" · ")}</p>
        <div aria-hidden="true" className="demo-marquee-track">
          {[0, 1].map((copy) => (
            <div key={copy} className="demo-marquee-group">
              {data.marquee.map((item, index) => (
                <span key={`${copy}-${index}`} className="demo-marquee-item">
                  {item}
                  <SparkIcon className="h-4 w-4 shrink-0" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ── Values ──────────────────────────────────────────────────────── */}
      <section className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          <Reveal>
            <p className="flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--d-accent)]">
              <span className="h-px w-8 bg-[var(--d-accent)]" aria-hidden="true" />
              {values.eyebrow}
            </p>
            <h2 className="mt-4 text-4xl font-bold leading-[1.02] tracking-[-0.045em] sm:text-5xl">{values.title}</h2>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[var(--d-muted)] sm:text-base">{values.text}</p>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-3">
            {values.items.map((item, index) => (
              <Reveal key={item.kicker} delay={index * 0.08}>
                <article onMouseMove={spotlight} className="demo-card flex h-full flex-col rounded-[1.6rem] p-6">
                  <span className="demo-serif text-3xl" style={{ color: theme.accent }}>{item.kicker}</span>
                  <h3 className="mt-6 text-base font-bold tracking-tight">{item.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--d-muted)] sm:text-sm">{item.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Services ────────────────────────────────────────────────────── */}
      <section id="layanan" className="relative scroll-mt-28 border-y border-[var(--d-line)] bg-white/[0.02]">
        <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
          <Reveal className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-xl">
              <p className="flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--d-accent)]">
                <span className="h-px w-8 bg-[var(--d-accent)]" aria-hidden="true" />
                {services.eyebrow}
              </p>
              <h2 className="mt-4 text-4xl font-bold leading-[1.02] tracking-[-0.045em] sm:text-5xl">
                {services.title}
              </h2>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-[var(--d-muted)]">{services.text}</p>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {services.items.map((service, index) => (
              <Reveal key={service.name} delay={Math.min(index * 0.05, 0.25)} className={index === 0 ? "sm:col-span-2" : undefined}>
                <article
                  onMouseMove={spotlight}
                  className={`demo-card flex h-full flex-col rounded-[1.6rem] p-6 sm:p-7 ${index === 0 ? "sm:flex-row sm:items-end sm:justify-between sm:gap-8" : ""}`}
                  style={index === 0 ? { background: `linear-gradient(135deg, color-mix(in srgb, ${theme.accent} 14%, transparent), transparent 65%)` } : undefined}
                >
                  <div className={index === 0 ? "max-w-md" : "flex-1"}>
                    <div className="flex items-center gap-2.5">
                      <span className="text-[10px] font-semibold tabular-nums text-[var(--d-muted)]">{String(index + 1).padStart(2, "0")}</span>
                      {service.tag ? (
                        <span className="rounded-full px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.14em] text-[var(--d-on-accent)]" style={{ background: theme.accent }}>
                          {service.tag}
                        </span>
                      ) : null}
                    </div>
                    <h3 className={`mt-4 font-bold tracking-tight ${index === 0 ? "text-2xl sm:text-3xl" : "text-lg"}`}>{service.name}</h3>
                    <p className="mt-2 text-xs leading-relaxed text-[var(--d-muted)] sm:text-sm">{service.desc}</p>
                  </div>

                  <div className={`mt-6 flex items-center justify-between gap-4 border-t border-[var(--d-line)] pt-4 ${index === 0 ? "sm:mt-0 sm:min-w-44 sm:flex-col sm:items-end sm:border-t-0 sm:border-l sm:pt-0 sm:pl-6" : ""}`}>
                    <span className="leading-none">
                      <span className="block text-[9px] font-semibold uppercase tracking-[0.16em] text-[var(--d-muted)]">Mulai</span>
                      <span className="mt-1 block text-xl font-extrabold tracking-tight">
                        {/^\d/.test(service.price) ? `Rp ${service.price}` : service.price}
                      </span>
                    </span>
                    <span
                      aria-hidden="true"
                      className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-[var(--d-line)] text-[var(--d-ink)]"
                      style={{ background: `color-mix(in srgb, ${theme.accent} 12%, transparent)` }}
                    >
                      <ArrowIcon className="h-4 w-4 -rotate-45" />
                    </span>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Slider ──────────────────────────────────────────────────────── */}
      <section id="suasana" className="scroll-mt-28">
        <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
          <Reveal className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-xl">
              <p className="flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--d-accent)]">
                <span className="h-px w-8 bg-[var(--d-accent)]" aria-hidden="true" />
                {slides.eyebrow}
              </p>
              <h2 className="mt-4 text-4xl font-bold leading-[1.02] tracking-[-0.045em] sm:text-5xl">{slides.title}</h2>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-[var(--d-muted)]">{slides.text}</p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Slide sebelumnya"
                onClick={() => setSlide((current) => (current - 1 + slideCount) % slideCount)}
                className="demo-glass grid h-11 w-11 place-items-center rounded-full transition-colors hover:border-[var(--d-accent)]/60"
              >
                <ArrowIcon className="h-4 w-4 rotate-180" />
              </button>
              <button
                type="button"
                aria-label="Slide berikutnya"
                onClick={() => setSlide((current) => (current + 1) % slideCount)}
                className="grid h-11 w-11 place-items-center rounded-full text-[var(--d-on-accent)] transition-transform hover:scale-105"
                style={{ background: `linear-gradient(120deg, ${theme.accent}, ${theme.accent2})` }}
              >
                <ArrowIcon className="h-4 w-4" />
              </button>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="mt-10">
            <div
              role="region"
              aria-roledescription="carousel"
              aria-label={`${slides.eyebrow} — ${data.brand}`}
              onMouseEnter={() => setSlidesPaused(true)}
              onMouseLeave={() => setSlidesPaused(false)}
              onFocus={() => setSlidesPaused(true)}
              onBlur={() => setSlidesPaused(false)}
              className="overflow-hidden rounded-[2rem] border border-[var(--d-line)]"
            >
              <div className="demo-slider-track" style={{ transform: `translateX(-${slide * 100}%)` }}>
                {slides.items.map((item, index) => (
                  <figure
                    key={item.title}
                    aria-hidden={index !== slide}
                    className="relative aspect-[4/3] w-full shrink-0 sm:aspect-[16/9]"
                  >
                    {item.image ? (
                      <Image src={item.image} alt={item.title} fill sizes="(max-width: 1024px) 92vw, 72rem" className="object-cover" />
                    ) : (
                      <ArtPanel art={item.art} label={`${item.title} — ${item.caption}`} className="absolute inset-0" />
                    )}
                    <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
                    <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-8">
                      <div>
                        <span className="demo-serif text-sm text-[var(--d-accent)] sm:text-base">{String(index + 1).padStart(2, "0")}</span>
                        <h3 className="mt-1 text-2xl font-bold tracking-tight text-white sm:text-4xl">{item.title}</h3>
                        <p className="mt-1 max-w-md text-xs text-white/75 sm:text-sm">{item.caption}</p>
                      </div>
                      <span className="demo-glass hidden rounded-full px-4 py-1.5 text-xs font-semibold text-white sm:inline-flex">
                        {String(slide + 1).padStart(2, "0")} / {String(slideCount).padStart(2, "0")}
                      </span>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between gap-4">
              <div className="flex items-center gap-1.5" role="tablist" aria-label="Pilih slide">
                {slides.items.map((item, index) => (
                  <button
                    key={item.title}
                    type="button"
                    role="tab"
                    aria-selected={index === slide}
                    aria-label={`Tampilkan slide ${index + 1}: ${item.title}`}
                    onClick={() => setSlide(index)}
                    className="h-1.5 rounded-full transition-all duration-500"
                    style={{
                      width: index === slide ? "2.5rem" : "0.9rem",
                      background: index === slide ? `linear-gradient(90deg, ${theme.accent}, ${theme.accent2})` : theme.line,
                    }}
                  />
                ))}
              </div>
              <span className="text-[11px] text-[var(--d-muted)]">Geser otomatis · jeda saat kursor di atas</span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Banner ──────────────────────────────────────────────────────── */}
      <div className="mx-auto w-full max-w-6xl px-5 pb-16 sm:px-8">
        <Reveal>
          <DemoBanner data={data} />
        </Reveal>
      </div>

      {/* ── FAQ ─────────────────────────────────────────────────────────── */}
      <section id="faq" className="scroll-mt-28 border-y border-[var(--d-line)] bg-white/[0.02]">
        <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          <Reveal>
            <p className="flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--d-accent)]">
              <span className="h-px w-8 bg-[var(--d-accent)]" aria-hidden="true" />
              {faq.eyebrow}
            </p>
            <h2 className="mt-4 text-4xl font-bold leading-[1.02] tracking-[-0.045em] sm:text-5xl">{faq.title}</h2>
          </Reveal>

          <div className="space-y-3">
            {faq.items.map((item, index) => {
              const open = openFaq === index;
              return (
                <Reveal key={item.q} delay={index * 0.06}>
                  <div className={`demo-card rounded-[1.4rem] transition-colors ${open ? "border-[var(--d-accent)]/50" : ""}`}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(open ? null : index)}
                      aria-expanded={open}
                      aria-controls={`demo-faq-${index}`}
                      className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left text-sm font-semibold sm:text-base"
                    >
                      {item.q}
                      <span
                        aria-hidden="true"
                        className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-[var(--d-line)] transition-transform duration-300"
                        style={{ transform: open ? "rotate(45deg)" : "none", background: open ? theme.accent : "transparent", color: open ? theme.onAccent : theme.ink }}
                      >
                        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg>
                      </span>
                    </button>
                    <div
                      id={`demo-faq-${index}`}
                      className="grid transition-[grid-template-rows] duration-300 ease-out"
                      style={{ gridTemplateRows: open ? "1fr" : "0fr" }}
                    >
                      <div className="overflow-hidden">
                        <p className="px-5 pb-5 text-sm leading-relaxed text-[var(--d-muted)]">{item.a}</p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Contact / CTA ───────────────────────────────────────────────── */}
      <section id="kontak" className="scroll-mt-28">
        <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
          <Reveal>
            <div
              className="relative overflow-hidden rounded-[2.25rem] px-6 py-12 sm:px-12 sm:py-16"
              style={{ background: `linear-gradient(125deg, ${theme.accent} 0%, ${theme.accent2} 100%)`, color: theme.onAccent }}
            >
              <div aria-hidden="true" className="absolute -right-24 -top-24 h-72 w-72 rounded-full border border-black/10" />
              <div aria-hidden="true" className="absolute -right-10 -top-10 h-48 w-48 rounded-full border border-black/10" />
              <div aria-hidden="true" className="absolute -bottom-28 -left-16 h-72 w-72 rounded-full bg-white/15 blur-3xl" />

              <div className="relative grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
                <div>
                  <p className="flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.2em] opacity-80">
                    <span className="h-px w-8 bg-current" aria-hidden="true" />
                    {contact.eyebrow}
                  </p>
                  <h2 className="mt-4 text-4xl font-bold leading-[1.0] tracking-[-0.045em] sm:text-5xl lg:text-6xl">{contact.title}</h2>
                  <p className="mt-4 max-w-md text-sm leading-relaxed opacity-85 sm:text-base">{contact.text}</p>
                </div>

                <div className="flex flex-col items-start gap-3 lg:items-end">
                  {whatsAppUrl ? (
                    <a
                      href={whatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-3 rounded-full bg-black/85 py-2 pr-2 pl-6 text-sm font-bold text-white shadow-xl transition-transform hover:-translate-y-1"
                    >
                      <WhatsAppIcon className="h-4 w-4" />
                      {hero.primaryCta}
                      <span className="grid h-10 w-10 place-items-center rounded-full bg-white/15 transition-transform group-hover:translate-x-1">
                        <ArrowIcon className="h-4 w-4" />
                      </span>
                    </a>
                  ) : null}
                  <Link href="/demo" className="inline-flex items-center gap-2 rounded-full border border-current/35 px-5 py-3 text-xs font-semibold transition-colors hover:bg-black/10">
                    Lihat demo kategori lain
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>

          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {contact.hours.map((row) => (
              <Reveal key={row.label}>
                <div className="demo-card rounded-[1.4rem] p-5">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--d-muted)]">{row.label}</p>
                  <p className="mt-2 text-lg font-bold tracking-tight">{row.value}</p>
                </div>
              </Reveal>
            ))}
            <Reveal delay={0.08}>
              <div className="demo-card rounded-[1.4rem] p-5">
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--d-muted)]">Lokasi</p>
                <p className="mt-2 text-sm font-bold leading-snug">{contact.address}</p>
              </div>
            </Reveal>
          </div>
          <p className="mt-4 text-[11px] text-[var(--d-muted)]">{contact.note}</p>
        </div>
      </section>

      {/* ── Footer ──────────────────────────────────────────────────────── */}
      <footer className="border-t border-[var(--d-line)]">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-5 py-8 text-xs text-[var(--d-muted)] sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <div className="flex items-center gap-2.5">
            <span className="grid h-7 w-7 place-items-center rounded-full text-[var(--d-on-accent)]" style={{ background: `linear-gradient(135deg, ${theme.accent}, ${theme.accent2})` }}>
              <SparkIcon className="h-2.5 w-2.5" />
            </span>
            <span className="font-bold text-[var(--d-ink)]">{data.brand}</span>
            <span className="hidden sm:inline">· Demo konsep oleh WEBSENSIAL</span>
          </div>
          <p>Bukan bisnis nyata. Konten contoh untuk ilustrasi desain.</p>
        </div>
      </footer>

      {/* ── Floating WhatsApp (mobile) ──────────────────────────────────── */}
      {whatsAppUrl ? (
        <a
          href={whatsAppUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${hero.primaryCta} via WhatsApp`}
          className="fixed bottom-4 right-4 z-50 inline-flex items-center gap-2 rounded-full px-4 py-3 text-xs font-bold text-[var(--d-on-accent)] shadow-[0_16px_36px_-12px_var(--d-glow)] sm:hidden"
          style={{ background: `linear-gradient(120deg, ${theme.accent}, ${theme.accent2})` }}
        >
          <WhatsAppIcon className="h-4 w-4" />
          {hero.primaryCta}
        </a>
      ) : null}
    </div>
  );
}
