"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Cpu, Droplets, QrCode } from "lucide-react";
import { tanamanList } from "@/data/tanaman";
import { RevealMedia } from "@/components/animations/RevealMedia";
import { MagneticButton } from "@/components/animations/MagneticButton";

const tabs = [
  {
    id: "irrigation",
    code: "SIR-001",
    label: "Smart Irrigation",
    title: "Penyiraman otomatis berdasar kelembapan tanah",
    desc: "Saat tanah di sekitar perakaran mulai kering, katup mengalirkan air melalui selang tetes. Pengelola juga bisa menyalakan atau mematikan jalur secara manual dari aplikasi.",
    href: "/potensi/taman-edukatif/smart-irrigation",
    image: "/images/smart-irrigation.jpg",
    icon: Droplets,
  },
  {
    id: "iot",
    code: "IOT-001",
    label: "Kotak Perangkat IoT",
    title: "Panel pelindung kontroler di sisi barat taman",
    desc: "Seluruh modul kontrol, relay aktuator, dan jalur daya dirangkai di dalam boks tahan cuaca agar tetap aman dari hujan dan debu kebun.",
    href: "/potensi/taman-edukatif/perangkat-iot",
    image: "/images/perangkat-iot.svg",
    icon: Cpu,
  },
  {
    id: "tanaman",
    code: "TAN-001–003",
    label: "Tanaman QR",
    title: "Jeruk, mangga, dan jambu dengan tag QR lapangan",
    desc: "Setiap tanaman memiliki papan QR yang langsung membuka panduan karakteristik, pemangkasan, pemupukan, dan kebutuhan airnya di smartphone.",
    href: "/potensi/taman-edukatif/tanaman-jeruk",
    image: "/images/crop-kegiatan.jpg",
    icon: QrCode,
  },
];

export function HomeTamanInteractiveClient() {
  const [activeTab, setActiveTab] = useState(0);
  const active = tabs[activeTab];

  return (
    <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
      {/* Left Interactive Narrative */}
      <div className="lg:col-span-5">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-earth-soft">
          03 — Taman Edukatif
        </p>
        <h2 className="mt-4 font-display text-3xl font-medium leading-[1.08] tracking-tight text-[#F7F4EE] sm:text-4xl lg:text-[2.85rem]">
          Kebun belajar dengan irigasi terukur dan penanda QR.
        </h2>

        {/* Interactive Minimal Tabs */}
        <div className="mt-8 flex flex-wrap gap-2 border-b border-[#F7F4EE]/15 pb-4">
          {tabs.map((tab, idx) => {
            const Icon = tab.icon;
            const selected = idx === activeTab;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(idx)}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium transition-colors ${
                  selected
                    ? "bg-[#F7F4EE] text-forest-deep"
                    : "border border-[#F7F4EE]/20 text-[#F7F4EE]/80 hover:border-earth-soft hover:text-earth-soft"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Active Tab Details */}
        <div key={active.id} className="mt-6 min-h-[170px] border-l border-earth-soft/30 pl-5 sm:pl-6">
          <span className="font-mono text-xs tracking-wider text-earth-soft drop-shadow-sm">
            {active.code}
          </span>
          <h3 className="mt-1.5 font-display text-2xl font-medium text-[#F7F4EE] drop-shadow-sm">
            {active.title}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-[#F7F4EE]/92 sm:text-base">
            {active.desc}
          </p>
          <Link
            href={active.href}
            className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-earth-soft hover:underline underline-offset-4"
          >
            <span>Buka detail {active.label}</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Plant Quick Chips */}
        <div className="mt-6 flex flex-wrap gap-2 border-t border-[#F7F4EE]/12 pt-5">
          {tanamanList.map((plant) => (
            <Link
              key={plant.id}
              href={`/potensi/taman-edukatif/${plant.slug}`}
              className="inline-flex items-center gap-1.5 text-xs text-[#F7F4EE]/75 hover:text-earth-soft transition-colors"
            >
              <span className="font-mono text-[10px] text-earth-soft">{plant.id}</span>
              <span>{plant.nama}</span>
              <span className="text-[#F7F4EE]/30">·</span>
            </Link>
          ))}
        </div>

        <div className="mt-8">
          <MagneticButton href="/potensi/taman-edukatif" variant="light">
            <span>Jelajahi Taman</span>
            <ArrowRight className="h-4 w-4" />
          </MagneticButton>
        </div>
      </div>

      {/* Right Asymmetric Dual Visuals */}
      <div className="lg:col-span-7">
        <div className="grid grid-cols-12 gap-4 sm:gap-5 items-end">
          <div className="col-span-8">
            <RevealMedia parallax className="aspect-[4/4.5] rounded-[28px]">
              <Image
                src="/images/taman-edukatif.jpg"
                alt="Kawasan Taman Edukatif Dusun Princi"
                width={960}
                height={1080}
                sizes="(max-width: 1023px) 67vw, 40vw"
                className="h-full w-full object-cover"
              />
            </RevealMedia>
          </div>
          <div className="col-span-4 space-y-4">
            <div className="relative aspect-[3/3.6] overflow-hidden rounded-[22px] border border-[#F7F4EE]/15 bg-[#0E1E14]">
              <Image
                key={active.image}
                src={active.image}
                alt={active.title}
                fill
                sizes="(max-width: 640px) 33vw, (max-width: 1024px) 18vw, 12vw"
                className="object-cover transition-opacity duration-300"
              />
            </div>
            <p className="font-mono text-[11px] leading-relaxed text-[#F7F4EE]/70">
              {active.code} — Arahkan kamera smartphone ke tag QR di taman untuk membuka halaman
              objek.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
