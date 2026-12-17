import RelatedProducts from "@/app/components/RelatedProducts";
import ProductData from "@/app/components/ProductData";
import type { Metadata } from "next";
import Link from "next/link";
import ProductGallery from "@/app/components/ProductGallery";
import { AddToCartButton } from "@/app/components/AddToCartButton";
import {
  formatPrice,
  getShopifyProductByHandle,
} from "@/lib/shopify";

export const metadata: Metadata = {
  title: "Mon Busy Book dès 18 mois",
  description:
    "Mon Busy Book dès 18 mois, 28 activités à manipuler en famille. Un cahier papier pour associer les formes, nommer les animaux et placer les véhicules.",
  openGraph: {"title":"Mon Busy Book dès 18 mois","description":"Mon Busy Book dès 18 mois, 28 activités à manipuler en famille. Un cahier papier pour associer les formes, nommer les animaux et placer les véhicules.","images":["/products/busy-book-18-mois.png"],"url":"/produits/mon-busy-book"},
  twitter: {"title":"Mon Busy Book dès 18 mois","description":"Mon Busy Book dès 18 mois, 28 activités à manipuler en famille. Un cahier papier pour associer les formes, nommer les animaux et placer les véhicules.","images":["/products/busy-book-18-mois.png"],"card":"summary_large_image"},
  alternates: {
    canonical: "/produits/mon-busy-book",
  },
};

