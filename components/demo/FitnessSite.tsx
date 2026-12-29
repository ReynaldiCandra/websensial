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
  { label: "Program", href: "#program" },
  { label: "Jadwal", href: "#jadwal" },
  { label: "Kenapa kami", href: "#kenapa" },
  { label: "FAQ", href: "#faq" },
  { label: "Kontak", href: "#kontak" },
];

const DAYS = ["Senin", "Rabu", "Jumat", "Sabtu"];

const SCHEDULE: Record<string, { time: string; name: string; coach: string; level: string }[]> = {
  Senin: [
    { time: "06.30", name: "HIIT Express", coach: "Coach Raka", level: "Menengah" },
    { time: "17.30", name: "Group Strength", coach: "Coach Dina", level: "Semua level" },
    { time: "19.00", name: "Mobility & Stretch", coach: "Coach Bima", level: "Pemula" },
  ],
  Rabu: [
    { time: "07.00", name: "Group Strength", coach: "Coach Dina", level: "Semua level" },
    { time: "18.00", name: "HIIT Express", coach: "Coach Raka", level: "Menengah" },
  ],
  Jumat: [
    { time: "06.30", name: "Mobility & Stretch", coach: "Coach Bima", level: "Pemula" },
    { time: "17.30", name: "Group Strength", coach: "Coach Dina", level: "Semua level" },
    { time: "19.30", name: "Core & Conditioning", coach: "Coach Raka", level: "Menengah" },
  ],
  Sabtu: [
    { time: "08.00", name: "Weekend Burn", coach: "Coach Raka", level: "Semua level" },
    { time: "10.00", name: "Mobility & Stretch", coach: "Coach Bima", level: "Pemula" },
  ],
};

