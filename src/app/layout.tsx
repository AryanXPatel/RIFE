import type { Metadata } from "next";
import { Playfair_Display, DM_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { WhatsAppButton } from "@/components/ui/whatsapp-button";

const playfair = Playfair_Display({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const dmSans = DM_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "RIFE India | Orchestrating Movement Since 2001",
  description:
    "Premium mounting solutions, ergonomic furniture, and AI-powered infrastructure for healthcare, corporate, and hospitality. Trusted by India's leading institutions.",
  keywords: [
    "RIFE India",
    "mounting solutions",
    "ergonomic furniture",
    "healthcare carts",
    "AI avatars",
    "hospital equipment",
    "corporate furniture",
    "workspace solutions",
  ],
  openGraph: {
    title: "RIFE India | Orchestrating Movement",
    description:
      "Precision infrastructure for healthcare, enterprise, and beyond. Since 2001.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${playfair.variable} ${dmSans.variable} ${jetbrainsMono.variable} antialiased`}
      >
        {children}
        <WhatsAppButton />
      </body>
    </html>
  );
}
