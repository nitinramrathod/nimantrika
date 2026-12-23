import type { Metadata } from "next";
import { getAppUrl } from "@/lib/utils";
import {
  Cormorant_Garamond,
  Cinzel,
  Plus_Jakarta_Sans,
  Noto_Sans_Devanagari,
} from "next/font/google";
import "./globals.css";
import { AppProviders } from "@/components/providers/AppProviders";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
});

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-cinzel",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
});

const devanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-devanagari",
});

export const metadata: Metadata = {
  metadataBase: new URL(getAppUrl()),
  title: {
    default: "Nimantrika — Royal Indian Digital Invitation Maker",
    template: "%s | Nimantrika",
  },
  description:
    "Create richly animated Indian digital invitations for Weddings, Engagements, Haldi, Mehendi, Housewarmings & Celebrations with instant shareable links and QR codes.",
  keywords: [
    "Indian digital wedding invitation",
    "online marriage card maker",
    "animated wedding invite link",
    "QR code wedding invitation",
    "Nimantrika",
  ],
  openGraph: {
    type: "website",
    siteName: "Nimantrika",
    title: "Nimantrika — Royal Indian Digital Invitation Maker",
    description:
      "Create richly animated Indian digital invitations with instant shareable links, live countdowns, Google Maps, and QR codes.",
    images: [
      {
        url: "/images/wedding/couple-royal-1.jpg",
        width: 1200,
        height: 630,
        alt: "Nimantrika Digital Invitation Studio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nimantrika — Royal Indian Digital Invitation Maker",
    description:
      "Create richly animated Indian digital invitations with instant shareable links and QR codes.",
    images: ["/images/wedding/couple-royal-1.jpg"],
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
      suppressHydrationWarning
      className={`${cormorant.variable} ${cinzel.variable} ${jakarta.variable} ${devanagari.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
