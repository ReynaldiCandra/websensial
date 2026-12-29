/**
 * Client-proposal demo websites (konsep showcase untuk penawaran).
 * Semua merek, alamat, dan harga di bawah adalah CONTOH — bukan bisnis nyata.
 * Ganti teks di sini untuk personalisasi demo ke prospek tertentu.
 */

import { extraDemoSites } from "./demo-extras";

export type DemoSlug =
  | "barbershop"
  | "klinik"
  | "kafe"
  | "properti"
  | "travel"
  | "interior"
  | "dealer"
  | "hotel-villa"
  | "glowra-skincare"
  | "sora-soul"
  | "lumiere-beauty"
  | "peakwell-fitness"
  | "eduloop-elearning"
  | "seraphine-fashion";

export type DemoVariant =
  | "classic"
  | "clinic"
  | "listing"
  | "travel"
  | "interior"
  | "showroom"
  | "resort"
  | "skincare"
  | "shop"
  | "beauty"
  | "fitness"
  | "elearning"
  | "fashion";

export type DemoTheme = {
  bg: string;
  ink: string;
  muted: string;
  line: string;
  accent: string;
  accent2: string;
  onAccent: string;
  glow: string;
};

export type DemoVisual = { image?: string; art: string; alt: string };

export type DemoService = {
  name: string;
  desc: string;
  price: string;
  tag?: string;
  meta?: string;
  /** Optional catalog fields used by store-style demos. */
  category?: string;
  color?: string;
  oldPrice?: string;
  discount?: string;
  stock?: number;
  sold?: number;
  reviews?: number;
  image?: string;
};

export type DemoSlide = { title: string; caption: string; image?: string; art: string };

export type DemoSiteData = {
  slug: DemoSlug;
  variant: DemoVariant;
  category: string;
  brand: string;
  brandSub: string;
  brandImage?: string;
  theme: DemoTheme;
  hero: {
    badge: string;
    titleTop: string;
    titleItalic: string;
    titleBottom: string;
    text: string;
    primaryCta: string;
    secondaryCta: string;
    visual: DemoVisual;
    background?: string;
    chips: { label: string; value: string }[];
  };
  marquee: string[];
  values: { eyebrow: string; title: string; text: string; items: { kicker: string; title: string; text: string; image?: string; alt?: string }[] };
  services: { eyebrow: string; title: string; text: string; items: DemoService[] };
  slides: { eyebrow: string; title: string; text: string; items: DemoSlide[] };
  banner: { image?: string; art: string; eyebrow: string; title: string; text: string };
  footer?: { image?: string; alt?: string };
  faq: { eyebrow: string; title: string; items: { q: string; a: string }[] };
  contact: {
    eyebrow: string;
    title: string;
    text: string;
    hours: { label: string; value: string }[];
    address: string;
    image?: string;
    alt?: string;
    note: string;
  };
};

const barberArt =
  "radial-gradient(120% 90% at 18% 12%, rgba(244,182,63,0.55), transparent 58%), radial-gradient(90% 80% at 85% 82%, rgba(255,122,26,0.45), transparent 60%), linear-gradient(160deg, #241a0e 0%, #0b0a09 72%)";

const klinikArt =
  "radial-gradient(120% 90% at 18% 12%, rgba(45,212,191,0.55), transparent 58%), radial-gradient(90% 80% at 85% 82%, rgba(94,234,212,0.4), transparent 60%), linear-gradient(160deg, #0d2c28 0%, #06100f 72%)";

const kafeArt =
  "radial-gradient(120% 90% at 18% 12%, rgba(255,122,69,0.58), transparent 58%), radial-gradient(90% 80% at 85% 82%, rgba(245,184,61,0.42), transparent 60%), linear-gradient(160deg, #2c180e 0%, #120d0a 72%)";

const propertiArt =
  "radial-gradient(120% 90% at 18% 12%, rgba(217,179,108,0.55), transparent 58%), radial-gradient(90% 80% at 85% 82%, rgba(62,207,142,0.4), transparent 60%), linear-gradient(160deg, #10251c 0%, #08110d 72%)";

const travelArt =
  "radial-gradient(120% 90% at 18% 12%, rgba(56,189,248,0.55), transparent 58%), radial-gradient(90% 80% at 85% 82%, rgba(34,211,238,0.38), transparent 60%), linear-gradient(160deg, #0b2236 0%, #06101c 72%)";

const interiorArt =
  "radial-gradient(120% 90% at 18% 12%, rgba(216,168,120,0.55), transparent 58%), radial-gradient(90% 80% at 85% 82%, rgba(176,122,82,0.45), transparent 60%), linear-gradient(160deg, #251a12 0%, #0f0c0a 72%)";

const dealerArt =
  "radial-gradient(120% 90% at 18% 12%, rgba(255,68,56,0.52), transparent 58%), radial-gradient(90% 80% at 85% 82%, rgba(255,159,10,0.4), transparent 60%), linear-gradient(160deg, #231012 0%, #0c0b0d 72%)";

const hotelArt =
  "radial-gradient(120% 90% at 18% 12%, rgba(243,161,91,0.55), transparent 58%), radial-gradient(90% 80% at 85% 82%, rgba(224,93,111,0.42), transparent 60%), linear-gradient(160deg, #221526 0%, #0d0b14 72%)";

