import type { Metadata } from "next";
import { Instrument_Serif, Manrope, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Grain } from "@/components/grain";
import { RevealObserver } from "@/components/reveal-observer";
import { getServerLang } from "@/lib/i18n-server";

const serif = Instrument_Serif({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  display: "swap",
});

const sans = Manrope({
  variable: "--font-sans",
  subsets: ["latin", "cyrillic"],
  display: "swap",
});

const mono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin", "cyrillic"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://amir-portfolio.vercel.app"),
  title: {
    default: "Amir Mauaia — Biometric Atelier",
    template: "%s · Amir Mauaia",
  },
  description:
    "Designer-developer from Astana. Building consumer AI products and editorial websites at the intersection of face, code and craft.",
  openGraph: {
    title: "Amir Mauaia — Biometric Atelier",
    description:
      "Designer-developer from Astana. Consumer AI products & editorial websites.",
    type: "website",
    locale: "en_US",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const lang = await getServerLang();
  return (
    <html
      lang={lang}
      className={`${serif.variable} ${sans.variable} ${mono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-ink text-bone selection:bg-sodium selection:text-ink">
        <Grain />
        <RevealObserver />
        {children}
      </body>
    </html>
  );
}
