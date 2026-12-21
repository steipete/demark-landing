import type { ReactNode } from "react";
import type { Metadata, Viewport } from "next";
import { Mona_Sans } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";

const fontSans = Mona_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
});

const siteUrl = "https://demark.md";
const siteTitle = "Demark: Swift HTML to Markdown Converter | Fast & Accurate";
const siteDescription =
  "Convert HTML to Markdown in Swift with Demark. Use Turndown.js in a WKWebView for rendered pages or html-to-md in JavaScriptCore for simpler HTML.";
const ogImage = `${siteUrl}/images/banner-1.png`;

export const metadata: Metadata = {
  title: siteTitle,
  description: siteDescription,
  keywords: [
    "Demark",
    "Swift",
    "HTML to Markdown",
    "Markdown Converter",
    "iOS",
    "macOS",
    "watchOS",
    "tvOS",
    "visionOS",
    "Turndown.js",
    "html-to-md",
    "Peter Steinberger",
  ],
  authors: [{ name: "Peter Steinberger", url: "https://steipete.me" }],
  creator: "Peter Steinberger",
  publisher: "Peter Steinberger",
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    url: siteUrl,
    siteName: "Demark",
    images: [
      {
        url: ogImage,
        width: 1536,
        height: 1024,
        alt: "Demark: HTML in -> Markdown out",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: [ogImage],
    creator: "@steipete",
  },
  icons: {
    icon: [
      { url: "/icons/favicon-16x16.png", type: "image/png", sizes: "16x16" },
      { url: "/icons/favicon-32x32.png", type: "image/png", sizes: "32x32" },
    ],
    apple: { url: "/icons/apple-touch-icon.png", type: "image/png", sizes: "180x180" },
  },
  manifest: "/site.webmanifest",
};

export const viewport: Viewport = {
  themeColor: "#0A192F",
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className={`min-h-screen font-sans antialiased bg-demark-bg ${fontSans.variable}`}>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
