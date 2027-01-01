"use client";

import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import Link from "next/link";
import {
  ACCOUNTS,
  ADMIN_WA,
  ADMIN_WA_RAW,
  BRAND_NAME,
  SECURITY_PROOFS,
  TESTIMONIALS,
  formatRupiah,
  type AccountStatus,
  type GameAccount,
} from "@/lib/accounts";

interface MarketplaceSectionsProps {
  accounts?: GameAccount[];
  adminWa?: string;
}

const SERVERS = ["Semua", "Asia", "America", "Europe", "TW/HK/MO"] as const;
const STATUSES = ["Semua", "Tersedia", "Booked", "Terjual"] as const;

const statusBadgeStyle: Record<AccountStatus, string> = {
  Tersedia: "border-emerald-400/40 bg-emerald-500/15 text-emerald-300",
  Booked: "border-amber-400/40 bg-amber-500/15 text-amber-200",
  Terjual: "border-rose-400/40 bg-rose-500/15 text-rose-300",
};

export default function MarketplaceSections({
  accounts = ACCOUNTS,
  adminWa = ADMIN_WA,
}: MarketplaceSectionsProps) {
  const [search, setSearch] = useState("");
  const [selectedServer, setSelectedServer] = useState<(typeof SERVERS)[number]>("Semua");
  const [selectedStatus, setSelectedStatus] = useState<(typeof STATUSES)[number]>("Semua");
  const [previewImage, setPreviewImage] = useState<{ src: string; title: string } | null>(null);

  const rootRef = useRef<HTMLDivElement>(null);

  const filteredAccounts = useMemo(() => {
    return accounts.filter((acc) => {
      const matchServer = selectedServer === "Semua" || acc.server === selectedServer;
      const matchStatus = selectedStatus === "Semua" || acc.status === selectedStatus;
      const q = search.trim().toLowerCase();
      const matchSearch =
        !q ||
        acc.title.toLowerCase().includes(q) ||
        acc.code.toLowerCase().includes(q) ||
        acc.highlights.some((h) => h.toLowerCase().includes(q));

      return matchServer && matchStatus && matchSearch;
    });
  }, [accounts, search, selectedServer, selectedStatus]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const targets = Array.from(root.querySelectorAll<HTMLElement>(".zexsen-reveal"));
    if (!targets.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [filteredAccounts.length, selectedServer, selectedStatus, search]);

  const floatingWaUrl = `https://wa.me/${adminWa}?text=${encodeURIComponent(
    `Halo Admin Jual Beli Akun Genshin Impian (${BRAND_NAME}), saya mau tanya soal beli akun & rekber Genshin Impact.`
  )}`;

  return (
    <div ref={rootRef} className="space-y-20">
      {/* 1. KATALOG KHUSUS GENSHIN */}
      <section id="katalog" className="scroll-mt-24 space-y-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-amber-300">
              Katalog {BRAND_NAME} · Genshin Only
            </p>
            <h2 className="mt-2 text-2xl font-black text-white sm:text-3xl">
              Jual Beli Akun Genshin Impian
            </h2>
          </div>

          <p className="text-sm text-sky-200/75">
            Menampilkan{" "}
            <span className="font-bold text-amber-200">{filteredAccounts.length}</span> akun
          </p>
        </div>

        <div className="grid gap-3 rounded-2xl border border-sky-300/20 bg-[#091833]/85 p-4 backdrop-blur md:grid-cols-[1.6fr_1fr_1fr]">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari karakter ★5, weapon, atau kode (misal: Furina, GZ-001)..."
            className="w-full rounded-xl border border-sky-200/15 bg-[#050d1d]/80 px-4 py-2.5 text-sm text-white placeholder-sky-200/45 outline-none transition focus:border-amber-300/60"
          />

          <select
            value={selectedServer}
            onChange={(e) => setSelectedServer(e.target.value as (typeof SERVERS)[number])}
            className="w-full rounded-xl border border-sky-200/15 bg-[#050d1d]/80 px-4 py-2.5 text-sm text-white outline-none transition focus:border-amber-300/60"
          >
            {SERVERS.map((srv) => (
              <option key={srv} value={srv} className="bg-[#091833]">
                {srv === "Semua" ? "Semua Server" : `Server ${srv}`}
              </option>
            ))}
          </select>

          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value as (typeof STATUSES)[number])}
            className="w-full rounded-xl border border-sky-200/15 bg-[#050d1d]/80 px-4 py-2.5 text-sm text-white outline-none transition focus:border-amber-300/60"
          >
            {STATUSES.map((st) => (
              <option key={st} value={st} className="bg-[#091833]">
                {st === "Semua" ? "Semua Status" : st}
              </option>
            ))}
          </select>
        </div>

        {filteredAccounts.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-sky-300/25 p-12 text-center text-sky-200/75">
            Akun Genshin dengan filter tersebut belum ada. Coba reset filter atau kata kunci.
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredAccounts.map((acc, index) => {
              const buyUrl = `https://wa.me/${adminWa}?text=${encodeURIComponent(
                [
                  `Halo Admin Jual Beli Akun Genshin Impian (${BRAND_NAME}), saya mau *BELI AKUN GENSHIN*:`,
                  `• Kode: ${acc.code}`,
                  `• Judul: ${acc.title}`,
                  `• Server: ${acc.server} (${acc.ar})`,
                  `• Harga: ${formatRupiah(acc.price)}`,
                ].join("\n")
              )}`;

              return (
                <article
                  key={acc.id}
                  style={{ "--reveal-delay": `${Math.min(index * 70, 350)}ms` } as CSSProperties}
                  className="zexsen-reveal group flex flex-col overflow-hidden rounded-2xl border border-sky-300/20 bg-gradient-to-b from-[#112954]/95 to-[#060f21]/95 transition duration-300 hover:-translate-y-1.5 hover:border-amber-300/55 hover:shadow-[0_18px_40px_-15px_rgba(37,99,235,0.45)]"
                >
                  <Link
                    href={`/akun/${acc.id}`}
                    className="relative block aspect-[16/10] overflow-hidden bg-[#050d1d]"
                  >
                    <img
                      src={acc.image || acc.thumbnail}
                      alt={acc.title}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#060f21] via-transparent to-transparent" />
                    <span
                      className={`absolute left-3 top-3 rounded-full border px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider backdrop-blur ${statusBadgeStyle[acc.status]}`}
                    >
                      {acc.status}
                    </span>
                    <span className="absolute right-3 top-3 rounded-full border border-sky-200/20 bg-[#050d1d]/75 px-2.5 py-1 text-[10px] font-semibold text-sky-100 backdrop-blur">
                      {acc.code}
                    </span>
                  </Link>

                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-center gap-2 text-xs text-amber-200/85">
                      <span>Genshin Impact</span>
                      <span>•</span>
                      <span>{acc.server}</span>
                    </div>

                    <Link
                      href={`/akun/${acc.id}`}
                      className="mt-2 line-clamp-2 text-base font-bold text-white group-hover:text-amber-200"
                    >
                      {acc.title}
                    </Link>

                    <div className="mt-3 flex flex-wrap gap-1.5 text-[11px] text-sky-100/85">
                      <span className="rounded-md border border-sky-200/15 bg-sky-950/60 px-2 py-0.5">
                        {acc.ar}
                      </span>
                      <span className="rounded-md border border-sky-200/15 bg-sky-950/60 px-2 py-0.5">
                        {acc.fiveStarCount}x ★5
                      </span>
                      <span className="rounded-md border border-sky-200/15 bg-sky-950/60 px-2 py-0.5">
                        {acc.bindStatus}
                      </span>
                    </div>

                    <div className="mt-auto pt-5">
                      <div className="mb-3 flex items-center justify-between">
                        <span className="text-lg font-black text-amber-300">
                          {formatRupiah(acc.price)}
                        </span>
                        <Link
                          href={`/akun/${acc.id}`}
                          className="text-xs font-semibold text-sky-200 hover:text-amber-200"
                        >
                          Detail →
                        </Link>
                      </div>

                      {acc.status === "Terjual" ? (
                        <button
                          disabled
                          className="w-full cursor-not-allowed rounded-xl bg-slate-800 px-4 py-2.5 text-xs font-bold text-slate-400"
                        >
                          Sudah Terjual
                        </button>
                      ) : (
                        <a
                          href={buyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="zexsen-shimmer block w-full rounded-xl bg-gradient-to-r from-amber-200 via-amber-300 to-amber-500 px-4 py-2.5 text-center text-xs font-extrabold text-slate-950 transition hover:brightness-110"
                        >
                          Beli via WA Admin
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* 2. KEAMANAN AKUN & BUKTI */}
      <section id="keamanan" className="scroll-mt-24 space-y-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-amber-300">
            Proteksi Transaksi
          </p>
          <h2 className="mt-2 text-2xl font-black text-white sm:text-3xl">
            Keamanan Akun & Bukti Verifikasi
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-sky-200/75">
            Klik kartu bukti untuk memperbesar tampilan. Ganti gambar di{" "}
            <code className="text-amber-200">lib/accounts.ts</code> dengan screenshot asli cek bind,
            receipt, dan alur rekber kamu.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {SECURITY_PROOFS.map((proof, index) => (
            <div
              key={proof.id}
              style={{ "--reveal-delay": `${Math.min(index * 80, 240)}ms` } as CSSProperties}
              className="zexsen-reveal overflow-hidden rounded-2xl border border-sky-300/20 bg-[#091833]/90 transition duration-300 hover:-translate-y-1 hover:border-amber-300/45"
            >
              <button
                type="button"
                onClick={() => setPreviewImage({ src: proof.image, title: proof.title })}
                className="group relative block aspect-[16/10] w-full overflow-hidden bg-[#050d1d] text-left"
              >
                <img
                  src={proof.image}
                  alt={proof.title}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <span className="absolute bottom-3 right-3 rounded-lg bg-[#050d1d]/85 px-2.5 py-1 text-[11px] font-semibold text-amber-200 backdrop-blur">
                  Lihat Bukti
                </span>
              </button>
              <div className="p-5">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-amber-300">
                  {proof.category}
                </span>
                <h3 className="mt-1 text-base font-bold text-white">{proof.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-sky-100/80">{proof.summary}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. TESTIMONI */}
      <section id="testimoni" className="scroll-mt-24 space-y-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-amber-300">
            Track Record
          </p>
          <h2 className="mt-2 text-2xl font-black text-white sm:text-3xl">
            Testimoni Pembeli
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((item, index) => (
            <div
              key={item.id}
              style={{ "--reveal-delay": `${Math.min(index * 80, 240)}ms` } as CSSProperties}
              className="zexsen-reveal flex flex-col justify-between rounded-2xl border border-sky-300/20 bg-[#091833]/90 p-5 transition duration-300 hover:-translate-y-1 hover:border-amber-300/45"
            >
              <div>
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-white">{item.buyer}</span>
                  <span className="rounded-full border border-amber-300/30 bg-amber-400/10 px-2.5 py-0.5 text-[10px] font-semibold text-amber-200">
                    Pembeli · {item.accountCode}
                  </span>
                </div>
                <p className="mt-2 text-xs text-amber-300">{"★".repeat(item.rating)}</p>
                <p className="mt-3 text-sm leading-relaxed text-sky-100/85">“{item.comment}”</p>
              </div>

              <button
                type="button"
                onClick={() =>
                  setPreviewImage({
                    src: item.proofImage,
                    title: `Bukti Testimoni ${item.buyer} (${item.accountCode})`,
                  })
                }
                className="mt-5 flex items-center gap-3 rounded-xl border border-sky-200/15 bg-[#050d1d]/70 p-2 text-left transition hover:border-amber-300/45"
              >
                <img
                  src={item.proofImage}
                  alt={`Bukti ${item.buyer}`}
                  className="h-11 w-16 rounded-lg object-cover"
                />
                <span className="text-xs font-medium text-amber-200">Lihat SS Bukti →</span>
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* MODAL PREVIEW BUKTI */}
      {previewImage && (
        <div
          onClick={() => setPreviewImage(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#030814]/85 p-4 backdrop-blur"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-zexsen-modal w-full max-w-3xl overflow-hidden rounded-2xl border border-sky-300/30 bg-[#08152d]"
          >
            <div className="flex items-center justify-between border-b border-sky-200/15 px-5 py-3">
              <p className="text-sm font-bold text-white">{previewImage.title}</p>
              <button
                type="button"
                onClick={() => setPreviewImage(null)}
                className="rounded-lg border border-sky-200/20 px-3 py-1 text-xs font-semibold text-sky-100 hover:bg-sky-900/50"
              >
                Tutup
              </button>
            </div>
            <img
              src={previewImage.src}
              alt={previewImage.title}
              className="max-h-[75vh] w-full bg-[#040914] object-contain"
            />
          </div>
        </div>
      )}

      {/* FLOATING WHATSAPP */}
      <a
        href={floatingWaUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="zexsen-shimmer animate-zexsen-float fixed bottom-5 right-5 z-40 rounded-full border border-amber-200/40 bg-gradient-to-r from-amber-200 via-amber-300 to-amber-500 px-5 py-3 text-xs font-extrabold text-slate-950 shadow-[0_14px_32px_rgba(245,158,11,0.45)] transition hover:scale-105"
      >
        WA Admin · {ADMIN_WA_RAW}
      </a>
    </div>
  );
}