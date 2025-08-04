import type { Metadata } from "next";
import "./globals.css";
import { Geist, Geist_Mono } from "next/font/google";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "USPS Shipping Label Generator",
  description: "Generate USPS shipping labels easily. Modern, mobile-friendly, and secure. Built for the assessment challenge.",
  openGraph: {
    title: "USPS Shipping Label Generator",
    description: "Generate USPS shipping labels easily. Modern, mobile-friendly, and secure.",
    images: [
      {
        url: "https://usps-shipping-label.vercel.app/api/og?title=USPS%20Shipping%20Label%20Generator",
        width: 1200,
        height: 630,
        alt: "USPS Shipping Label Generator",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "USPS Shipping Label Generator",
    description: "Generate USPS shipping labels easily. Modern, mobile-friendly, and secure.",
    images: [
      "https://usps-shipping-label.vercel.app/api/og?title=USPS%20Shipping%20Label%20Generator"
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        {children}
      </body>
    </html>
  );
}