export default function FitnessSite({ data }: { data: DemoSiteData }) {
  const { theme, hero, values, services, slides, contact } = data;
  const whatsAppUrl = getDemoWhatsAppUrl(data);
  const [day, setDay] = useState(DAYS[0]);
  const sessions = SCHEDULE[day] ?? [];

  return (
    <div className="demo-root min-h-screen" style={demoStyle(theme)}>
      <DemoNav data={data} links={LINKS} ctaLabel={hero.primaryCta} tone="glass" />

      {/* Hero gelap penuh */}
      <section id="top" className="relative -mt-[68px] overflow-hidden">
        <HeroBackdrop image={hero.visual.image} art={hero.visual.art} label={hero.visual.alt} tone="dark" />
        <div aria-hidden="true" className="demo-grid-lines pointer-events-none absolute inset-0 opacity-40" />
        <div className="relative mx-auto flex min-h-[600px] w-full max-w-6xl flex-col justify-end px-5 pt-32 pb-14 sm:min-h-[680px] sm:px-8 sm:pb-20">
          <Reveal className="max-w-3xl">
            <p className="demo-glass inline-flex items-center gap-2.5 rounded-full px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--d-muted)]">
              <span className="demo-pulse-dot" aria-hidden="true" />
              {hero.badge}
            </p>
            <h1 className="mt-5 text-[clamp(3rem,8.5vw,6.8rem)] font-bold uppercase leading-[0.86] tracking-[-0.045em] text-balance">
              {hero.titleTop}
              <span className="demo-serif block normal-case tracking-[-0.03em]" style={{ color: theme.accent }}>{hero.titleItalic}</span>
            </h1>
            <div className="mt-6 flex flex-col gap-5 border-t border-white/15 pt-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="max-w-md text-lg font-medium leading-snug text-white sm:text-2xl">{hero.titleBottom}</p>
                <p className="mt-2 max-w-lg text-sm leading-relaxed text-white/70">{hero.text}</p>
              </div>
              <div className="flex shrink-0 flex-wrap gap-3">
                {whatsAppUrl ? (
                  <a href={whatsAppUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 rounded-full px-6 py-3.5 text-sm font-bold text-[var(--d-on-accent)] transition-transform hover:-translate-y-0.5" style={{ background: theme.accent }}>
                    <WhatsAppIcon className="h-4 w-4" />
                    {hero.primaryCta}
                  </a>
                ) : null}
                <a href="#program" className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/30 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur transition-colors hover:border-[var(--d-accent)]/60">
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

      {/* Program */}
      <section id="program" className="scroll-mt-28">
        <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
          <Reveal className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-xl">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--d-accent)]">{services.eyebrow}</p>
              <h2 className="mt-3 text-3xl font-bold tracking-[-0.04em] sm:text-5xl">{services.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--d-muted)]">{services.text}</p>
            </div>
          </Reveal>
          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {services.items.map((service, index) => (
              <Reveal key={service.name} delay={Math.min(index * 0.05, 0.2)} className={index === 0 ? "md:col-span-2 lg:col-span-2" : undefined}>
                <article
                  className={`demo-card flex h-full flex-col rounded-[1.6rem] p-6 sm:p-7 ${index === 0 ? "sm:flex-row sm:items-center sm:gap-8" : ""}`}
                  style={index === 0 ? { background: `linear-gradient(120deg, color-mix(in srgb, ${theme.accent} 16%, transparent), transparent 70%)` } : undefined}
                >
                  <div className={index === 0 ? "flex-1" : "flex-1"}>
                    <div className="flex items-center gap-2.5">
                      <span className="text-[10px] font-semibold tabular-nums text-[var(--d-muted)]">{String(index + 1).padStart(2, "0")}</span>
                      {service.tag ? (
                        <span className="rounded-full px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.14em] text-[var(--d-on-accent)]" style={{ background: theme.accent }}>
                          {service.tag}
                        </span>
                      ) : null}
                    </div>
                    <h3 className={`mt-3 font-bold tracking-tight ${index === 0 ? "text-2xl sm:text-3xl" : "text-lg"}`}>{service.name}</h3>
                    <p className="mt-2 text-xs leading-relaxed text-[var(--d-muted)] sm:text-sm">{service.desc}</p>
                  </div>
                  <div className={`mt-5 flex items-end justify-between gap-4 border-t border-[var(--d-line)] pt-4 ${index === 0 ? "sm:mt-0 sm:min-w-44 sm:flex-col sm:items-end sm:border-t-0 sm:border-l sm:pt-0 sm:pl-6" : ""}`}>
                    <span>
                      <span className="block text-[9px] font-semibold uppercase tracking-[0.16em] text-[var(--d-muted)]">Mulai</span>
                      <span className="mt-1 block text-xl font-extrabold tracking-tight">{formatPrice(service.price)}</span>
                      {service.meta ? <span className="mt-1 block text-[10px] text-[var(--d-muted)]">{service.meta}</span> : null}
                    </span>
                    <span aria-hidden="true" className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-[var(--d-line)]" style={{ background: `color-mix(in srgb, ${theme.accent} 12%, transparent)` }}>
                      <ArrowIcon className="h-4 w-4 -rotate-45" />
                    </span>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Jadwal mingguan interaktif */}
      <section id="jadwal" className="scroll-mt-28 border-y border-[var(--d-line)] bg-white/[0.03]">
        <div className="mx-auto grid w-full max-w-6xl gap-8 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[0.75fr_1.25fr]">
          <Reveal>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--d-accent)]">Jadwal kelas</p>
            <h2 className="mt-3 text-3xl font-bold tracking-[-0.04em] sm:text-4xl">Pilih hari, lihat kelasnya.</h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--d-muted)]">Jadwal contoh untuk ilustrasi. Hubungi studio untuk jadwal resmi dan ketersediaan slot.</p>
            <div className="mt-6 flex flex-wrap gap-2" role="tablist" aria-label="Pilih hari">
              {DAYS.map((item) => {
                const active = day === item;
                return (
                  <button
                    key={item}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setDay(item)}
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
          </Reveal>
          <Reveal delay={0.08}>
            <div className="overflow-hidden rounded-[1.8rem] border border-[var(--d-line)]">
              {sessions.map((session, index) => (
                <div key={`${day}-${session.time}-${session.name}`} className={`grid grid-cols-[4.5rem_1fr_auto] items-center gap-3 px-5 py-4 sm:grid-cols-[5.5rem_1fr_1fr_auto] sm:gap-4 sm:px-6 ${index > 0 ? "border-t border-[var(--d-line)]" : ""}`} style={index === 0 ? { background: `color-mix(in srgb, ${theme.accent} 8%, transparent)` } : undefined}>
                  <span className="text-lg font-extrabold tabular-nums" style={{ color: theme.accent }}>{session.time}</span>
                  <div>
                    <h3 className="text-sm font-bold">{session.name}</h3>
                    <p className="text-[11px] text-[var(--d-muted)]">{session.coach}</p>
                  </div>
                  <span className="hidden text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--d-muted)] sm:block">{session.level}</span>
                  <span aria-hidden="true" className="grid h-8 w-8 place-items-center rounded-full border border-[var(--d-line)]">
                    <ArrowIcon className="h-3.5 w-3.5" />
                  </span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Kenapa kami */}
      <section id="kenapa" className="scroll-mt-28">
        <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
          <Reveal className="max-w-2xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--d-accent)]">{values.eyebrow}</p>
            <h2 className="mt-3 text-3xl font-bold tracking-[-0.04em] sm:text-5xl">{values.title}</h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--d-muted)] sm:text-base">{values.text}</p>
          </Reveal>
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {values.items.map((item, index) => (
              <Reveal key={item.kicker} delay={index * 0.08}>
                <article className="demo-card flex h-full flex-col overflow-hidden rounded-[1.6rem]">
                  <ArtPanel art={hero.visual.art} image={item.image} label={item.alt ?? item.title} className="aspect-[4/3]" sizes="(max-width: 640px) 92vw, 30vw" />
                  <div className="p-6">
                    <span className="demo-serif text-3xl" style={{ color: theme.accent }}>{item.kicker}</span>
                    <h3 className="mt-2 text-base font-bold tracking-tight">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--d-muted)]">{item.text}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Galeri */}
      <section className="border-y border-[var(--d-line)]">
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
                <figure className="demo-card overflow-hidden rounded-[1.6rem]">
                  <ArtPanel art={item.art} image={item.image} label={`${item.title} — ${item.caption}`} className={index === 1 ? "aspect-[4/3]" : "aspect-[4/5]"} sizes="(max-width: 640px) 92vw, 30vw" />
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
            <div className="grid items-center gap-8 overflow-hidden rounded-[2.25rem] border border-[var(--d-line)] px-6 py-12 sm:px-12 lg:grid-cols-[1.1fr_0.9fr]" style={{ background: `linear-gradient(135deg, color-mix(in srgb, ${theme.accent} 14%, var(--d-bg)), color-mix(in srgb, ${theme.accent2} 10%, var(--d-bg)))` }}>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--d-accent)]">{contact.eyebrow}</p>
                <h2 className="mt-3 text-3xl font-bold leading-[0.98] tracking-[-0.04em] sm:text-5xl">{contact.title}</h2>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-[var(--d-muted)]">{contact.text}</p>
                <div className="mt-6 flex flex-wrap gap-x-8 gap-y-2 text-xs text-[var(--d-muted)]">
                  {contact.hours.map((row) => (
                    <p key={row.label}>
                      <span className="opacity-75">{row.label}:</span> <strong className="text-[var(--d-ink)]">{row.value}</strong>
                    </p>
                  ))}
                  <p>{contact.address}</p>
                </div>
                <div className="mt-7 flex flex-wrap items-center gap-4">
                  {whatsAppUrl ? (
                    <a href={whatsAppUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 rounded-full px-6 py-3.5 text-sm font-bold text-[var(--d-on-accent)] transition-transform hover:-translate-y-0.5" style={{ background: theme.accent }}>
                      <WhatsAppIcon className="h-4 w-4" />
                      {hero.primaryCta}
                    </a>
                  ) : null}
                  <DemoBackLink />
                </div>
                <p className="mt-4 text-[11px] text-[var(--d-muted)]">{contact.note}</p>
              </div>
              <ArtPanel art={hero.visual.art} image={contact.image} label={contact.alt ?? `${data.brand} — ${data.category}`} className="aspect-[4/3] rounded-[1.6rem] border border-[var(--d-line)]" sizes="(max-width: 1024px) 92vw, 40vw" />
            </div>
          </Reveal>
        </div>
      </section>

      <DemoFooter data={data} />
      <FloatingWhatsApp data={data} label={hero.primaryCta} />
    </div>
  );
}
