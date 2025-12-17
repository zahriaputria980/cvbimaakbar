import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://bimaakbar.co.id'),
  title: "CV BIMA AKBAR - Perdagangan Besar Daging Sapi Berkualitas",
  description: "CV BIMA AKBAR adalah supplier terpercaya daging sapi berkualitas tinggi di Kota Bima, NTB. Menyediakan daging sapi segar, daging olahan, dan layanan pengiriman untuk kebutuhan bisnis Anda.",
  keywords: ["CV BIMA AKBAR", "daging sapi", "supplier daging", "perdagangan daging", "Bima", "NTB", "daging sapi berkualitas", "halal", "fresh meat"],
  authors: [{ name: "CV BIMA AKBAR" }],
  icons: {
    icon: "/bima-akbar-logo.png",
  },
  openGraph: {
    title: "CV BIMA AKBAR - Supplier Daging Sapi Terpercaya",
    description: "Supplier terpercaya daging sapi berkualitas tinggi dengan sertifikat halal dan pengiriman 24/7",
    url: "https://bimaakbar.co.id",
    siteName: "CV BIMA AKBAR",
    type: "website",
    images: [
      {
        url: "/bima-akbar-logo.png",
        width: 1024,
        height: 1024,
        alt: "CV BIMA AKBAR Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "CV BIMA AKBAR - Supplier Daging Sapi",
    description: "Supplier terpercaya daging sapi berkualitas tinggi di Bima, NTB",
    images: ["/bima-akbar-logo.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="facebook-domain-verification" content="awin7wlaqxkzs20spos7eu758z5aov" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
