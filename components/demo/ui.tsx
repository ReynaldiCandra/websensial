"use client";

import { useState, type CSSProperties, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { getWhatsAppUrl, siteConfig } from "@/lib/data/site";
import type { DemoSiteData, DemoTheme } from "@/lib/data/demos";
import "./demo.css";

export function demoStyle(theme: DemoTheme): CSSProperties {
  return {
    "--d-bg": theme.bg,
    "--d-ink": theme.ink,
    "--d-muted": theme.muted,
    "--d-line": theme.line,
    "--d-accent": theme.accent,
    "--d-accent-2": theme.accent2,
    "--d-on-accent": theme.onAccent,
    "--d-glow": theme.glow,
  } as CSSProperties;
}

export function getDemoWhatsAppUrl(data: DemoSiteData) {
  return getWhatsAppUrl(
    siteConfig.contact.whatsapp,
    `Halo Websensial, saya melihat demo website ${data.category} (${data.brand}). Boleh minta info paket pembuatannya?`,
  );
}

export function ArrowIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

export function SparkIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} fill="currentColor" aria-hidden="true">
      <path d="M16 1.5c.7 7.4 3.1 11.6 6.4 13.1-3.3 1.5-5.7 5.7-6.4 13.1-.7-7.4-3.1-11.6-6.4-13.1 3.3-1.5 5.7-5.7 6.4-13.1Z" />
    </svg>
  );
}

export function WhatsAppIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M12.04 2a9.9 9.9 0 0 0-8.4 15.13L2 22l5.02-1.6A9.9 9.9 0 1 0 12.04 2Zm0 18.03c-1.5 0-2.97-.4-4.25-1.16l-.3-.18-2.98.95.96-2.9-.2-.31a8.03 8.03 0 1 1 6.77 3.6Zm4.4-5.99c-.24-.12-1.42-.7-1.64-.78-.22-.08-.38-.12-.54.12-.16.24-.62.78-.76.94-.14.16-.28.18-.52.06-.24-.12-1.02-.38-1.94-1.2-.72-.64-1.2-1.43-1.34-1.67-.14-.24-.02-.37.1-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.2-.47-.4-.4-.54-.41h-.46c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2 0 1.18.86 2.32.98 2.48.12.16 1.7 2.6 4.12 3.64.58.25 1.03.4 1.38.51.58.18 1.11.16 1.53.1.47-.07 1.42-.58 1.62-1.14.2-.56.2-1.04.14-1.14-.06-.1-.22-.16-.46-.28Z" />
    </svg>
  );
}

export function CheckIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m5 12.5 4.5 4.5L19 7.5" />
    </svg>
  );
}

export function ArtPanel({
  art,
  label,
  className = "",
  image,
  alt,
  priority = false,
  sizes = "50vw",
  children,
}: {
  art: string;
  label: string;
  className?: string;
  image?: string;
  alt?: string;
  priority?: boolean;
  sizes?: string;
  children?: ReactNode;
}) {
  return (
    <div role="img" aria-label={label} className={`${className.split(/\s+/).includes("absolute") ? "" : "relative "}overflow-hidden ${className}`} style={{ background: art }}>
      {image ? (
        <Image src={image} alt={alt ?? label} fill priority={priority} sizes={sizes} className="object-cover" />
      ) : (
        <>
          <div aria-hidden="true" className="demo-grid-lines absolute inset-0" />
          <svg aria-hidden="true" viewBox="0 0 400 400" className="absolute -right-16 -bottom-20 h-[115%] w-auto opacity-20" fill="none" stroke="currentColor" strokeWidth="1">
            <circle cx="260" cy="280" r="70" />
            <circle cx="260" cy="280" r="130" />
            <circle cx="260" cy="280" r="190" />
            <circle cx="260" cy="280" r="250" />
            <path d="M0 280h400M260 0v400" />
          </svg>
        </>
      )}
      {children}
    </div>
  );
}