export default async function BusyBookPage() {
  const shopifyProduct =
    await getShopifyProductByHandle("mon-busy-book");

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
      <ProductData item={shopifyProduct} path="/produits/mon-busy-book" name="Mon Busy Book" description={"Mon Busy Book dès 18 mois, 28 activités à manipuler en famille. Un cahier papier pour associer les formes, nommer les animaux et placer les véhicules."} image="/products/busy-book-18-mois.png"/>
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
            ← Tous les cahiers
          </Link>
          <Link href="/panier" style={{float:"right",fontWeight:600,color:"#385444"}}>Mon panier →</Link>
        </div>
      </section>

      {/* PRODUIT */}
      <section
        style={{
          padding: "36px 0 48px",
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
          {/* GALERIE */}
          <div>
            <ProductGallery
              images={[
                {
                  src: "/products/busy-book-18-mois.png",
                  alt: "Mon Busy Book - couverture",
                },
                {
                  src: "/products/busy-book-activites.jpg",
                  alt: "Mon Busy Book - aperçu des 28 activités",
                },
                {
                  src: "/products/busy-book-vehicules.png",
                  alt: "Page du cahier papier avec les pièces des véhicules",
                },
              ]}
            />
          </div>

          {/* INFOS PRODUIT */}
          <div id="choisir" style={{scrollMarginTop:20}}>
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
              Cahier papier · Dès 18 mois · 28 activités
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
              Mon Busy Book
            </h1>

            <p
              style={{
                marginTop: "24px",
                color: "#756359",
                fontSize: "18px",
                lineHeight: 1.8,
              }}
            >
              « Où va le bateau ? » Votre enfant prend la pièce, cherche l’eau sur la page et la pose sur les vagues. Au fil des 28 activités, il observe, nomme et associe les images à son rythme, sans écran.
            </p>
            <p style={{marginTop:12}}>
              <a href="#essai" style={{color:"#365a46",fontWeight:700,textDecoration:"underline"}}>Voir une démonstration · 1 min ↓</a>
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
              <Link href="/livraison">Préparation en 2 à 5 jours ouvrés · Livraison standard en France à 4,90 €, offerte dès 49 €</Link>
            </div>

            {/* PRIX + STOCK */}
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
                  : shopifyProduct ? "Rupture de stock" : "Disponibilité à vérifier"}
              </div>
            </div>

            {/* PANIER */}
            {shopifyProduct?.variantId && numericPrice > 0 ? <AddToCartButton
              variantId={
                shopifyProduct?.variantId ?? null
              }
              handle="mon-busy-book"
              title="Mon Busy Book"
              price={numericPrice}
              image="/products/busy-book-18-mois.png"
              stock={stock}
            /> : <p style={{marginTop:18}}>Commande momentanément indisponible. <Link href="/contact"><u>Nous contacter</u></Link></p>}

            <div
              style={{
                marginTop: "18px",
                display: "flex",
                flexWrap: "wrap",
                gap: "16px",
                color: "#756359",
                fontSize: "13px",
              }}
            >
              <span>✓ Paiement sécurisé</span>
              <Link href="/contact">Une question sur ce cahier ?</Link>
            </div>
          </div>
        </div>
      </section>

      
      <section id="essai" style={{background:"#faf6ee",padding:"60px 0",color:"#403228",lineHeight:1.55}}>
        <div className="ariamDetailGrid" style={{maxWidth:1080,width:"calc(100% - 40px)",margin:"auto",display:"grid",gridTemplateColumns:"1fr 1.15fr",alignItems:"center",gap:60}}>
          <figure style={{margin:0,width:"100%",maxWidth:420,justifySelf:"center"}}>
            <video controls playsInline preload="none" poster="/ariam.jpg" width={480} height={480}
              aria-label="Activités sur papier, démonstration sans son" aria-describedby="demo-papier"
              style={{display:"block",width:"100%",height:"auto",borderRadius:18,background:"#eee9dd"}}>
              <source src="/ariam.mp4" type="video/mp4"/>
              <a href="/ariam.mp4">Ouvrir la vidéo de démonstration</a>
            </video>
            <figcaption id="demo-papier" style={{marginTop:12,fontSize:14}}>Un aperçu de nos cahiers en famille. L’enfant associe des formes et des couleurs, puis trace des chiffres et des lettres.</figcaption>
          </figure>
          <div>
            <h2 style={{font:"normal clamp(30px,4vw,44px)/1.16 Georgia,serif"}}>Un bateau, trois façons de jouer</h2>
            <p style={{marginTop:16}}>Sur la page des véhicules du Busy Book, commencez avec deux pièces. Laissez à votre enfant le temps de choisir.</p>
            <ol style={{padding:0,listStyle:"none",margin:"18px 0"}}>
              {[
                ["Observer", "« Tu vois la mer ? » Invitez votre enfant à montrer l’eau du doigt."],
                ["Manipuler", "Proposez le bateau et la voiture. Laissez-le saisir le bateau et le poser sur les vagues."],
                ["Nommer", "Inversez les rôles. Votre enfant choisit une pièce et vous nommez le véhicule ensemble."],
              ].map(([label,copy],i)=><li key={label} style={{display:"flex",gap:14,padding:"14px 0",borderTop:"1px solid #ded7c9"}}>
                <span aria-hidden="true" style={{color:"#365a46",fontFamily:"Georgia,serif",fontSize:22}}>0{i+1}</span>
                <div><strong style={{color:"#365a46"}}>{label}</strong><p>{copy}</p></div>
              </li>)}
            </ol>
            <a href="#choisir" style={{color:"#365a46",fontWeight:700,textDecoration:"underline"}}>Choisir mon cahier papier ↑</a>
          </div>
        </div>
      </section>
      <section style={{padding:"64px 0",color:"#403228",lineHeight:1.6}}>
        <div className="ariamDetailGrid" style={{maxWidth:1080,width:"calc(100% - 40px)",margin:"auto",display:"grid",gridTemplateColumns:"1fr 1fr",alignItems:"center",gap:48}}>
          <div>
            <h2 style={{font:"normal clamp(30px,4vw,44px)/1.16 Georgia,serif"}}>Un aperçu des 28 activités</h2>
            <p style={{margin:"16px 0"}}>Pour commencer, présentez deux pièces à votre enfant. Invitez-le à en choisir une, puis à retrouver la même forme ou la même couleur sur la page.</p>
            <p>Pour varier le jeu, inversez les rôles. À lui de vous montrer une image et à vous de la nommer !</p>
          </div>
          <a href="/products/busy-book-activites.jpg" target="_blank" rel="noopener" style={{textAlign:"center"}}>
            <img loading="lazy" src="/products/busy-book-activites.jpg" alt="Exemples de pages sur les animaux, les couleurs et les formes" style={{width:"100%",display:"block",marginBottom:10}}/>
            <u>Agrandir les pages dans un nouvel onglet</u>
          </a>
        </div>
      </section>
      <section style={{background:"#f8f6f1",padding:"48px 0",color:"#403228",lineHeight:1.6}}>
        <div style={{maxWidth:790,width:"calc(100% - 40px)",margin:"auto"}}>
          <h2 style={{font:"normal 34px Georgia,serif",marginBottom:20}}>Avant de choisir</h2>
          {[
            ["Que vais-je recevoir ?", "Vous recevez chez vous un cahier papier de 28 activités avec ses pièces à manipuler. Tout se joue sur les pages du cahier."],
            ["Puis-je ajouter un prénom ?", "Oui, pour 10 € de plus par exemplaire. Cochez « Ajouter un prénom » et vérifiez l’orthographe avant de commander. Pour deux prénoms différents, ajoutez chaque cahier séparément au panier."],
            ["À partir de quel âge ?", "Dès 18 mois, avec un adulte. Commencez par une seule page et accompagnez votre enfant pendant la manipulation des pièces."],
            ["Quelle différence avec un imagier ?", "Dans un imagier classique, on pointe et on nomme les images. Ici, votre enfant déplace aussi les pièces pour les associer aux illustrations."],
            ["Combien coûte la livraison en France ?", "La livraison standard coûte 4,90 €. Elle est offerte dès 49 € d’achat. Le total est confirmé au paiement."],
          ].map(([question,reply])=><details key={question} style={{padding:"16px 0",borderTop:"1px solid #dcd5c9"}}>
            <summary style={{cursor:"pointer",fontWeight:700}}>{question}</summary><p style={{marginTop:12}}>{reply}</p>
          </details>)}
          <div style={{marginTop:24,display:"flex",gap:22,alignItems:"center",flexWrap:"wrap"}}>
            <a href="#choisir" style={{display:"inline-block",background:"#375942",color:"#fff",padding:"14px 22px",borderRadius:28,fontWeight:700}}>
              {stock>0 && numericPrice>0 ? "Choisir Mon Busy Book · "+price : "Voir la disponibilité"}
            </a>
            <Link href="/contact"><u>Poser une question</u></Link>
          </div>
        </div>
      </section>
    <RelatedProducts path="/produits/mon-busy-book" />
    </main>
  );
}
