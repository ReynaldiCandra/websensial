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
  { label: "Paket", href: "#paket" },
  { label: "Cara pesan", href: "#cara" },
  { label: "Destinasi", href: "#destinasi" },
  { label: "FAQ", href: "#faq" },
  { label: "Kontak", href: "#kontak" },
];

export default function TravelSite({ data }: { data: DemoSiteData }) {
  const { theme, hero, values, services, slides, faq, contact } = data;
  const whatsAppUrl = getDemoWhatsAppUrl(data);

  return (
    <div className="demo-root min-h-screen" style={demoStyle(theme)}>
      <DemoNav data={data} links={LINKS} ctaLabel={hero.primaryCta} tone="plain" />

      {/* Hero tengah + pencarian paket */}
      <section id="top" className="relative overflow-hidden">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="demo-blob demo-blob-a -top-40 left-1/4 h-[420px] w-[420px] opacity-25" />
          <div className="demo-blob demo-blob-b top-10 right-0 h-[360px] w-[360px] opacity-20" />
        </div>

        <div className="relative mx-auto w-full max-w-4xl px-5 pt-12 text-center sm:px-8 sm:pt-16">
          <Reveal>
            <p className="inline-flex items-center gap-2 rounded-full border border-[var(--d-line)] bg-white/70 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--d-muted)] backdrop-blur">
              <span className="demo-pulse-dot" aria-hidden="true" />
              {hero.badge}
            </p>
            <h1 className="mt-6 text-[clamp(2.75rem,7vw,5.25rem)] font-bold leading-[0.95] tracking-[-0.055em] text-balance">
              {hero.titleTop}{" "}
              <span className="demo-serif block" style={{ color: theme.accent }}>{hero.titleItalic}</span>
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-base font-medium leading-snug sm:text-lg">{hero.titleBottom}</p>
            <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-[var(--d-muted)] sm:text-base">{hero.text}</p>
          </Reveal>

          <Reveal delay={0.08} className="mt-8">
            <div className="demo-card grid gap-2 rounded-[1.6rem] p-2.5 sm:grid-cols-[1.2fr_1fr_1fr_auto] sm:items-center sm:rounded-full">
              {[
                { label: "Destinasi", value: "Mau ke mana?" },
                { label: "Tanggal", value: "Pilih tanggal" },
                { label: "Tamu", value: "1–4 orang" },
              ].map((field) => (
                <div key={field.label} className="px-4 py-2.5 text-left sm:rounded-full sm:border-r sm:border-[var(--d-line)] sm:last:border-r-0">
                  <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-[var(--d-muted)]">{field.label}</p>
                  <p className="mt-0.5 text-sm font-semibold">{field.value}</p>
                </div>
              ))}
              <a href="#paket" className="inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold text-[var(--d-on-accent)]" style={{ background: theme.accent }}>
                Cari paket
                <ArrowIcon className="h-4 w-4" />
              </a>
            </div>
          </Reveal>
        </div>

        <div className="relative mx-auto w-full max-w-6xl px-5 pt-10 sm:px-8">
          <Reveal delay={0.12}>
            <ArtPanel
              art={hero.visual.art}
              image={hero.visual.image}
              label={hero.visual.alt}
              priority
              sizes="(max-width: 1280px) 92vw, 72rem"
              className="aspect-[16/10] rounded-[2.5rem] border border-[var(--d-line)] shadow-[0_34px_70px_-42px_var(--d-glow)] sm:aspect-[21/8]"
            >
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 flex flex-wrap gap-2 sm:bottom-7 sm:left-7">
                {hero.chips.map((chip) => (
                  <span key={chip.label} className="demo-glass rounded-full px-4 py-2 text-[11px] font-semibold text-white">
                    {chip.label}: {chip.value}
                  </span>
                ))}
              </div>
            </ArtPanel>
          </Reveal>
        </div>
      </section>

      <div className="mt-16">
        <DemoMarquee items={data.marquee} />
      </div>

      {/* Cara pesan */}
      <section id="cara" className="scroll-mt-28">
        <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <Reveal className="max-w-2xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--d-accent)]">{values.eyebrow}</p>
            <h2 className="mt-3 text-3xl font-bold tracking-[-0.04em] sm:text-4xl">{values.title}</h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--d-muted)]">{values.text}</p>
          </Reveal>
          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            {values.items.map((item, index) => (
              <Reveal key={item.kicker} delay={index * 0.08}>
                <div className="demo-card flex h-full flex-col overflow-hidden rounded-[1.6rem] bg-white/60">
                  <ArtPanel
                    art={hero.visual.art}
                    image={item.image}
                    label={item.alt ?? item.title}
                    className="aspect-[4/3]"
                    sizes="(max-width: 640px) 92vw, 30vw"
                  />
                  <div className="flex flex-1 flex-col p-6">
                    <span className="grid h-10 w-10 place-items-center rounded-full text-sm font-extrabold text-[var(--d-on-accent)]" style={{ background: `linear-gradient(135deg, ${theme.accent}, ${theme.accent2})` }}>
                      {item.kicker}
                    </span>
                    <h3 className="mt-5 text-base font-bold tracking-tight">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--d-muted)]">{item.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Paket */}
      <section id="paket" className="scroll-mt-28 border-y border-[var(--d-line)]" style={{ background: `color-mix(in srgb, ${theme.accent} 5%, var(--d-bg))` }}>
        <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <Reveal className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--d-accent)]">{services.eyebrow}</p>
              <h2 className="mt-3 text-3xl font-bold tracking-[-0.04em] sm:text-4xl">{services.title}</h2>
            </div>
            <p className="max-w-sm text-sm text-[var(--d-muted)]">{services.text}</p>
          </Reveal>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {services.items.map((item, index) => (
              <Reveal key={item.name} delay={Math.min(index * 0.05, 0.25)} className={index === 0 ? "sm:col-span-2 lg:col-span-1" : undefined}>
                <article
                  className="demo-card flex h-full flex-col rounded-[1.7rem] p-6"
                  style={index === 0 ? { background: `linear-gradient(150deg, ${theme.accent} 0%, ${theme.accent2} 100%)`, color: theme.onAccent, borderColor: "transparent" } : { background: "var(--d-bg)" }}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className={`text-[10px] font-semibold uppercase tracking-[0.14em] ${index === 0 ? "opacity-80" : "text-[var(--d-muted)]"}`}>{item.meta}</span>
                    {item.tag ? (
                      item.tag && index === 0 ? (
                        <span className="rounded-full bg-black/20 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.14em]">{item.tag}</span>
                      ) : (
                        <span className="rounded-full px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.14em]" style={{ background: `color-mix(in srgb, ${theme.accent} 12%, transparent)`, color: theme.accent }}>{item.tag}</span>
                      )
                    ) : null}
                  </div>
                  <h3 className="mt-4 text-2xl font-bold tracking-tight">{item.name}</h3>
                  <p className={`mt-2 flex-1 text-sm leading-relaxed ${index === 0 ? "opacity-85" : "text-[var(--d-muted)]"}`}>{item.desc}</p>
                  <div className="mt-6 flex items-end justify-between gap-3 border-t pt-4" style={{ borderColor: index === 0 ? "rgba(255,255,255,0.25)" : theme.line }}>
                    <div>
                      <p className={`text-[9px] font-semibold uppercase tracking-[0.16em] ${index === 0 ? "opacity-75" : "text-[var(--d-muted)]"}`}>Mulai per pax</p>
                      <p className="mt-0.5 text-2xl font-extrabold tracking-tight">{formatPrice(item.price)}</p>
                    </div>
                    <span aria-hidden="true" className={`grid h-9 w-9 place-items-center rounded-full ${index === 0 ? "bg-white/20" : ""}`} style={index === 0 ? undefined : { background: `color-mix(in srgb, ${theme.accent} 10%, transparent)`, color: theme.accent }}>
                      <ArrowIcon className="h-4 w-4 -rotate-45" />
                    </span>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Destinasi */}
      <section id="destinasi" className="scroll-mt-28">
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
                <figure className="demo-card overflow-hidden rounded-[1.7rem]">
                  <ArtPanel art={item.art} image={item.image} label={`${item.title} — ${item.caption}`} className="aspect-[4/5]" sizes="(max-width: 640px) 92vw, 30vw" />
                  <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-5 text-white">
                    <h3 className="text-lg font-bold">{item.title}</h3>
                    <p className="mt-1 text-xs opacity-80">{item.caption}</p>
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
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--d-accent)]">{faq.eyebrow}</p>
            <h2 className="mt-3 text-3xl font-bold tracking-[-0.04em] sm:text-4xl">{faq.title}</h2>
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
            <div className="relative overflow-hidden rounded-[2.25rem] px-6 py-10 sm:px-10 sm:py-12" style={{ background: `linear-gradient(130deg, ${theme.accent} 0%, ${theme.accent2} 100%)`, color: theme.onAccent }}>
              <div aria-hidden="true" className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-white/15 blur-3xl" />
              <div className="relative grid gap-8 lg:grid-cols-[1.05fr_0.85fr] lg:items-center">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] opacity-80">{contact.eyebrow}</p>
                  <h2 className="mt-3 max-w-xl text-3xl font-bold leading-tight tracking-[-0.04em] sm:text-5xl">{contact.title}</h2>
                  <p className="mt-3 max-w-md text-sm leading-relaxed opacity-85">{contact.text}</p>
                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    {whatsAppUrl ? (
                      <a href={whatsAppUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 rounded-full bg-white px-6 py-3.5 text-sm font-bold text-[var(--d-ink)] shadow-xl transition-transform hover:-translate-y-0.5">
                        <WhatsAppIcon className="h-4 w-4" />
                        {hero.primaryCta}
                      </a>
                    ) : null}
                    <DemoBackLink className="text-current" />
                  </div>
                  <div className="mt-6 flex flex-wrap gap-x-8 gap-y-2 border-t border-black/10 pt-5 text-xs opacity-85">
                    {contact.hours.map((row) => (
                      <p key={row.label}>
                        <span className="opacity-75">{row.label}:</span> <strong>{row.value}</strong>
                      </p>
                    ))}
                    <p>{contact.address}</p>
                  </div>
                  <p className="mt-3 text-[11px] opacity-70">{contact.note}</p>
                </div>
                <div className="relative overflow-hidden rounded-[1.6rem] border border-white/25 shadow-2xl">
                  <ArtPanel
                    art={hero.visual.art}
                    image={contact.image}
                    label={contact.alt ?? `${data.brand} — ${data.category}`}
                    className="aspect-[4/3]"
                    sizes="(max-width: 1024px) 92vw, 35vw"
                  />
                </div>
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
