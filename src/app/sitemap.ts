import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/site";
import { potensiList } from "@/data/potensi";
import { tanamanList } from "@/data/tanaman";
import { beritaList } from "@/data/berita";
import { kegiatanList } from "@/data/kegiatan";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.baseUrl;

  const staticRoutes = [
    "",
    "/profil-dusun",
    "/potensi",
    "/potensi/taman-edukatif",
    "/potensi/taman-edukatif/smart-irrigation",
    "/potensi/taman-edukatif/perangkat-iot",
    "/potensi/taman-edukatif/papan-informasi",
    "/berita",
    "/kegiatan",
    "/galeri",
    "/kontak",
  ];

  const potensiRoutes = potensiList
    .filter((p) => !p.isTamanEdukatif)
    .map((p) => `/potensi/${p.slug}`);
  const tanamanRoutes = tanamanList.map((t) => `/potensi/taman-edukatif/${t.slug}`);
  const beritaRoutes = beritaList.map((b) => `/berita/${b.slug}`);
  const kegiatanRoutes = kegiatanList.map((k) => `/kegiatan/${k.slug}`);

  return [...staticRoutes, ...potensiRoutes, ...tanamanRoutes, ...beritaRoutes, ...kegiatanRoutes].map(
    (route) => ({
      url: `${base}${route}`,
      lastModified: new Date(),
    })
  );
}
