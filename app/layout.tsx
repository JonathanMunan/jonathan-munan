import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { FubTracker } from "@/components/fub-tracker";
import { GaTracker } from "@/components/ga-tracker";
import { MetaPixel } from "@/components/meta-pixel";
import { Header } from "@/components/layout/header";
import { siteConfig } from "@/config/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    url: siteConfig.url,
    title: siteConfig.title,
    description: siteConfig.description,
    images: [{ url: "/og.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <footer className="bg-black px-4 py-6 text-center text-xs leading-5 text-zinc-500">
          Jonathan Munan · Realtor · CIR Realty · Calgary, Alberta
        </footer>
      </body>
      <FubTracker />
      <GaTracker />
      <MetaPixel />
    </html>
  );
}
