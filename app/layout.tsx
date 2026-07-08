import type { Metadata, Viewport } from "next";
import { Archivo, Bricolage_Grotesque } from "next/font/google";
import { SmoothScroll } from "@/lib/SmoothScroll";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  axes: ["opsz", "wdth"],
  display: "swap",
  variable: "--font-bricolage",
});

const archivo = Archivo({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-archivo",
});

export const metadata: Metadata = {
  title: "Zerolab® — Software, hung like paintings",
  description:
    "A digital design studio in the shape of a gallery. Ten selected works in branding, web, motion and spatial design — hung in one long room.",
  openGraph: {
    title: "Zerolab® — Software, hung like paintings",
    description:
      "Ten selected works in branding, web, motion and spatial design — hung in one long room.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#ede9e0",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${bricolage.variable} ${archivo.variable}`}>
      <body>
        {/* Without JS the preloader must never trap the page */}
        <noscript>
          <style>{`#preloader{display:none}`}</style>
        </noscript>
        <a href="#room" className="skip-link">
          Skip to the work
        </a>
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
