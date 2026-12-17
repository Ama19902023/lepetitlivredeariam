export const metadata = { alternates: { canonical: "/" } };

import HomeCatalog from "./HomeCatalog";
import { formatPrice, getShopifyProducts } from "@/lib/shopify";

export default async function Home() {
  const preview = process.env.VERCEL_ENV === "preview" && !process.env.SHOPIFY_STORE_DOMAIN;
  const prices: Record<string, string> = {};
  const catalog: Record<string,{variantId:number;price:number;maxQuantity:number}> = {};
  try {
    const entries = (await getShopifyProducts()).filter(p => p.status === "active");
    for (const { handle, price, variantId, inventoryQuantity } of entries) {
      if (variantId && inventoryQuantity && inventoryQuantity>0 && Number(price)>0)
        catalog[handle]={variantId,price:Number(price),maxQuantity:inventoryQuantity};
      const slug = handle === "mon-cahier-dactivites-moyenne-section"
        ? "mon-cahier-d-activites-moyenne-section" : handle;
      if (price && Number.isFinite(Number(price))) prices["/produits/" + slug] = formatPrice(price);
    }
  } catch {
    console.error("Prix Shopify indisponibles sur la page d’accueil");
  }
  return <HomeCatalog catalog={catalog} prices={prices} preview={preview} />;
}
