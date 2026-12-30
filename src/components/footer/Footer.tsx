import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { siteConfig } from "@/data/site";

export function Footer() {
  return (
    <footer className="bg-bg-primary text-text-primary">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 sm:px-8 sm:py-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <div className="max-w-xl">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-forest">
            Portal Wilayah · {siteConfig.namaDusun}
          </p>
          <h2 className="mt-3 font-display text-[clamp(2rem,3.4vw,3rem)] font-medium leading-[1.02] tracking-[-0.03em]">
            Ruang tumbuh,
            <br />
            <span className="italic text-forest">cerita yang hidup.</span>
          </h2>
          <p className="mt-4 max-w-md text-sm leading-6 text-text-muted">
            Informasi profil wilayah, potensi lokal, kegiatan warga, dan ruang belajar di Dusun
            Princi.
          </p>
          <p className="mt-4 inline-flex items-center gap-2 font-mono text-[11px] tracking-wide text-text-muted">
            <MapPin className="h-3.5 w-3.5 text-forest" />
            {siteConfig.identitasWilayah.dusun}
          </p>
        </div>

        <div>
          <nav aria-label="Navigasi footer">
            <h3 className="font-mono text-[10px] uppercase tracking-[0.18em] text-text-muted">
              Jelajahi Situs
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-5 gap-y-2.5">
              {siteConfig.navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="group inline-flex items-center gap-2 text-[13px] text-text-primary/75 transition-colors hover:text-forest"
                  >
                    <span className="font-mono text-[9px] text-text-muted/70">{item.code}</span>
                    <span>{item.label}</span>
                    <ArrowUpRight className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-100" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-medium text-text-primary">Taman Edukatif · Panduan QR</p>
              <p className="mt-1 text-xs text-text-muted">
                Informasi tanaman dan Smart Irrigation.
              </p>
            </div>
            <Link
              href="/potensi/taman-edukatif"
              className="group inline-flex shrink-0 items-center gap-1.5 text-xs font-medium text-forest transition-colors hover:text-sage"
            >
              Buka Taman
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>

        <div className="flex flex-col gap-2 pt-1 text-[11px] text-text-muted sm:flex-row sm:items-center sm:justify-between lg:col-span-2">
          <p>
            © {new Date().getFullYear()} {siteConfig.namaDusun}. Informasi wilayah dan potensi lokal.
          </p>
          <p>
            Developed by <span className="font-medium text-text-primary">KKN KELOMPOK 1 UNMER</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
