
import type { Metadata } from "next";
import { Inter, Oswald } from "next/font/google";

import "./globals.css";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const oswald = Oswald({
  subsets: ["latin"],
  variable: "--font-oswald",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "NOCTURNE | Metalcore & Djent Recording Studio",
    template: "%s | NOCTURNE",
  },
  description:
      "Professional recording, production, mixing and mastering for metalcore, djent, progressive metal and modern heavy music.",
  openGraph: {
    title: "NOCTURNE — Built For Heavy",
    description:
        "Crushing guitars. Massive drums. Precision-engineered mixes.",
    type: "website",
  },
};

export default function RootLayout({
                                     children,
                                   }: Readonly<{
  children: React.ReactNode;
}>) {
  return (
      <html lang="en-GB">
      <body className={`${inter.variable} ${oswald.variable}`}>
      <Header />
      <main>{children}</main>
      <Footer />
      </body>
      </html>
  );
}
