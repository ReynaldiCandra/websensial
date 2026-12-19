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
  DemoNav,
  FloatingWhatsApp,
  HeroBackdrop,
  WhatsAppIcon,
  demoStyle,
  formatPrice,
  getDemoWhatsAppUrl,
} from "./ui";

const LINKS = [
  { label: "Layanan", href: "#layanan" },
  { label: "Pendekatan", href: "#pendekatan" },
  { label: "Karya", href: "#karya" },
  { label: "FAQ", href: "#faq" },
  { label: "Kontak", href: "#kontak" },
];

export default function InteriorSite({ data }: { data: DemoSiteData }) {
  const { theme, hero, values, services, slides, faq, contact } = data;
  const whatsAppUrl = getDemoWhatsAppUrl(data);
  const [firstSlide, secondSlide, thirdSlide] = slides.items;

  return (
    <div className="demo-root min-h-screen" style={demoStyle(theme)}>
      <DemoNav data={data} links={LINKS} ctaLabel={hero.primaryCta} tone="plain" />

      {/* Hero editorial dengan foto latar */}
      <section id="top" className="relative -mt-[68px] overflow-hidden">
        <HeroBackdrop image={hero.background ?? hero.visual.image} art={hero.visual.art} label={hero.visual.alt} tone="light" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden sm:block" style={{ background: "linear-gradient(90deg, transparent 40%, color-mix(in srgb, var(--d-bg) 82%, transparent) 70%, color-mix(in srgb, var(--d-bg) 74%, transparent) 100%)" }} />
        <div className="relative mx-auto w-full max-w-6xl px-5 pt-32 sm:px-8 sm:pt-40">
          <Reveal className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--d-muted)]">
            <span>{hero.badge}</span>
            <span>Rumah · Kantor · F&amp;B</span>
          </Reveal>

          <Reveal delay={0.05}>
            <h1 className="mt-10 text-[clamp(3rem,9vw,7.5rem)] font-bold leading-[0.88] tracking-[-0.06em]">
              {hero.titleTop}
              <span className="demo-serif block" style={{ color: theme.accent }}>{hero.titleItalic}</span>
            </h1>
          </Reveal>

          <div className="mt-10 grid gap-8 border-t border-[var(--d-line)] pt-8 lg:grid-cols-[1fr_1fr] lg:items-end">
            <Reveal>
              <p className="max-w-xl text-lg font-medium leading-snug sm:text-2xl">{hero.titleBottom}</p>
            </Reveal>
            <Reveal delay={0.08} className="flex flex-col items-start gap-5 lg:items-end">
              <p className="max-w-md text-sm leading-relaxed text-[var(--d-muted)] lg:text-right">{hero.text}</p>
              <div className="flex flex-wrap items-center gap-3">
                {whatsAppUrl ? (
                  <a href={whatsAppUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 rounded-full px-6 py-3.5 text-sm font-bold text-[var(--d-on-accent)] transition-transform hover:-translate-y-0.5" style={{ background: theme.accent }}>
                    <WhatsAppIcon className="h-4 w-4" />
                    {hero.primaryCta}
                  </a>
                ) : null}
                <a href="#karya" className="inline-flex items-center gap-2 rounded-full border border-[var(--d-line)] px-6 py-3.5 text-sm font-semibold transition-colors hover:border-[var(--d-accent)]/60">
                  {hero.secondaryCta}
                </a>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Kolase asimetris */}
        <div className="relative mx-auto mt-12 grid w-full max-w-6xl gap-4 px-5 sm:px-8 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal>
            <ArtPanel
              art={firstSlide?.art ?? ""}
              image={firstSlide?.image}
              label={hero.visual.alt}
              priority
              sizes="(max-width: 1024px) 92vw, 52vw"
              className="aspect-[4/5] rounded-[1.8rem] border border-[var(--d-line)] sm:aspect-[3/4]"
            >
              <div className="demo-glass absolute bottom-4 left-4 rounded-full px-4 py-2 text-[11px] font-semibold text-[var(--d-on-accent)]" style={{ background: theme.accent }}>
                01 — {firstSlide?.title}
              </div>
            </ArtPanel>
          </Reveal>
          <div className="flex flex-col gap-4">
            <Reveal delay={0.08}>
              <ArtPanel
                art={secondSlide?.art ?? ""}
                image={secondSlide?.image}
                label={secondSlide ? `${secondSlide.title} — ${secondSlide.caption}` : hero.visual.alt}
                sizes="(max-width: 1024px) 92vw, 42vw"
                className="aspect-[4/3] rounded-[1.8rem] border border-[var(--d-line)]"
              />
            </Reveal>
            <Reveal delay={0.14} className="flex flex-1 flex-col justify-between gap-4 rounded-[1.8rem] p-6 sm:p-8" >
              <div className="rounded-[1.8rem] border border-[var(--d-line)] p-6 sm:p-8" style={{ background: `color-mix(in srgb, ${theme.accent} 7%, var(--d-bg))` }}>
                <p className="demo-serif text-2xl leading-tight sm:text-3xl">
                  “{secondSlide?.caption ?? hero.titleBottom}”
                </p>
                <div className="mt-6 flex flex-wrap gap-x-8 gap-y-2 text-[11px] text-[var(--d-muted)]">
                  {hero.chips.map((chip) => (
                    <p key={chip.label}>
                      <span className="uppercase tracking-[0.14em]">{chip.label}</span>
                      <span className="mt-0.5 block text-xs font-bold text-[var(--d-ink)]">{chip.value}</span>
                    </p>
                  ))}
                </div>
              </div>
              <p className="text-[11px] leading-relaxed text-[var(--d-muted)]">
                Contoh konsep tampilan. Nama, foto, dan konten akan diganti dengan data bisnis Anda.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Pendekatan */}
      <section id="pendekatan" className="scroll-mt-28">
        <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
          <Reveal className="max-w-2xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--d-accent)]">{values.eyebrow}</p>
            <h2 className="mt-3 text-3xl font-bold tracking-[-0.04em] sm:text-5xl">{values.title}</h2>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-[var(--d-muted)]">{values.text}</p>
          </Reveal>
          <div className="mt-10 grid gap-8 sm:grid-cols-3">
            {values.items.map((item, index) => (
              <Reveal key={item.kicker} delay={index * 0.08}>
                <div className="border-t pt-5" style={{ borderColor: theme.ink }}>
                  <ArtPanel
                    art={hero.visual.art}
                    image={item.image}
                    label={item.alt ?? item.title}
                    className="mt-5 aspect-[4/3] rounded-[1.4rem] border border-[var(--d-line)]"
                    sizes="(max-width: 640px) 92vw, 30vw"
                  />
                  <span className="demo-serif mt-4 block text-3xl" style={{ color: theme.accent }}>{item.kicker}</span>
                  <h3 className="mt-2 text-lg font-bold tracking-tight">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--d-muted)]">{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Layanan sebagai daftar editorial */}
      <section id="layanan" className="scroll-mt-28 border-y border-[var(--d-line)] bg-white/45">
        <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
          <Reveal className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--d-accent)]">{services.eyebrow}</p>
              <h2 className="mt-3 text-3xl font-bold tracking-[-0.04em] sm:text-5xl">{services.title}</h2>
            </div>
            <p className="max-w-xs text-sm text-[var(--d-muted)]">{services.text}</p>
          </Reveal>

          <div className="mt-10 border-t border-[var(--d-line)]">
            {services.items.map((service, index) => (
              <Reveal key={service.name} delay={Math.min(index * 0.04, 0.2)}>
                <article className="group grid gap-3 border-b border-[var(--d-line)] py-6 transition-colors sm:grid-cols-[3.5rem_1fr_1fr_auto] sm:items-center sm:gap-6">
                  <span className="demo-serif text-2xl text-[var(--d-muted)]">{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="text-xl font-bold tracking-tight transition-colors group-hover:text-[var(--d-accent)] sm:text-2xl">{service.name}</h3>
                    {service.meta ? <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--d-muted)]">{service.meta}</p> : null}
                  </div>
                  <p className="max-w-sm text-sm leading-relaxed text-[var(--d-muted)]">{service.desc}</p>
                  <div className="flex items-center justify-between gap-4 sm:justify-end">
                    <span className="text-base font-extrabold tracking-tight sm:min-w-36 sm:text-right">{formatPrice(service.price)}</span>
                    <ArrowIcon className="h-4 w-4 -rotate-45 text-[var(--d-muted)] transition-transform group-hover:translate-x-1 group-hover:text-[var(--d-accent)]" />
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Karya */}
      <section id="karya" className="scroll-mt-28">
        <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
          <Reveal className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--d-accent)]">{slides.eyebrow}</p>
              <h2 className="mt-3 text-3xl font-bold tracking-[-0.04em] sm:text-5xl">{slides.title}</h2>
            </div>
            <p className="max-w-sm text-sm text-[var(--d-muted)]">{slides.text}</p>
          </Reveal>
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {slides.items.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.08}>
                <figure className={index === 1 ? "sm:mt-10" : undefined}>
                  <ArtPanel art={item.art} image={item.image} label={`${item.title} — ${item.caption}`} className={`rounded-[1.6rem] border border-[var(--d-line)] ${index === 1 ? "aspect-[3/4]" : "aspect-[4/5]"}`} sizes="(max-width: 640px) 92vw, 30vw" />
                  <figcaption className="mt-3 flex items-baseline justify-between gap-3 border-t border-[var(--d-line)] pt-3">
                    <span className="text-sm font-bold">{item.title}</span>
                    <span className="text-[10px] tabular-nums text-[var(--d-muted)]">0{index + 1}</span>
                  </figcaption>
                  <p className="mt-1 text-xs text-[var(--d-muted)]">{item.caption}</p>
                </figure>
              </Reveal>
            ))}
          </div>
          <p className="mt-8 text-[11px] text-[var(--d-muted)]">{thirdSlide?.caption ? `Contoh suasana: ${thirdSlide.caption.toLowerCase()}` : ""}</p>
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
            <DemoFaq data={data} tone="plain" />
          </Reveal>
        </div>
      </section>

      {/* Kontak: blok gelap sebagai kontras */}
      <section id="kontak" className="scroll-mt-28">
        <div className="mx-auto w-full max-w-6xl px-5 pb-16 sm:px-8">
          <Reveal>
            <div className="grid gap-8 rounded-[2.25rem] px-6 py-12 sm:px-12 sm:py-16 lg:grid-cols-[1.05fr_0.7fr_0.8fr] lg:items-center" style={{ background: theme.ink, color: theme.bg }}>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] opacity-60">{contact.eyebrow}</p>
                <h2 className="mt-3 max-w-xl text-3xl font-bold leading-[1.02] tracking-[-0.04em] sm:text-5xl">{contact.title}</h2>
                <p className="mt-3 max-w-md text-sm leading-relaxed opacity-75">{contact.text}</p>
              </div>
              <div className="relative overflow-hidden rounded-[1.5rem] border border-white/15">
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
                  <a href={whatsAppUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 rounded-full px-6 py-3.5 text-sm font-bold text-[var(--d-on-accent)] transition-transform hover:-translate-y-0.5" style={{ background: theme.accent2 }}>
                    <WhatsAppIcon className="h-4 w-4" />
                    {hero.primaryCta}
                  </a>
                ) : null}
                <DemoBackLink className="text-[var(--d-bg)]" />
              </div>
              <div className="flex flex-wrap gap-x-8 gap-y-2 border-t border-white/15 pt-5 text-xs opacity-80 lg:col-span-3">
                {contact.hours.map((row) => (
                  <p key={row.label}>
                    <span className="opacity-65">{row.label}:</span> <strong>{row.value}</strong>
                  </p>
                ))}
                <p>{contact.address}</p>
              </div>
            </div>
          </Reveal>
          <p className="mt-4 text-[11px] text-[var(--d-muted)]">{contact.note}</p>
        </div>
      </section>

      <DemoFooter data={data} />
      <FloatingWhatsApp data={data} label={hero.primaryCta} />
    </div>
  );
}
