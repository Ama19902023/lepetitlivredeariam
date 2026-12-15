import type { Metadata } from "next";
import Link from "next/link";
import { AddToCartButton } from "@/app/components/AddToCartButton";
import {
  formatPrice,
  getShopifyProductByHandle,
} from "@/lib/shopify";

export const metadata: Metadata = {
  title: "Mon premier imagier dès 12 mois",
  description:
    "Découvrez Mon premier imagier des Cahiers de Ariam, un support éducatif dès 12 mois pour développer le vocabulaire et reconnaître les objets du quotidien.",
  alternates: {
    canonical: "/produits/mon-premier-imagier",
  },
};

export default async function PremierImagierPage() {
  const shopifyProduct =
    await getShopifyProductByHandle("mon-premier-imagier");

  const price = formatPrice(
    shopifyProduct?.price ?? null
  );

  const numericPrice = Number(
    shopifyProduct?.price ?? 0
  );

  const stock =
    shopifyProduct?.inventoryQuantity ?? 0;

  return (
    <main className="ariamDetail">
      <section
        style={{
          padding: "30px 0",
          borderBottom: "1px solid #eee7df",
          background: "#fff",
        }}
      >
        <div
          style={{
            width: "min(1320px, calc(100% - 40px))",
            margin: "0 auto",
          }}
        >
          <Link
            href="/"
            style={{
              fontSize: "14px",
              color: "#756359",
              textDecoration: "none",
            }}
          >
            ← Retour à l’accueil
          </Link>
        </div>
      </section>

      <section
        style={{
          padding: "70px 0 90px",
          background: "#fff",
        }}
      >
        <div className="ariamDetailGrid"
          style={{
            width: "min(1320px, calc(100% - 40px))",
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "1.05fr 0.95fr",
            gap: "70px",
            alignItems: "center",
          }}
        >
          <div>
            <img
              src="/products/premier-imagier-12-mois.png"
              alt="Mon premier imagier dès 12 mois"
              style={{
                width: "100%",
                display: "block",
                objectFit: "cover",
              }}
            />
          </div>

          <div>
            <span
              style={{
                display: "block",
                marginBottom: "14px",
                color: "#bd7c67",
                fontSize: "12px",
                fontWeight: 700,
                letterSpacing: "0.16em",
                textTransform: "uppercase",
              }}
            >
              Dès 12 mois
            </span>

            <h1
              style={{
                margin: 0,
                fontFamily: "Georgia, serif",
                fontSize: "clamp(42px, 5vw, 68px)",
                lineHeight: 1.05,
                fontWeight: 400,
                color: "#403228",
              }}
            >
              Mon premier imagier
            </h1>

            <p
              style={{
                marginTop: "24px",
                color: "#756359",
                fontSize: "18px",
                lineHeight: 1.8,
              }}
            >
              Un imagier pensé pour accompagner les premières
              découvertes, enrichir le vocabulaire et apprendre
              à reconnaître les objets du quotidien.
            </p>

            <div
              style={{
                marginTop: "30px",
                display: "grid",
                gap: "12px",
                color: "#5f4f44",
                fontSize: "15px",
              }}
            >
              <div>✓ Développe le vocabulaire</div>
              <div>✓ Favorise la reconnaissance visuelle</div>
              <div>✓ Encourage l’échange avec l’adulte</div>
              <div>✓ Adapté aux tout-petits</div>
            </div>

            <div style={{ marginTop: "30px" }}>
              <div
                style={{
                  fontFamily: "Georgia, serif",
                  fontSize: "34px",
                  color: "#403228",
                  marginBottom: "10px",
                }}
              >
                {price || "Prix indisponible"}
              </div>

              <div
                style={{
                  fontSize: "14px",
                  fontWeight: 600,
                  color:
                    stock > 0
                      ? "#4f7358"
                      : "#b64c4c",
                }}
              >
                {stock > 0
                  ? `En stock — ${stock} disponible${
                      stock > 1 ? "s" : ""
                    }`
                  : "Rupture de stock"}
              </div>
            </div>

            <AddToCartButton
              variantId={
                shopifyProduct?.variantId ?? null
              }
              handle="mon-premier-imagier"
              title="Mon premier imagier"
              price={numericPrice}
              image="/products/premier-imagier-12-mois.png"
              stock={stock}
            />
          </div>
        </div>
      </section>

      <section
        style={{
          padding: "80px 0",
          borderTop: "1px solid #eee7df",
          background: "#fff",
        }}
      >
        <div className="ariamDetailGrid"
          style={{
            width: "min(1100px, calc(100% - 40px))",
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "60px",
            alignItems: "center",
          }}
        >
          <div>
            <span
              style={{
                display: "block",
                marginBottom: "12px",
                color: "#bd7c67",
                fontSize: "11px",
                fontWeight: 700,
                letterSpacing: "0.16em",
                textTransform: "uppercase",
              }}
            >
              Découvrir et apprendre
            </span>

            <h2
              style={{
                margin: 0,
                fontFamily: "Georgia, serif",
                fontSize: "clamp(36px, 4vw, 52px)",
                fontWeight: 400,
                color: "#403228",
              }}
            >
              Les premières images du quotidien
            </h2>

            <p
              style={{
                marginTop: "22px",
                color: "#756359",
                fontSize: "17px",
                lineHeight: 1.9,
              }}
            >
              L’imagier permet à l’enfant d’observer, reconnaître
              et nommer progressivement les éléments qui
              l’entourent.
            </p>
          </div>

          <img
            src="/products/premier-imagier-interieur.png"
            alt="Intérieur de Mon premier imagier"
            style={{
              width: "100%",
              display: "block",
            }}
          />
        </div>
      </section>
    </main>
  );
}