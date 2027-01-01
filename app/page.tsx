import Link from "next/link";
import MarketplaceSections from "@/components/MarketplaceSections";
import { ACCOUNTS, ADMIN_WA, ADMIN_WA_RAW, BRAND_NAME, formatRupiah } from "@/lib/accounts";

export default function HomePage() {
  const availableCount = ACCOUNTS.filter((a) => a.status !== "Terjual").length;
  const featured = ACCOUNTS[0];

  return (
    <div className="min-h-screen bg-[radial-gradient(ellipse_at_top,#0f2347_0%,#071124_52%,#040914_100%)] text-white">
      <header className="sticky top-0 z-30 border-b border-sky-300/15 bg-[#061022]/85 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-4">
          <Link href="/" className="text-base font-black tracking-wide text-amber-300">
            {BRAND_NAME}
          </Link>
          <nav className="flex flex-wrap items-center gap-5 text-sm text-sky-100/80">
            <a href="#katalog" className="hover:text-amber-200">
              Katalog
            </a>
            <a href="#jual-akun" className="hover:text-amber-200">
              Jual Akun
            </a>
            <a href="#keamanan" className="hover:text-amber-200">
              Keamanan & Bukti
            </a>
            <a href="#testimoni" className="hover:text-amber-200">
              Testimoni
            </a>
          </nav>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-6xl space-y-16 px-6 py-12">
        <section className="relative overflow-hidden rounded-[2rem] border border-sky-300/20 bg-gradient-to-br from-[#122b59]/95 via-[#0a1936]/95 to-[#050d1d] p-8 shadow-[0_35px_100px_-25px_rgba(3,12,34,0.92)] md:p-12">
          <div className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-sky-300/70 to-transparent" />
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-blue-500/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-amber-400/10 blur-3xl" />

          <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-sky-300/30 bg-sky-400/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-sky-100">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-300 shadow-[0_0_8px_#fcd34d]" />
                {BRAND_NAME} · Khusus Genshin Impact
              </div>

              <h1 className="text-4xl font-black leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-[3.45rem]">
                <span className="bg-gradient-to-r from-amber-100 via-amber-300 to-sky-200 bg-clip-text text-transparent">
                  Jual Beli Akun Genshin Impian
                </span>
              </h1>

              <p className="max-w-xl text-sm leading-relaxed text-sky-100/80 sm:text-base">
                Beli akun langsung diarahkan ke WhatsApp admin ({ADMIN_WA_RAW}), atau titip jual
                dengan format otomatis. Dilengkapi bukti pengecekan keamanan dan testimoni.
              </p>

              <div className="flex flex-wrap gap-3.5 pt-1">
                <a
                  href="#katalog"
                  className="rounded-xl bg-gradient-to-r from-amber-200 via-amber-300 to-amber-500 px-6 py-3.5 text-sm font-extrabold text-slate-950 shadow-[0_12px_28px_-8px_rgba(245,158,11,0.45)] transition hover:brightness-110"
                >
                  Beli Akun Genshin
                </a>
                <a
                  href="#jual-akun"
                  className="rounded-xl border border-sky-300/30 bg-sky-950/40 px-6 py-3.5 text-sm font-semibold text-sky-100 backdrop-blur transition hover:border-amber-200/60 hover:bg-sky-800/40"
                >
                  Jual Akun ke Admin
                </a>
              </div>

              <div className="flex flex-wrap gap-6 pt-2 text-xs text-sky-200/75">
                <span>
                  Akun Ready: <strong className="text-amber-200">{availableCount}</strong>
                </span>
                <span>
                  Total Katalog: <strong className="text-white">{ACCOUNTS.length}</strong>
                </span>
                <span>
                  WA Admin: <strong className="text-amber-200">{ADMIN_WA_RAW}</strong>
                </span>
              </div>
            </div>

            {featured && (
              <Link
                href={`/akun/${featured.id}`}
                className="group overflow-hidden rounded-2xl border border-sky-300/20 bg-[#050d1c]/70"
              >
                <img
                  src={featured.image ?? "/furina.png"}
                  alt={featured.title}
                  className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="p-4">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-amber-300">
                    Featured · {featured.code}
                  </p>
                  <p className="mt-1 line-clamp-1 text-sm font-bold text-white">
                    {featured.title}
                  </p>
                  <p className="mt-1 text-sm font-black text-amber-200">
                    {formatRupiah(featured.price)}
                  </p>
                </div>
              </Link>
            )}
          </div>
        </section>

        <MarketplaceSections accounts={ACCOUNTS} adminWa={ADMIN_WA} />
      </main>

      <footer className="mt-20 border-t border-sky-300/15 bg-[#050c1a]/70 py-8 text-center text-xs text-sky-200/75">
        {BRAND_NAME} · Khusus Jual Beli Akun Genshin Impact · WA Admin: {ADMIN_WA_RAW}
      </footer>
    </div>
  );
}