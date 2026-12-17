import { getShopifyProducts } from "@/lib/shopify";

export const dynamic = "force-dynamic";
export async function GET() {
  try {
    const products = await getShopifyProducts();
    return Response.json(Object.fromEntries(products
      .filter(p => p.status === "active" && p.variantId && Number(p.price) > 0)
      .map(p => [p.variantId, Number(p.price)])), {
        headers: { "Cache-Control": "no-store" }
      });
  } catch {
    return Response.json({}, {status: 503});
  }
}
