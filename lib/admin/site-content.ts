import "server-only";
import { createClient } from "@supabase/supabase-js";
import { portfolioProjects, type PortfolioProject } from "@/lib/data/portfolio";
import { products, type Product } from "@/lib/data/products";
import { articles, type Article } from "@/lib/data/articles";
import { defaultTracking, normalizeTracking, validateTracking, type TrackingSettings } from "@/lib/data/tracking";
import { defaultHomeContent, defaultServices, normalizeHomeContent, validateHomeContent, validateServices, type HomeContent } from "@/lib/admin/home-content";
import type { Service } from "@/lib/data/services";
import cmsSnapshot from "@/lib/data/cms-snapshot.json";

export type SiteContact = {
  email: string;
  whatsapp: string | null;
};

export type LegalSettings = { termsUrl: string | null };

export type WebContent = {
  portfolio: PortfolioProject[];
  products: Product[];
  articles: Article[];
  tracking: TrackingSettings;
  contact: SiteContact;
  home: HomeContent;
  services: typeof defaultServices;
  legal: LegalSettings;
};

const fallbackContent: WebContent = {
  portfolio: portfolioProjects,
  products,
  articles,
  tracking: defaultTracking,
  contact: { email: "agencywebsensial@gmail.com", whatsapp: "+6281319963253" },
  home: defaultHomeContent,
  services: defaultServices,
  legal: { termsUrl: null },
};
const CONTENT_KEY = "site-v1";

