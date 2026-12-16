import type { Metadata } from "next";
import localFont from "next/font/local";
import "reanimated-icons/styles.css";
import "./globals.css";
import { ColorProvider } from "@/components/ColorContext";
import { TopNav } from "@/components/TopNav";
import { Footer } from "@/components/Footer";

const figtree = localFont({
  src: "./fonts/Figtree-VariableFont_wght.ttf",
  weight: "300 900",
  variable: "--font-figtree",
});

const SITE_URL = "https://reanimated-icons.jibrilm.com";
const SITE_TITLE = "reanimated-icons — Animated SVG Icons";
const SITE_DESCRIPTION =
  "Zero-dependency self-contained animated SVG React icon components and two-state transition pairs with outline-to-solid motion presets, CSS variable theming, and forwardRef controls.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: "%s — reanimated-icons",
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "reanimated-icons",
    "animated icons",
    "svg icons",
    "react icons",
    "micro-animations",
    "icon pairs",
    "motion icons",
    "zero dependencies",
  ],
  authors: [
    {
      name: "DjibrilM",
      url: "https://github.com/DjibrilM/reanimated-icons",
    },
  ],
  creator: "DjibrilM",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "reanimated-icons",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "reanimated-icons — Animated SVG Icons & Two-State Pairs",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={figtree.variable}>
      <body className="min-h-screen bg-[#F8F8F8] text-[#181818] antialiased">
        <ColorProvider>
          <TopNav />
          <main className="mx-auto max-w-7xl px-4 pb-8 pt-4 sm:px-6">
            {children}
          </main>
          <Footer />
        </ColorProvider>
      </body>
    </html>
  );
}
