import type { getShopifyProductByHandle } from "@/lib/shopify";

type Props = {
  item: Awaited<ReturnType<typeof getShopifyProductByHandle>>;
  path: string;
  name: string;
  description: string;
  image: string;
};

export default function ProductData({item,path,name,description,image}: Props) {
  const price = Number(item?.price);
  if (process.env.VERCEL_ENV === "preview" || item?.status !== "active" ||
      !item.variantId || item.inventoryQuantity == null ||
      !Number.isFinite(price) || price <= 0) return null;
  const origin = "https://www.lescahiersdeariam.fr";
  const url = origin + path;
  const data = {
    "@context": "https://schema.org",
    "@type": "Product",
    name, description, url,
    image: origin + image,
    brand: { "@type": "Brand", name: "Les cahiers d’Ariam" },
    offers: {
      "@type": "Offer", url, priceCurrency: "EUR", price: price.toFixed(2),
      // Standard delivery for this offer. The cart threshold applies to the whole order.
      shippingDetails: {
        "@type": "OfferShippingDetails",
        shippingDestination: { "@type": "DefinedRegion", addressCountry: "FR" },
        shippingRate: { "@type": "MonetaryAmount", value: price >= 49 ? 0 : 4.9, currency: "EUR" },
        deliveryTime: {
          "@type": "ShippingDeliveryTime",
          handlingTime: { "@type": "QuantitativeValue", minValue: 2, maxValue: 5, unitCode: "DAY" },
          transitTime: { "@type": "QuantitativeValue", minValue: 2, maxValue: 7, unitCode: "DAY" }
        }
      },
      availability: item.inventoryQuantity > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock"
    }
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(data).replace(/</g,"\\u003c")}} />;
}