function getCmsClient() {
  const url = process.env.SUPABASE_URL?.trim();
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  if (!url || !serviceKey) return null;
  return createClient(url, serviceKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

export function isCmsConfigured() {
  return Boolean(getCmsClient());
}

export function getBundledWebContent(): WebContent {
  return {
    portfolio: structuredClone(fallbackContent.portfolio),
    products: structuredClone(fallbackContent.products),
    articles: structuredClone(fallbackContent.articles),
    tracking: structuredClone(fallbackContent.tracking),
    contact: structuredClone(fallbackContent.contact),
    home: structuredClone(fallbackContent.home),
    services: structuredClone(fallbackContent.services),
    legal: structuredClone(fallbackContent.legal),
  };
}

/** Portfolio slugs that map to a category demo page (used when no project URL is set). */
const DEMO_LIVE_PREVIEWS: Record<string, string> = {
  "skyline-properties-website": "/demo/properti",
  "wanderly-travel": "/demo/travel",
  "medilife-clinic": "/demo/klinik",
  "lumiere-interior": "/demo/interior",
  "the-ocean-resort": "/demo/hotel-villa",
  "aurelia-hotel": "/demo/hotel-villa",
  "velox": "/demo/dealer",
  "glowra-skincare": "/demo/glowra-skincare",
  "sora-soul": "/demo/sora-soul",
  "lumiere-beauty": "/demo/lumiere-beauty",
  "peakwell-fitness": "/demo/peakwell-fitness",
  "eduloop-elearning": "/demo/eduloop-elearning",
  "seraphine-fashion": "/demo/seraphine-fashion",
};

/** ID fallbacks for projects whose stored CMS slug predates a rename. */
const DEMO_LIVE_PREVIEWS_BY_ID: Record<string, string> = {
  "pf-tessera": "/demo/sora-soul",
};

/** Stored CMS copies can predate a data field; fall back to the bundled default. */
function withPortfolioDefaults(project: PortfolioProject): PortfolioProject {
  const bundled = portfolioProjects.find((candidate) => candidate.id === project.id);
  const mappedPreview = DEMO_LIVE_PREVIEWS[project.slug] ?? DEMO_LIVE_PREVIEWS_BY_ID[project.id] ?? null;
  return {
    ...project,
    features: project.features ?? bundled?.features,
    projectUrl: project.projectUrl ?? mappedPreview,
  };
}

/** Stored services predate the phase/excludes fields; fill them from the bundled defaults. */
function withServiceDefaults(service: Service): Service {
  const bundled = defaultServices.find((candidate) => candidate.id === service.id);
  return {
    ...service,
    phase: service.phase ?? bundled?.phase ?? "before-launch",
    excludes: service.excludes ?? bundled?.excludes ?? { id: [], en: [] },
  };
}

export class CmsUnavailableError extends Error {
  constructor(message = "CMS Websensial tidak dapat dihubungi.") {
    super(message);
    this.name = "CmsUnavailableError";
  }
}

/** Shapes a stored or snapshotted content object; returns null when it is unusable. */
function shapeStoredContent(raw: unknown): WebContent | null {
  if (!isRecord(raw)) return null;
  const content = raw as Partial<WebContent>;
  if (!Array.isArray(content.portfolio) || !Array.isArray(content.products)) return null;
  return {
    portfolio: content.portfolio.map(withPortfolioDefaults),
    products: content.products,
    articles: Array.isArray(content.articles) ? content.articles : structuredClone(fallbackContent.articles),
    tracking: normalizeTracking(content.tracking),
    contact: content.contact ?? fallbackContent.contact,
    home: normalizeHomeContent(content.home),
    services: Array.isArray(content.services) ? (content.services as Service[]).map(withServiceDefaults) : structuredClone(fallbackContent.services),
    legal: isRecord(content.legal) && (typeof content.legal.termsUrl === "string" || content.legal.termsUrl === null)
      ? { termsUrl: content.legal.termsUrl }
      : { termsUrl: null },
  };
}

/**
 * Content snapshot committed from the CMS with `npm run cms:snapshot`. The
 * public site serves it when the CMS is unreachable, so visitors keep seeing
 * the real portfolio instead of the bundled demo catalog.
 */
export function getSnapshotWebContent(): WebContent | null {
  const shaped = shapeStoredContent(cmsSnapshot as unknown);
  return shaped ? structuredClone(shaped) : null;
}

export async function getStoredWebContent(options: { strict?: boolean } = {}): Promise<WebContent | null> {
  const client = getCmsClient();
  if (!client) {
    if (options.strict) throw new CmsUnavailableError("CMS belum dikonfigurasi.");
    return null;
  }

  try {
    const { data, error } = await client
      .from("websensial_content")
      .select("content")
      .eq("content_key", CONTENT_KEY)
      .maybeSingle();
    if (error) throw error;
    if (!data?.content) return getBundledWebContent();
    return shapeStoredContent(data.content);
  } catch (error) {
    console.error("Failed to load stored CMS content; the public site is using the committed CMS snapshot.", error);
    if (options.strict) throw new CmsUnavailableError();
    return null;
  }
}

export async function getWebContent(): Promise<WebContent> {
  return (await getStoredWebContent()) ?? getSnapshotWebContent() ?? fallbackContent;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function isText(value: unknown, required = false): value is string {
  return typeof value === "string" && value.length <= 20_000 && (!required || value.trim().length > 0);
}

function isLocalizedText(value: unknown, required = false): boolean {
  return isRecord(value) && isText(value.id, required) && isText(value.en, required);
}

function isLocalizedList(value: unknown): boolean {
  return isRecord(value) && Array.isArray(value.id) && Array.isArray(value.en)
    && value.id.every((item) => isText(item, true))
    && value.en.every((item) => isText(item, true));
}

function isSafeOptionalUrl(value: unknown): boolean {
  if (value === null) return true;
  if (typeof value !== "string" || value.length > 2048) return false;
  try {
    const parsed = new URL(value);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

function isSafeDocumentUrl(value: unknown): boolean {
  if (value === null) return true;
  if (typeof value !== "string" || value.length > 2048) return false;
  try {
    const parsed = new URL(value);
    return parsed.protocol === "https:" && parsed.pathname.toLowerCase().endsWith(".pdf");
  } catch {
    return false;
  }
}

function isSafeImagePath(value: unknown): value is string {
  if (typeof value !== "string" || value.length > 2048) return false;
  if (value.startsWith("/")) return value.startsWith("/previews/") && !value.includes("..");
  try {
    const parsed = new URL(value);
    return parsed.protocol === "https:" && parsed.pathname.includes("/storage/v1/object/public/websensial-media/");
  } catch {
    return false;
  }
}

export function validateWebContent(value: unknown): string | null {
  if (!isRecord(value) || !Array.isArray(value.portfolio) || !Array.isArray(value.products)
    || !Array.isArray(value.articles) || !isRecord(value.contact)) {
    return "Data portofolio, template, artikel, dan kontak harus valid.";
  }
  if (!isRecord(value.legal) || !isSafeDocumentUrl(value.legal.termsUrl)) {
    return "Dokumen syarat dan ketentuan tidak valid. Gunakan PDF dari media Websensial.";
  }
  const trackingError = validateTracking(value.tracking);
  if (trackingError) return trackingError;
  if (!isText(value.contact.email, true) || value.contact.email.length > 254
    || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.contact.email)) {
    return "Alamat email kontak tidak valid.";
  }
  if (value.contact.whatsapp !== null
    && (!isText(value.contact.whatsapp, true) || value.contact.whatsapp.length > 32
      || !/^\+?[1-9]\d{7,14}$/.test(value.contact.whatsapp))) {
    return "Nomor WhatsApp harus menggunakan format internasional, contoh +6281234567890.";
  }
  if (value.portfolio.length > 500 || value.products.length > 500 || value.articles.length > 200) return "Jumlah konten melebihi batas.";

  const validateIdsAndSlugs = (items: unknown[], label: string) => {
    const ids = new Set<string>();
    const slugs = new Set<string>();
    for (const item of items) {
      if (!isRecord(item) || !isText(item.id, true) || !isText(item.slug, true)) return `ID atau slug ${label} tidak valid.`;
      if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(item.slug)) return `Slug ${label} harus huruf kecil, angka, dan tanda hubung.`;
      if (ids.has(item.id) || slugs.has(item.slug)) return `ID dan slug ${label} harus unik.`;
      ids.add(item.id);
      slugs.add(item.slug);
    }
    return null;
  };

  const portfolioIdentityError = validateIdsAndSlugs(value.portfolio, "portofolio");
  if (portfolioIdentityError) return portfolioIdentityError;
  const productIdentityError = validateIdsAndSlugs(value.products, "template");
  if (productIdentityError) return productIdentityError;
  const articleIdentityError = validateIdsAndSlugs(value.articles, "artikel");
  if (articleIdentityError) return articleIdentityError;

  const homeError = validateHomeContent(value.home, value.portfolio, value.products);
  if (homeError) return homeError;
  const servicesError = validateServices(value.services);
  if (servicesError) return servicesError;

  for (const [index, item] of value.portfolio.entries()) {
    if (!isRecord(item) || !isLocalizedText(item.name, true) || !isLocalizedText(item.category, true) || !isLocalizedText(item.description)
      || (item.features !== undefined && !isLocalizedList(item.features))
      || !Array.isArray(item.tech) || !item.tech.every((tag) => isText(tag, true))
      || (item.price !== undefined && item.price !== null && (!Number.isSafeInteger(item.price) || Number(item.price) < 0))
      || (item.currency !== undefined && !["IDR", "USD"].includes(String(item.currency)))
      || !(item.previewPath === null || isSafeImagePath(item.previewPath))
      || (item.previewPaths !== undefined && (!Array.isArray(item.previewPaths) || item.previewPaths.length > 20 || !item.previewPaths.every(isSafeImagePath)))
      || !isSafeOptionalUrl(item.projectUrl)
      || !["website", "dashboard", "landing"].includes(String(item.filter))
      || !["concept", "client"].includes(String(item.kind))) {
      return `Data portofolio nomor ${index + 1} tidak valid.`;
    }
    if (item.caseStudy !== undefined) {
      if (!isRecord(item.caseStudy)
        || !["challenge", "approach", "solution", "outcome"].every((field) => isLocalizedText((item.caseStudy as Record<string, unknown>)[field]))) {
        return `Studi kasus portofolio nomor ${index + 1} tidak valid.`;
      }
    }
    if (item.launch !== undefined) {
      if (!isRecord(item.launch) || !isLocalizedList(item.launch.before) || !isLocalizedList(item.launch.after)) {
        return `Lingkup sebelum dan sesudah launch portofolio nomor ${index + 1} tidak valid.`;
      }
    }
  }

  const productListFields = ["tech", "compatibility", "includedFiles", "features", "installRequirements"] as const;
  for (const [index, item] of value.products.entries()) {
    if (!isRecord(item)) return `Data template nomor ${index + 1} tidak valid.`;
    const coreValid = isLocalizedText(item.name, true) && isLocalizedText(item.summary, item.status === "published")
      && isLocalizedText(item.description, item.status === "published") && isLocalizedText(item.license)
      && ["landing-pages", "business-websites", "portfolio", "ecommerce"].includes(String(item.category))
      && Number.isSafeInteger(item.price) && Number(item.price) >= 0
      && ["IDR", "USD"].includes(String(item.currency))
      && ["html", "nextjs", "figma"].includes(String(item.format))
      && typeof item.featured === "boolean" && ["draft", "published"].includes(String(item.status))
      && Array.isArray(item.previews) && item.previews.every(isSafeImagePath)
      && isSafeOptionalUrl(item.liveDemoUrl) && isSafeOptionalUrl(item.purchaseUrl)
      && productListFields.every((field) => isLocalizedList(item[field]));
    if (!coreValid) return `Data template nomor ${index + 1} tidak valid.`;
    const previews = item.previews as string[];
    if (item.status === "published" && previews.length === 0) return `Template “${String((item.name as { id: string }).id)}” yang terbit wajib memiliki gambar pratinjau.`;
  }

  for (const [index, item] of value.articles.entries()) {
    if (!isRecord(item) || !isLocalizedText(item.title, true) || !isLocalizedText(item.excerpt)
      || !isLocalizedText(item.content) || !(item.coverPath === null || isSafeImagePath(item.coverPath))
      || !Array.isArray(item.tags) || item.tags.length > 30 || !item.tags.every((tag) => isText(tag, true))
      || !isText(item.author, true) || !["draft", "published"].includes(String(item.status))
      || typeof item.publishedAt !== "string" || Number.isNaN(Date.parse(item.publishedAt))
      || !isRecord(item.seo) || !isLocalizedText(item.seo.title) || !isLocalizedText(item.seo.description)
      || !isText(item.seo.keyword)) {
      return `Data artikel nomor ${index + 1} tidak valid.`;
    }
    if (item.status === "published" && (!isLocalizedText(item.excerpt, true) || !isLocalizedText(item.content, true))) {
      return `Artikel “${String((item.title as { id: string }).id)}” yang terbit wajib memiliki ringkasan dan isi.`;
    }
  }

  return null;
}

export async function saveWebContent(content: WebContent) {
  const client = getCmsClient();
  if (!client) throw new Error("CMS belum dikonfigurasi.");

  const { error } = await client.from("websensial_content").upsert({
    content_key: CONTENT_KEY,
    content,
    updated_at: new Date().toISOString(),
  });
  if (error) throw error;
}

export function getCmsAdminClient() {
  return getCmsClient();
}
