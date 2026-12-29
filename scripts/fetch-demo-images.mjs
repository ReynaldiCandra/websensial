// One-off helper: fetch extra Pexels photos for the demo pages.
// Usage: node scripts/fetch-demo-images.mjs [--download]
import { writeFile, mkdir } from "node:fs/promises";
import path from "node:path";

const slots = {
  barbershop: {
    brand: "barber cutting hair close up",
    v1: "barber cutting hair client",
    v2: "barber tools scissors razor",
    v3: "barbershop customer haircut",
    g3: "barbershop waiting room interior",
    contact: "barber shop chair mirror",
    footer: "barber shop dark interior",
  },
  kafe: {
    brand: "barista pouring latte art",
    v1: "roasted coffee beans",
    v2: "brunch plate breakfast cafe",
    v3: "cozy cafe interior seating",
    g3: "cafe table laptop coffee workspace",
    contact: "barista making coffee espresso machine",
    footer: "coffee shop storefront exterior",
  },
  klinik: {
    brand: "dentist smiling patient",
    v1: "dentist examining patient teeth",
    v2: "dental instruments tools",
    v3: "dental clinic reception interior",
    g3: "dental x ray",
    contact: "dentist chair modern clinic",
    footer: "modern dental clinic building",
  },
  properti: {
    hero: "luxury modern house exterior twilight",
    banner: "modern living room interior luxury",
    brand: "modern architecture building facade",
    v1: "contemporary house exterior architecture",
    v2: "bright modern living room interior",
    v3: "modern kitchen interior design",
    g3: "modern bedroom interior design",
    contact: "real estate agent client modern house",
    footer: "city skyline residential buildings dusk",
  },
  travel: {
    brand: "traveler backpack airport window",
    v1: "airplane window clouds view",
    v2: "travel map itinerary planning",
    v3: "tour guide beach travelers",
    g3: "mountain sunrise landscape",
    contact: "traveler beach tropical holiday",
    footer: "tropical island beach aerial",
  },
  interior: {
    brand: "interior designer moodboard samples",
    v1: "minimalist living room interior",
    v2: "interior material samples wood",
    v3: "custom wardrobe closet modern",
    g3: "master bedroom interior modern",
    contact: "interior designer sketching floor plan",
    footer: "warm cozy living room interior",
  },
  dealer: {
    brand: "car showroom luxury",
    v1: "car showroom interior cars",
    v2: "car dashboard interior modern",
    v3: "car key handover dealer",
    g3: "modern car showroom display",
    contact: "test drive car driver",
    footer: "sports car night city",
  },
  "hotel-villa": {
    hero: "infinity pool ocean view resort",
    banner: "luxury hotel room ocean view",
    brand: "tropical resort pool palm",
    v1: "resort swimming pool tropical sunset",
    v2: "tropical breakfast table resort",
    v3: "hotel room bed ocean view",
    g3: "beach resort terrace ocean",
    contact: "hotel lobby reception luxury",
    footer: "overwater villa resort aerial",
  },
  "glowra-skincare": {
    hero: "skincare serum bottle minimal beige",
    banner: "skincare products flatlay natural",
    brand: "woman applying facial skincare cream",
    v1: "serum dropper bottle skincare",
    v2: "moisturizer cream jar skincare",
    v3: "sunscreen lotion skincare",
    g3: "skincare routine bathroom shelf",
    contact: "beauty consultant skincare customer",
    footer: "green botanical leaves skincare ingredients",
  },
  "sora-soul": {
    hero: "fashion boutique clothing rack warm",
    banner: "fashion model beige outfit",
    brand: "clothing store interior warm",
    v1: "folded clothes fashion neutral",
    v2: "leather handbag fashion accessory",
    v3: "fabric textile detail neutral",
    g3: "clothing rack boutique minimal",
    contact: "fashion stylist customer boutique",
    footer: "boutique storefront warm",
  },
  "lumiere-beauty": {
    hero: "beauty salon spa treatment room",
    banner: "spa facial massage relax",
    brand: "facial treatment beauty salon",
    v1: "natural skincare products rose",
    v2: "woman facial mask spa",
    v3: "manicure nail salon hands",
    g3: "spa interior candles flowers",
    contact: "beautician consulting client salon",
    footer: "elegant beauty salon interior",
  },
  "peakwell-fitness": {
    hero: "gym interior weights dark",
    banner: "person lifting weights gym",
    brand: "personal trainer coaching gym",
    v1: "dumbbell workout gym",
    v2: "group fitness class workout",
    v3: "stretching mobility fitness",
    g3: "modern gym equipment",
    contact: "fitness coach with client",
    footer: "dark gym interior equipment",
  },
  "eduloop-elearning": {
    hero: "student studying laptop online",
    banner: "online learning laptop desk",
    brand: "mentor teaching online laptop",
    v1: "laptop online course study",
    v2: "student writing notes studying",
    v3: "video call online class",
    g3: "library study group students",
    contact: "student learning with laptop",
    footer: "modern university campus building",
  },
  "seraphine-fashion": {
    hero: "fashion model beige trench coat street",
    banner: "elegant woman dress fashion editorial",
    brand: "fashion atelier studio clothes",
    v1: "woman white dress fashion editorial",
    v2: "tailored suit man fashion",
    v3: "luxury handbag heels still life",
    g3: "fashion model studio portrait neutral",
    contact: "fashion stylist fitting studio",
    footer: "minimal luxury clothing store interior",
  },
};

