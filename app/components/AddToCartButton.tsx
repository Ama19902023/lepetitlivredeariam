"use client";

import { trackCart } from "./analytics";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useCart } from "./CartProvider";

type AddToCartButtonProps = {
  variantId: number | null;
  handle: string;
  title: string;
  price: number;
  image: string;
  stock: number;
};

export function AddToCartButton({
  variantId,
  handle,
  title,
  price,
  image,
  stock,
}: AddToCartButtonProps) {
  const { addItem, items } = useCart();
  const lastView = useRef<number | null>(null);
  useEffect(() => {
    if (!variantId) return;
    function recordView() {
      if (!variantId || lastView.current === variantId) return;
      const sent = trackCart("view_item", [{
        variantId, handle, title, price, image, quantity: 1, maxQuantity: stock,
      }]);
      if (sent) lastView.current = variantId;
    }
    window.addEventListener("ariam:measurement-ready", recordView);
    recordView();
    return () => window.removeEventListener("ariam:measurement-ready", recordView);
  }, [variantId, handle, title, price, image, stock]);
  const existing = items.find(item => item.variantId === variantId);
  const remaining = Math.max(0, Math.min(stock, existing?.maxQuantity ?? stock) - (existing?.quantity ?? 0));
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const disabled = !variantId || remaining <= 0;
  const count = Math.min(quantity, remaining);

  function handleAddToCart() {
    if (!variantId || disabled) return;

    const line = {
      variantId,
      handle,
      title,
      price,
      image,
      quantity: count,
      maxQuantity: stock,
    };
    addItem(line);
    trackCart("add_to_cart", [line]);
    setQuantity(1);

    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  }

  return (
    <div style={{ marginTop: "30px" }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "14px",
          marginBottom: "16px",
        }}
      >
        <strong style={{ color: "#403228" }}>Quantité</strong>

        <button
          type="button"
          onClick={() => setQuantity((q) => Math.max(1, q - 1))}
          disabled={quantity <= 1 || disabled}
          style={{
            width: "42px",
            height: "42px",
            fontSize: "20px",
          }}
        >
          -
        </button>

        <span
          style={{
            minWidth: "30px",
            textAlign: "center",
            fontWeight: 700,
          }}
        >
          {count}
        </span>

        <button
          type="button"
          onClick={() => setQuantity((q) => Math.min(remaining, q + 1))}
          disabled={count >= remaining || disabled}
          style={{
            width: "42px",
            height: "42px",
            fontSize: "20px",
          }}
        >
          +
        </button>
      </div>

      <button
        type="button"
        onClick={handleAddToCart}
        disabled={disabled}
        style={{
          width: "100%",
          padding: "17px 24px",
          border: "none",
          background: disabled
            ? "#cfc6c0"
            : added
            ? "#607b63"
            : "#403228",
          color: "#fff",
          fontSize: "15px",
          fontWeight: 700,
          cursor: disabled ? "not-allowed" : "pointer",
        }}
      >
        {disabled
          ? (stock > 0 && variantId ? "Stock disponible déjà au panier" : "Rupture de stock")
          : added
          ? "Ajouté au panier ✓"
          : "Ajouter au panier"}
      </button>
      <Link
        href="/panier"
        style={{
          display: "block",
          padding: "14px",
          textAlign: "center",
          color: "#403228",
          textDecoration: "underline",
          fontWeight: 600,
        }}
      >
        Voir mon panier
      </Link>
    </div>
  );
}
