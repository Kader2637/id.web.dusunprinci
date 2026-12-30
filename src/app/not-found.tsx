import Link from "next/link";
import { ArrowLeft, QrCode } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-[75vh] items-center justify-center px-5 pt-24 pb-16">
      <div className="max-w-lg text-center">
        <span className="inline-flex items-center gap-2 rounded-full bg-sage-soft/75 px-3.5 py-1.5 font-mono text-xs font-semibold text-forest">
          404 • HALAMAN TIDAK DITEMUKAN
        </span>
        <h1 className="mt-5 font-display text-4xl font-medium tracking-tight sm:text-5xl">
          Jejak Halaman Belum Tersedia.
        </h1>
        <p className="mt-4 text-base leading-relaxed text-text-muted">
          Tautan yang Anda buka mungkin telah berpindah atau kode objek belum terdaftar. Anda dapat
          kembali ke beranda atau langsung menjelajahi Taman Edukatif.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-forest px-5 py-3 text-sm font-medium text-[#F7F4EE] hover:bg-forest-deep"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Kembali ke Beranda</span>
          </Link>
          <Link
            href="/potensi/taman-edukatif"
            className="inline-flex items-center gap-2 rounded-full border border-text-primary/20 px-5 py-3 text-sm font-medium text-text-primary hover:border-forest hover:text-forest"
          >
            <QrCode className="h-4 w-4 text-forest" />
            <span>Taman Edukatif</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
