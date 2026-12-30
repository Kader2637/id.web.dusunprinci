import type { Metadata } from "next";
import { siteConfig } from "@/data/site";

interface PageMetadataInput {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: "website" | "article";
}

export function createPageMetadata({
  title,
  description,
  path,
  image = "/images/hero-dusun.jpg",
  type = "website",
}: PageMetadataInput): Metadata {
  const shareImage = image.endsWith(".svg") ? "/images/hero-dusun.jpg" : image;

  return {
    title,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      type,
      locale: "id_ID",
      url: path,
      siteName: siteConfig.namaDusun,
      title,
      description,
      images: [{ url: shareImage, alt: `${title} — ${siteConfig.namaDusun}` }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [shareImage],
    },
  };
}
