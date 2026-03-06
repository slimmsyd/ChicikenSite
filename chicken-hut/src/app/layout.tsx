import type { Metadata } from "next";
import { Playfair_Display, Libre_Baskerville, Source_Sans_3, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

const libre = Libre_Baskerville({
  weight: ["400", "700"],
  variable: "--font-libre",
  subsets: ["latin"],
});

const sourceSans = Source_Sans_3({
  variable: "--font-source-sans",
  subsets: ["latin"],
});

const ibmPlex = IBM_Plex_Mono({
  weight: ["400", "500", "600"],
  variable: "--font-ibm-plex",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "The Chicken Hut | Durham, NC",
  description: "Proud to Serve and Support Our Community Since 1957. A Durham institution.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${playfair.variable} ${libre.variable} ${sourceSans.variable} ${ibmPlex.variable} antialiased bg-hut-bone text-hut-charcoal font-sans relative`}
      >
        {/* Global noise overlay + sepia tint */}
        <div className="pointer-events-none fixed inset-0 z-[100] h-full w-full">
          <svg
            className="h-full w-full opacity-[0.06]"
            xmlns="http://www.w3.org/2000/svg"
          >
            <filter id="noiseFilter">
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.8"
                numOctaves="3"
                stitchTiles="stitch"
              />
            </filter>
            <rect width="100%" height="100%" filter="url(#noiseFilter)" />
          </svg>
          <div className="absolute inset-0 bg-hut-gold opacity-[0.04]" />
        </div>
        
        {children}
      </body>
    </html>
  );
}
