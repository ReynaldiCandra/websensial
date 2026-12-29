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
  { label: "Katalog kelas", href: "#kelas" },
  { label: "Kenapa kami", href: "#kenapa" },
  { label: "Suasana", href: "#suasana" },
  { label: "FAQ", href: "#faq" },
  { label: "Kontak", href: "#kontak" },
];

const TRACKS = ["Semua", "Pemula", "Karier", "Hemat"];

function inTrack(name: string, meta: string, tag: string | undefined, track: string) {
  if (track === "Semua") return true;
  if (track === "Hemat") return Boolean(tag) || /paket/i.test(name);
  if (track === "Karier") return /marketing|data|web/i.test(name);
  return /dasar|pemula|speaking|grafis/i.test(name) || /modul/i.test(meta);
}

export default function ElearningSite({ data }: { data: DemoSiteData }) {
  const { theme, hero, values, services, slides, contact } = data;
  const whatsAppUrl = getDemoWhatsAppUrl(data);
  const [track, setTrack] = useState("Semua");
  const [picked, setPicked] = useState(services.items[0]?.name ?? "");
  const courses = services.items.filter((item) => inTrack(item.name, item.meta ?? "", item.tag, track));
  const pickedCourse = services.items.find((item) => item.name === picked) ?? services.items[0];

  return (
    <div className="demo-root min-h-screen" style={demoStyle(theme)}>
      <DemoNav data={data} links={LINKS} ctaLabel={hero.primaryCta} tone="plain" />

      {/* Hero dengan kartu kelas unggulan */}
      <section id="top" className="relative -mt-[68px] overflow-hidden">
        <HeroBackdrop image={hero.visual.image} art={hero.visual.art} label={hero.visual.alt} tone="light" />
        <div className="relative mx-auto grid w-full max-w-6xl items-center gap-10 px-5 pt-32 pb-16 sm:px-8 sm:pt-36 lg:grid-cols-[1.05fr_0.95fr]">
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
                <a href={whatsAppUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 rounded-full px-6 py-3.5 text-sm font-bold text-[var(--d-on-accent)] shadow-[0_18px_40px_-18px_var(--d-glow)] transition-transform hover:-translate-y-0.5" style={{ background: theme.accent }}>
                  <WhatsAppIcon className="h-4 w-4" />
                  {hero.primaryCta}
                </a>
              ) : null}
              <a href="#kelas" className="inline-flex items-center gap-2 rounded-full border border-[var(--d-line)] bg-white/60 px-6 py-3.5 text-sm font-semibold backdrop-blur transition-colors hover:border-[var(--d-accent)]/60">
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

          <Reveal delay={0.1}>
            <div className="demo-glass relative rounded-[2rem] p-4 shadow-[0_32px_70px_-40px_var(--d-glow)]" style={{ background: "color-mix(in srgb, var(--d-bg) 82%, transparent)" }}>
              <ArtPanel art={hero.visual.art} image={hero.visual.image} label={hero.visual.alt} priority sizes="(max-width: 1024px) 92vw, 44vw" className="aspect-[16/11] rounded-[1.5rem]" />
              <div className="absolute -bottom-5 left-6 right-6 rounded-[1.3rem] border border-[var(--d-line)] bg-white/90 p-4 shadow-lg backdrop-blur sm:left-8 sm:right-auto sm:w-[72%]">
                <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-[var(--d-muted)]">Kelas unggulan</p>
                <p className="mt-1 text-sm font-bold">{courses[0]?.name ?? services.items[0]?.name}</p>
                <div className="mt-2 flex items-center justify-between text-xs">
                  <span className="font-semibold" style={{ color: theme.accent }}>{courses[0]?.meta}</span>
                  <span className="font-extrabold">{courses[0] ? formatPrice(courses[0].price) : ""}</span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <DemoMarquee items={data.marquee} />

      {/* Katalog kelas */}
      <section id="kelas" className="scroll-mt-28">
        <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
          <Reveal className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-xl">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--d-accent)]">{services.eyebrow}</p>
              <h2 className="mt-3 text-3xl font-bold tracking-[-0.04em] sm:text-5xl">{services.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--d-muted)]">{services.text}</p>
            </div>
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter kelas">
              {TRACKS.map((name) => {
                const active = track === name;
                return (
                  <button
                    key={name}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setTrack(name)}
                    className="rounded-full border px-4 py-2 text-xs font-semibold transition-colors"
                    style={{
                      borderColor: active ? theme.accent : theme.line,
                      background: active ? theme.accent : "white",
                      color: active ? theme.onAccent : theme.ink,
                    }}
                  >
                    {name}
                  </button>
                );
              })}
            </div>
          </Reveal>

          <div className="mt-10 grid gap-8 lg:grid-cols-[1.4fr_0.7fr]">
            <div className="grid gap-4 sm:grid-cols-2">
              {courses.map((course, index) => {
                const active = picked === course.name;
                return (
                  <Reveal key={course.name} delay={Math.min(index * 0.05, 0.2)}>
                    <button
                      type="button"
                      onClick={() => setPicked(course.name)}
                      aria-pressed={active}
                      className="demo-card flex h-full w-full flex-col rounded-[1.6rem] bg-white/65 p-6 text-left"
                      style={active ? { borderColor: theme.accent } : undefined}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--d-muted)]">{course.meta}</span>
                        {course.tag ? (
                          <span className="rounded-full px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.12em]" style={{ background: `color-mix(in srgb, ${theme.accent} 14%, transparent)`, color: theme.accent }}>
                            {course.tag}
                          </span>
                        ) : null}
                      </div>
                      <h3 className="mt-3 text-lg font-bold tracking-tight">{course.name}</h3>
                      <p className="mt-2 flex-1 text-sm leading-relaxed text-[var(--d-muted)]">{course.desc}</p>
                      <div className="mt-5 flex items-center justify-between border-t border-[var(--d-line)] pt-4">
                        <span className="text-lg font-extrabold tracking-tight">{formatPrice(course.price)}</span>
                        <span className="inline-flex items-center gap-1.5 text-xs font-bold" style={{ color: theme.accent }}>
                          {active ? <CheckIcon className="h-3.5 w-3.5" /> : <ArrowIcon className="h-3.5 w-3.5" />}
                          {active ? "Dipilih" : "Lihat"}
                        </span>
                      </div>
                    </button>
                  </Reveal>
                );
              })}
            </div>

            <Reveal delay={0.1}>
              <aside className="demo-glass sticky top-28 rounded-[1.8rem] p-6" style={{ background: "color-mix(in srgb, var(--d-bg) 86%, transparent)" }}>
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--d-accent)]">Kelas dipilih</p>
                <h3 className="mt-2 text-xl font-bold tracking-tight">{pickedCourse?.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--d-muted)]">{pickedCourse?.desc}</p>
                <dl className="mt-5 space-y-2 border-t border-[var(--d-line)] pt-4 text-sm">
                  <div className="flex justify-between gap-3">
                    <dt className="text-[var(--d-muted)]">Format</dt>
                    <dd className="font-semibold">{pickedCourse?.meta}</dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-[var(--d-muted)]">Harga contoh</dt>
                    <dd className="font-bold">{pickedCourse ? formatPrice(pickedCourse.price) : ""}</dd>
                  </div>
                </dl>
                <ul className="mt-4 space-y-2 text-xs text-[var(--d-muted)]">
                  {["Video materi bisa diulang", "Latihan praktik tiap modul", "Tanya jawab bersama mentor"].map((line) => (
                    <li key={line} className="flex items-center gap-2">
                      <CheckIcon className="h-3.5 w-3.5 shrink-0" />
                      {line}
                    </li>
                  ))}
                </ul>
                {whatsAppUrl ? (
                  <a href={whatsAppUrl} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3.5 text-sm font-bold text-[var(--d-on-accent)] transition-transform hover:-translate-y-0.5" style={{ background: theme.accent }}>
                    <WhatsAppIcon className="h-4 w-4" />
                    Tanya jadwal batch
                  </a>
                ) : null}
                <p className="mt-3 text-[10px] leading-relaxed text-[var(--d-muted)]">
                  Katalog contoh. Pendaftaran dan pembayaran belum diproses di demo ini.
                </p>
              </aside>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Kenapa kami */}
      <section id="kenapa" className="scroll-mt-28 border-y border-[var(--d-line)] bg-white/45">
        <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--d-accent)]">{values.eyebrow}</p>
            <h2 className="mt-3 text-3xl font-bold tracking-[-0.04em] sm:text-4xl">{values.title}</h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--d-muted)]">{values.text}</p>
          </Reveal>
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {values.items.map((item, index) => (
              <Reveal key={item.kicker} delay={index * 0.08}>
                <article className="demo-card flex h-full flex-col overflow-hidden rounded-[1.6rem] bg-white/60">
                  <ArtPanel art={hero.visual.art} image={item.image} label={item.alt ?? item.title} className="aspect-[4/3]" sizes="(max-width: 640px) 92vw, 30vw" />
                  <div className="p-6">
                    <span className="text-[10px] font-bold tabular-nums" style={{ color: theme.accent }}>{item.kicker}</span>
                    <h3 className="mt-2 text-base font-bold tracking-tight">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--d-muted)]">{item.text}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Suasana */}
      <section id="suasana" className="scroll-mt-28">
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
            <div className="grid items-center gap-8 rounded-[2.25rem] border border-[var(--d-line)] px-6 py-12 sm:px-12 lg:grid-cols-[1fr_0.7fr_0.6fr]" style={{ background: `linear-gradient(135deg, color-mix(in srgb, ${theme.accent} 14%, white), color-mix(in srgb, ${theme.accent2} 18%, white))` }}>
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
