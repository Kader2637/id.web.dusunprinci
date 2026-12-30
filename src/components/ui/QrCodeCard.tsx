"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy, Download, QrCode } from "lucide-react";
import { siteConfig } from "@/data/site";
import { AbstractBlob } from "@/components/animations/AbstractBlobs";

interface QrCodeCardProps {
  path: string;
  code: string;
  title: string;
  subtitle?: string;
  compact?: boolean;
}

export function QrCodeCard({
  path,
  code,
  title,
  subtitle = "Pindai dengan kamera smartphone untuk membuka halaman objek ini secara langsung.",
  compact = false,
}: QrCodeCardProps) {
  const previewRef = useRef<HTMLDivElement>(null);
  const fullUrl = new URL(path, siteConfig.baseUrl).toString();
  const [qrSrc, setQrSrc] = useState<string>("");
  const [qrError, setQrError] = useState(false);
  const [copied, setCopied] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [downloadError, setDownloadError] = useState(false);

  useEffect(() => {
    let active = true;
    let observer: IntersectionObserver | undefined;

    const loadQr = async () => {
      try {
        const { generateQrDataUrl } = await import("@/lib/qr");
        const dataUrl = await generateQrDataUrl(fullUrl);
        if (active) setQrSrc(dataUrl);
      } catch (error) {
        console.error("Failed to generate QR code preview", error);
        if (active) setQrError(true);
      }
    };

    const preview = previewRef.current;
    if (!preview) return;

    if (typeof IntersectionObserver === "undefined") {
      void loadQr();
    } else {
      observer = new IntersectionObserver(
        (entries) => {
          if (!entries.some((entry) => entry.isIntersecting)) return;
          observer?.disconnect();
          void loadQr();
        },
        { rootMargin: "240px" }
      );
      observer.observe(preview);
    }

    return () => {
      active = false;
      observer?.disconnect();
    };
  }, [fullUrl]);

  const handleDownload = async () => {
    setDownloading(true);
    setDownloadError(false);
    try {
      const { downloadPrintableQrPng } = await import("@/lib/qr");
      await downloadPrintableQrPng({
        url: fullUrl,
        code,
        title,
        filename: `${code.toLowerCase().replace(/\s+/g, "-")}.png`,
      });
    } catch (error) {
      console.error("Failed to download QR code", error);
      setDownloadError(true);
    } finally {
      setDownloading(false);
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(fullUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable in restricted context
    }
  };

  return (
    <div
      className={`relative isolate flex flex-col gap-5 overflow-hidden sm:flex-row sm:items-center ${
        compact ? "py-4 sm:py-5" : "py-6 sm:py-8"
      }`}
    >
      <AbstractBlob
        variant="sage"
        className="absolute -left-10 -top-8 -z-10 h-44 w-44 opacity-55 sm:h-52 sm:w-52"
      />
      <div className="shrink-0">
        <div
          ref={previewRef}
          className="relative flex h-36 w-36 items-center justify-center rounded-2xl border border-forest/15 bg-white p-2.5 shadow-[0_16px_40px_-24px_rgba(20,40,28,0.5)] sm:h-40 sm:w-40"
        >
          {qrSrc ? (
            <img
              src={qrSrc}
              alt={`QR Code ${title} (${code})`}
              className="h-full w-full object-contain"
              width={320}
              height={320}
              decoding="async"
            />
          ) : qrError ? (
            <p role="alert" className="px-3 text-center text-xs text-text-muted">
              QR gagal dimuat
            </p>
          ) : (
            <QrCode className="h-12 w-12 text-forest/30" />
          )}
        </div>
      </div>

      <div className="min-w-0 flex-1">
        <p className="font-mono text-xs font-semibold uppercase tracking-wider text-forest">
          {code}
        </p>
        <h3 className="mt-2 font-display text-xl font-semibold text-text-primary">{title}</h3>
        <p className="mt-1.5 text-sm leading-relaxed text-text-muted">{subtitle}</p>
        <p className="mt-2.5 break-all font-mono text-xs text-text-muted">{fullUrl}</p>

        <div className="mt-4 flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleDownload}
            disabled={downloading || !qrSrc}
            className="inline-flex items-center gap-2 rounded-full bg-forest px-4 py-2 text-xs font-medium text-[#F7F4EE] transition-colors hover:bg-forest-deep disabled:opacity-50"
          >
            <Download className="h-3.5 w-3.5" />
            <span>{downloading ? "Menyiapkan PNG..." : "Download QR PNG"}</span>
          </button>

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 rounded-full border border-text-primary/18 px-3.5 py-2 text-xs font-medium text-text-primary transition-colors hover:border-forest hover:text-forest"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-forest" /> : <Copy className="h-3.5 w-3.5" />}
            <span>{copied ? "Tersalin" : "Salin URL"}</span>
          </button>
        </div>
        {downloadError && (
          <p role="alert" className="mt-2 text-xs text-red-700">
            QR gagal diunduh. Coba lagi.
          </p>
        )}
      </div>
    </div>
  );
}
