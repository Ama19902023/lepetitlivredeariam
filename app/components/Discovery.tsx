import ProductData from "./ProductData";
import Link from "next/link";
import {getShopifyProductByHandle,formatPrice} from "@/lib/shopify";
import ProductGallery from "./ProductGallery";
import {AddToCartButton} from "./AddToCartButton";
import Activity from "./Activity";
import s from "./Discovery.module.css";

type Props={path:string;handle:string; images:{src:string;alt:string}[]; text:string[]; rounds:string[][]};
export default async function Discovery({path,handle,images,text,rounds}:Props){
  const [name,age,theme,intro,tip,example,question,answer,game]=text;
  const item=await getShopifyProductByHandle(handle).catch(()=>null);
  const amount=Number(item?.price);
  const valid=item?.status==="active" && Number.isFinite(amount) && amount>0;
  const price=valid?formatPrice(item?.price??null):"Prix indisponible";
  const stock=item?.inventoryQuantity;
  const available=valid && item?.variantId && stock!=null && stock>0;
  return <main className={s.page}>
    <ProductData item={item} path={path} name={name} description={intro} image={images[0].src}/>
    <nav aria-label="Boutique"><Link href="/">← Tous les cahiers</Link><Link href="/panier">Mon panier →</Link></nav>
    <section className={s.grid}>
      <div className={s.gallery}>{images.length>1?<ProductGallery images={images}/>:<a href={images[0].src} target="_blank" rel="noopener"><img src={images[0].src} alt={images[0].alt}/>Agrandir la photo dans un nouvel onglet</a>}</div>
      <div id="choisir">
        <small>{age}</small><h1>{name}</h1>
        <p>{intro}</p>
        <a href="#essai">Essayer le jeu en famille ↓</a>
        <div className={s.price}>{price}<span>{available?"En stock · "+stock+" disponible"+(stock===1?"":"s"):valid && stock!=null && stock<=0?"Rupture de stock":"Disponibilité à vérifier"}</span></div>
        <Link href="/livraison">Livraison en France · 4,90 € ou offerte dès 49 €</Link>
        {available && item?.variantId && stock!=null ? <AddToCartButton variantId={item.variantId} handle={handle} title={name} price={amount} image={images[0].src} stock={stock}/>:<p>Commande momentanément indisponible. <Link href="/contact">Nous contacter</Link></p>}
      </div>
    </section>
    <section id="essai" className={s.tint}><div className={s.grid}>
      <div><small>À essayer ensemble</small><h2>{game}</h2>
      <p>Un jeu en ligne inspiré des thèmes de ce support. Lisez la question à voix haute et laissez votre enfant montrer son choix.</p></div>
      <Activity rounds={rounds}/>
    </div></section>
    <section className={s.grid}>
      <div><small>{theme}</small><h2>{tip}</h2><p>{example}</p></div>
      <div><h2>Avant de choisir</h2>
        <details><summary>{question}</summary><p>{answer}</p></details>
        <details><summary>Comment voir le support de plus près ?</summary><p>{images.length>1?"Choisissez une miniature en haut de la fiche pour agrandir la photo.":"Appuyez sur la photo en haut de la fiche pour l’ouvrir en grand."}</p></details>
        <details><summary>Combien coûte la livraison ?</summary><p>En France, la livraison standard coûte 4,90 €. Elle est offerte dès 49 € d’achat. Le montant final est confirmé au paiement.</p></details>
      </div>
    </section>
    <div className={s.bottom}><a href="#choisir">{available?"Choisir ce produit · "+price:"Voir la disponibilité"}</a><Link href="/contact">Poser une question</Link></div>
  </main>;
}