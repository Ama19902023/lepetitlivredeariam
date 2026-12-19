"use client";

import { duos, savings, protectShipping } from "@/lib/duos";
import { useState } from "react";
import { useCommerceView } from "../components/useCommerceView";
import { trackCart } from "../components/analytics";
import Link from "next/link";
import { useCart } from "@/app/components/CartProvider";

function productHref(handle: string) {
  // Shopify and the storefront use different slugs for this product.
  return handle === "mon-cahier-dactivites-moyenne-section"
    ? "/produits/mon-cahier-d-activites-moyenne-section"
    : `/produits/${handle}`;
}

export default function CartPage() {
  const {
    items,
    preview,
    subtotal: gross,
    removeItem,
    setQuantity,
    clearCart,
  } = useCart();

  const offered = savings(preview ? items.map(item=>{
    const d=duos.find(pair=>pair.handles.includes(item.handle));
    return d ? {...item,variantId:d.ids[d.handles.indexOf(item.handle)]} : item;
  }) : items);
  const discount = protectShipping(gross,offered);
  const subtotal = Math.round((gross-discount)*100)/100;
  useCommerceView("view_cart", items);
  const [pending, setPending] = useState(false);
  const [paymentError, setPaymentError] = useState("");
  const freeShippingThreshold = 49;
  const estimatedShipping = Math.round(subtotal * 100) >= freeShippingThreshold * 100 ? 0 : 4.90;
  const euro = new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR" });
  const remainingForFreeShipping = Math.max(
    0,
    freeShippingThreshold - Math.round(subtotal * 100) / 100
  );

  if (items.length === 0) {
    return (
      <main
        style={{
          minHeight: "70vh",
          padding: "80px 20px",
          background: "#fff",
        }}
      >
        <div
          style={{
            width: "min(900px, 100%)",
            margin: "0 auto",
            textAlign: "center",
          }}
        >
          <h1
            style={{
              fontFamily: "Georgia, serif",
              fontSize: "48px",
              fontWeight: 400,
              color: "#403228",
            }}
          >
            Votre panier est vide
          </h1>

          <p
            style={{
              marginTop: "18px",
              color: "#756359",
              fontSize: "17px",
            }}
          >
            Découvrez nos cahiers et ajoutez vos favoris au panier.
          </p>

          <Link
            href="/"
            style={{
              display: "inline-block",
              marginTop: "30px",
              padding: "15px 24px",
              background: "#403228",
              color: "#fff",
              textDecoration: "none",
              fontWeight: 700,
            }}
          >
            Découvrir les produits
          </Link>
        </div>
      </main>
    );
  }

  async function handleCheckout() {
    if (pending || preview) return;
    setPending(true);
    setPaymentError("");
    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          items: items.map((item) => ({
            variantId: item.variantId,
            firstName: item.firstName,
            dedication: item.dedication,
            quantity: item.quantity,
          })),
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.ok || !data.checkoutUrl) throw new Error();
      if (data.subtotal?.currencyCode !== "EUR" ||
          Math.round(Number(data.subtotal?.amount) * 100) !== Math.round(subtotal * 100)) {
        setPending(false);
        setPaymentError("Le montant Shopify diffère du panier. Actualisez la page et vérifiez le total avant de continuer.");
        return;
      }
      await trackCart("begin_checkout", items);
      window.location.assign(data.checkoutUrl);
    } catch {
      setPending(false);
      setPaymentError("Impossible d’ouvrir le paiement. Ton panier est conservé. Réessaie ou contacte-nous.");
    }
  }

  return (
    <main
      style={{
        padding: "60px 20px 100px",
        background: "#fff",
      }}
    >
      <div
        style={{
          width: "min(1100px, 100%)",
          margin: "0 auto",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "20px",
            marginBottom: "40px",
          }}
        >
          <div>
            <span
              style={{
                color: "#bd7c67",
                fontSize: "12px",
                fontWeight: 700,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
              }}
            >
              Les Cahiers de Ariam
            </span>

            <h1
              style={{
                margin: "8px 0 0",
                fontFamily: "Georgia, serif",
                fontSize: "48px",
                fontWeight: 400,
                color: "#403228",
              }}
            >
              Votre panier
            </h1>
          </div>

          <Link
            href="/"
            style={{
              color: "#756359",
              textDecoration: "none",
            }}
          >
            ← Continuer mes achats
          </Link>
        </div>

        {remainingForFreeShipping > 0 ? (
          <div
            style={{
              marginBottom: "30px",
              padding: "16px 18px",
              background: "#f6f1ed",
              color: "#5f4f44",
              fontSize: "14px",
            }}
          >
            Plus que{" "}
            <strong>
              {remainingForFreeShipping.toLocaleString(
                "fr-FR",
                {
                  style: "currency",
                  currency: "EUR",
                }
              )}
            </strong>{" "}
            pour bénéficier de la livraison offerte.
          </div>
        ) : (
          <div
            style={{
              marginBottom: "30px",
              padding: "16px 18px",
              background: "#eef5ef",
              color: "#4f7358",
              fontSize: "14px",
              fontWeight: 700,
            }}
          >
            ✓ Livraison offerte dès 49 €
          </div>
        )}

        <div className="ariamCartGrid"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 340px",
            gap: "50px",
            alignItems: "start",
          }}
        >
          <div>
            {items.map((item) => (
              <article
                key={JSON.stringify([item.variantId,item.firstName,item.dedication])} className="ariamCartRow"
                style={{
                  display: "grid",
                  gridTemplateColumns: "130px 1fr",
                  gap: "24px",
                  padding: "24px 0",
                  borderBottom: "1px solid #eee7df",
                }}
              >
                <Link href={productHref(item.handle)}>
                  <img
                    src={item.image}
                    alt={item.title}
                    style={{
                      width: "130px",
                      height: "130px",
                      objectFit: "cover",
                    }}
                  />
                </Link>

                <div>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      gap: "20px",
                    }}
                  >
                    <div>
                      <Link
                        href={productHref(item.handle)}
                        style={{
                          color: "#403228",
                          textDecoration: "none",
                        }}
                      >
                        <h2
                          style={{
                            margin: 0,
                            fontFamily: "Georgia, serif",
                            fontSize: "24px",
                            fontWeight: 400,
                          }}
                        >
                          {item.title}
                          {item.firstName && <span style={{display:"block",fontSize:15,overflowWrap:"anywhere"}}>Prénom · {item.firstName} (+10 € inclus par exemplaire)</span>}
                          {item.dedication && <span style={{display:"block",fontSize:15,overflowWrap:"anywhere"}}>Dédicace · {item.dedication}</span>}
                        </h2>
                      </Link>

                      <p
                        style={{
                          margin: "8px 0 0",
                          color: "#756359",
                        }}
                      >
                        {item.price.toLocaleString("fr-FR", {
                          style: "currency",
                          currency: "EUR",
                        })}
                      </p>
                    </div>

                    <strong
                      style={{
                        color: "#403228",
                        fontSize: "17px",
                      }}
                    >
                      {(
                        item.price * item.quantity
                      ).toLocaleString("fr-FR", {
                        style: "currency",
                        currency: "EUR",
                      })}
                    </strong>
                  </div>

                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "16px",
                      marginTop: "22px",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        border: "1px solid #d9d0c9",
                      }}
                    >
                      <button
                        type="button"
                        onClick={() => {
                          setQuantity(item.variantId, item.quantity - 1, item.firstName, item.dedication);
                          void trackCart("remove_from_cart", [{...item, quantity: 1}]);
                        }}
                        disabled={item.quantity <= 1}
                        style={{
                          width: "38px",
                          height: "38px",
                          border: "none",
                          background: "#fff",
                          cursor:
                            item.quantity <= 1
                              ? "not-allowed"
                              : "pointer",
                        }}
                      >
                        −
                      </button>

                      <span
                        style={{
                          width: "42px",
                          textAlign: "center",
                          fontWeight: 700,
                        }}
                      >
                        {item.quantity}
                      </span>

                      <button
                        type="button"
                        onClick={() => {
                          setQuantity(item.variantId, item.quantity + 1, item.firstName, item.dedication);
                          void trackCart("add_to_cart", [{...item, quantity: 1}]);
                        }}
                        disabled={
                          items.filter(i=>i.variantId===item.variantId).reduce((n,i)=>n+i.quantity,0) >= item.maxQuantity
                        }
                        style={{
                          width: "38px",
                          height: "38px",
                          border: "none",
                          background: "#fff",
                          cursor:
                            items.filter(i=>i.variantId===item.variantId).reduce((n,i)=>n+i.quantity,0) >= item.maxQuantity
                              ? "not-allowed"
                              : "pointer",
                        }}
                      >
                        +
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        removeItem(item.variantId, item.firstName, item.dedication);
                        void trackCart("remove_from_cart", [item]);
                      }}
                      style={{
                        border: "none",
                        background: "transparent",
                        color: "#9a6d5e",
                        cursor: "pointer",
                        textDecoration: "underline",
                      }}
                    >
                      Supprimer
                    </button>
                  </div>
                </div>
              </article>
            ))}

            <button
              type="button"
              onClick={() => {
                clearCart();
                void trackCart("remove_from_cart", items);
              }}
              style={{
                marginTop: "24px",
                border: "none",
                background: "transparent",
                color: "#756359",
                cursor: "pointer",
                textDecoration: "underline",
              }}
            >
              Vider le panier
            </button>
          </div>

          <aside
            style={{
              padding: "28px",
              border: "1px solid #eee7df",
              position: "sticky",
              top: "30px",
            }}
          >
            <h2
              style={{
                marginTop: 0,
                fontFamily: "Georgia, serif",
                color: "#403228",
                fontSize: "28px",
                fontWeight: 400,
              }}
            >
              Récapitulatif
            </h2>
            {offered>discount && <p style={{marginTop:12}}>Remise ajustée pour conserver la livraison standard offerte en France dès 49 €.</p>}
            {discount>0 && <p role="status" style={{color:"#365a46",marginTop:16}}>Articles {euro.format(gross)} · Remise duo −{euro.format(discount)}</p>}

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginTop: "24px",
                color: "#756359",
              }}
            >
              <span>Sous-total</span>

              <strong
                style={{
                  color: "#403228",
                }}
              >
                {subtotal.toLocaleString("fr-FR", {
                  style: "currency",
                  currency: "EUR",
                })}
              </strong>
            </div>

            <p
              style={{
                marginTop: "14px",
                color: "#756359",
                fontSize: "13px",
                lineHeight: 1.6,
              }}
            >
              <span style={{ display: "flex", justifyContent: "space-between", gap: 8 }}>
                <Link href="/livraison">Livraison standard en France</Link>
                <span>{estimatedShipping ? euro.format(estimatedShipping) : "Offerte"}</span>
              </span>
              <strong aria-live="polite" style={{ display: "flex", justifyContent: "space-between", gap: 8, fontSize: 17, color: "#315642", margin: "10px 0" }}>
                <span>Total estimé</span> <span>{euro.format(subtotal + estimatedShipping)}</span>
              </strong>
              Montant final confirmé au paiement selon votre adresse et le mode de livraison.
            </p>

            <button
              type="button"
              onClick={handleCheckout}
              disabled={pending || preview}
              aria-busy={pending}
              style={{
                width: "100%",
                marginTop: "24px",
                padding: "16px 20px",
                border: "none",
                background: "#403228",
                color: "#fff",
                fontSize: "15px",
                fontWeight: 700,
                cursor: "pointer",
              }}
            >
              {preview ? "Paiement désactivé en test" : pending ? "Ouverture du paiement…" : "Passer au paiement"}
            </button>
            {paymentError && <p role="alert">{paymentError} <Link href="/contact">Contact</Link></p>}

            <div
              style={{
                marginTop: "18px",
                fontSize: "12px",
                color: "#756359",
                lineHeight: 1.7,
              }}
            >
              ✓ Paiement sécurisé
              <br />
              {preview ? "Stock indicatif" : "✓ Stock vérifié"}
              <br />
              ✓ Livraison offerte dès 49 €
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}