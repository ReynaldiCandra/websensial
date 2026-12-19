"use client";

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
  DemoNav,
  FloatingWhatsApp,
  WhatsAppIcon,
  demoStyle,
  formatPrice,
  getDemoWhatsAppUrl,
} from "./ui";

const LINKS = [
  { label: "Layanan", href: "#layanan" },
  { label: "Kenapa kami", href: "#kenapa" },
  { label: "Suasana", href: "#galeri" },
  { label: "FAQ", href: "#faq" },
  { label: "Kontak", href: "#kontak" },
];

export default function ClinicSite({ data }: { data: DemoSiteData }) {
  const { theme, hero, values, services, slides, faq, contact } = data;
  const whatsAppUrl = getDemoWhatsAppUrl(data);

  return (
    <div className="demo-root min-h-screen" style={demoStyle(theme)}>
      <DemoNav data={data} links={LINKS} ctaLabel={hero.primaryCta} tone="plain" />

      {/* Hero bersih + kartu janji temu */}
      <section id="top" className="relative overflow-hidden">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="demo-blob demo-blob-a -top-40 left-1/2 h-[460px] w-[560px] -translate-x-1/2 opacity-20" />
        </div>

        <div className="relative mx-auto w-full max-w-4xl px-5 pt-12 text-center sm:px-8 sm:pt-16">
          <Reveal>
            <p className="inline-flex items-center gap-2 rounded-full border border-[var(--d-line)] bg-white/70 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--d-muted)] backdrop-blur">
              <span className="demo-pulse-dot" aria-hidden="true" />
              {hero.badge}
            </p>
            <h1 className="mt-6 text-[clamp(2.5rem,6vw,4.75rem)] font-bold leading-[0.98] tracking-[-0.05em] text-balance">
              {hero.titleTop}{" "}
              <span style={{ color: theme.accent }}>{hero.titleItalic}</span>
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-base font-medium leading-snug sm:text-lg">{hero.titleBottom}</p>
            <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-[var(--d-muted)] sm:text-base">{hero.text}</p>
          </Reveal>
        </div>

        <div className="relative mx-auto w-full max-w-6xl px-5 pt-10 sm:px-8">
          <Reveal delay={0.1}>
            <ArtPanel
              art={hero.visual.art}
              image={hero.visual.image}
              label={hero.visual.alt}
              priority
              sizes="(max-width: 1280px) 92vw, 72rem"
              className="aspect-[16/9] rounded-[2.5rem] border border-[var(--d-line)] shadow-[0_30px_70px_-40px_var(--d-glow)] sm:aspect-[16/7]"
            >
              <div aria-hidden="true" className="demo-shine" />
            </ArtPanel>
          </Reveal>

          <Reveal delay={0.16} className="relative z-10 -mt-10 px-2 sm:-mt-14 sm:px-8">
            <div className="demo-glass rounded-[1.9rem] p-4 shadow-[0_28px_60px_-36px_var(--d-glow)] sm:p-5" style={{ background: theme.bg }}>
              <div className="grid gap-3 sm:grid-cols-[1fr_1fr_1fr_auto] sm:items-center">
                {[
                  { label: "Layanan", value: services.items[0]?.name ?? "Konsultasi" },
                  { label: "Jadwal", value: "Pilih tanggal & jam" },
                  { label: "Nama pasien", value: "Tulis nama Anda" },
                ].map((field) => (
                  <div key={field.label} className="rounded-2xl border border-[var(--d-line)] bg-white/60 px-4 py-3 sm:rounded-full">
                    <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-[var(--d-muted)]">{field.label}</p>
                    <p className="mt-0.5 text-sm font-semibold">{field.value}</p>
                  </div>
                ))}
                {whatsAppUrl ? (
                  <a href={whatsAppUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold text-[var(--d-on-accent)] transition-transform hover:-translate-y-0.5" style={{ background: theme.accent }}>
                    <WhatsAppIcon className="h-4 w-4" />
                    Buat janji
                  </a>
                ) : null}
              </div>
              <p className="mt-3 px-2 text-center text-[10px] text-[var(--d-muted)] sm:text-left">
                Form contoh. Klik tombol untuk mengirim jadwal lewat WhatsApp.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Kenapa kami */}
      <section id="kenapa" className="scroll-mt-28">
        <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--d-accent)]">{values.eyebrow}</p>
            <h2 className="mt-3 text-3xl font-bold tracking-[-0.04em] sm:text-4xl">{values.title}</h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--d-muted)]">{values.text}</p>
          </Reveal>
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {values.items.map((item, index) => (
              <Reveal key={item.kicker} delay={index * 0.08}>
                <article className="demo-card flex h-full flex-col overflow-hidden rounded-[1.6rem] bg-white/55">
                  <ArtPanel
                    art={hero.visual.art}
                    image={item.image}
                    label={item.alt ?? item.title}
                    className="aspect-[4/3]"
                    sizes="(max-width: 640px) 92vw, 30vw"
                  />
                  <div className="flex flex-1 flex-col p-6">
                    <span className="grid h-11 w-11 place-items-center rounded-2xl text-[var(--d-on-accent)]" style={{ background: `color-mix(in srgb, ${theme.accent} 88%, white)` }}>
                      <CheckIcon className="h-5 w-5" />
                    </span>
                    <h3 className="mt-5 text-base font-bold tracking-tight">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--d-muted)]">{item.text}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Daftar layanan & estimasi */}
      <section id="layanan" className="scroll-mt-28 border-y border-[var(--d-line)] bg-white/50">
        <div className="mx-auto w-full max-w-5xl px-5 py-16 sm:px-8 sm:py-20">
          <Reveal className="max-w-xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--d-accent)]">{services.eyebrow}</p>
            <h2 className="mt-3 text-3xl font-bold tracking-[-0.04em] sm:text-4xl">{services.title}</h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--d-muted)]">{services.text}</p>
          </Reveal>

          <Reveal delay={0.08} className="mt-8">
            <div className="overflow-hidden rounded-[1.8rem] border border-[var(--d-line)] bg-[var(--d-bg)]">
              <div className="hidden grid-cols-[1.4fr_1fr_auto] gap-4 border-b border-[var(--d-line)] px-6 py-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--d-muted)] sm:grid">
                <span>Layanan</span>
                <span>Keterangan</span>
                <span className="text-right">Estimasi biaya</span>
              </div>
              {services.items.map((service, index) => (
                <div key={service.name} className={`grid gap-2 px-5 py-5 sm:grid-cols-[1.4fr_1fr_auto] sm:items-center sm:gap-4 sm:px-6 ${index > 0 ? "border-t border-[var(--d-line)]" : ""}`}>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-base font-bold tracking-tight">{service.name}</h3>
                    {service.tag ? (
                      <span className="rounded-full px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.12em]" style={{ background: `color-mix(in srgb, ${theme.accent} 12%, transparent)`, color: theme.accent }}>
                        {service.tag}
                      </span>
                    ) : null}
                  </div>
                  <p className="text-xs leading-relaxed text-[var(--d-muted)]">
                    {service.desc}
                    {service.meta ? <span className="mt-1 block text-[10px] opacity-80">{service.meta}</span> : null}
                  </p>
                  <p className="text-right text-base font-extrabold tracking-tight sm:min-w-32">{formatPrice(service.price)}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Suasana */}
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
            <div
              className="grid gap-8 rounded-[2.25rem] px-6 py-12 sm:px-12 lg:grid-cols-[1.05fr_0.7fr_0.8fr] lg:items-center"
              style={{ background: `linear-gradient(135deg, color-mix(in srgb, ${theme.accent} 16%, white), color-mix(in srgb, ${theme.accent2} 18%, white))`, border: `1px solid ${theme.line}` }}
            >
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
              <div className="relative overflow-hidden rounded-[1.6rem] border border-[var(--d-line)] shadow-[0_24px_50px_-30px_var(--d-glow)]">
                <ArtPanel
                  art={hero.visual.art}
                  image={contact.image}
                  label={contact.alt ?? `${data.brand} — ${data.category}`}
                  className="aspect-[4/3]"
                  sizes="(max-width: 1024px) 92vw, 30vw"
                />
              </div>
              <div className="flex flex-col items-start gap-4 lg:items-end">
                {whatsAppUrl ? (
                  <a href={whatsAppUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 rounded-full px-6 py-3.5 text-sm font-bold text-[var(--d-on-accent)] shadow-[0_16px_36px_-18px_var(--d-glow)] transition-transform hover:-translate-y-0.5" style={{ background: theme.accent }}>
                    <WhatsAppIcon className="h-4 w-4" />
                    {hero.primaryCta}
                    <ArrowIcon className="h-4 w-4" />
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
