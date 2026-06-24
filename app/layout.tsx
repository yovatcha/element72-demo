import type { Metadata } from "next";
import "./globals.css";
import { clashDisplay, jakarta } from "./fonts";
import { Grain } from "@/components/grain";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { CartDrawer } from "@/components/cart-drawer";
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";
import { getProducts } from "@/lib/commerce";
import type { SearchItem } from "@/lib/commerce";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

export const SITE_URL = "https://element72.example";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Element72 — Urban Outdoor & Lifestyle Gear",
    template: "%s · Element72",
  },
  description:
    "Thailand's home for urban outdoor and lifestyle gear. KEEN, YETI, Gramicci, Topo Designs, Snow Peak, NEMO and twenty of the world's best brands — one curated store.",
  openGraph: {
    type: "website",
    siteName: "Element72",
    locale: "en_TH",
    title: "Element72 — Urban Outdoor & Lifestyle Gear",
    description:
      "Twenty of the world's best outdoor and lifestyle brands, curated for the way you actually live.",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const products = await getProducts();
  const searchIndex: SearchItem[] = products.map(
    ({ slug, name, brand, cat, price, oldPrice, img }) => ({
      slug,
      name,
      brand,
      cat,
      price,
      oldPrice,
      img,
    }),
  );

  return (
    <html lang="en" className={cn(clashDisplay.variable, jakarta.variable, "font-sans", geist.variable)}>
      <body className="flex min-h-screen flex-col">
        <Grain />
        <Nav searchIndex={searchIndex} />
        <main className="flex-1">{children}</main>
        <Footer />
        <CartDrawer />
      </body>
    </html>
  );
}
