import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import "./portfolio.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { assetUrl, brandIconUrl } from "@/lib/assets";
import { site } from "@/config/site";

const spaceGrotesk = localFont({
  src: "./fonts/space-grotesk-latin.woff2",
  variable: "--font-display",
  weight: "300 700",
  display: "swap"
});

const jetbrainsMono = localFont({
  src: "./fonts/jetbrains-mono-latin.woff2",
  variable: "--font-mono",
  weight: "400 600",
  display: "swap"
});

const instrumentSerif = localFont({
  src: "./fonts/instrument-serif-italic.woff2",
  variable: "--font-editorial",
  weight: "400",
  style: "italic",
  display: "swap"
});

export const metadata: Metadata = {
  title: {
    default: "Ralph Studio｜AI Workflow Builder & Visual Creator",
    template: "%s｜Ralph Studio"
  },
  description: site.description,
  icons: { icon: { url: brandIconUrl, sizes: "any", type: "image/svg+xml" } },
  manifest: assetUrl("/manifest.webmanifest"),
  robots: { index: true, follow: true },
  openGraph: {
    title: "Ralph Studio｜AI Workflow Builder & Visual Creator",
    description: site.description,
    type: "website"
  }
};

export const viewport: Viewport = { themeColor: "#080C0E", colorScheme: "dark" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN" className={`${spaceGrotesk.variable} ${jetbrainsMono.variable} ${instrumentSerif.variable}`}>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
