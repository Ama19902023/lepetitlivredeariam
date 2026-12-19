import Image from "next/image";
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
        <div className="ariamDetailGrid busyGrid"
          style={{
            width: "min(1320px, calc(100% - 40px))",
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "1.05fr 0.95fr",
            gap: "20px 70px",
            alignItems: "center",
          }}
        >
          <style>{`
            .busyIntro { grid-column:2; align-self:end; }
            .busyPhotos { grid-column:1; grid-row:1 / 3; min-width:0; }
            .busyShortcuts { display:none; }
            .busyDemo { color:#365a46; font-weight:700; text-decoration:underline; }
            @media (max-width:900px) {
              .ariamDetailGrid.busyGrid { gap:16px !important; }
              .busyIntro, .busyPhotos { grid-area:auto; }
              .busyShortcuts { display:flex; flex-wrap:wrap; gap:8px 18px; align-items:center; margin-top:12px; }
              .busyShortcuts a { display:inline-flex; min-height:44px; align-items:center; }
              .busyIntro > .busyDemo { display:none; }
              .busyPhotos > div:first-child { gap:10px !important; }
              .busyPhotos > div:first-child > div:first-child, .busyPhotos > div:first-child > div:first-child button { width:60px !important; }
              .busyPhotos > div:first-child > div:first-child button { height:60px !important; }
              .busyPhotos > div:first-child > div:last-child { min-width:0; }
              .busyPhotos > div:first-child > div:last-child img { max-height:40vh; object-fit:contain !important; }
            }
          `}</style>
          <div className="busyIntro">
            <p style={{margin:"0 0 8px",color:"#365a46",fontSize:14,fontWeight:700}}>
              Dès 18 mois avec un adulte · 28 activités sur papier
            </p>
            <h1 style={{margin:0,fontFamily:"Georgia, serif",fontSize:"clamp(42px, 5vw, 68px)",lineHeight:1.05,fontWeight:400,color:"#403228"}}>
              Mon Busy Book
            </h1>
            <div className="busyShortcuts">
              <a href="#choisir" style={{background:"#375942",color:"#fff",padding:"10px 16px",borderRadius:24,fontWeight:700}}>
                {stock > 0 && numericPrice > 0 && shopifyProduct?.variantId ? "Choisir · " + price : "Voir la disponibilité"}
              </a>
              <a className="busyDemo" href="#essai">Voir la vidéo · 1 min</a>
            </div>
            <p style={{margin:"14px 0 8px",color:"#655348",fontSize:16,lineHeight:1.5}}>
              « Où va le bateau ? » Votre enfant cherche la mer et pose le bateau sur les vagues. Ensemble, vous nommez les images et déplacez les pièces à son rythme.
            </p>
            <a className="busyDemo" href="#essai">Voir la démonstration · 1 min ↓</a>
          </div>
          {/* GALERIE */}
          <div className="busyPhotos">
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

          <div id="choisir" tabIndex={-1} style={{scrollMarginTop:20,alignSelf:"start"}}>
            <div style={{display:"flex",alignItems:"center",flexWrap:"wrap",gap:"6px 16px"}}>
              <strong style={{fontFamily:"Georgia, serif",fontWeight:400,fontSize:32,color:"#403228"}}>
                {price || "Prix indisponible"}
              </strong>
              <span style={{fontSize:15,fontWeight:600,color:stock > 0 ? "#365a46" : "#973d34"}}>
                {stock > 0 ? "En stock" : shopifyProduct ? "Rupture de stock" : "Disponibilité à vérifier"}
              </span>
            </div>
            <p style={{margin:"8px 0 0",fontSize:15,lineHeight:1.5,color:"#59483c"}}>
              Préparation en 2 à 5 jours ouvrés.<br />
              <Link style={{textDecoration:"underline"}} href="/livraison">Livraison standard en France à 4,90 €, offerte dès 49 €.</Link>
            </p>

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
            <Image width={720} height={720} sizes="(max-width: 900px) 95vw, 560px" loading="lazy" src="/products/busy-book-activites.jpg" alt="Exemples de pages sur les animaux, les couleurs et les formes" style={{width:"100%",height:"auto",display:"block",marginBottom:10}}/>
            <u>Agrandir les pages dans un nouvel onglet</u>
          </a>
        </div>
      </section>
      <section style={{background:"#f8f6f1",padding:"48px 0",color:"#403228",lineHeight:1.6}}>
        <div style={{maxWidth:790,width:"calc(100% - 40px)",margin:"auto"}}>
          <h2 style={{font:"normal 34px Georgia,serif",marginBottom:20}}>Avant de choisir</h2>
          {[
            ["Que vais-je recevoir ?", "Vous recevez chez vous un cahier papier de 28 activités avec ses pièces à manipuler. Tout se joue sur les pages du cahier."],
            ["Que comprend la personnalisation ?", "Pour 10 € par exemplaire, le prénom figure sur la couverture, dans la lettre d’Ariam et sur le diplôme. Vous pouvez aussi ajouter une dédicace de 80 caractères maximum sur le diplôme. Pour des messages différents, ajoutez les cahiers séparément."],
            ["À partir de quel âge ?", "Dès 18 mois, avec un adulte. Commencez par une seule page et accompagnez votre enfant pendant la manipulation des pièces."],
            ["Quelle différence avec un imagier ?", "Dans un imagier classique, on pointe et on nomme les images. Ici, votre enfant déplace aussi les pièces pour les associer aux illustrations."],
            ["Combien coûte la livraison en France ?", "La livraison standard coûte 4,90 €. Elle est offerte dès 49 € d’achat. Le total est confirmé au paiement."],
          ].map(([question,reply])=><details key={question} style={{padding:"16px 0",borderTop:"1px solid #dcd5c9"}}>
            <summary style={{cursor:"pointer",fontWeight:700}}>{question}</summary><p style={{marginTop:12}}>{reply}</p>
          </details>)}
          <div style={{marginTop:24,display:"flex",gap:22,alignItems:"center",flexWrap:"wrap"}}>
            <a href="#choisir" style={{display:"inline-block",background:"#375942",color:"#fff",padding:"14px 22px",borderRadius:28,fontWeight:700}}>
              {stock>0 && numericPrice>0 && shopifyProduct?.variantId ? "Choisir Mon Busy Book · "+price : "Voir la disponibilité"}
            </a>
            <Link href="/contact"><u>Poser une question</u></Link>
          </div>
        </div>
      </section>
    <section aria-labelledby="parent-feedback" style={{background:"#f7f4eb",padding:"32px 20px",color:"#365a46"}}>
      <div style={{maxWidth:790,margin:"auto"}}>
        <h2 id="parent-feedback" style={{font:"normal 30px Georgia,serif"}}>Les parents parlent des cahiers d’Ariam</h2>
        <p>Des témoignages sur notre collection, recueillis auprès de nos clients.</p>
        <blockquote style={{margin:"16px 0",lineHeight:1.7}}>« Mon fils aime beaucoup merci encore ☺️ »</blockquote>
        <Link href="/#avis"><u>Lire les autres témoignages →</u></Link>
      </div>
    </section>
    <RelatedProducts path="/produits/mon-busy-book" />
    </main>
  );
}
