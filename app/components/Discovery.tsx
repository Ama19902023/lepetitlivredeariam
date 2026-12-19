import Image from "next/image";
import { personalizedBooks } from "@/lib/prenom";
import RelatedProducts from "@/app/components/RelatedProducts";
import ProductData from "./ProductData";
import Link from "next/link";
import {getShopifyProductByHandle,formatPrice} from "@/lib/shopify";
import ProductGallery from "./ProductGallery";
import {AddToCartButton} from "./AddToCartButton";

import s from "./Discovery.module.css";

type Props={path:string;handle:string; images:{src:string;alt:string}[]; text:string[]; rounds:string[][]};
export default async function Discovery({path,handle,images,text}:Props){
  const [name,age,theme,intro,tip,example,question,answer]=text;
  const posters=handle==="pack-affiches-dapprentissage";
  const format=posters?"Affiches papier":handle.includes("imagier")?"Imagier papier":"Cahier papier";
  const ideas:Record<string,[string,string,string]>={
    "mon-premier-imagier":["À toi de choisir","Ouvrez l’imagier et laissez votre enfant choisir une image du doigt.","Nommez l’objet, puis cachez-le avec la main. « Qu’est-ce qui a disparu ? » Un geste suffit pour répondre."],
    "mon-premier-imagier-interactif":["Qu’est-ce qui va avec ma chaussure ?","Posez une chaussure près de l’imagier. Cherchez ensemble ce qu’on enfile avant de se chausser.","Sortez une chaussette et laissez votre enfant rapprocher les deux objets. Recommencez avec un bol et une cuillère."],
    "mon-cahier-d-activites-petite-section":["Le chemin du doigt","Sur une page de graphisme, montrez le départ et l’arrivée d’un tracé.","Suivez le chemin lentement avec le doigt. Laissez votre enfant vous guider au retour, puis essayer seul."],
    "mon-cahier-dactivites-moyenne-section":["Une place pour chaque invité","Choisissez une quantité sur la page, puis installez autant de peluches à table.","Donnez une cuillère à chaque peluche. « Est-ce que tout le monde en a une ? » Ajoutez un invité et cherchez ce qui manque."],
    "mon-premier-imagier-animaux-vehicules":["Qui passe devant la fenêtre ?","Choisissez en secret une image sur la page et imitez son bruit. Laissez votre enfant la montrer.","Inventez la suite ensemble. Où va la voiture ? Qui pourrait monter à bord ?"],
    "mon-premier-imagier-fruits-legumes":["Devine ce que je tiens","Choisissez un fruit de l’imagier que vous avez à la maison. Gardez-le derrière votre dos.","Donnez un indice sur sa couleur puis sa forme. Quand votre enfant montre une image, comparez-la avec le fruit."],
    "pack-affiches-dapprentissage":["La lettre de mon prénom","Dites le prénom de votre enfant et montrez sa première lettre sur l’affiche.","Dessinez cette lettre dans les airs, puis cherchez-la ensemble sur la couverture d’un livre."]
  };
  const idea=ideas[handle] ?? [tip,example,"Laissez votre enfant choisir la suite."];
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
      <div className={s.gallery}>{images.length>1?<ProductGallery images={images}/>:<a href={images[0].src} target="_blank" rel="noopener"><Image width={800} height={800} loading="eager" fetchPriority="high" sizes="(max-width: 900px) 95vw, 600px" style={{width:"100%",height:"auto"}} src={images[0].src} alt={images[0].alt}/>Agrandir la photo dans un nouvel onglet</a>}</div>
      <div id="choisir">
        <small>{age} · {format}</small><h1>{name}</h1>
        <p>{intro}</p>
        <a href="#essai">Une idée de jeu sans écran ↓</a>
        <div className={s.price}>{price}<span>{available?"En stock · "+stock+" disponible"+(stock===1?"":"s"):valid && stock!=null && stock<=0?"Rupture de stock":"Disponibilité à vérifier"}</span></div>
        <p style={{fontSize:15}}>Préparation en 2 à 5 jours ouvrés</p>
        <Link href="/livraison">Livraison standard en France · 4,90 € ou offerte dès 49 €</Link>
        {available && item?.variantId && stock!=null ? <AddToCartButton variantId={item.variantId} handle={handle} title={name} price={amount} image={images[0].src} stock={stock}/>:<p>Commande momentanément indisponible. <Link href="/contact">Nous contacter</Link></p>}
      </div>
    </section>
    <section id="essai" className={s.tint}><div className={s.grid}>
      <div><small>Sans écran · Avec un adulte</small><h2>{idea[0]}</h2>
        <p>{idea[1]}</p><p>{idea[2]}</p>
      </div>
      <div className={s.board}><small>{theme}</small><h3>{tip}</h3><p>{example}</p>
        <Link href="/notre-histoire">Découvrir notre approche →</Link>
      </div>
    </div></section>
    <section className={s.grid}>
      <div><small>Dans votre colis</small><h2>{format}</h2>
        <p>{posters?"Vous recevez les affiches imprimées, à installer dans le coin jeux ou la chambre.":"Vous recevez « "+name+" » chez vous. Ouvrez-le ensemble et commencez par la page qui attire son regard."}</p>
        {personalizedBooks.some(entry => entry.handle === handle) ? <p>Pour 10 € de plus par exemplaire, cochez « Personnaliser mon cahier ». Le prénom figure sur la couverture, la lettre et le diplôme. Vous pouvez ajouter une dédicace de 80 caractères maximum. Pour deux messages différents, ajoutez chaque cahier séparément.</p> : !posters && <p>Pour offrir un exemplaire à son nom, cochez « Ajouter un prénom » avant de le mettre au panier. Comptez 10 € de plus par exemplaire.</p>}
        <a href="#choisir">{posters?"Choisir les affiches ↑":"Choisir avec ou sans prénom ↑"}</a>
      </div>
      <div><h2>Avant de choisir</h2>
        <details><summary>{question}</summary><p>{answer}</p></details>
        <details><summary>Comment voir le support de plus près ?</summary><p>{images.length>1?"Choisissez une miniature en haut de la fiche pour agrandir la photo.":"Appuyez sur la photo en haut de la fiche pour l’ouvrir en grand."}</p></details>
        <details><summary>Combien coûte la livraison ?</summary><p>En France, la livraison standard coûte 4,90 €. Elle est offerte dès 49 € d’achat. Le montant final est confirmé au paiement.</p></details>
      </div>
    </section>
    <section aria-labelledby="parent-feedback" className={s.tint}>
      <h2 id="parent-feedback">Les parents parlent des cahiers d’Ariam</h2>
      <p>Des témoignages sur notre collection, recueillis auprès de nos clients.</p>
      <blockquote style={{margin:"16px 0",lineHeight:1.7}}>« Mon fils aime beaucoup merci encore ☺️ »</blockquote>
      <Link href="/#avis">Lire les autres témoignages →</Link>
    </section>
    <RelatedProducts path={path} />
    <div className={s.bottom}><a href="#choisir">{available?"Choisir ce produit · "+price:"Voir la disponibilité"}</a><Link href="/contact">Poser une question</Link></div>
  </main>;
}