export function HeroBackdrop({
  image,
  art,
  label,
  tone = "dark",
}: {
  image?: string;
  art: string;
  label: string;
  tone?: "dark" | "light" | "center";
}) {
  return (
    <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
      <ArtPanel art={art} image={image} label={label} priority sizes="100vw" className="absolute inset-0" />
      {tone === "dark" ? (
        <>
          <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.18) 38%, rgba(0,0,0,0.82) 100%)" }} />
          <div className="absolute inset-0 hidden sm:block" style={{ background: "linear-gradient(90deg, rgba(4,6,6,0.94) 0%, rgba(4,6,6,0.76) 44%, rgba(4,6,6,0.12) 100%)" }} />
        </>
      ) : tone === "center" ? (
        <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(4,10,18,0.5) 0%, rgba(4,10,18,0.42) 45%, rgba(4,10,18,0.82) 100%)" }} />
      ) : (
        <>
          <div className="absolute inset-0 sm:hidden" style={{ background: "linear-gradient(180deg, var(--d-bg) 0%, var(--d-bg) 55%, color-mix(in srgb, var(--d-bg) 84%, transparent) 100%)" }} />
          <div className="absolute inset-0 hidden sm:block" style={{ background: "linear-gradient(90deg, var(--d-bg) 0%, color-mix(in srgb, var(--d-bg) 95%, transparent) 36%, color-mix(in srgb, var(--d-bg) 62%, transparent) 66%, color-mix(in srgb, var(--d-bg) 8%, transparent) 100%)" }} />
        </>
      )}
    </div>
  );
}

