import type { Metadata, Viewport } from "next";
import { Cormorant, Manrope, Montserrat } from "next/font/google";
import { Suspense } from "react";
import { StoreProvider } from "@/lib/store";
import { Header } from "@/components/Header";
import { BagDrawer } from "@/components/BagDrawer";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/Reveal";
import { site } from "@/lib/site";
import "./globals.css";

// UI + display: Manrope — a clean geometric grotesk close to onebyone.ua's TT Norms Pro, with Cyrillic.
const sans = Manrope({ subsets: ["latin", "cyrillic"], weight: ["300", "400", "500", "600", "700"], variable: "--font-sans", display: "swap" });
// Editorial accents: Cormorant italic — the serif of the shop's own «The Winter Edit» boards.
const serif = Cormorant({ subsets: ["latin", "cyrillic"], weight: ["300", "400", "500"], style: ["normal", "italic"], variable: "--font-serif", display: "swap" });
// The BUTIK wordmark: the shop's avatar is set in a heavy geometric sans.
const logo = Montserrat({ subsets: ["latin"], weight: ["700"], variable: "--font-logo", display: "swap" });

const description =
  "BUTIK — жіночий одяг і весь образ в одному магазині: шуби, пальта, дублянки, светри, сумки й аксесуари. Магазини в Луцьку, Рівному та Ковелі, онлайн-замовлення по всій Україні.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "BUTIK — твій ідеальний гардероб", template: "%s — BUTIK" },
  description,
  openGraph: { title: "BUTIK — твій ідеальний гардероб", description, locale: "uk_UA", type: "website" },
  robots: process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true" ? undefined : { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#ffffff", width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="uk" className={`${sans.variable} ${serif.variable} ${logo.variable}`}>
      <body>
        <StoreProvider>
          <a href="#main" className="skip">
            До змісту
          </a>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <BagDrawer />
          <Suspense>
            <Reveal />
          </Suspense>
        </StoreProvider>
      </body>
    </html>
  );
}