const baseDemoSites: DemoSiteData[] = [
  {
    slug: "barbershop",
    variant: "classic",
    category: "Barbershop",
    brand: "KAPAK & CO.",
    brandSub: "Barbershop",
    brandImage: "/demo/barbershop-brand.jpg",
    footer: { image: "/demo/barbershop-footer.jpg", alt: "Kursi barber dan cermin besar dengan pencahayaan hangat" },
    theme: {
      bg: "#0b0a09",
      ink: "#f7f2ea",
      muted: "#a9a094",
      line: "rgba(255,255,255,0.12)",
      accent: "#f4b63f",
      accent2: "#ff7a1a",
      onAccent: "#140f08",
      glow: "rgba(244,182,63,0.32)",
    },
    hero: {
      badge: "Contoh konsep · Barbershop",
      titleTop: "Gaya rapi,",
      titleItalic: "tanpa kompromi.",
      titleBottom: "Potong rambut yang bikin percaya diri.",
      text: "Barbershop dengan barber berpengalaman, ruang nyaman, dan reservasi mudah lewat WhatsApp. Datang tanpa antre panjang.",
      primaryCta: "Reservasi sekarang",
      secondaryCta: "Lihat layanan",
      visual: {
        image: "/demo/barbershop-hero.jpg",
        art: barberArt,
        alt: "Interior barbershop premium dengan kursi kulit dan pencahayaan hangat",
      },
      chips: [
        { label: "Jam buka", value: "10.00 – 21.00" },
        { label: "Reservasi", value: "via WhatsApp" },
      ],
    },
    marquee: ["Haircut Presisi", "Beard Trim", "Hot Towel", "Hair Coloring", "Kids Cut"],
    values: {
      eyebrow: "Kenapa kami",
      title: "Bukan sekadar potong rambut.",
      text: "Setiap kursi dirancang supaya Anda keluar dengan gaya yang pas dan pengalaman yang nyaman.",
      items: [
        { kicker: "01", title: "Barber berpengalaman", text: "Konsultasi gaya dulu, baru potong. Hasil sesuai bentuk wajah dan gaya Anda.", image: "/demo/barbershop-v1.jpg", alt: "Barber memotong rambut dengan gunting dan sisir" },
        { kicker: "02", title: "Alat selalu bersih", text: "Sterilisasi alat dan handuk bersih setiap pelanggan — standar kebersihan dijaga.", image: "/demo/barbershop-v2.jpg", alt: "Peralatan barbershop: clipper, gunting, dan pisau cukur" },
        { kicker: "03", title: "Reservasi tanpa ribet", text: "Pilih jam, kirim pesan lewat WhatsApp, lalu datang tanpa antre.", image: "/demo/barbershop-v3.jpg", alt: "Barber menggunakan clipper untuk potongan presisi" },
      ],
    },
    services: {
      eyebrow: "Layanan & harga",
      title: "Pilih gaya, sisanya kami urus.",
      text: "Harga contoh — dapat disesuaikan dengan daftar harga resmi Anda.",
      items: [
        { name: "Signature Haircut", desc: "Konsultasi gaya, potong presisi, cuci, dan styling akhir.", price: "75.000", tag: "Favorit" },
        { name: "Cut & Wash", desc: "Potong rambut rapi ditambah cuci dan pijat kepala singkat.", price: "60.000" },
        { name: "Beard Trim", desc: "Rapikan jenggot dan kumis dengan hot towel.", price: "45.000" },
        { name: "Hair Coloring", desc: "Pewarnaan rambut dengan produk pilihan.", price: "180.000" },
        { name: "Kids Cut", desc: "Potong rambut anak dengan sabar dan menyenangkan.", price: "50.000" },
        { name: "Hair Tonic & Scaling", desc: "Perawatan kulit kepala agar lebih sehat dan segar.", price: "90.000" },
      ],
    },
    slides: {
      eyebrow: "Suasana",
      title: "Tempat yang bikin betah.",
      text: "Geser untuk melihat ruang dan hasil kerja kami.",
      items: [
        { title: "Ruang utama", caption: "Kursi kulit, cermin besar, dan cahaya hangat.", image: "/demo/barbershop-hero.jpg", art: barberArt },
        { title: "Detail potongan", caption: "Hasil rapi dari tiap sudut.", image: "/demo/barbershop-detail.jpg", art: barberArt },
        { title: "Ruang tunggu", caption: "Tempat santai sambil menunggu giliran.", image: "/demo/barbershop-g3.jpg", art: barberArt },
      ],
    },
    banner: {
      image: "/demo/barbershop-detail.jpg",
      art: barberArt,
      eyebrow: "Potongan rapi",
      title: "Waktunya tampil lebih percaya diri.",
      text: "Reservasi kursi Anda lewat WhatsApp sebelum datang.",
    },
    faq: {
      eyebrow: "Pertanyaan umum",
      title: "Sebelum datang, baca ini.",
      items: [
        { q: "Apakah harus reservasi?", a: "Tidak wajib, tetapi reservasi lewat WhatsApp lebih disarankan agar tidak menunggu." },
        { q: "Berapa lama satu sesi potong?", a: "Sekitar 30–45 menit tergantung jenis layanan." },
        { q: "Apakah menerima pembayaran digital?", a: "Ya, tersedia pembayaran tunai, kartu debit, dan QRIS." },
        { q: "Apakah bisa request barber tertentu?", a: "Bisa. Sebutkan nama barber saat reservasi." },
      ],
    },
    contact: {
      eyebrow: "Reservasi",
      title: "Siap tampil lebih rapi?",
      text: "Buat janji lewat WhatsApp. Balas cepat di jam buka.",
      hours: [
        { label: "Senin – Jumat", value: "10.00 – 21.00" },
        { label: "Sabtu – Minggu", value: "09.00 – 21.00" },
      ],
      address: "Jl. Contoh No. 12, Kota Anda",
      image: "/demo/barbershop-contact.jpg",
      alt: "Interior barbershop klasik dengan kursi hijau dan lantai kotak-kotak",
      note: "Contoh alamat dan jam buka — ganti dengan data bisnis Anda.",
    },
  },
  {
    slug: "klinik",
    variant: "clinic",
    category: "Klinik Gigi",
    brand: "SENYUM CERAH",
    brandSub: "Dental Clinic",
    brandImage: "/demo/klinik-brand.jpg",
    footer: { image: "/demo/klinik-footer.jpg", alt: "Peralatan kaca pembesar dokter gigi di ruang praktik modern" },
    theme: {
      bg: "#f5fbf9",
      ink: "#0f2a26",
      muted: "#587671",
      line: "rgba(15,42,38,0.12)",
      accent: "#0f9b8a",
      accent2: "#5fd6c6",
      onAccent: "#ffffff",
      glow: "rgba(15,155,138,0.25)",
    },
    hero: {
      badge: "Contoh konsep · Klinik Gigi",
      titleTop: "Senyum sehat,",
      titleItalic: "dimulai dari sini.",
      titleBottom: "Perawatan gigi yang tenang, bersih, dan terpercaya.",
      text: "Klinik gigi dengan dokter berpengalaman, ruang nyaman, dan jadwal konsultasi yang mudah diatur lewat WhatsApp.",
      primaryCta: "Buat janji konsultasi",
      secondaryCta: "Lihat layanan",
      visual: { image: "/demo/klinik-hero.jpg", art: klinikArt, alt: "Ruangan klinik gigi terang dengan kursi perawatan dan peralatan modern" },
      chips: [
        { label: "Jam praktik", value: "09.00 – 20.00" },
        { label: "Konsultasi", value: "via WhatsApp" },
      ],
    },
    marquee: ["Scaling", "Tambal Gigi", "Behel", "Pemutihan", "Kontrol Rutin"],
    values: {
      eyebrow: "Kenapa kami",
      title: "Perawatan yang bikin tenang.",
      text: "Kami paham banyak orang takut ke dokter gigi. Karena itu setiap kunjungan dibuat nyaman.",
      items: [
        { kicker: "01", title: "Dokter berpengalaman", text: "Penjelasan jelas sebelum tindakan, tanpa dipaksa prosedur yang tidak perlu.", image: "/demo/klinik-v1.jpg", alt: "Dokter gigi memeriksa pasien di ruang praktik modern" },
        { kicker: "02", title: "Alat steril", text: "Setiap alat disterilkan sesuai prosedur dan dipakai sekali untuk satu pasien.", image: "/demo/klinik-v2.jpg", alt: "Alat gigi yang steril di tangan dokter" },
        { kicker: "03", title: "Jadwal fleksibel", text: "Atur jam konsultasi lewat WhatsApp, termasuk untuk kontrol rutin.", image: "/demo/klinik-v3.jpg", alt: "Dokter gigi menjelaskan rencana perawatan di area resepsionis" },
      ],
    },
    services: {
      eyebrow: "Layanan & estimasi",
      title: "Semua kebutuhan gigi di satu tempat.",
      text: "Estimasi biaya contoh — harga final mengikuti pemeriksaan dokter.",
      items: [
        { name: "Konsultasi & Pemeriksaan", desc: "Pemeriksaan menyeluruh dan rencana perawatan yang jelas.", price: "Gratis", tag: "Awal", meta: "± 30 menit" },
        { name: "Scaling Gigi", desc: "Membersihkan karang gigi agar gusi lebih sehat.", price: "250.000", meta: "± 45 menit" },
        { name: "Tambal Gigi", desc: "Tambal estetik dengan warna yang menyatu.", price: "300.000", meta: "± 60 menit" },
        { name: "Behel / Clear Aligner", desc: "Rencana perawatan gigi rapi dan rata.", price: "Konsultasi dulu", meta: "Konsultasi awal" },
        { name: "Pemutihan Gigi", desc: "Cerahkan warna gigi dengan aman.", price: "900.000", meta: "± 90 menit" },
        { name: "Kontrol Rutin", desc: "Pemeriksaan berkala untuk menjaga kesehatan gigi.", price: "100.000", meta: "± 20 menit" },
      ],
    },
    slides: {
      eyebrow: "Suasana klinik",
      title: "Bersih, terang, dan ramah.",
      text: "Lihat ruang perawatan dan area tunggu kami.",
      items: [
        { title: "Ruang perawatan", caption: "Peralatan modern dan pencahayaan lembut.", image: "/demo/klinik-hero.jpg", art: klinikArt },
        { title: "Area tunggu", caption: "Nyaman untuk anak dan keluarga.", image: "/demo/klinik-banner.jpg", art: klinikArt },
        { title: "Ruang rontgen", caption: "Pemeriksaan cepat tanpa ribet.", image: "/demo/klinik-g3.jpg", art: klinikArt },
      ],
    },
    banner: {
      image: "/demo/klinik-banner.jpg",
      art: klinikArt,
      eyebrow: "Konsultasi awal",
      title: "Mulai rawat gigi sebelum makin berlarut.",
      text: "Kirim pesan untuk memilih jadwal yang pas dengan waktu Anda.",
    },
    faq: {
      eyebrow: "Pertanyaan umum",
      title: "Sebelum buat janji, cek ini.",
      items: [
        { q: "Apakah konsultasi pertama harus bayar?", a: "Konsultasi awal contohnya gratis, dan biaya tindakan dijelaskan sebelum dilakukan." },
        { q: "Apakah ada layanan untuk anak?", a: "Ada. Dokter kami terbiasa menangani pasien anak dengan pendekatan yang sabar." },
        { q: "Apakah menerima asuransi?", a: "Bisa hubungi admin lewat WhatsApp untuk mengecek mitra asuransi yang tersedia." },
        { q: "Apakah bisa reschedule?", a: "Bisa, informasikan minimal beberapa jam sebelum jadwal." },
      ],
    },
    contact: {
      eyebrow: "Jadwalkan kunjungan",
      title: "Senyum sehat, dimulai hari ini.",
      text: "Kirim pesan lewat WhatsApp untuk memilih jadwal yang nyaman.",
      hours: [
        { label: "Senin – Jumat", value: "09.00 – 20.00" },
        { label: "Sabtu", value: "09.00 – 15.00" },
      ],
      address: "Jl. Contoh No. 8, Kota Anda",
      image: "/demo/klinik-contact.jpg",
      alt: "Ruang praktik gigi yang terang dan bersih",
      note: "Contoh alamat dan jam praktik — ganti dengan data klinik Anda.",
    },
  },
  {
    slug: "kafe",
    variant: "classic",
    category: "Kafe",
    brand: "RUANG SEDUH",
    brandSub: "Coffee & Eatery",
    brandImage: "/demo/kafe-brand.jpg",
    footer: { image: "/demo/kafe-footer.jpg", alt: "Fasad kafe di bangunan klasik dengan papan nama" },
    theme: {
      bg: "#120d0a",
      ink: "#fbf3ea",
      muted: "#b8a698",
      line: "rgba(255,255,255,0.12)",
      accent: "#ff7a45",
      accent2: "#f5b83d",
      onAccent: "#1c0e06",
      glow: "rgba(255,122,69,0.3)",
    },
    hero: {
      badge: "Contoh konsep · Kafe",
      titleTop: "Secangkir kopi,",
      titleItalic: "serasa pulang.",
      titleBottom: "Tempat nyaman untuk ngopi, kerja, dan kumpul.",
      text: "Menu kopi pilihan, makanan rumahan, dan ruang hangat untuk menikmati waktu lebih lama.",
      primaryCta: "Lihat menu",
      secondaryCta: "Reservasi meja",
      visual: { image: "/demo/kafe-hero.jpg", art: kafeArt, alt: "Suasana kafe artisan dengan cahaya hangat dan rak gelas" },
      chips: [
        { label: "Jam buka", value: "08.00 – 22.00" },
        { label: "Reservasi", value: "via WhatsApp" },
      ],
    },
    marquee: ["Single Origin", "Manual Brew", "Pastry", "Brunch", "Coffee Refill"],
    values: {
      eyebrow: "Kenapa mampir",
      title: "Bukan cuma kopi enak.",
      text: "Semua detail dibuat supaya betah — dari bangku, pencahayaan, sampai playlist.",
      items: [
        { kicker: "01", title: "Biji kopi pilihan", text: "Biji lokal yang di-roast segar dan digiling sesuai pesanan.", image: "/demo/kafe-v1.jpg", alt: "Biji kopi panggang yang aromatik" },
        { kicker: "02", title: "Menu ramah kantong", text: "Kopi, makanan, dan camilan dengan porsi jujur.", image: "/demo/kafe-v2.jpg", alt: "Eggs benedict dan roti pisang untuk brunch" },
        { kicker: "03", title: "Ruang nyaman", text: "WiFi cepat, banyak colokan, dan area untuk berdiskusi.", image: "/demo/kafe-v3.jpg", alt: "Interior kafe kayu dengan pencahayaan hangat" },
      ],
    },
    services: {
      eyebrow: "Menu pilihan",
      title: "Dari espresso sampai brunch.",
      text: "Harga contoh — dapat disesuaikan dengan menu resmi kafe Anda.",
      items: [
        { name: "Kopi Susu Gula Aren", desc: "Espresso, susu segar, gula aren pilihan.", price: "28.000", tag: "Favorit" },
        { name: "Single Origin Manual Brew", desc: "V60 dengan biji pilihan bulan ini.", price: "38.000" },
        { name: "Americano", desc: "Espresso dan air panas, segar tanpa gula.", price: "25.000" },
        { name: "Croissant Butter", desc: "Panggang hangat dengan mentega.", price: "32.000" },
        { name: "Brunch Plate", desc: "Telur, roti, sayur, dan saus rumahan.", price: "55.000" },
        { name: "Matcha Latte", desc: "Matcha premium dengan susu pilihan.", price: "35.000" },
      ],
    },
    slides: {
      eyebrow: "Suasana",
      title: "Hangat di setiap sudut.",
      text: "Geser untuk melihat ruang dan suguhan kami.",
      items: [
        { title: "Ruang utama", caption: "Meja kayu dan cahaya sore.", image: "/demo/kafe-hero.jpg", art: kafeArt },
        { title: "Bar kopi", caption: "Lihat barista menyeduh langsung.", image: "/demo/kafe-banner.jpg", art: kafeArt },
        { title: "Sudut kerja", caption: "WiFi cepat dan banyak colokan.", image: "/demo/kafe-g3.jpg", art: kafeArt },
      ],
    },
    banner: {
      image: "/demo/kafe-banner.jpg",
      art: kafeArt,
      eyebrow: "Mampir hari ini",
      title: "Meja terbaik cepat penuh.",
      text: "Reservasi meja lewat WhatsApp, terutama untuk akhir pekan.",
    },
    faq: {
      eyebrow: "Pertanyaan umum",
      title: "Biar makin nyaman.",
      items: [
        { q: "Apakah bisa reservasi meja?", a: "Bisa, terutama untuk kelompok. Kirim pesan lewat WhatsApp." },
        { q: "Apakah tersedia WiFi?", a: "Ya, WiFi gratis dan banyak colokan di area duduk." },
        { q: "Apakah ada menu vegetarian?", a: "Ada beberapa pilihan, tanyakan ke barista atau cek menu." },
        { q: "Apakah bisa bawa pulang?", a: "Semua menu minuman bisa dibungkus untuk dibawa pulang." },
      ],
    },
    contact: {
      eyebrow: "Mampir",
      title: "Meja Anda sudah siap.",
      text: "Reservasi meja atau tanya menu lewat WhatsApp.",
      hours: [
        { label: "Setiap hari", value: "08.00 – 22.00" },
        { label: "Dapur", value: "Sampai 21.00" },
      ],
      address: "Jl. Contoh No. 3, Kota Anda",
      image: "/demo/kafe-contact.jpg",
      alt: "Barista menyeduh kopi dengan mesin espresso",
      note: "Contoh alamat dan jam buka — ganti dengan data kafe Anda.",
    },
  },
  {
    slug: "properti",
    variant: "listing",
    category: "Properti",
    brand: "SKYLINE",
    brandSub: "Properties & Advisory",
    brandImage: "/demo/properti-brand.jpg",
    footer: { image: "/demo/properti-footer.jpg", alt: "Rumah modern bata dengan lampu menyala saat senja" },
    theme: {
      bg: "#f5f2ec",
      ink: "#0f1d33",
      muted: "#5d6878",
      line: "rgba(15,29,51,0.12)",
      accent: "#1d4ed8",
      accent2: "#c4974f",
      onAccent: "#ffffff",
      glow: "rgba(29,78,216,0.22)",
    },
    hero: {
      badge: "Contoh konsep · Properti",
      titleTop: "Rumah impian,",
      titleItalic: "lebih cepat terjual.",
      titleBottom: "Pemasaran properti yang rapi dan meyakinkan.",
      text: "Tampilkan rumah, ruko, dan tanah dengan foto besar, detail lengkap, dan tombol jadwalkan survei langsung ke WhatsApp.",
      primaryCta: "Jadwalkan survei",
      secondaryCta: "Lihat listing",
      visual: { image: "/demo/properti-hero.jpg", art: propertiArt, alt: "Rumah modern dua lantai dengan fasad kayu dan kaca menyala saat senja biru" },
      background: "/demo/properti-hero-bg.jpg",
      chips: [
        { label: "Jadwal survei", value: "Setiap hari" },
        { label: "Konsultasi", value: "via WhatsApp" },
      ],
    },
    marquee: ["Rumah Dijual", "Ruko Strategis", "Tanah Kavling", "Survei Gratis", "Bantu KPR"],
    values: {
      eyebrow: "Kenapa kami",
      title: "Jual beli properti tanpa bingung.",
      text: "Informasi lengkap dan pendampingan jelas, dari tanya-tanya sampai serah terima.",
      items: [
        { kicker: "01", title: "Listing lengkap", text: "Foto, denah, spesifikasi, dan harga jelas dalam satu halaman.", image: "/demo/properti-v1.jpg", alt: "Rumah dengan atap miring dan taman hijau" },
        { kicker: "02", title: "Dampingan KPR", text: "Bantu hitung cicilan dan siapkan dokumen pembiayaan.", image: "/demo/properti-v2.jpg", alt: "Ruang keluarga modern minimalis dengan dapur terbuka" },
        { kicker: "03", title: "Survei terjadwal", text: "Atur kunjungan lokasi lewat WhatsApp tanpa ribet.", image: "/demo/properti-v3.jpg", alt: "Dapur kontemporer dengan meja makan bulat" },
      ],
    },
    services: {
      eyebrow: "Listing pilihan",
      title: "Cari yang sesuai kebutuhan.",
      text: "Harga contoh — ganti dengan daftar listing resmi Anda.",
      items: [
        { name: "Rumah Modern 2 Lantai", desc: "3 kamar tidur, carport 2 mobil, dekat pusat kota.", price: "1,25 M", tag: "Unggulan", meta: "3 KT · 2 KM · 120 m²" },
        { name: "Ruko Strategis", desc: "Hadap jalan utama, cocok untuk usaha.", price: "850 jt", meta: "Hadap jalan utama" },
        { name: "Rumah Subsidi", desc: "2 kamar tidur, dekat akses tol.", price: "185 jt", meta: "2 KT · 1 KM · 36 m²" },
        { name: "Tanah Kavling", desc: "Luas 150 m², sertifikat SHM.", price: "450 jt", meta: "150 m² · SHM" },
        { name: "Villa Sewa Tahunan", desc: "Cocok untuk investasi keluarga.", price: "Konsultasi", meta: "Sewa 1 tahun" },
        { name: "Apartemen Furnished", desc: "Siap huni, dekat kampus dan stasiun.", price: "600 jt", meta: "1 KT · Furnished" },
      ],
    },
    slides: {
      eyebrow: "Galeri properti",
      title: "Lihat dari jarak dekat.",
      text: "Geser untuk melihat tampak depan dan ruang utama.",
      items: [
        { title: "Tampak depan", caption: "Fasad modern dan carport luas.", image: "/demo/properti-hero.jpg", art: propertiArt },
        { title: "Ruang keluarga", caption: "Area terbuka dengan cahaya alami.", image: "/demo/properti-banner.jpg", art: propertiArt },
        { title: "Dapur & area servis", caption: "Tata ruang rapi dan fungsional.", image: "/demo/properti-v3.jpg", art: propertiArt },
      ],
    },
    banner: {
      image: "/demo/properti-banner.jpg",
      art: propertiArt,
      eyebrow: "Listing terbaru",
      title: "Rumah yang cocok, tinggal survei.",
      text: "Kirim kriteria Anda lewat WhatsApp, kami carikan unit yang sesuai.",
    },
    faq: {
      eyebrow: "Pertanyaan umum",
      title: "Sebelum survei, cek ini.",
      items: [
        { q: "Apakah harga bisa nego?", a: "Bisa. Harga negotiable dan akan dibahas saat survei atau chat." },
        { q: "Apakah bisa dibantu proses KPR?", a: "Bisa. Kami bantu simulasi cicilan dan persiapan dokumen." },
        { q: "Apakah bisa survei beberapa rumah sekaligus?", a: "Bisa. Atur jadwal lewat WhatsApp agar rute survei rapi." },
        { q: "Apakah ada biaya komisi?", a: "Ketentuan komisi dijelaskan terbuka sebelum transaksi." },
      ],
    },
    contact: {
      eyebrow: "Survei",
      title: "Temukan rumah yang pas.",
      text: "Tanya listing atau jadwalkan survei lewat WhatsApp.",
      hours: [
        { label: "Senin – Sabtu", value: "09.00 – 18.00" },
        { label: "Minggu", value: "10.00 – 15.00" },
      ],
      address: "Jl. Contoh No. 21, Kota Anda",
      image: "/demo/properti-contact.jpg",
      alt: "Calon pembeli berdiskusi dengan agen saat melihat rumah",
      note: "Contoh alamat dan jam buka — ganti dengan data bisnis Anda.",
    },
  },
  {
    slug: "travel",
    variant: "travel",
    category: "Travel",
    brand: "NUSA JELAJAH",
    brandSub: "Travel & Tour",
    brandImage: "/demo/travel-brand.jpg",
    footer: { image: "/demo/travel-footer.jpg", alt: "Pemandangan udara pulau tropis dengan air biru jernih" },
    theme: {
      bg: "#f4faff",
      ink: "#0c2233",
      muted: "#527087",
      line: "rgba(12,34,51,0.12)",
      accent: "#0284c7",
      accent2: "#06b6d4",
      onAccent: "#ffffff",
      glow: "rgba(2,132,199,0.24)",
    },
    hero: {
      badge: "Contoh konsep · Travel",
      titleTop: "Liburan rapi,",
      titleItalic: "tinggal berangkat.",
      titleBottom: "Paket wisata dan tiket yang diatur dari awal sampai pulang.",
      text: "Ceritakan tujuan dan tanggal, kami susun itinerary, transport, dan penginapan yang pas.",
      primaryCta: "Konsultasi paket",
      secondaryCta: "Lihat paket",
      visual: { image: "/demo/travel-hero.jpg", art: travelArt, alt: "Pantai tropis dengan air biru jernih difoto dari udara" },
      chips: [
        { label: "Paket", value: "Private & grup" },
        { label: "Konsultasi", value: "via WhatsApp" },
      ],
    },
    marquee: ["Open Trip", "Private Trip", "Honeymoon", "Raja Ampat", "Bali & Lombok"],
    values: {
      eyebrow: "Kenapa kami",
      title: "Jalan-jalan tanpa mikirin detail.",
      text: "Anda cukup pilih tujuan. Sisanya kami siapkan dengan rapi.",
      items: [
        { kicker: "01", title: "Itinerary jelas", text: "Jadwal harian, transport, dan penginapan tertulis rapi.", image: "/demo/travel-v1.jpg", alt: "Awan dari jendela pesawat saat penerbangan" },
        { kicker: "02", title: "Harga transparan", text: "Rincian biaya disampaikan dari awal, tanpa biaya kejutan.", image: "/demo/travel-v2.jpg", alt: "Peta dunia, cangkir, dan topi di atas meja perjalanan" },
        { kicker: "03", title: "Dampingi 24 jam", text: "Tim bisa dihubungi selama perjalanan berlangsung.", image: "/demo/travel-v3.jpg", alt: "Wisatawan berjalan di pantai berpasir dengan gunung di latar" },
      ],
    },
    services: {
      eyebrow: "Paket pilihan",
      title: "Tujuan yang paling dicari.",
      text: "Harga contoh per pax — sesuaikan dengan paket resmi Anda.",
      items: [
        { name: "Bali 3D2N", desc: "Menginap di Ubud dan area pantai, mobil privat.", price: "1,85 jt", tag: "Favorit", meta: "3 hari 2 malam" },
        { name: "Raja Ampat 4D3N", desc: "Snorkeling, island hopping, dan homestay.", price: "5,5 jt", meta: "4 hari 3 malam" },
        { name: "Lombok 3D2N", desc: "Gili Trawangan dan air terjun.", price: "1,95 jt", meta: "3 hari 2 malam" },
        { name: "Honeymoon Bali", desc: "Dekorasi kamar dan dinner privat.", price: "Konsultasi", meta: "2 hari 1 malam" },
        { name: "Open Trip Bromo", desc: "Berangkat malam, sunrise di penanjakan.", price: "650 rb", meta: "1 hari" },
        { name: "Private Trip Keluarga", desc: "Rute dan kendaraan sesuai jumlah orang.", price: "Konsultasi", meta: "Fleksibel" },
      ],
    },
    slides: {
      eyebrow: "Galeri perjalanan",
      title: "Cuplikan tujuan favorit.",
      text: "Geser untuk melihat suasana destinasi.",
      items: [
        { title: "Pantai selatan", caption: "Ombak tenang dan pasir putih.", image: "/demo/travel-hero.jpg", art: travelArt },
        { title: "Pulau & snorkeling", caption: "Air jernih dengan terumbu karang.", image: "/demo/travel-banner.jpg", art: travelArt },
        { title: "Sunrise bukit", caption: "Bangun pagi, dapat pemandangan terbaik.", image: "/demo/travel-g3.jpg", art: travelArt },
      ],
    },
    banner: {
      image: "/demo/travel-banner.jpg",
      art: travelArt,
      eyebrow: "Promo bulan ini",
      title: "Ada tujuan yang sudah Anda pikirkan?",
      text: "Ceritakan tanggal dan budget, kami susun paketnya.",
    },
    faq: {
      eyebrow: "Pertanyaan umum",
      title: "Rencanakan dengan tenang.",
      items: [
        { q: "Apakah harga sudah termasuk tiket pesawat?", a: "Tergantung paket. Rincian included dan excluded ditulis jelas di tiap paket." },
        { q: "Bisa private trip untuk keluarga?", a: "Bisa. Rute, kendaraan, dan penginapan disesuaikan jumlah orang." },
        { q: "Berapa DP untuk booking?", a: "DP dan pelunasan dijelaskan saat konfirmasi paket." },
        { q: "Apakah ada jadwal weekend?", a: "Ada. Beberapa paket berangkat Jumat malam atau Sabtu pagi." },
      ],
    },
    contact: {
      eyebrow: "Rencanakan perjalanan",
      title: "Mau ke mana bulan ini?",
      text: "Kirim tujuan dan tanggal lewat WhatsApp untuk dapat rekomendasi paket.",
      hours: [
        { label: "Senin – Sabtu", value: "09.00 – 19.00" },
        { label: "Minggu", value: "10.00 – 15.00" },
      ],
      address: "Jl. Contoh No. 5, Kota Anda",
      image: "/demo/travel-contact.jpg",
      alt: "Pantai tropis dengan pohon palem dan pasir putih",
      note: "Contoh alamat dan jam buka — ganti dengan data bisnis Anda.",
    },
  },
  {
    slug: "interior",
    variant: "interior",
    category: "Interior",
    brand: "ATELIER RUANG",
    brandSub: "Interior Design",
    brandImage: "/demo/interior-brand.jpg",
    footer: { image: "/demo/interior-footer.jpg", alt: "Ruang bergaya klasik dengan perabot kayu yang hangat" },
    theme: {
      bg: "#f4f1ec",
      ink: "#1c1917",
      muted: "#78716c",
      line: "rgba(28,25,23,0.12)",
      accent: "#8a5a3b",
      accent2: "#c8a27c",
      onAccent: "#ffffff",
      glow: "rgba(138,90,59,0.24)",
    },
    hero: {
      badge: "Contoh konsep · Interior",
      titleTop: "Ruang nyaman,",
      titleItalic: "bikin betah.",
      titleBottom: "Desain interior yang pas dengan gaya hidup Anda.",
      text: "Dari konsultasi, konsep, sampai pemasangan — ruang jadi lebih enak dipakai dan enak dilihat.",
      primaryCta: "Konsultasi desain",
      secondaryCta: "Lihat portofolio",
      visual: { image: "/demo/interior-hero.jpg", art: interiorArt, alt: "Ruang tamu modern elegan dengan pencahayaan hangat" },
      background: "/demo/interior-hero-bg.jpg",
      chips: [
        { label: "Konsultasi", value: "Online / offline" },
        { label: "Pengerjaan", value: "Sesuai jadwal" },
      ],
    },
    marquee: ["Rumah Tinggal", "Kantor", "Kafe", "Kamar Tidur", "Custom Furniture"],
    values: {
      eyebrow: "Kenapa kami",
      title: "Bukan cuma bagus di foto.",
      text: "Desain dibuat nyaman dipakai sehari-hari, bukan hanya untuk dipajang.",
      items: [
        { kicker: "01", title: "Konsep sesuai gaya", text: "Palet warna, material, dan pencahayaan dipilih sesuai selera.", image: "/demo/interior-v1.jpg", alt: "Ruang tamu minimalis dengan sofa putih dan tirai lebar" },
        { kicker: "02", title: "Rencana detail", text: "Gambar kerja dan daftar material jelas sebelum pengerjaan.", image: "/demo/interior-v2.jpg", alt: "Sampel kayu untuk material interior" },
        { kicker: "03", title: "Pengawasan rapi", text: "Progres dilaporkan berkala sampai pemasangan selesai.", image: "/demo/interior-v3.jpg", alt: "Lemari walk-in modern dengan rak kayu" },
      ],
    },
    services: {
      eyebrow: "Layanan",
      title: "Dari satu ruangan sampai satu rumah.",
      text: "Estimasi contoh — harga final mengikuti luas dan material.",
      items: [
        { name: "Desain Rumah Tinggal", desc: "Konsep, gambar kerja, dan rekomendasi material.", price: "150.000/m²", tag: "Unggulan" },
        { name: "Desain Kantor", desc: "Tata ruang kerja yang efisien dan nyaman.", price: "60.000/m²" },
        { name: "Desain Kafe & Resto", desc: "Suasana tempat yang bikin pengunjung betah.", price: "200.000/m²" },
        { name: "Konsultasi Online", desc: "Sesi diskusi gaya, warna, dan anggaran.", price: "250.000" },
        { name: "Desain Kamar Tidur", desc: "Paket khusus satu ruangan tidur.", price: "750.000" },
        { name: "Custom Furniture", desc: "Lemari, meja, dan rak sesuai ukuran ruang.", price: "Konsultasi" },
      ],
    },
    slides: {
      eyebrow: "Portofolio",
      title: "Beberapa suasana ruang.",
      text: "Geser untuk melihat arah desain.",
      items: [
        { title: "Ruang keluarga", caption: "Warna netral dengan aksen kayu.", image: "/demo/interior-hero.jpg", art: interiorArt },
        { title: "Area makan", caption: "Cahaya hangat untuk kumpul keluarga.", image: "/demo/interior-banner.jpg", art: interiorArt },
        { title: "Kamar utama", caption: "Tenang dan lega untuk istirahat.", image: "/demo/interior-g3.jpg", art: interiorArt },
      ],
    },
    banner: {
      image: "/demo/interior-banner.jpg",
      art: interiorArt,
      eyebrow: "Konsultasi proyek",
      title: "Punya ruang yang ingin diubah?",
      text: "Kirim foto ruang Anda, kami buatkan rekomendasi konsepnya.",
    },
    faq: {
      eyebrow: "Pertanyaan umum",
      title: "Sebelum mulai, cek ini.",
      items: [
        { q: "Apakah desain bisa direvisi?", a: "Bisa. Jumlah revisi dijelaskan dalam paket yang dipilih." },
        { q: "Apakah bisa hanya desain tanpa pengerjaan?", a: "Bisa. Kami serahkan gambar kerja dan daftar material untuk dikerjakan sendiri." },
        { q: "Berapa lama proses desain?", a: "Tergantung luas ruang. Estimasi disampaikan setelah konsultasi." },
        { q: "Apakah melayani luar kota?", a: "Bisa, dengan konsultasi online dan survei sesuai kesepakatan." },
      ],
    },
    contact: {
      eyebrow: "Konsultasi",
      title: "Mulai dari satu ruangan.",
      text: "Ceritakan ruang yang ingin diubah lewat WhatsApp.",
      hours: [
        { label: "Senin – Sabtu", value: "09.00 – 18.00" },
        { label: "Minggu", value: "10.00 – 14.00" },
      ],
      address: "Jl. Contoh No. 10, Kota Anda",
      image: "/demo/interior-contact.jpg",
      alt: "Desainer menggambar rancangan interior di lantai kayu",
      note: "Contoh alamat dan jam buka — ganti dengan data bisnis Anda.",
    },
  },
  {
    slug: "dealer",
    variant: "showroom",
    category: "Dealer",
    brand: "AUTO PRIMA",
    brandSub: "Dealer Mobil",
    brandImage: "/demo/dealer-brand.jpg",
    footer: { image: "/demo/dealer-footer.jpg", alt: "Mobil sport merah di jalan kota pada malam hari" },
    theme: {
      bg: "#0a0a0b",
      ink: "#f5f5f5",
      muted: "#9a9aa2",
      line: "rgba(255,255,255,0.12)",
      accent: "#e11d2e",
      accent2: "#ff7a00",
      onAccent: "#ffffff",
      glow: "rgba(225,29,46,0.3)",
    },
    hero: {
      badge: "Contoh konsep · Dealer",
      titleTop: "Mobil impian,",
      titleItalic: "proses gampang.",
      titleBottom: "Showroom digital yang rapi, lengkap dengan simulasi kredit.",
      text: "Lihat unit, bandingkan tipe, hitung cicilan, lalu jadwalkan test drive lewat WhatsApp.",
      primaryCta: "Jadwalkan test drive",
      secondaryCta: "Lihat unit",
      visual: { image: "/demo/dealer-hero.jpg", art: dealerArt, alt: "Mobil sport mewah dipajang di showroom modern" },
      chips: [
        { label: "Showroom", value: "Buka setiap hari" },
        { label: "Simulasi kredit", value: "via WhatsApp" },
      ],
    },
    marquee: ["Test Drive", "Tukar Tambah", "Kredit Ringan", "Asuransi", "Unit Baru"],
    values: {
      eyebrow: "Kenapa kami",
      title: "Beli mobil tanpa was-was.",
      text: "Informasi unit jelas dan proses kredit dibantu sampai selesai.",
      items: [
        { kicker: "01", title: "Unit lengkap", text: "Stok, warna, dan tipe ditampilkan jelas di halaman.", image: "/demo/dealer-v1.jpg", alt: "Mobil mewah dipajang di dealer modern" },
        { kicker: "02", title: "Simulasi kredit", text: "Hitung DP dan cicilan sebelum datang ke showroom.", image: "/demo/dealer-v2.jpg", alt: "Interior mobil mewah dengan setir dan dasbor" },
        { kicker: "03", title: "Tukar tambah", text: "Nilai mobil lama dihitung transparan.", image: "/demo/dealer-v3.jpg", alt: "Penyerahan kunci mobil dari dealer" },
      ],
    },
    services: {
      eyebrow: "Unit pilihan",
      title: "Pilih tipe yang paling pas.",
      text: "Harga contoh OTR — ganti dengan daftar harga dealer Anda.",
      items: [
        { name: "SUV Compact", desc: "Mesin 1.500 cc, 7 kursi, transmisi otomatis.", price: "285 jt", tag: "Terlaris", meta: "1.500 cc · 7 kursi · AT" },
        { name: "MPV Keluarga", desc: "Kabina luas dengan suspensi nyaman.", price: "245 jt", meta: "1.500 cc · 7 kursi · AT" },
        { name: "Hatchback Ringkas", desc: "Irit bahan bakar untuk dalam kota.", price: "195 jt", meta: "1.200 cc · 5 kursi · AT" },
        { name: "Pick Up Niaga", desc: "Tangguh untuk kebutuhan usaha.", price: "215 jt", meta: "1.500 cc · Bak terbuka" },
        { name: "SUV Premium", desc: "Fitur lengkap dengan kabin senyap.", price: "420 jt", meta: "2.000 cc · 7 kursi · AT" },
        { name: "All New EV", desc: "Listrik dengan biaya perawatan rendah.", price: "Konsultasi", meta: "Listrik · 5 kursi" },
      ],
    },
    slides: {
      eyebrow: "Galeri unit",
      title: "Tampilan dari berbagai sisi.",
      text: "Geser untuk melihat unit unggulan.",
      items: [
        { title: "Tampak depan", caption: "Desain gagah dengan lampu LED.", image: "/demo/dealer-hero.jpg", art: dealerArt },
        { title: "Interior", caption: "Kabin modern dan fitur lengkap.", image: "/demo/dealer-banner.jpg", art: dealerArt },
        { title: "Area showroom", caption: "Lihat unit langsung tanpa terburu-buru.", image: "/demo/dealer-g3.jpg", art: dealerArt },
      ],
    },
    banner: {
      image: "/demo/dealer-banner.jpg",
      art: dealerArt,
      eyebrow: "Test drive",
      title: "Rasakan sendiri sebelum memutuskan.",
      text: "Jadwalkan test drive unit pilihan Anda lewat WhatsApp.",
    },
    faq: {
      eyebrow: "Pertanyaan umum",
      title: "Sebelum ke showroom.",
      items: [
        { q: "Bisa test drive di rumah?", a: "Bisa dijadwalkan untuk area tertentu. Hubungi kami lewat WhatsApp." },
        { q: "Berapa DP minimal?", a: "DP dan tenor bisa disimulasikan sesuai tipe unit yang dipilih." },
        { q: "Apakah menerima tukar tambah?", a: "Ya, mobil lama akan dinilai setelah pengecekan." },
        { q: "Berapa lama proses kredit?", a: "Estimasi disampaikan setelah dokumen lengkap diterima." },
      ],
    },
    contact: {
      eyebrow: "Kunjungan showroom",
      title: "Siap coba berkendara?",
      text: "Jadwalkan test drive atau minta simulasi kredit lewat WhatsApp.",
      hours: [
        { label: "Senin – Sabtu", value: "09.00 – 18.00" },
        { label: "Minggu", value: "10.00 – 16.00" },
      ],
      address: "Jl. Contoh No. 27, Kota Anda",
      image: "/demo/dealer-contact.jpg",
      alt: "Pelanggan tersenyum saat test drive mobil baru",
      note: "Contoh alamat dan jam buka — ganti dengan data bisnis Anda.",
    },
  },
  {
    slug: "hotel-villa",
    variant: "resort",
    category: "Hotel & Villa",
    brand: "VILA SENJA",
    brandSub: "Ocean Resort & Villas",
    brandImage: "/demo/hotel-hero.jpg",
    footer: { image: "/demo/hotel-villa-footer.jpg", alt: "Villa di atas air dan kebun palem dilihat dari udara" },
    theme: {
      bg: "#f3f0e7",
      ink: "#0d2b2b",
      muted: "#5a6f6c",
      line: "rgba(13,43,43,0.13)",
      accent: "#0f766e",
      accent2: "#e0a458",
      onAccent: "#ffffff",
      glow: "rgba(15,118,110,0.22)",
    },
    hero: {
      badge: "Contoh konsep · Hotel & Villa",
      titleTop: "Menginap tenang,",
      titleItalic: "seperti di rumah.",
      titleBottom: "Villa privat dengan kolam dan pemandangan yang bikin lupa waktu.",
      text: "Cek ketersediaan kamar, lihat fasilitas, dan pesan langsung lewat WhatsApp.",
      primaryCta: "Cek ketersediaan",
      secondaryCta: "Lihat kamar",
      visual: { image: "/demo/hotel-villa-hero.jpg", art: hotelArt, alt: "Kolam infinity menghadap laut biru dengan pantulan awan cerah" },
      chips: [
        { label: "Check-in", value: "14.00 – 21.00" },
        { label: "Pemesanan", value: "via WhatsApp" },
      ],
    },
    marquee: ["Private Pool", "Sarapan", "Sunset View", "WiFi Cepat", "Parkir Luas"],
    values: {
      eyebrow: "Kenapa menginap di sini",
      title: "Liburan terasa lebih privat.",
      text: "Nikmati waktu istirahat tanpa keramaian, dengan layanan yang tetap ramah.",
      items: [
        { kicker: "01", title: "Kolam privat", text: "Nikmati kolam tanpa berbagi dengan tamu lain.", image: "/demo/travel-footer.jpg", alt: "Kolam dan kebun tropis menghadap laut" },
        { kicker: "02", title: "Lokasi tenang", text: "Jauh dari bising, tetap dekat ke tempat wisata utama.", image: "/demo/hotel-villa-v1.jpg", alt: "Kolam renang resor saat matahari terbenam" },
        { kicker: "03", title: "Pesan langsung", text: "Cek ketersediaan dan pesan lewat WhatsApp, tanpa perantara.", image: "/demo/hotel-villa-v2.jpg", alt: "Sarapan tropis dengan buah segar" },
      ],
    },
    services: {
      eyebrow: "Tipe kamar",
      title: "Pilih unit sesuai rombongan.",
      text: "Harga contoh per malam — sesuaikan dengan tarif resmi Anda.",
      items: [
        { name: "Villa 1 Kamar", desc: "Untuk 2 orang, dengan kolam privat.", price: "650 rb/malam", tag: "Favorit", meta: "2 tamu · 1 kamar · kolam privat" },
        { name: "Villa 2 Kamar", desc: "Untuk keluarga kecil, dapur lengkap.", price: "950 rb/malam", meta: "4 tamu · 2 kamar" },
        { name: "Villa 3 Kamar", desc: "Untuk 6–8 orang, tersedia area BBQ.", price: "1,4 jt/malam", meta: "8 tamu · 3 kamar" },
        { name: "Kamar Garden View", desc: "Kamar nyaman di lantai dasar.", price: "450 rb/malam", meta: "2 tamu · lantai dasar" },
        { name: "Paket Bulanan", desc: "Sewa jangka panjang dengan harga khusus.", price: "Konsultasi", meta: "30 hari" },
        { name: "Tambahan Sarapan", desc: "Sarapan lokal untuk seluruh tamu.", price: "45 rb/orang", meta: "Per orang" },
      ],
    },
    slides: {
      eyebrow: "Galeri villa",
      title: "Suasana unit dan area sekitar.",
      text: "Geser untuk melihat sudut-sudut favorit tamu.",
      items: [
        { title: "Villa di atas air", caption: "Villa dan kebun palem menghadap laut.", image: "/demo/hotel-villa-footer.jpg", art: hotelArt },
        { title: "Kamar utama", caption: "Tempat tidur nyaman dan pencahayaan hangat.", image: "/demo/hotel-banner.jpg", art: hotelArt },
        { title: "Kolam & senja", caption: "Suasana kolam saat matahari mulai turun.", image: "/demo/hotel-villa-v1.jpg", art: hotelArt },
      ],
    },
    banner: {
      image: "/demo/hotel-hero.jpg",
      art: hotelArt,
      eyebrow: "Liburan berikutnya",
      title: "Villa privat menanti Anda.",
      text: "Cek tanggal dan pesan langsung lewat WhatsApp.",
    },
    faq: {
      eyebrow: "Pertanyaan umum",
      title: "Biar menginap makin mudah.",
      items: [
        { q: "Apakah bisa check-in malam?", a: "Bisa, dengan pemberitahuan sebelumnya lewat WhatsApp." },
        { q: "Apakah sarapan termasuk?", a: "Tergantung paket. Sarapan bisa ditambahkan saat pemesanan." },
        { q: "Apakah bisa untuk acara kecil?", a: "Bisa untuk acara terbatas. Tanyakan ketersediaan tanggalnya." },
        { q: "Bagaimana cara pembayaran?", a: "Pembayaran melalui transfer bank atau kanal lain yang diinformasikan admin." },
      ],
    },
    contact: {
      eyebrow: "Reservasi",
      title: "Rencanakan menginap.",
      text: "Kirim tanggal dan jumlah tamu lewat WhatsApp untuk cek ketersediaan.",
      hours: [
        { label: "Check-in", value: "14.00 – 21.00" },
        { label: "Check-out", value: "12.00" },
      ],
      address: "Jl. Contoh No. 9, Kota Anda",
      image: "/demo/hotel-villa-contact.jpg",
      alt: "Tamu berdiskusi di resepsionis hotel",
      note: "Contoh alamat dan jam operasional — ganti dengan data properti Anda.",
    },
  },
];

export const demoSites: DemoSiteData[] = [...baseDemoSites, ...extraDemoSites];

export function getDemoSite(slug: string): DemoSiteData | undefined {
  return demoSites.find((demo) => demo.slug === slug);
}
