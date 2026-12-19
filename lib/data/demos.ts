/**
 * Client-proposal demo websites (konsep showcase untuk penawaran).
 * Semua merek, alamat, dan harga di bawah adalah CONTOH — bukan bisnis nyata.
 * Ganti teks di sini untuk personalisasi demo ke prospek tertentu.
 */

export type DemoSlug = "barbershop" | "klinik" | "kafe";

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

export type DemoService = { name: string; desc: string; price: string; tag?: string };

export type DemoSlide = { title: string; caption: string; image?: string; art: string };

export type DemoSiteData = {
  slug: DemoSlug;
  category: string;
  brand: string;
  brandSub: string;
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
    chips: { label: string; value: string }[];
  };
  marquee: string[];
  values: { eyebrow: string; title: string; text: string; items: { kicker: string; title: string; text: string }[] };
  services: { eyebrow: string; title: string; text: string; items: DemoService[] };
  slides: { eyebrow: string; title: string; text: string; items: DemoSlide[] };
  faq: { eyebrow: string; title: string; items: { q: string; a: string }[] };
  contact: {
    eyebrow: string;
    title: string;
    text: string;
    hours: { label: string; value: string }[];
    address: string;
    note: string;
  };
};

const barberArt =
  "radial-gradient(120% 90% at 18% 12%, rgba(244,182,63,0.55), transparent 58%), radial-gradient(90% 80% at 85% 82%, rgba(255,122,26,0.45), transparent 60%), linear-gradient(160deg, #241a0e 0%, #0b0a09 72%)";

const klinikArt =
  "radial-gradient(120% 90% at 18% 12%, rgba(45,212,191,0.55), transparent 58%), radial-gradient(90% 80% at 85% 82%, rgba(94,234,212,0.4), transparent 60%), linear-gradient(160deg, #0d2c28 0%, #06100f 72%)";

const kafeArt =
  "radial-gradient(120% 90% at 18% 12%, rgba(255,122,69,0.58), transparent 58%), radial-gradient(90% 80% at 85% 82%, rgba(245,184,61,0.42), transparent 60%), linear-gradient(160deg, #2c180e 0%, #120d0a 72%)";

export const demoSites: DemoSiteData[] = [
  {
    slug: "barbershop",
    category: "Barbershop",
    brand: "KAPAK & CO.",
    brandSub: "Barbershop",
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
        { kicker: "01", title: "Barber berpengalaman", text: "Konsultasi gaya dulu, baru potong. Hasil sesuai bentuk wajah dan gaya Anda." },
        { kicker: "02", title: "Alat selalu bersih", text: "Sterilisasi alat dan handuk bersih setiap pelanggan — standar kebersihan dijaga." },
        { kicker: "03", title: "Reservasi tanpa ribet", text: "Pilih jam, kirim pesan lewat WhatsApp, lalu datang tanpa antre." },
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
        { title: "Ruang tunggu", caption: "Tempat santai sambil menunggu giliran.", art: barberArt },
      ],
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
      note: "Contoh alamat dan jam buka — ganti dengan data bisnis Anda.",
    },
  },
  {
    slug: "klinik",
    category: "Klinik Gigi",
    brand: "SENYUM CERAH",
    brandSub: "Dental Clinic",
    theme: {
      bg: "#06100f",
      ink: "#effdf9",
      muted: "#93b3ad",
      line: "rgba(255,255,255,0.12)",
      accent: "#2dd4bf",
      accent2: "#5eead4",
      onAccent: "#04211d",
      glow: "rgba(45,212,191,0.3)",
    },
    hero: {
      badge: "Contoh konsep · Klinik Gigi",
      titleTop: "Senyum sehat,",
      titleItalic: "dimulai dari sini.",
      titleBottom: "Perawatan gigi yang tenang, bersih, dan terpercaya.",
      text: "Klinik gigi dengan dokter berpengalaman, ruang nyaman, dan jadwal konsultasi yang mudah diatur lewat WhatsApp.",
      primaryCta: "Buat janji konsultasi",
      secondaryCta: "Lihat layanan",
      visual: { art: klinikArt, alt: "Suasana klinik gigi modern bernuansa hijau mint" },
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
        { kicker: "01", title: "Dokter berpengalaman", text: "Penjelasan jelas sebelum tindakan, tanpa dipaksa prosedur yang tidak perlu." },
        { kicker: "02", title: "Alat steril", text: "Setiap alat disterilkan sesuai prosedur dan dipakai sekali untuk satu pasien." },
        { kicker: "03", title: "Jadwal fleksibel", text: "Atur jam konsultasi lewat WhatsApp, termasuk untuk kontrol rutin." },
      ],
    },
    services: {
      eyebrow: "Layanan & estimasi",
      title: "Semua kebutuhan gigi di satu tempat.",
      text: "Estimasi biaya contoh — harga final mengikuti pemeriksaan dokter.",
      items: [
        { name: "Konsultasi & Pemeriksaan", desc: "Pemeriksaan menyeluruh dan rencana perawatan yang jelas.", price: "Gratis", tag: "Awal" },
        { name: "Scaling Gigi", desc: "Membersihkan karang gigi agar gusi lebih sehat.", price: "250.000" },
        { name: "Tambal Gigi", desc: "Tambal estetik dengan warna yang menyatu.", price: "300.000" },
        { name: "Behel / Clear Aligner", desc: "Rencana perawatan gigi rapi dan rata.", price: "Konsultasi dulu" },
        { name: "Pemutihan Gigi", desc: "Cerahkan warna gigi dengan aman.", price: "900.000" },
        { name: "Kontrol Rutin", desc: "Pemeriksaan berkala untuk menjaga kesehatan gigi.", price: "100.000" },
      ],
    },
    slides: {
      eyebrow: "Suasana klinik",
      title: "Bersih, terang, dan ramah.",
      text: "Lihat ruang perawatan dan area tunggu kami.",
      items: [
        { title: "Ruang perawatan", caption: "Peralatan modern dan pencahayaan lembut.", art: klinikArt },
        { title: "Area tunggu", caption: "Nyaman untuk anak dan keluarga.", art: klinikArt },
        { title: "Ruang rontgen", caption: "Pemeriksaan cepat tanpa ribet.", art: klinikArt },
      ],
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
      note: "Contoh alamat dan jam praktik — ganti dengan data klinik Anda.",
    },
  },
  {
    slug: "kafe",
    category: "Kafe",
    brand: "RUANG SEDUH",
    brandSub: "Coffee & Eatery",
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
      visual: { art: kafeArt, alt: "Suasana kafe hangat bernuansa terakota" },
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
        { kicker: "01", title: "Biji kopi pilihan", text: "Biji lokal yang di-roast segar dan digiling sesuai pesanan." },
        { kicker: "02", title: "Menu ramah kantong", text: "Kopi, makanan, dan camilan dengan porsi jujur." },
        { kicker: "03", title: "Ruang nyaman", text: "WiFi cepat, banyak colokan, dan area untuk berdiskusi." },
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
        { title: "Ruang utama", caption: "Meja kayu dan cahaya sore.", art: kafeArt },
        { title: "Bar kopi", caption: "Lihat barista menyeduh langsung.", art: kafeArt },
        { title: "Sudut kerja", caption: "WiFi cepat dan banyak colokan.", art: kafeArt },
      ],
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
      note: "Contoh alamat dan jam buka — ganti dengan data kafe Anda.",
    },
  },
];

export function getDemoSite(slug: string): DemoSiteData | undefined {
  return demoSites.find((demo) => demo.slug === slug);
}
