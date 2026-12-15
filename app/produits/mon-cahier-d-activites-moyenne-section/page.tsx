import { AddToCartButton } from "@/app/components/AddToCartButton";
import { formatPrice, getShopifyProductByHandle } from "@/lib/shopify";

const HANDLE = "mon-cahier-dactivites-moyenne-section";

export const metadata = {
  title:
    "Mon cahier d'activités Moyenne Section 4-5 ans",
  description:
    "Découvrez Mon cahier d'activités Moyenne Section pour les enfants de 4 à 5 ans : graphisme, lettres, chiffres, logique, émotions et découverte du monde.",
};

export default async function MoyenneSectionPage() {
  const product = await getShopifyProductByHandle(HANDLE);

  const price = product?.price
    ? Number(product.price)
    : 29.9;

  const variantId = product?.variantId
    ? Number(product.variantId)
    : null;

  const stock = product?.inventoryQuantity ?? 0;

  return (
    <main className="ariamDetail"
      style={{
        minHeight: "100vh",
        background: "#fff",
        color: "#403228",
      }}
    >
      <div
        style={{
          width: "min(1400px, calc(100% - 48px))",
          margin: "0 auto",
          padding: "55px 0 90px",
        }}
      >
        <a
          href="/"
          style={{
            display: "inline-block",
            marginBottom: "35px",
            color: "#403228",
            textDecoration: "none",
            fontSize: "14px",
          }}
        >
          ← Retour à l’accueil
        </a>

        <div className="ariamDetailGrid"
          style={{
            display: "grid",
            gridTemplateColumns:
              "minmax(0, 1.1fr) minmax(320px, 0.9fr)",
            gap: "70px",
            alignItems: "start",
          }}
        >
          {/* PHOTOS */}
          <section>
            <img
              src="/products/moyenne-section-4-5-ans.jpeg"
              alt="Mon cahier d'activités Moyenne Section 4-5 ans"
              style={{
                display: "block",
                width: "100%",
                height: "auto",
                objectFit: "cover",
              }}
            />

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                gap: "16px",
                marginTop: "18px",
              }}
            >
              <img
                src="/products/moyenne-section-accessoires.jpeg"
                alt="Mon cahier d'activités Moyenne Section avec accessoires"
                style={{
                  width: "100%",
                  height: "auto",
                  display: "block",
                }}
              />

              <img
                src="/products/moyenne-section-interieur.jpeg"
                alt="Aperçu des activités du cahier Moyenne Section"
                style={{
                  width: "100%",
                  height: "auto",
                  display: "block",
                }}
              />
            </div>
          </section>

          {/* INFORMATIONS PRODUIT */}
          <section
            style={{
              position: "sticky",
              top: "30px",
            }}
          >
            <p
              style={{
                margin: "0 0 14px",
                color: "#c46f5d",
                fontSize: "12px",
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "0.2em",
              }}
            >
              4 - 5 ans
            </p>

            <h1
              style={{
                margin: "0 0 22px",
                fontFamily: 'Georgia, "Times New Roman", serif',
                fontSize: "clamp(38px, 4vw, 58px)",
                lineHeight: 1.08,
                fontWeight: 400,
              }}
            >
              Mon cahier d&apos;activités Moyenne Section
            </h1>

            <p
              style={{
                margin: "0 0 28px",
                fontSize: "25px",
                fontWeight: 600,
              }}
            >
              {formatPrice(String(price))}
            </p>

            <p
              style={{
                color: "#725f52",
                fontSize: "16px",
                lineHeight: 1.75,
                marginBottom: "25px",
              }}
            >
              Un cahier d&apos;activités ludique et progressif spécialement
              conçu pour accompagner les enfants de 4 à 5 ans dans leurs
              apprentissages.
            </p>

            <p
              style={{
                color: "#725f52",
                fontSize: "16px",
                lineHeight: 1.75,
                marginBottom: "25px",
              }}
            >
              À travers des exercices variés, votre enfant développe ses
              premiers apprentissages tout en s&apos;amusant : graphisme,
              lettres, chiffres, logique, observation, émotions et découverte
              du monde.
            </p>

            <div
              style={{
                borderTop: "1px solid #eadfd6",
                borderBottom: "1px solid #eadfd6",
                padding: "24px 0",
                marginBottom: "28px",
              }}
            >
              <p
                style={{
                  margin: "0 0 10px",
                  fontWeight: 700,
                }}
              >
                Au programme :
              </p>

              <ul
                style={{
                  margin: 0,
                  paddingLeft: "20px",
                  color: "#725f52",
                  lineHeight: 1.8,
                }}
              >
                <li>Graphisme et motricité fine</li>
                <li>Reconnaissance des lettres</li>
                <li>Premiers chiffres et quantités</li>
                <li>Logique et observation</li>
                <li>Émotions</li>
                <li>Saisons et découverte du monde</li>
              </ul>
            </div>

            <AddToCartButton
              variantId={variantId}
              handle={HANDLE}
              title="Mon cahier d'activités Moyenne Section"
              price={price}
              image="/products/moyenne-section-4-5-ans.jpeg"
              stock={stock}
            />

            <div
              style={{
                marginTop: "30px",
                padding: "22px",
                background: "#f8f3ee",
                lineHeight: 1.7,
                fontSize: "14px",
                color: "#725f52",
              }}
            >
              <strong style={{ color: "#403228" }}>
                Livraison en France
              </strong>
              <br />
              Livraison standard : 4,90 €.
              <br />
              Livraison offerte dès 49 € d&apos;achat.
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}