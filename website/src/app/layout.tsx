import type { Metadata } from "next";
import localFont from "next/font/local";
import "reanimated-icons/styles.css";
import "./globals.css";
import { ColorProvider } from "@/components/ColorContext";
import { TopNav } from "@/components/TopNav";

const figtree = localFont({
  src: "./fonts/Figtree-VariableFont_wght.ttf",
  weight: "300 900",
  variable: "--font-figtree",
});

export const metadata: Metadata = {
  title: "reanimated-icons — High-End Animated SVG Icons",
  description:
    "Handcrafted outline, linear, and solid SVG icon pairs with fluid water-fill and part-level micro-animations.",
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
          <main className="mx-auto max-w-7xl px-4 pb-16 pt-4 sm:px-6">
            {children}
          </main>
        </ColorProvider>
      </body>
    </html>
  );
}
