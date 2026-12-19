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
      <DemoNav data={data} links={LINKS} ctaLabel={hero.primaryCta} tone="plain" />

      {/* Hero berfoto + bar reservasi */}
      <section id="top" className="relative -mt-[68px] overflow-hidden">
        <HeroBackdrop image={hero.visual.image} art={hero.visual.art} label={hero.visual.alt} tone="dark" />
        <div aria-hidden="true" className="demo-shine pointer-events-none absolute inset-0 opacity-40" />

        <div className="relative mx-auto w-full max-w-6xl px-5 sm:px-8">
          <Reveal className="flex min-h-[560px] flex-col justify-end pt-32 pb-16 text-white sm:min-h-[680px] sm:pb-20 lg:min-h-[720px]">
            <p className="inline-flex w-fit items-center gap-2 rounded-full border border-white/25 bg-black/25 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] backdrop-blur">
              <span className="demo-pulse-dot" aria-hidden="true" />
              {hero.badge}
            </p>
            <h1 className="mt-4 max-w-3xl text-[clamp(2.5rem,6.5vw,5rem)] font-bold leading-[0.95] tracking-[-0.05em] text-balance">
              {hero.titleTop}{" "}
              <span className="demo-serif" style={{ color: theme.accent2 }}>{hero.titleItalic}</span>
            </h1>
            <p className="mt-4 max-w-md text-base font-semibold leading-snug text-white sm:text-lg">{hero.titleBottom}</p>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-white/80 sm:text-base">{hero.text}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {hero.chips.map((chip) => (
                <span key={chip.label} className="rounded-full border border-white/25 bg-black/25 px-4 py-2 text-[11px] font-semibold text-white backdrop-blur">
                  {chip.label}: {chip.value}
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.12} className="relative z-10 -mt-10 px-2 sm:-mt-12 sm:px-8">
            <div className="demo-card grid gap-3 rounded-[1.8rem] p-4 shadow-[0_28px_60px_-38px_var(--d-glow)] sm:grid-cols-[1fr_1fr_1fr_auto] sm:items-center sm:rounded-full sm:p-3 sm:pl-4" style={{ background: theme.bg }}>
              {[
                { label: "Check-in", value: "Pilih tanggal" },
                { label: "Check-out", value: "Pilih tanggal" },
                { label: "Tamu", value: "2 dewasa" },
              ].map((field) => (
                <div key={field.label} className="px-3 py-2 sm:rounded-full sm:border-r sm:border-[var(--d-line)] sm:last:border-r-0">
                  <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-[var(--d-muted)]">{field.label}</p>
                  <p className="mt-0.5 text-sm font-semibold">{field.value}</p>
                </div>
              ))}
              {whatsAppUrl ? (
                <a href={whatsAppUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold text-[var(--d-on-accent)] transition-transform hover:-translate-y-0.5" style={{ background: theme.accent }}>
                  <WhatsAppIcon className="h-4 w-4" />
                  {hero.primaryCta}
                </a>
              ) : null}
            </div>
          </Reveal>
        </div>
      </section>

      <div className="mt-14">
        <DemoMarquee items={data.marquee} />
      </div>

      {/* Fasilitas / keunggulan */}
      <section id="fasilitas" className="scroll-mt-28">
        <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--d-accent)]">{values.eyebrow}</p>
            <h2 className="mt-3 text-3xl font-bold tracking-[-0.04em] sm:text-4xl">{values.title}</h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--d-muted)]">{values.text}</p>
          </Reveal>
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {values.items.map((item, index) => (
              <Reveal key={item.kicker} delay={index * 0.08}>
                <article className="demo-card flex h-full flex-col overflow-hidden rounded-[1.7rem] text-center">
                  <ArtPanel
                    art={hero.visual.art}
                    image={item.image}
                    label={item.alt ?? item.title}
                    className="aspect-[4/3]"
                    sizes="(max-width: 640px) 92vw, 30vw"
                  />
                  <div className="flex flex-1 flex-col p-7">
                    <span className="mx-auto grid h-12 w-12 place-items-center rounded-full text-[var(--d-on-accent)]" style={{ background: `linear-gradient(135deg, ${theme.accent}, ${theme.accent2})` }}>
                      <span className="demo-serif text-lg leading-none">{index + 1}</span>
                    </span>
                    <h3 className="mt-5 text-lg font-bold tracking-tight">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--d-muted)]">{item.text}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Kamar */}
      <section id="kamar" className="scroll-mt-28 border-y border-[var(--d-line)] bg-white/50">
        <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
          <Reveal className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--d-accent)]">{services.eyebrow}</p>
              <h2 className="mt-3 text-3xl font-bold tracking-[-0.04em] sm:text-5xl">{services.title}</h2>
            </div>
            <p className="max-w-xs text-sm text-[var(--d-muted)]">{services.text}</p>
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.items.map((item, index) => (
              <Reveal key={item.name} delay={Math.min(index * 0.05, 0.25)}>
                <article className="demo-card flex h-full flex-col overflow-hidden rounded-[1.8rem]">
                  <ArtPanel art={slides.items[index % slides.items.length]?.art ?? ""} image={slides.items[index % slides.items.length]?.image} label={`${item.name} — ${hero.visual.alt}`} className="aspect-[4/3]" sizes="(max-width: 640px) 92vw, 30vw">
                    {item.tag ? (
                      <span className="absolute left-4 top-4 rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--d-on-accent)]" style={{ background: theme.accent }}>
                        {item.tag}
                      </span>
                    ) : null}
                  </ArtPanel>
                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--d-muted)]">{item.meta}</p>
                    <h3 className="mt-2 text-xl font-bold tracking-tight">{item.name}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-[var(--d-muted)]">{item.desc}</p>
                    <div className="mt-5 flex items-end justify-between gap-3 border-t border-[var(--d-line)] pt-4">
                      <div>
                        <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-[var(--d-muted)]">Contoh tarif</p>
                        <p className="mt-0.5 text-2xl font-extrabold tracking-tight">{formatPrice(item.price)}</p>
                      </div>
                      {whatsAppUrl ? (
                        <a href={whatsAppUrl} target="_blank" rel="noopener noreferrer" aria-label={`${hero.primaryCta} — ${item.name}`} className="grid h-10 w-10 shrink-0 place-items-center rounded-full text-[var(--d-on-accent)] transition-transform hover:scale-105" style={{ background: theme.accent }}>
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
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--d-accent)]">{slides.eyebrow}</p>
              <h2 className="mt-3 text-3xl font-bold tracking-[-0.04em] sm:text-4xl">{slides.title}</h2>
            </div>
            <p className="max-w-sm text-sm text-[var(--d-muted)]">{slides.text}</p>
          </Reveal>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {slides.items.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.08}>
                <figure className="demo-card overflow-hidden rounded-[1.6rem]">
                  <ArtPanel art={item.art} image={item.image} label={`${item.title} — ${item.caption}`} className="aspect-[4/5]" sizes="(max-width: 640px) 92vw, 30vw" />
                  <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-5 text-white">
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
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--d-accent)]">{faq.eyebrow}</p>
            <h2 className="mt-3 text-3xl font-bold tracking-[-0.04em] sm:text-5xl">{faq.title}</h2>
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
            <div className="grid gap-8 rounded-[2.25rem] p-6 sm:p-12 lg:grid-cols-[1.05fr_0.7fr_0.8fr] lg:items-center" style={{ background: `linear-gradient(135deg, ${theme.accent} 0%, ${theme.accent2} 100%)`, color: theme.onAccent }}>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] opacity-80">{contact.eyebrow}</p>
                <h2 className="mt-3 text-3xl font-bold leading-tight tracking-[-0.04em] sm:text-5xl">{contact.title}</h2>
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
