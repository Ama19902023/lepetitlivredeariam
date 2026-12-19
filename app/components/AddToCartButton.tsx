"use client";

import { useCommerceView } from "./useCommerceView";
import { supplement, validName } from "@/lib/prenom";
import { trackCart } from "./analytics";
import Link from "next/link";
import { useState } from "react";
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
  useCommerceView("view_item", variantId && price > 0 ? [{
    variantId, handle, title, price, image, quantity: 1, maxQuantity: stock
  }] : []);
  const remaining = Math.max(0, stock - items.reduce((n,i)=>n+(i.variantId===variantId ? i.quantity : 0),0));
  const [custom,setCustom] = useState(false);
  const [name,setName] = useState("");
  const busy = handle === "mon-busy-book";
  const [message,setMessage] = useState("");
  const dedication = busy && custom ? message.normalize("NFC").trim() || undefined : undefined;
  const firstName = custom ? name.normalize("NFC").trim() : undefined;
  const invalid = custom && !validName(firstName || "");
  const unit = price + (custom ? supplement : 0);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const disabled = !variantId || remaining <= 0;
  const count = Math.min(quantity, remaining);

  function handleAddToCart() {
    if (!variantId || disabled || invalid) return;

    const line = {
      variantId,
      handle,
      title,
      price: unit,
      firstName, dedication,
      image,
      quantity: count,
      maxQuantity: stock,
    };
    addItem(line);
    trackCart("add_to_cart", [line]);
    setQuantity(1);

    setCustom(false); setName(""); setMessage("");
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  }

  return (
    <div style={{ marginTop: "30px" }}>
      {handle !== "pack-affiches-dapprentissage" && remaining > 0 && <section style={{background:"#f3f6ef",borderRadius:16,padding:16,marginBottom:16,color:"#304934"}}>
        <label style={{display:"flex",alignItems:"center",gap:10,cursor:"pointer"}}>
          <input type="checkbox" checked={custom} onChange={e=>{setCustom(e.target.checked);setAdded(false)}} style={{width:20,height:20,accentColor:"#365744"}}/>
          <strong>{busy ? "Personnaliser mon cahier" : "Ajouter un prénom"} (+10 € par exemplaire)</strong>
        </label>
        {busy && <>
          <p style={{marginTop:8,lineHeight:1.5}}>Son prénom sur la couverture, une lettre d’Ariam et un diplôme avec votre petit mot si vous le souhaitez.</p>
          <details style={{marginTop:10}}>
            <summary style={{cursor:"pointer",textDecoration:"underline"}}>Voir un exemple avec Lina</summary>
            <div style={{background:"white",padding:16,marginTop:8,lineHeight:1.55}}>
              <strong>La lettre d’Ariam</strong>
              <p>Bonjour Lina ! J’ai un petit bateau. Tu veux le voir ? Il se cache dans ton cahier !</p>
              <hr style={{margin:"12px 0"}}/>
              <strong>Diplôme de réussite décerné à Lina</strong>
              <p>Bravo pour ta curiosité !</p>
              <em>« On adore quand tu fais le bruit des vagues ! On t’aime, Papa et Maman. »</em>
            </div>
          </details>
        </>}
        {custom && <>
          <label style={{display:"block",marginTop:12}}>Prénom à inscrire
          <input value={name} onChange={e=>setName(e.target.value)} autoComplete="off" maxLength={30} placeholder="Ex. Lina" style={{display:"block",width:"100%",background:"white",fontSize:16,padding:12,border:"1px solid #718572",borderRadius:8}}/></label>
          {invalid && name && <small role="alert">Utilisez des lettres, espaces, apostrophes ou traits d’union.</small>}
          {busy && <label style={{display:"block",margin:"14px 0"}}>
            Votre dédicace sur le diplôme (facultatif)
            <input type="text" autoComplete="off" maxLength={80} value={message} onChange={e=>setMessage(e.target.value)}
              placeholder="Ex. On t’aime, Papa et Maman."
              style={{display:"block",width:"100%",background:"white",fontSize:16,padding:12,border:"1px solid #718572",borderRadius:8}}/>
            <small>{message.length}/80 caractères</small>
          </label>}
          <p>Chaque exemplaire aura la même personnalisation. Pour la changer, ajoutez un autre cahier séparément.</p>
          <p>Vérifiez l’orthographe. Les articles personnalisés sont exclus du droit de rétractation. Les garanties légales restent applicables.</p>
          <strong aria-live="polite">Total hors livraison · {(unit*count).toLocaleString("fr-FR",{style:"currency",currency:"EUR"})}</strong>
        </>}
      </section>}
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
          aria-label="Diminuer la quantité"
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
          aria-label="Augmenter la quantité"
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
        disabled={disabled || invalid}
        style={{
          width: "100%",
          padding: "17px 24px",
          border: "none",
          background: disabled || invalid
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
        {added ? "Voir mon panier et commander →" : "Voir mon panier"}
      </Link>
    </div>
  );
}
