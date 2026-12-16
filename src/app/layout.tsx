// @ts-expect-error CSS imports are handled by Next.js at build time.
import "./globals.css";

import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Geist, Instrument_Serif } from "next/font/google";

import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { CursorGlow } from "@/components/ui/cursor-glow";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://kscode.dev";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Kauã Souza — Desenvolvedor Full Stack | KS.CODE",
    template: "%s | KS.CODE",
  },
  description:
    "Desenvolvo sistemas e aplicações web sob medida para empresas que buscam automatizar processos, melhorar suas operações e crescer com tecnologia.",
  alternates: {
    canonical: "/",
  },
  authors: [{ name: "Kauã Souza" }],
  creator: "Kauã Souza",
  keywords: [
    "KS.CODE",
    "Kauã Souza",
    "Portfólio",
    "Desenvolvedor Frontend",
    "Desenvolvedor Backend",
    "Desenvolvedor Full Stack",
    "Desenvolvedor Web",
    "Full Stack Developer",
  ],
  icons: {
    icon: [
      {
        url: "/favicon_io/favicon-16x16.png",
        sizes: "16x16",
        type: "image/png",
      },
      {
        url: "/favicon_io/favicon-32x32.png",
        sizes: "32x32",
        type: "image/png",
      },
      { url: "/favicon_io/favicon.ico", sizes: "any" },
    ],
    apple: [
      {
        url: "/favicon_io/apple-touch-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  },
  manifest: "/favicon_io/site.webmanifest",
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/",
    title: "Kauã Souza | Desenvolvedor Full Stack",
    description:
      "Desenvolvo sistemas e aplicações web sob medida para empresas que buscam automatizar processos, melhorar suas operações e crescer com tecnologia.",
    siteName: "Kauã Souza — Desenvolvedor Full Stack | KS.CODE",
    images: [
      {
        url: "/images/profile/preview.png",
        width: 1200,
        height: 630,
        alt: "Kauã Souza — Desenvolvedor Full Stack",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kauã Souza | Desenvolvedor Full Stack",
    description:
      "Desenvolvo sistemas e aplicações web sob medida para empresas que buscam automatizar processos, melhorar suas operações e crescer com tecnologia.",
    images: ["/images/profile/preview.png"],
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="pt-BR"
      suppressHydrationWarning
      className={`${geist.variable} ${instrumentSerif.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-bg-primary text-text-primary">
        <ThemeProvider>
          <CursorGlow />
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