const used = new Set();
const headers = {
  "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/120 Safari/537.36",
  "secret-key": "H2jk9uKnhRmL6WPwh89zBezWvr",
  Accept: "*/*",
  Referer: "https://www.pexels.com/",
};

async function pick(query) {
  const url = `https://www.pexels.com/en-us/api/v3/search/photos?query=${encodeURIComponent(query)}&per_page=20&page=1&orientation=landscape`;
  const res = await fetch(url, { headers });
  if (!res.ok) throw new Error(`Pexels ${res.status} for ${query}`);
  const json = await res.json();
  const data = json.data ?? [];
  for (const item of data) {
    const a = item.attributes;
    if (!a || a.width < a.height) continue;
    if (used.has(String(a.id))) continue;
    used.add(String(a.id));
    return { id: String(a.id), description: a.description ?? a.slug ?? "", width: a.width, height: a.height };
  }
  return null;
}

const download = process.argv.includes("--download");
const outDir = path.join(process.cwd(), "public", "demo");
if (download) await mkdir(outDir, { recursive: true });

const result = {};
for (const [slug, map] of Object.entries(slots)) {
  result[slug] = {};
  for (const [slot, query] of Object.entries(map)) {
    const p = await pick(query);
    if (!p) {
      console.log(`MISS ${slug}/${slot} (${query})`);
      continue;
    }
    const file = `public/demo/${slug}-${slot}.jpg`;
    result[slug][slot] = { ...p, file, query };
    console.log(`${slug}/${slot} -> ${p.id} | ${p.description.slice(0, 90)}`);
    if (download) {
      const imgUrl = `https://images.pexels.com/photos/${p.id}/pexels-photo-${p.id}.jpeg?auto=compress&cs=tinysrgb&w=1400&h=1000&fit=crop`;
      const r = await fetch(imgUrl, { headers: { "User-Agent": headers["User-Agent"] } });
      if (!r.ok) {
        console.log(`  DOWNLOAD FAIL ${r.status}`);
        continue;
      }
      const buf = Buffer.from(await r.arrayBuffer());
      await writeFile(path.join(process.cwd(), file), buf);
      console.log(`  saved ${file} (${Math.round(buf.length / 1024)} KB)`);
    }
  }
}

await writeFile("/tmp/demo-images.json", JSON.stringify(result, null, 2));
