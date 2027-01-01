export type AccountStatus = "Tersedia" | "Booked" | "Terjual";

export type GenshinServer = "Asia" | "America" | "Europe" | "TW/HK/MO";

export interface GameAccount {
  id: string;
  code: string;
  title: string;
  server: GenshinServer;
  price: number;
  status: AccountStatus;
  ar: string;
  fiveStarCount: number;
  bindStatus: string;
  pity: string;
  firstTopUp: string;
  description: string;
  highlights: string[];
  image: string;
  thumbnail: string;
  gallery: string[];
}

export interface SecurityProof {
  id: string;
  title: string;
  category: "Anti-Hackback" | "Cek Bind & Receipt" | "Rekber Aman";
  summary: string;
  image: string;
}

export interface TestimonialItem {
  id: string;
  buyer: string;
  role: "Pembeli" | "Penjual (Titip Jual)";
  accountCode: string;
  rating: number;
  comment: string;
  proofImage: string;
}

export const BRAND_NAME = "gensin_zexsen";
export const ADMIN_WA_RAW = "08388495829";
export const ADMIN_WA = "628388495829";
export const ADMIN_WA_NUMBER = ADMIN_WA;

export const formatRupiah = (amount: number) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount);

export const ACCOUNTS: GameAccount[] = [
  {
    id: "gz-001",
    code: "GZ-001",
    title: "Furina C2 + Sign, Neuvillette C1, Kazuha",
    server: "Asia",
    price: 1850000,
    status: "Tersedia",
    ar: "AR 60",
    fiveStarCount: 24,
    bindStatus: "Take Email (No Minus)",
    pity: "Character 45 (Rate On)",
    firstTopUp: "Bonus 2x Reset Tersedia",
    description:
      "Akun Genshin Impact tangan pertama terawat, eksplorasi Fontaine & Natlan 90%+. Sudah diverifikasi admin sebelum tayang.",
    highlights: ["Furina C2", "Splendor of Tranquil Waters", "Neuvillette C1", "Kazuha", "Nahida"],
    image: "/furina.png",
    thumbnail: "/furina.png",
    gallery: ["/furina.png", "/furina.png", "/furina.png"],
  },
  {
    id: "gz-002",
    code: "GZ-002",
    title: "Arlecchino + Sign, Zhongli, Yelan",
    server: "Asia",
    price: 1200000,
    status: "Tersedia",
    ar: "AR 58",
    fiveStarCount: 16,
    bindStatus: "Google Bind (Lepas Aman)",
    pity: "Character 20 (Rate Off)",
    firstTopUp: "Utuh Semua",
    description:
      "Akun mid-endgame siap push konten baru. Build DPS utama rapi dan bebas minus.",
    highlights: ["Arlecchino C0", "Crimson Moon's Semblance", "Zhongli", "Yelan", "Bennett C6"],
    image: "/furina.png",
    thumbnail: "/furina.png",
    gallery: ["/furina.png", "/furina.png"],
  },
  {
    id: "gz-003",
    code: "GZ-003",
    title: "Raiden Shogun C2 + EL, Nahida, Ayaka",
    server: "Asia",
    price: 1550000,
    status: "Booked",
    ar: "AR 60",
    fiveStarCount: 20,
    bindStatus: "Email Dummy (Take FE)",
    pity: "Limited 15",
    firstTopUp: "Bonus 2x Sebagian Utuh",
    description:
      "Koleksi karakter archon & sub-DPS lengkap. Sedang dalam antrean booking rekber.",
    highlights: ["Raiden C2", "Engulfing Lightning", "Nahida", "Ayaka"],
    image: "/furina.png",
    thumbnail: "/furina.png",
    gallery: ["/furina.png"],
  },
];

export const SECURITY_PROOFS: SecurityProof[] = [
  {
    id: "sec-1",
    title: "Verifikasi Lepas Bind & Riwayat Login",
    category: "Cek Bind & Receipt",
    summary:
      "Admin mengecek perangkat tertaut, status email, dan indikasi minus sebelum akun masuk katalog gensin_zexsen.",
    image: "/furina.png",
  },
  {
    id: "sec-2",
    title: "Alur Rekber & Penahanan Dana",
    category: "Rekber Aman",
    summary:
      "Dana pembeli ditahan sampai serah terima data selesai dan pembeli mengonfirmasi akun bisa diakses penuh.",
    image: "/furina.png",
  },
  {
    id: "sec-3",
    title: "Catatan Anti-Hackback & Syarat Klaim",
    category: "Anti-Hackback",
    summary:
      "Pencatatan identitas penjual, bukti transaksi awal (jika ada), serta panduan ganti kredensial setelah serah terima.",
    image: "/furina.png",
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "testi-1",
    buyer: "Raka P.",
    role: "Pembeli",
    accountCode: "GZ-001",
    rating: 5,
    comment:
      "Proses rekber cepat, admin jelas, akun sesuai deskripsi dan email aman.",
    proofImage: "/furina.png",
  },
  {
    id: "testi-2",
    buyer: "Nadia K.",
    role: "Penjual (Titip Jual)",
    accountCode: "GZ-002",
    rating: 5,
    comment:
      "Titip jual lewat form langsung nyambung ke WA admin, laku dan cair sesuai kesepakatan.",
    proofImage: "/furina.png",
  },
  {
    id: "testi-3",
    buyer: "Dimas A.",
    role: "Pembeli",
    accountCode: "GZ-003",
    rating: 5,
    comment:
      "Spec sesuai SS, pengecekan bind transparan. Recommended buat cari akun Genshin.",
    proofImage: "/furina.png",
  },
];

export function getAccountById(id: string): GameAccount | undefined {
  return ACCOUNTS.find((acc) => acc.id === id);
}