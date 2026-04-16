import type { Metadata, Viewport } from "next";
import { Open_Sans, Playfair_Display } from "next/font/google";
import { siteConfig } from "@/data/site";
import { getSiteUrl } from "@/lib/utils";
import "./globals.css";

const openSans = Open_Sans({
  variable: "--font-open-sans",
  subsets: ["latin"],
});

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "600", "700", "900"],
});

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: `${siteConfig.name} | Veteran-Owned Lawn Care in Forney, Texas`,
    template: `%s | ${siteConfig.name}`,
  },
  description:
    "Warrior Landscaping provides dependable lawn mowing, seasonal cleanup, and mulch and flower bed service for Forney-area properties within 15 miles.",
  applicationName: siteConfig.name,
  keywords: [
    "Warrior Landscaping",
    "Forney lawn care",
    "Forney landscaping",
    "veteran-owned lawn care",
    "mulch installation Forney",
    "seasonal cleanup Forney",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: `${siteConfig.name} | Veteran-Owned Lawn Care in Forney, Texas`,
    description:
      "Reliable lawn mowing, seasonal cleanup, and mulch installation for homes around Forney, Texas.",
    siteName: siteConfig.name,
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} | Veteran-Owned Lawn Care in Forney, Texas`,
    description:
      "Premium, dependable lawn care for Forney and surrounding communities within 15 miles.",
  },
};

export const viewport: Viewport = {
  themeColor: "#111712",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${openSans.variable} ${playfairDisplay.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-background font-sans text-foreground">
        {children}
      </body>
    </html>
  );
}