export function DemoNav({
  data,
  links,
  ctaLabel,
  tone = "glass",
}: {
  data: DemoSiteData;
  links: { label: string; href: string }[];
  ctaLabel: string;
  tone?: "glass" | "plain";
}) {
  const [open, setOpen] = useState(false);
  const whatsAppUrl = getDemoWhatsAppUrl(data);
  const { theme } = data;

  return (
    <header className="sticky top-0 z-50 px-4 pt-4 sm:px-6">
      <div
        className={`mx-auto flex w-full max-w-6xl items-center justify-between gap-3 rounded-full px-4 py-2.5 sm:px-5 ${
          tone === "glass" ? "demo-glass" : "border border-transparent bg-[var(--d-bg)]/85 backdrop-blur-xl"
        }`}
        style={tone === "plain" ? { borderColor: theme.line } : { background: "color-mix(in srgb, var(--d-bg) 78%, transparent)", borderColor: theme.line }}
      >
        <a href="#top" className="flex items-center gap-2.5">
          <span className="relative h-8 w-8 overflow-hidden rounded-full ring-2 ring-[var(--d-bg)]/40" style={{ background: `linear-gradient(135deg, ${theme.accent}, ${theme.accent2})` }}>
            {data.brandImage ? (
              <Image src={data.brandImage} alt="" fill sizes="32px" className="object-cover" />
            ) : (
              <span className="grid h-full w-full place-items-center text-[var(--d-on-accent)]">
                <SparkIcon className="h-3 w-3" />
              </span>
            )}
          </span>
          <span className="leading-none">
            <span className="block text-sm font-extrabold tracking-tight">{data.brand}</span>
            <span className="mt-0.5 block text-[9px] font-medium uppercase tracking-[0.22em] text-[var(--d-muted)]">{data.brandSub}</span>
          </span>
        </a>

        <nav aria-label="Navigasi utama" className="hidden items-center gap-1 md:flex">
          {links.map((link, index) => (
            <a
              key={`${link.href}-${index}`}
              href={link.href}
              className="rounded-full px-3.5 py-2 text-xs font-semibold text-[var(--d-muted)] transition-colors hover:text-[var(--d-ink)]"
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
              {ctaLabel}
            </a>
          ) : null}
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="demo-mobile-menu"
            aria-label={open ? "Tutup menu" : "Buka menu"}
            className="demo-glass grid h-9 w-9 place-items-center rounded-full md:hidden"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      {open ? (
        <div id="demo-mobile-menu" className="demo-glass mx-auto mt-2 w-full max-w-6xl rounded-3xl p-2 md:hidden">
          {links.map((link, index) => (
            <a
              key={`${link.href}-${index}`}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block rounded-2xl px-4 py-3 text-sm font-semibold text-[var(--d-ink)]"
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
              className="mt-1 flex items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm font-bold text-[var(--d-on-accent)]"
              style={{ background: `linear-gradient(120deg, ${theme.accent}, ${theme.accent2})` }}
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

export function DemoMarquee({
  items,
  className = "",
}: {
  items: string[];
  className?: string;
}) {
  return (
    <div className={`demo-marquee relative py-4 sm:py-5 ${className}`}>
      <p className="sr-only">{items.join(" · ")}</p>
      <div aria-hidden="true" className="demo-marquee-track">
        {[0, 1].map((copy) => (
          <div key={copy} className="demo-marquee-group">
            {items.map((item, index) => (
              <span key={`${copy}-${index}`} className="demo-marquee-item">
                {item}
                <SparkIcon className="h-4 w-4 shrink-0" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function DemoFaq({ data, tone = "cards" }: { data: DemoSiteData; tone?: "cards" | "plain" }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const { faq, theme } = data;

  return (
    <div className="space-y-3">
      {faq.items.map((item, index) => {
        const open = openIndex === index;
        return (
          <div
            key={item.q}
            className={
              tone === "cards"
                ? "demo-card rounded-[1.4rem]"
                : "rounded-[1.4rem] border-b border-[var(--d-line)] bg-transparent"
            }
            style={tone === "plain" ? { borderColor: open ? theme.accent : undefined } : undefined}
          >
            <button
              type="button"
              onClick={() => setOpenIndex(open ? null : index)}
              aria-expanded={open}
              aria-controls={`demo-faq-${index}`}
              className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left text-sm font-semibold sm:text-base"
            >
              {item.q}
              <span
                aria-hidden="true"
                className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-[var(--d-line)] transition-transform duration-300"
                style={{
                  transform: open ? "rotate(45deg)" : "none",
                  background: open ? theme.accent : "transparent",
                  color: open ? theme.onAccent : theme.ink,
                }}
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
        );
      })}
    </div>
  );
}

export function DemoBanner({
  data,
  className = "",
  rounded = "rounded-[2.25rem]",
}: {
  data: DemoSiteData;
  className?: string;
  rounded?: string;
}) {
  const { banner, theme, hero } = data;
  const whatsAppUrl = getDemoWhatsAppUrl(data);

  return (
    <section className={`relative overflow-hidden border border-[var(--d-line)] ${rounded} ${className}`}>
      <ArtPanel
        art={banner.art}
        image={banner.image}
        label={banner.title}
        className="absolute inset-0"
        sizes="(max-width: 1280px) 100vw, 72rem"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/55 to-black/20" />
      <div className="relative flex min-h-[280px] max-w-2xl flex-col justify-center gap-4 p-7 text-white sm:min-h-[320px] sm:p-12">
        <p className="flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.2em] text-white/75">
          <span className="h-px w-8 bg-white/60" aria-hidden="true" />
          {banner.eyebrow}
        </p>
        <h2 className="text-3xl font-bold leading-[1.02] tracking-[-0.04em] text-balance sm:text-5xl">{banner.title}</h2>
        <p className="max-w-md text-sm leading-relaxed text-white/80 sm:text-base">{banner.text}</p>
        {whatsAppUrl ? (
          <div className="mt-2">
            <a
              href={whatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-full px-6 py-3.5 text-sm font-bold text-[var(--d-on-accent)] shadow-lg transition-transform hover:-translate-y-0.5"
              style={{ background: `linear-gradient(120deg, ${theme.accent}, ${theme.accent2})` }}
            >
              <WhatsAppIcon className="h-4 w-4" />
              {hero.primaryCta}
            </a>
          </div>
        ) : null}
      </div>
    </section>
  );
}

export function DemoFooter({ data }: { data: DemoSiteData }) {
  const { theme, footer, contact, hero } = data;
  const whatsAppUrl = getDemoWhatsAppUrl(data);
  const footerImage = footer?.image ?? data.banner.image;

  return (
    <footer className="border-t border-[var(--d-line)]">
      <div className="relative overflow-hidden">
        <ArtPanel
          art={data.banner.art}
          image={footerImage}
          label={footer?.alt ?? `${data.brand} — ${data.category}`}
          className="absolute inset-0"
          sizes="100vw"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-black/30" />
        <div className="relative mx-auto flex w-full max-w-6xl flex-col gap-6 px-5 py-10 text-white sm:flex-row sm:items-end sm:justify-between sm:px-8 sm:py-12">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="relative h-8 w-8 overflow-hidden rounded-full ring-2 ring-white/25" style={{ background: `linear-gradient(135deg, ${theme.accent}, ${theme.accent2})` }}>
                {data.brandImage ? (
                  <Image src={data.brandImage} alt="" fill sizes="32px" className="object-cover" />
                ) : (
                  <span className="grid h-full w-full place-items-center text-[var(--d-on-accent)]">
                    <SparkIcon className="h-2.5 w-2.5" />
                  </span>
                )}
              </span>
              <span className="text-sm font-extrabold tracking-tight">{data.brand}</span>
              <span className="hidden text-[10px] font-medium uppercase tracking-[0.22em] text-white/65 sm:inline">{data.brandSub}</span>
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-white/80">{contact.address}</p>
            <div className="mt-3 flex flex-wrap gap-x-6 gap-y-1.5 text-xs text-white/70">
              {contact.hours.map((row) => (
                <p key={row.label}>
                  <span className="text-white/55">{row.label}:</span> <strong className="font-semibold text-white/90">{row.value}</strong>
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
                className="inline-flex items-center gap-2 rounded-full px-5 py-3 text-xs font-bold text-[var(--d-on-accent)] shadow-lg transition-transform hover:-translate-y-0.5"
                style={{ background: `linear-gradient(120deg, ${theme.accent}, ${theme.accent2})` }}
              >
                <WhatsAppIcon className="h-3.5 w-3.5" />
                {hero.primaryCta}
              </a>
            ) : null}
            <DemoBackLink className="text-white" />
          </div>
        </div>
      </div>
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-5 py-5 text-[11px] text-[var(--d-muted)] sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>Bukan bisnis nyata. Demo konsep oleh WEBSENSIAL — konten contoh untuk ilustrasi desain.</p>
        <p className="uppercase tracking-[0.16em]">{data.category}</p>
      </div>
    </footer>
  );
}

export function FloatingWhatsApp({ data, label }: { data: DemoSiteData; label: string }) {
  const whatsAppUrl = getDemoWhatsAppUrl(data);
  const { theme } = data;
  if (!whatsAppUrl) return null;
  return (
    <a
      href={whatsAppUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${label} via WhatsApp`}
      className="fixed bottom-4 right-4 z-50 inline-flex items-center gap-2 rounded-full px-4 py-3 text-xs font-bold text-[var(--d-on-accent)] shadow-[0_16px_36px_-12px_var(--d-glow)] sm:hidden"
      style={{ background: `linear-gradient(120deg, ${theme.accent}, ${theme.accent2})` }}
    >
      <WhatsAppIcon className="h-4 w-4" />
      {label}
    </a>
  );
}

export function DemoBackLink({ className = "" }: { className?: string }) {
  return (
    <Link href="/demo" className={`text-xs font-semibold underline decoration-1 underline-offset-4 opacity-70 transition-opacity hover:opacity-100 ${className}`}>
      Lihat demo kategori lain
    </Link>
  );
}

export function formatPrice(price: string) {
  return /^\d/.test(price) ? `Rp ${price}` : price;
}
