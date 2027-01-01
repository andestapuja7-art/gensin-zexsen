import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ACCOUNTS,
  ADMIN_WA,
  ADMIN_WA_RAW,
  BRAND_NAME,
  formatRupiah,
  getAccountById,
} from "@/lib/accounts";

export function generateStaticParams() {
  return ACCOUNTS.map((account) => ({
    id: account.id,
  }));
}

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function AccountDetailPage({ params }: PageProps) {
  const { id } = await params;
  const account = getAccountById(id);

  if (!account) {
    notFound();
  }

  const isSold = account.status === "Terjual";

  const waMessage = [
    `Halo Admin ${BRAND_NAME}, saya tertarik membeli akun Genshin berikut:`,
    `• Kode: ${account.code}`,
    `• Judul: ${account.title}`,
    `• Server: ${account.server} (${account.ar})`,
    `• Harga: ${formatRupiah(account.price)}`,
    "",
    "Apakah akun masih tersedia untuk proses rekber?",
  ].join("\n");

  const waOrderUrl = `https://wa.me/${ADMIN_WA}?text=${encodeURIComponent(waMessage)}`;

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#07060b] text-white">
      <div className="pointer-events-none fixed inset-0 z-0">
        <div className="animate-zexsen-glow absolute -left-32 top-16 h-80 w-80 rounded-full bg-amber-400/10 blur-3xl" />
        <div className="animate-zexsen-glow absolute -right-28 bottom-10 h-96 w-96 rounded-full bg-amber-500/10 blur-3xl" />
      </div>

      <header className="sticky top-0 z-30 border-b border-amber-200/10 bg-[#07060b]/85 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-4">
          <Link href="/" className="text-base font-black tracking-wide text-amber-300">
            {BRAND_NAME}
          </Link>
          <nav className="flex flex-wrap items-center gap-5 text-sm text-stone-300">
            <Link href="/#katalog" className="hover:text-amber-200">
              Katalog
            </Link>
            <Link href="/#keamanan" className="hover:text-amber-200">
              Keamanan & Bukti
            </Link>
            <Link href="/#testimoni" className="hover:text-amber-200">
              Testimoni
            </Link>
          </nav>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-6xl px-6 py-10">
        <Link
          href="/#katalog"
          className="inline-flex items-center gap-2 text-sm font-medium text-amber-200/85 transition hover:text-amber-200"
        >
          ← Kembali ke Katalog {BRAND_NAME}
        </Link>

        <div className="mt-6 grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-4">
            <div className="relative overflow-hidden rounded-[2rem] border border-amber-200/20 bg-gradient-to-br from-[#121622]/95 via-[#090d16]/95 to-[#04060b] shadow-[0_35px_100px_-25px_rgba(0,0,0,0.85)]">
              <div className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-amber-300/75 to-transparent" />
              <img
                src={account.image || account.thumbnail}
                alt={account.title}
                className="aspect-video w-full object-cover"
              />
            </div>

            {account.gallery.length > 1 && (
              <div className="grid grid-cols-3 gap-3">
                {account.gallery.map((img, idx) => (
                  <div
                    key={idx}
                    className="overflow-hidden rounded-xl border border-amber-200/15 bg-[#0e0b14]"
                  >
                    <img
                      src={img}
                      alt={`${account.title} screenshot ${idx + 1}`}
                      className="aspect-video w-full object-cover opacity-85 transition hover:opacity-100"
                    />
                  </div>
                ))}
              </div>
            )}

            <div className="rounded-2xl border border-amber-200/15 bg-[#0e0b14]/90 p-6 backdrop-blur">
              <h2 className="text-base font-bold text-white">Deskripsi Akun</h2>
              <p className="mt-2 text-sm leading-relaxed text-stone-300">{account.description}</p>

              <h3 className="mt-5 text-xs font-semibold uppercase tracking-wider text-amber-300">
                Highlight Karakter / Senjata
              </h3>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {account.highlights.map((item) => (
                  <span
                    key={item}
                    className="rounded-lg border border-amber-200/20 bg-amber-400/10 px-3 py-1 text-xs font-medium text-amber-100"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="relative overflow-hidden rounded-[2rem] border border-amber-200/20 bg-gradient-to-b from-[#15121f]/95 via-[#0b0912]/95 to-[#060509] p-6 shadow-[0_25px_70px_-20px_rgba(0,0,0,0.85)]">
              <div className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-amber-300/60 to-transparent" />

              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full border border-amber-300/35 bg-amber-400/10 px-3 py-1 text-[11px] font-semibold text-amber-200">
                  {account.code} • {account.status}
                </span>
                <span className="text-xs text-stone-400">Server {account.server}</span>
              </div>

              <h1 className="mt-4 text-2xl font-black leading-snug text-white">
                {account.title}
              </h1>
              <p className="mt-3 bg-gradient-to-r from-amber-100 via-amber-300 to-amber-500 bg-clip-text text-3xl font-black text-transparent">
                {formatRupiah(account.price)}
              </p>

              <div className="mt-6 space-y-3 border-t border-white/10 pt-5 text-sm">
                <div className="flex justify-between gap-4">
                  <span className="text-stone-400">Game</span>
                  <span className="font-medium text-white">Genshin Impact</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-stone-400">AR</span>
                  <span className="font-medium text-white">{account.ar}</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-stone-400">Total ★5</span>
                  <span className="font-medium text-white">{account.fiveStarCount}</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-stone-400">Status Bind</span>
                  <span className="font-medium text-emerald-300">{account.bindStatus}</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-stone-400">Pity Banner</span>
                  <span className="font-medium text-white">{account.pity}</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-stone-400">First Top-Up</span>
                  <span className="font-medium text-white">{account.firstTopUp}</span>
                </div>
              </div>

              <div className="mt-7 space-y-3">
                {isSold ? (
                  <button
                    disabled
                    className="w-full cursor-not-allowed rounded-xl bg-stone-800 px-6 py-3.5 text-sm font-bold text-stone-500"
                  >
                    Akun Sudah Terjual
                  </button>
                ) : (
                  <a
                    href={waOrderUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="zexsen-shimmer block w-full rounded-xl bg-gradient-to-r from-amber-200 via-amber-300 to-amber-500 px-6 py-3.5 text-center text-sm font-extrabold text-stone-950 shadow-[0_12px_28px_-8px_rgba(245,158,11,0.5)] transition hover:brightness-110"
                  >
                    Beli / Rekber via WhatsApp Admin
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer className="mt-20 border-t border-amber-200/10 py-8 text-center text-xs text-stone-400">
        {BRAND_NAME} · Khusus Jual Beli Akun Genshin Impact · WA Admin: {ADMIN_WA_RAW}
      </footer>
    </div>
  );
}