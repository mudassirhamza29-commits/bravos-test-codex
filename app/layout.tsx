import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://bravosmedia.example.com"),
  title: {
    default: "Bravos Media | Advertisement and Marketing Agency",
    template: "%s | Bravos Media"
  },
  description:
    "Bravos Media is a high-end advertising and marketing agency building brand systems, paid media engines, campaigns, content, and conversion-focused digital experiences.",
  keywords: [
    "advertising agency",
    "marketing agency",
    "brand strategy",
    "paid media",
    "creative campaigns",
    "Bravos Media"
  ],
  openGraph: {
    title: "Bravos Media",
    description: "Warm, modern advertising and marketing for brands ready to be remembered.",
    url: "https://bravosmedia.example.com",
    siteName: "Bravos Media",
    images: [
      {
        url: "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1200&q=80",
        width: 1200,
        height: 800,
        alt: "Creative marketing team working around a bright studio table"
      }
    ],
    locale: "en_US",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Bravos Media",
    description: "Advertising, brand, content, and growth systems for ambitious teams."
  }
};

const navItems = [
  ["Home", "/"],
  ["About", "/about"],
  ["Services", "/services"],
  ["Work", "/work"],
  ["Contact", "/contact"]
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://images.unsplash.com" />
        <link rel="dns-prefetch" href="https://images.unsplash.com" />
      </head>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <header className="site-header">
          <div className="shell nav" aria-label="Primary navigation">
            <Link className="brand" href="/" aria-label="Bravos Media home">
              <span className="brand-mark">B</span>
              <span>Bravos Media</span>
            </Link>
            <nav className="nav-links">
              {navItems.map(([label, href]) => (
                <Link key={href} href={href}>
                  {label}
                </Link>
              ))}
            </nav>
            <Link className="btn warm" href="/contact">
              Start <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </header>
        <main id="main">{children}</main>
        <footer className="footer">
          <div className="shell footer-grid">
            <div>
              <Link className="brand" href="/">
                <span className="brand-mark">B</span>
                <span>Bravos Media</span>
              </Link>
              <p>Advertising and marketing built with taste, math, and momentum.</p>
            </div>
            <nav aria-label="Footer pages">
              {navItems.map(([label, href]) => (
                <Link key={href} href={href}>
                  {label}
                </Link>
              ))}
            </nav>
            <div>
              <p>hello@bravosmedia.com</p>
              <p>Los Angeles, Dubai, remote worldwide</p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
