import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/animations/SmoothScrollProvider";
import { PageTransitionWrapper } from "@/components/animations/PageTransitionWrapper";
import { CustomCursor } from "@/components/animations/CustomCursor";
import { Navbar } from "@/components/navbar/Navbar";
import { Footer } from "@/components/footer/Footer";
import { siteConfig } from "@/data/site";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${siteConfig.namaDusun} — Profil Wilayah & Taman Edukatif QR`,
    template: `%s | ${siteConfig.namaDusun}`,
  },
  description: siteConfig.deskripsiSingkat,
  keywords: [
    "Dusun Princi",
    "Profil Dusun",
    "Taman Edukatif",
    "Smart Irrigation",
    "QR Code Tanaman",
    "Potensi Dusun",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${fraunces.variable} ${jakarta.variable} ${jetbrains.variable}`}
    >
      <body className="min-h-screen bg-bg-primary text-text-primary antialiased selection:bg-forest selection:text-[#F7F4EE]">
        <SmoothScrollProvider>
          <CustomCursor />
          <Navbar />
          <PageTransitionWrapper>
            <main>{children}</main>
          </PageTransitionWrapper>
          <Footer />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
