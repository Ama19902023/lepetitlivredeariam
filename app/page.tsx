import HomeCatalog from "./HomeCatalog";
import { formatPrice, getShopifyProducts } from "@/lib/shopify";

const previewPrices: Record<string, string> = {
  "mon-busy-book": "24.90",
  "mon-premier-imagier": "7.90",
  "mon-premier-imagier-interactif": "14.90",
  "mon-cahier-d-activites-petite-section": "29.90",
  "pack-affiches-dapprentissage": "7.90",
  "mon-premier-imagier-animaux-vehicules": "14.90",
  "mon-premier-imagier-fruits-legumes": "14.90",
  "mon-cahier-dactivites-moyenne-section": "29.90"
};

export default async function Home() {
  const preview = process.env.VERCEL_ENV === "preview" && !process.env.SHOPIFY_STORE_DOMAIN;
  const prices: Record<string, string> = {};
  try {
    const entries = preview
      ? Object.entries(previewPrices).map(([handle, price]) => ({ handle, price }))
      : (await getShopifyProducts()).filter(p => p.status === "active");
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
