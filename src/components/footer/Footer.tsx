import Link from "next/link";
import { ArrowUpRight, MapPin, Mail, Phone, QrCode } from "lucide-react";
import { siteConfig } from "@/data/site";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-text-primary/10 bg-forest-deep text-[#F7F4EE]">
      {/* Organic Background Silhouette */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 320"
        className="pointer-events-none absolute -top-24 right-0 w-[680px] opacity-[0.06]"
        fill="currentColor"
      >
        <path d="M400 80C560 -20 820 10 980 120C1140 230 1080 340 840 350C600 360 280 280 250 180C220 110 300 140 400 80Z" />
      </svg>

      <div className="relative mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Brand & Identity */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-[44%_56%_40%_60%/58%_42%_58%_42%] bg-[#F7F4EE]/12 text-earth-soft">
                <svg viewBox="0 0 28 28" className="h-5 w-5" fill="none" aria-hidden="true">
                  <path
                    d="M14 23V11M14 14C9.5 14 7 10.5 7 6.5C11.5 6.5 14 9 14 14ZM14 11.5C14 7.5 17 5 21.5 5C21.5 9.5 18.5 12 14 11.5Z"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <div>
                <p className="font-display text-xl font-semibold">{siteConfig.namaDusun}</p>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#F7F4EE]/60">
                  Portal Digital Wilayah
                </p>
              </div>
            </div>

            <p className="mt-5 max-w-md text-sm leading-relaxed text-[#F7F4EE]/75">
              {siteConfig.deskripsiSingkat}
            </p>

            <div className="mt-6 inline-flex items-center gap-2.5 rounded-2xl border border-[#F7F4EE]/15 bg-[#F7F4EE]/6 px-4 py-3 text-xs text-[#F7F4EE]/85">
              <QrCode className="h-4 w-4 text-earth-soft shrink-0" />
              <span>
                Taman Edukatif terintegrasi QR Code untuk tanaman & perangkat Smart Irrigation.
              </span>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-3">
            <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-[#F7F4EE]/55">
              Navigasi
            </h2>
            <ul className="mt-5 space-y-2.5">
              {siteConfig.navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="group inline-flex items-center gap-2 text-sm text-[#F7F4EE]/80 transition-colors hover:text-earth-soft"
                  >
                    <span className="font-mono text-[11px] text-[#F7F4EE]/40">{item.code}</span>
                    <span>{item.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-100" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Alamat & Kontak */}
          <div className="lg:col-span-4">
            <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-[#F7F4EE]/55">
              Wilayah & Kontak
            </h2>
            <ul className="mt-5 space-y-3.5 text-sm text-[#F7F4EE]/80">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-earth-soft" />
                <span>{siteConfig.identitasWilayah.alamatLengkap}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-earth-soft" />
                <span>{siteConfig.kontak.telepon}</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-earth-soft" />
                <span>{siteConfig.kontak.email}</span>
              </li>
            </ul>

            <div className="mt-6 flex flex-wrap gap-2">
              <Link
                href="/potensi/taman-edukatif"
                className="rounded-full border border-[#F7F4EE]/20 px-4 py-1.5 text-xs font-medium text-[#F7F4EE] transition-colors hover:border-earth-soft hover:text-earth-soft"
              >
                Jelajahi Taman Edukatif
              </Link>
              <Link
                href="/kontak"
                className="rounded-full border border-[#F7F4EE]/20 px-4 py-1.5 text-xs font-medium text-[#F7F4EE] transition-colors hover:border-earth-soft hover:text-earth-soft"
              >
                Hubungi Pengelola
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[#F7F4EE]/12 pt-8 text-xs text-[#F7F4EE]/55 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {siteConfig.namaDusun}. Pusat Informasi Wilayah & Taman Edukatif.
          </p>
          <p className="font-mono">{siteConfig.identitasWilayah.koordinat}</p>
        </div>
      </div>
    </footer>
  );
}
