import type { Metadata } from "next";
import "./globals.css";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Victory Capture — Dramatic Sports, Seniors, Family Photography",
  description: "Bold, cinematic photography across Arizona and beyond. Book dramatic sports, seniors, family, and maternity sessions.",
  keywords: ["sports photographer","dramatic sports portraits","senior pictures","family photography","Arizona photographer"],
  openGraph: {
    title: "Victory Capture — Photography",
    description: "Dramatic sports portraits, seniors, and family photography in Arizona and beyond.",
    url: "https://victory-capture.example",
    siteName: "Victory Capture",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Victory Capture" }],
    locale: "en_US",
    type: "website",
  },
  metadataBase: new URL("https://victory-capture.example"),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className}`}>
        {children}
      </body>
    </html>
  );
}
