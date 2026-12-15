export const metadata = { alternates: { canonical: "/" } };

import HomeCatalog from "./HomeCatalog";
import { formatPrice, getShopifyProducts } from "@/lib/shopify";

export default async function Home() {
  const preview = process.env.VERCEL_ENV === "preview" && !process.env.SHOPIFY_STORE_DOMAIN;
  const prices: Record<string, string> = {};
  try {
    const entries = (await getShopifyProducts()).filter(p => p.status === "active");
    for (const { handle, price } of entries) {
      const slug = handle === "mon-cahier-dactivites-moyenne-section"
        ? "mon-cahier-d-activites-moyenne-section" : handle;
      if (price && Number.isFinite(Number(price))) prices["/produits/" + slug] = formatPrice(price);
    }
  } catch {
    console.error("Prix Shopify indisponibles sur la page d’accueil");
  }
  return <HomeCatalog prices={prices} preview={preview} />;
}
