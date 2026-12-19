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
    brand: "real estate agent keys house",
    v1: "modern house exterior garden",
    v2: "modern living room interior home",
    v3: "modern kitchen dining home",
    g3: "modern house bedroom interior",
    contact: "couple viewing house real estate",
    footer: "modern house dusk exterior lights",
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
    brand: "villa private pool tropical",
    v1: "private pool villa tropical",
    v2: "hotel breakfast table tropical",
    v3: "hotel room bed interior",
    g3: "resort terrace sunset view",
    contact: "hotel reception guest check in",
    footer: "resort infinity pool sunset",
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
