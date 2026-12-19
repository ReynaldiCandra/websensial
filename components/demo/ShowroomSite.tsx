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
  WhatsAppIcon,
  demoStyle,
  formatPrice,
  getDemoWhatsAppUrl,
} from "./ui";

const LINKS = [
  { label: "Unit", href: "#unit" },
  { label: "Keunggulan", href: "#keunggulan" },
  { label: "Galeri", href: "#galeri" },
  { label: "FAQ", href: "#faq" },
  { label: "Kontak", href: "#kontak" },
];

const QUICK_SPECS = ["Test Drive", "Simulasi Kredit", "Tukar Tambah", "Booking Unit"];

export default function ShowroomSite({ data }: { data: DemoSiteData }) {
  const { theme, hero, values, services, slides, faq, contact } = data;
  const whatsAppUrl = getDemoWhatsAppUrl(data);

  return (
    <div className="demo-root min-h-screen" style={demoStyle(theme)}>
      <DemoNav data={data} links={LINKS} ctaLabel={hero.primaryCta} />

      {/* Hero sporty */}
      <section id="top" className="relative overflow-hidden">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="demo-blob demo-blob-a -top-24 -left-24 h-[420px] w-[420px] opacity-25" />
          <div className="demo-grid-lines absolute inset-0" />
        </div>

        <div className="relative mx-auto grid w-full max-w-6xl items-center gap-10 px-5 pt-12 pb-10 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:pt-16">
          <Reveal>
            <p className="inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.22em] text-[var(--d-accent)]">
              <span className="h-px w-8 bg-[var(--d-accent)]" aria-hidden="true" />
              {hero.badge}
            </p>
            <h1 className="mt-5 text-[clamp(2.75rem,7vw,5.5rem)] font-black uppercase leading-[0.9] tracking-[-0.045em] text-balance">
              {hero.titleTop}{" "}
              <span className="demo-serif block normal-case" style={{ color: theme.accent }}>{hero.titleItalic}</span>
            </h1>
            <p className="mt-5 max-w-md text-base font-semibold leading-snug sm:text-lg">{hero.titleBottom}</p>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-[var(--d-muted)] sm:text-base">{hero.text}</p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              {whatsAppUrl ? (
                <a href={whatsAppUrl} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-3 rounded-xl px-6 py-3.5 text-sm font-bold uppercase tracking-wide text-[var(--d-on-accent)] transition-transform hover:-translate-y-0.5" style={{ background: `linear-gradient(120deg, ${theme.accent}, ${theme.accent2})` }}>
                  <WhatsAppIcon className="h-4 w-4" />
                  {hero.primaryCta}
                  <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
              ) : null}
              <a href="#unit" className="inline-flex items-center gap-2 rounded-xl border border-[var(--d-line)] px-6 py-3.5 text-sm font-semibold transition-colors hover:border-[var(--d-accent)]">
                {hero.secondaryCta}
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="relative">
            <div aria-hidden="true" className="absolute -inset-2 rounded-[2.2rem] border border-[var(--d-accent)]/40" />
            <ArtPanel
              art={hero.visual.art}
              image={hero.visual.image}
              label={hero.visual.alt}
              priority
              sizes="(max-width: 1024px) 92vw, 44vw"
              className="relative aspect-[4/3] rounded-[2rem] border border-[var(--d-line)] shadow-[0_40px_90px_-40px_var(--d-glow)] lg:aspect-[4/4.2]"
            >
              <div aria-hidden="true" className="demo-shine" />
            </ArtPanel>
            <div className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-2">
              {hero.chips.map((chip) => (
                <span key={chip.label} className="demo-glass rounded-xl px-3.5 py-2 text-[11px] font-semibold">
                  <span className="mr-1.5 text-[var(--d-muted)]">{chip.label}</span>
                  {chip.value}
                </span>
              ))}
            </div>
          </Reveal>
        </div>

        <div className="relative mx-auto w-full max-w-6xl px-5 sm:px-8">
          <div className="grid grid-cols-2 border-y border-[var(--d-line)] sm:grid-cols-4">
            {QUICK_SPECS.map((spec, index) => (
              <div key={spec} className={`px-4 py-5 ${index % 2 === 1 ? "border-l border-[var(--d-line)]" : ""} sm:border-l sm:border-[var(--d-line)] sm:first:border-l-0`}>
                <span className="text-[10px] font-bold tabular-nums text-[var(--d-accent)]">0{index + 1}</span>
                <p className="mt-1 text-sm font-bold uppercase tracking-wide">{spec}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="mt-10">
        <DemoMarquee items={data.marquee} />
      </div>

      {/* Unit */}
      <section id="unit" className="scroll-mt-28">
        <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
          <Reveal className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[var(--d-accent)]">{services.eyebrow}</p>
              <h2 className="mt-3 text-3xl font-black uppercase tracking-[-0.03em] sm:text-5xl">{services.title}</h2>
            </div>
            <p className="max-w-xs text-sm text-[var(--d-muted)]">{services.text}</p>
          </Reveal>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {services.items.map((item, index) => (
              <Reveal key={item.name} delay={Math.min(index * 0.05, 0.25)}>
                <article
                  className="demo-card flex h-full flex-col rounded-2xl p-6"
                  style={index === 0 ? { background: `linear-gradient(160deg, color-mix(in srgb, ${theme.accent} 20%, transparent), transparent 70%)` } : undefined}
                >
                  <ArtPanel art={slides.items[index % slides.items.length]?.art ?? ""} label={hero.visual.alt} className="aspect-[16/9] rounded-xl border border-[var(--d-line)]" sizes="(max-width: 640px) 92vw, 30vw" />
                  <div className="mt-5 flex items-center justify-between gap-3">
                    <h3 className="text-xl font-extrabold tracking-tight">{item.name}</h3>
                    {item.tag ? (
                      <span className="rounded-md px-2 py-1 text-[9px] font-black uppercase tracking-[0.14em] text-[var(--d-on-accent)]" style={{ background: theme.accent }}>
                        {item.tag}
                      </span>
                    ) : null}
                  </div>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[var(--d-muted)]">{item.desc}</p>
                  {item.meta ? (
                    <p className="mt-4 rounded-lg border border-[var(--d-line)] bg-white/[0.03] px-3 py-2 text-[11px] font-semibold uppercase tracking-wide text-[var(--d-muted)]">
                      {item.meta}
                    </p>
                  ) : null}
                  <div className="mt-5 flex items-end justify-between gap-3 border-t border-[var(--d-line)] pt-4">
                    <div>
                      <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-[var(--d-muted)]">Estimasi OTR</p>
                      <p className="mt-0.5 text-2xl font-black tracking-tight">{formatPrice(item.price)}</p>
                    </div>
                    <span aria-hidden="true" className="grid h-9 w-9 place-items-center rounded-lg text-[var(--d-on-accent)]" style={{ background: theme.accent }}>
                      <ArrowIcon className="h-4 w-4 -rotate-45" />
                    </span>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Keunggulan */}
      <section id="keunggulan" className="scroll-mt-28 border-y border-[var(--d-line)] bg-white/[0.02]">
        <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
            <Reveal>
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[var(--d-accent)]">{values.eyebrow}</p>
              <h2 className="mt-3 text-3xl font-black uppercase tracking-[-0.03em] sm:text-4xl">{values.title}</h2>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-[var(--d-muted)]">{values.text}</p>
            </Reveal>
            <div className="grid gap-4 sm:grid-cols-3">
              {values.items.map((item, index) => (
                <Reveal key={item.kicker} delay={index * 0.08}>
                  <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--d-line)]">
                    <ArtPanel
                      art={hero.visual.art}
                      image={item.image}
                      label={item.alt ?? item.title}
                      className="aspect-[16/10]"
                      sizes="(max-width: 640px) 92vw, 30vw"
                    />
                    <div className="flex flex-1 flex-col p-5">
                      <span className="demo-serif text-3xl" style={{ color: theme.accent }}>{item.kicker}</span>
                      <h3 className="mt-4 text-base font-bold">{item.title}</h3>
                      <p className="mt-2 text-xs leading-relaxed text-[var(--d-muted)]">{item.text}</p>
                    </div>
                  </div>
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
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[var(--d-accent)]">{slides.eyebrow}</p>
              <h2 className="mt-3 text-3xl font-black uppercase tracking-[-0.03em] sm:text-4xl">{slides.title}</h2>
            </div>
            <p className="max-w-sm text-sm text-[var(--d-muted)]">{slides.text}</p>
          </Reveal>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {slides.items.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.08}>
                <figure className="demo-card overflow-hidden rounded-2xl">
                  <ArtPanel art={item.art} image={item.image} label={`${item.title} — ${item.caption}`} className="aspect-[4/3]" sizes="(max-width: 640px) 92vw, 30vw" />
                  <figcaption className="flex items-center justify-between gap-3 border-t border-[var(--d-line)] p-4">
                    <div>
                      <h3 className="text-sm font-bold">{item.title}</h3>
                      <p className="mt-0.5 text-xs text-[var(--d-muted)]">{item.caption}</p>
                    </div>
                    <span className="text-[10px] font-bold tabular-nums text-[var(--d-accent)]">0{index + 1}</span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto w-full max-w-6xl px-5 pb-16 sm:px-8">
        <Reveal>
          <DemoBanner data={data} rounded="rounded-2xl" />
        </Reveal>
      </div>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-28 border-t border-[var(--d-line)]">
        <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[var(--d-accent)]">{faq.eyebrow}</p>
            <h2 className="mt-3 text-3xl font-black uppercase tracking-[-0.03em] sm:text-4xl">{faq.title}</h2>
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
            <div className="relative overflow-hidden rounded-[2rem] px-6 py-12 sm:px-12 sm:py-16" style={{ background: `linear-gradient(125deg, ${theme.accent} 0%, ${theme.accent2} 100%)`, color: theme.onAccent }}>
              <div aria-hidden="true" className="absolute inset-0 demo-grid-lines opacity-30" />
              <div className="relative grid gap-8 lg:grid-cols-[1.05fr_0.7fr_0.8fr] lg:items-center">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.22em] opacity-80">{contact.eyebrow}</p>
                  <h2 className="mt-3 text-3xl font-black uppercase leading-[0.98] tracking-[-0.03em] sm:text-5xl">{contact.title}</h2>
                  <p className="mt-3 max-w-md text-sm leading-relaxed opacity-90">{contact.text}</p>
                </div>
                <div className="relative overflow-hidden rounded-2xl border border-black/15 shadow-2xl">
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
                    <a href={whatsAppUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 rounded-xl bg-black px-6 py-3.5 text-sm font-bold uppercase tracking-wide text-white transition-transform hover:-translate-y-0.5">
                      <WhatsAppIcon className="h-4 w-4" />
                      {hero.primaryCta}
                    </a>
                  ) : null}
                  <DemoBackLink className="text-current" />
                </div>
              </div>
              <div className="relative mt-8 flex flex-wrap gap-x-8 gap-y-2 border-t border-black/10 pt-5 text-xs opacity-90">
                {contact.hours.map((row) => (
                  <p key={row.label}>
                    <span className="opacity-75">{row.label}:</span> <strong>{row.value}</strong>
                  </p>
                ))}
                <p>{contact.address}</p>
              </div>
              <p className="relative mt-3 text-[11px] opacity-70">{contact.note}</p>
            </div>
          </Reveal>
        </div>
      </section>

      <DemoFooter data={data} />
      <FloatingWhatsApp data={data} label={hero.primaryCta} />
    </div>
  );
}
