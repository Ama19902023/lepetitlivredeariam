"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import Link from "next/link";
import { personalizedBooks, supplement } from "@/lib/prenom";
import { duos } from "@/lib/duos";
import { useCart } from "./components/CartProvider";
import { trackCart } from "./components/analytics";
import CartIcon from "./components/CartIcon";

type Product = {
  id: number;
  title: string;
  subtitle: string;
  age: string;
  image: string;
  secondImage?: string;
  badge?: string;
  href: string;
};

const products: Product[] = [
  {
    id: 1,
    title: "Mon Busy Book",
    subtitle:
      "28 activités pour associer les formes, les couleurs et les animaux.",
    age: "À partir de 18 mois",
    image: "/products/busy-book-nouveau.jpeg",
    badge: "Dès 18 mois",
    href: "/produits/mon-busy-book",
  },
  {
    id: 2,
    title: "Mon premier imagier",
    subtitle:
      "Un imagier conçu pour enrichir le vocabulaire et reconnaître les objets du quotidien.",
    age: "Dès 12 mois",
    image: "/products/premier-imagier-12-mois.png",
    secondImage: "/products/premier-imagier-interieur.png",
    badge: "Dès 12 mois",
    href: "/produits/mon-premier-imagier",
  },
  {
    id: 3,
    title: "Mon cahier d'activités Petite Section",
    subtitle:
      "Des activités adaptées aux premiers apprentissages de maternelle.",
    age: "3 - 4 ans",
    image: "/products/petite-section-3-4-ans.png",
    secondImage: "/products/petite-section-interieur.jpg",
    badge: "3 - 4 ans",
    href: "/produits/mon-cahier-d-activites-petite-section",
  },
  {
    id: 7,
    title: "Mon cahier d'activités Moyenne Section",
    subtitle:
      "Des activités ludiques et éducatives pour accompagner les apprentissages de Moyenne Section.",
    age: "4 - 5 ans",
    image: "/products/moyenne-section-4-5-ans.jpeg",
    secondImage: "/products/moyenne-section-interieur.jpeg",
    badge: "4 - 5 ans",
    href: "/produits/mon-cahier-d-activites-moyenne-section",
  },
  {
    id: 4,
    title: "Mon premier imagier – Fruits & légumes",
    subtitle:
      "Découvrir les aliments et enrichir le vocabulaire du quotidien.",
    age: "Dès 12 mois",
    image: "/products/imagiers-fruits-legumes.png",
    badge: "Dès 12 mois",
    href: "/produits/mon-premier-imagier-fruits-legumes",
  },
  {
    id: 5,
    title: "Mon premier imagier – Animaux & véhicules",
    subtitle:
      "Reconnaître et nommer les animaux, transports et objets familiers.",
    age: "Dès 12 mois",
    image: "/products/imagiers-animaux-vehicules.png",
    badge: "Dès 12 mois",
    href: "/produits/mon-premier-imagier-animaux-vehicules",
  },
  {
    id: 6,
    title: "Pack affiches d’apprentissage",
    subtitle:
      "Des supports visuels pour apprendre les couleurs, les formes, les lettres et les chiffres.",
    age: "Apprentissage",
    image: "/products/supports-apprentissage.png",
    badge: "Pack",
    href: "/produits/pack-affiches-dapprentissage",
  },
];

type Prices = Record<string, string>;

function normalize(value: string) {
  return value.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/['’]/g, "");
}

export default function HomeCatalog({ prices, preview, catalog }: { catalog: Record<string,{variantId:number;price:number;maxQuantity:number}>; prices: Prices; preview: boolean }) {
  const {items,addItem}=useCart();
  const [added,setAdded]=useState("");
  const euros=(v:number)=>v.toLocaleString("fr-FR",{style:"currency",currency:"EUR"});
  const availableDuos=duos.filter(d=>d.handles.every((handle,i)=>{
    const v=catalog[handle];
    return v && v.maxQuantity>0 && (preview||v.variantId===d.ids[i]) && products.some(p=>p.href==="/produits/"+handle);
  }));
  const showDuos=availableDuos.length>0;
  const minimum=Math.min(...availableDuos.map(d=>d.handles.reduce((sum,h)=>sum+catalog[h].price,0)-d.discount/100));
  const [query, setQuery] = useState("");
  const [age, setAge] = useState("");
  const terms = normalize(query.trim()).split(/\s+/);
  const matches = products.filter(p => {
    if (age && p.age !== age) return false;
    const content = normalize([p.title, p.age, p.subtitle].join(" "));
    return terms.every(term => content.includes(term));
  });
  const [design, setDesign] = useState("a");
  useEffect(() => {
    if (!preview) return;
    const variant = new URLSearchParams(window.location.search).get("haut");
    if (variant === "b" || variant === "c") setDesign(variant);
  }, [preview]);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <>
      <header className="siteHeader" data-design={design}
        onKeyDown={e => { if (e.key === "Escape") { setMenuOpen(false); setSearchOpen(false); setQuery(""); } }}>
        {design === "b" && <div className="shippingNote">Livraison offerte dès 49 € en France</div>}
        <div className="headerInner">
          <button type="button" className="menuTrigger" aria-expanded={menuOpen}
            aria-controls="shopMenu" onClick={() => {setMenuOpen(!menuOpen); setSearchOpen(false); setQuery("");}}>
            <svg width="22" height="18" viewBox="0 0 22 18" aria-hidden="true">
              <path d="M1 2H21M1 9H21M1 16H15" stroke="currentColor" strokeWidth="1.5" />
            </svg>
            <span>Menu</span>
          </button>

          <Link href="/" className="logoLink" aria-label="Les cahiers d'Ariam">
            <img
              src="/logo-ariam.jpeg"
              alt="Les cahiers d'Ariam"
              className="siteLogo"
            />
          </Link>

          <div className="headerActions">
            <button
              type="button"
              className="headerIconButton"
              aria-label="Rechercher"
              onClick={() => { setMenuOpen(false); setSearchOpen(!searchOpen); setQuery(""); }}
            >
              <SearchIcon />
            </button>

            <Link
              href="/account"
              className="headerIconButton"
              aria-label="Mon compte"
            >
              <AccountIcon />
            </Link>

            <CartIcon />
          </div>
        </div>

        <nav id="shopMenu" className="ariamMenu" data-open={menuOpen}
          aria-label="Navigation principale" onClick={() => setMenuOpen(false)}>
          <a href="#collection" onClick={() => {setQuery(""); setAge("");}}>Nos cahiers</a>
          <a href="#ages">Par âge</a>
          <a href="#univers">Notre univers</a>
          <Link href="/conseils">Conseils</Link>
          <Link href="/contact">Contact</Link>
        </nav>
        {searchOpen && (
          <div className="searchPanel">
            <div className="searchPanelInner">
              <input
                type="search"
                placeholder="Rechercher un cahier, un imagier..."
                className="searchInput"
                aria-label="Rechercher dans la collection"
                value={query}
                onChange={event => setQuery(event.target.value)}
                autoFocus
              />

              <button
                type="button"
                className="searchClose"
                onClick={() => { setSearchOpen(false); setQuery(""); }}
              >
                Fermer
              </button>
            </div>
          </div>
        )}
      </header>

      <main id="collection">
        <section className="productsSection">
          <div className="container">
            <div className="sectionHeading">
              <p className="eyebrow">ACTIVITÉS SUR PAPIER · FABRICATION ARTISANALE EN FRANCE</p>

              <div className="collectionTitle">
                <h1>Nos cahiers</h1>
                {design !== "b" && <Link href="/livraison">Livraison en France · 4,90 € ou offerte dès 49 €</Link>}
              </div>

              {!age && !query && (
                <section aria-labelledby="giftTitle" style={{margin:"14px 0",color:"#365a46"}}>
                  <h2 id="giftTitle" style={{fontFamily:"Georgia, serif",fontWeight:400,fontSize:"clamp(21px, 2.2vw, 30px)",lineHeight:1.2,margin:0}}>
                    Un cahier qui porte son prénom et raconte ses premières découvertes
                  </h2>
                  <p style={{margin:"8px 0 14px",lineHeight:1.5,color:"#59483c"}}>
                    Pour {supplement} € de plus par cahier, offrez-lui son prénom sur la couverture, une lettre d’Ariam et un diplôme avec votre petit mot.
                  </p>
                  <div className="ariamGiftActions">
                    <style>{`
                      .ariamGiftActions { display:flex; flex-wrap:wrap; gap:8px 18px; align-items:flex-start; }
                      .ariamGiftActions details { max-width:100%; min-width:0; }
                      .ariamGiftActions summary { list-style:none; cursor:pointer; padding:12px 18px; background:#365a46; color:white; border-radius:24px; text-align:center; font-weight:600; line-height:1.4; }
                      .ariamGiftActions summary::-webkit-details-marker { display:none; }
                      .ariamGiftActions summary::after { content:" ＋"; }
                      .ariamGiftActions details[open] summary::after { content:" −"; }
                      .ariamGiftActions details[open] { width:100%; }
                      .ariamGiftActions details[open] summary { width:fit-content; }
                      .ariamGiftBooks { display:grid; grid-template-columns:repeat(auto-fit,minmax(min(100%,235px),1fr)); gap:12px; }
                      .ariamGiftBooks a { display:flex; align-items:center; gap:12px; padding:12px; text-align:left; color:#365a46; background:#faf6ee; border-radius:14px; }
                      .ariamGiftBooks a:hover strong, .ariamGiftBooks a:focus-visible strong { text-decoration:underline; }
                    `}</style>
                    <details>
                      <summary>Découvrir nos cahiers personnalisables</summary>
                      <p style={{margin:"14px 0 10px",lineHeight:1.5}}>Choisissez un cahier, puis cochez « Personnaliser mon cahier ». Les prix ci-dessous incluent la personnalisation, hors livraison.</p>
                      <div className="ariamGiftBooks">
                        {personalizedBooks.map(book => {
                          const slug = book.handle === "mon-cahier-dactivites-moyenne-section"
                            ? "mon-cahier-d-activites-moyenne-section" : book.handle;
                          const product = products.find(p => p.href === "/produits/" + slug);
                          if (!product) return null;
                          const item = catalog[book.handle];
                          return (
                            <Link key={book.handle} href={product.href}>
                              <Image sizes="64px" src={product.image} alt="" width={64} height={76} style={{width:64,height:76,objectFit:"contain"}} />
                              <span>
                                <strong>{book.title} →</strong><br />
                                <span style={{fontSize:14}}>{product.age}</span><br />
                                {item ? euros(item.price + supplement) : "Voir la disponibilité"}
                              </span>
                            </Link>
                          );
                        })}
                      </div>
                    </details>
                    <a href="#univers" style={{padding:"12px 0",fontWeight:600,lineHeight:1.5,textDecoration:"underline"}}>Voir la vidéo · 1 min ↓</a>
                    {showDuos && <a href="#duos" style={{padding:"12px 0",lineHeight:1.5,fontWeight:600,textDecoration:"underline"}}>
                      {availableDuos.length===1?"Voir le duo à":"Voir les duos dès"} {euros(minimum)} ↓
                    </a>}
                  </div>
                </section>
              )}
              <div id="ages" role="group" aria-label="Filtrer par âge" className="ageChoices">
                {["", "Dès 12 mois", "À partir de 18 mois", "3 - 4 ans", "4 - 5 ans"].map(value =>
                  <button type="button" key={value} aria-pressed={age === value}
                    onClick={() => { setAge(value); if (!value) setQuery(""); }}>
                    {value === "À partir de 18 mois" ? "Dès 18 mois" : value || "Tout voir"}
                  </button>
                )}
              </div>

              <details style={{ margin: "12px 0", color: "#385444", lineHeight: 1.65 }}>
                <summary style={{ cursor: "pointer", fontWeight: 600 }}>Quel cahier choisir pour mon enfant ?</summary>
                <ul style={{ paddingLeft: 22 }}>
                  <li>Dès 12 mois, <Link href="/produits/mon-premier-imagier"><u>mon premier imagier</u></Link> pour montrer et nommer les objets.</li>
                  <li>Dès 18 mois, <Link href="/produits/mon-busy-book"><u>mon Busy Book</u></Link> pour manipuler les pièces et associer les images.</li>
                  <li>Pour la maternelle, choisissez le cahier de sa classe, <Link href="/produits/mon-cahier-d-activites-petite-section"><u>Petite Section</u></Link> ou <Link href="/produits/mon-cahier-d-activites-moyenne-section"><u>Moyenne Section</u></Link>.</li>
                </ul>
              </details>
              {(query || age) && <p role="status">{matches.length === 0 ? "Aucun résultat. Essaie un âge ou un autre mot." : matches.length + " résultat(s)"}</p>}
            </div>

            <div className="realProductGrid">
              {matches.map((product, index) => (
                <ProductCard first={index === 0} key={product.id} product={product} price={prices[product.href]} />
              ))}
            </div>
          </div>
        </section>

        {showDuos && !age && !query && <section id="duos" className="container" style={{paddingBlock:32,scrollMarginTop:100}}>
          <h2 style={{fontFamily:"Georgia, serif",fontSize:30,color:"#365a46",marginBottom:16}}>Nos duos pour jouer sans écran</h2>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,320px),1fr))",gap:18}}>
          {availableDuos.map(d=>{
            const pair=d.handles.flatMap((handle,i)=>{
              const p=products.find(x=>x.href==="/produits/"+handle);
              const v=catalog[handle];
              if(!p||!v||(!preview&&v.variantId!==d.ids[i]))return [];
              return [{...v,title:p.title,image:p.image,handle,quantity:1}];
            });
            if(pair.length!==2)return null;
            const full=pair[0].price+pair[1].price;
            const available=pair.every(p=>items.reduce((sum,x)=>sum+(x.variantId===p.variantId?x.quantity:0),0)<p.maxQuantity);
            return <article key={d.title} style={{padding:24,borderRadius:20,background:"#f7f4eb",color:"#365a46"}}>
              <p>{d.age}</p><h3 style={{fontSize:22,marginBlock:10}}>{d.title}</h3>
              <div style={{display:"flex",gap:12}}>{pair.map(p=><Link key={p.handle} href={"/produits/"+p.handle} style={{flex:1,fontSize:14,textDecoration:"underline"}}>
                <Image width={320} height={148} sizes="(max-width: 600px) 42vw, 280px" src={p.image} alt="" style={{width:"100%",height:148,objectFit:"contain",display:"block",marginBottom:8}}/>{p.title}</Link>)}</div>
              <p style={{marginBlock:16}}><strong style={{fontSize:24}}>{euros(full-d.discount/100)}</strong> · Vous économisez {euros(d.discount/100)}</p>
              <button type="button" disabled={!available} style={{background:"#365a46",color:"white",borderRadius:28,padding:"13px 20px",opacity:available?1:0.55,cursor:available?"pointer":"default"}} onClick={()=>{
                pair.forEach(addItem);setAdded(d.title);void trackCart("add_to_cart",pair);
              }}>{available?"Ajouter le duo au panier":"Quantité disponible atteinte"}</button>
              <div role="status">{added===d.title&&pair.every(p=>items.some(i=>i.variantId===p.variantId))&&<Link href="/panier"><u>Duo ajouté · Voir mon panier →</u></Link>}</div>
            </article>
          })}</div>
          <p style={{marginTop:16}}>Remise automatique par paire complète, même pour les articles ajoutés séparément. Si elle fait passer votre panier sous 49 €, nous la limitons pour conserver la livraison standard offerte en France.</p>
        </section>}
        {!age && !query && <section id="avis" className="container" aria-labelledby="avis-title" style={{paddingBlock:32}}>
          <p className="eyebrow">VOS RETOURS</p>
          <h2 id="avis-title" style={{fontFamily:"Georgia, serif",fontSize:30,color:"#365a46",marginBottom:16}}>Les parents nous font confiance</h2>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,260px),1fr))",gap:16}}>
            {[
              "Un très grand merci pour votre livret, mon fils a adoré et a voulu tout faire dès que je suis rentrée de l’école.",
              "Ils sont géniaux beau travail à vous ils sont bien soignés bien coloré et l’emballage également 🙌🏻🥰.",
              "Mon fils aime beaucoup merci encore ☺️"
            ].map((quote,i)=><figure key={i} style={{margin:0,padding:24,borderRadius:18,background:"#f7f4eb",color:"#365a46"}}>
              <blockquote style={{margin:0,lineHeight:1.7}}>« {quote} »</blockquote>
              <figcaption style={{marginTop:14,fontSize:14,color:"#59483c"}}>Témoignage client</figcaption>
            </figure>)}
          </div>
        </section>}
        <section className="ariamStory" id="univers" tabIndex={-1} style={{scrollMarginTop:16}}>
          <p className="eyebrow">NOTRE UNIVERS</p>
          <h2>Une minute avec nos cahiers</h2>
          <figure style={{margin:"1.25rem auto",maxWidth:420}}>
            <video controls playsInline preload="none" poster="/ariam.jpg" width="480" height="480"
              aria-label="Une minute d’activités en famille" aria-describedby="demo-description"
              style={{display:"block",width:"100%",height:"auto",borderRadius:18,background:"#eee9dd"}}>
              <source src="/ariam.mp4" type="video/mp4"/>
              <a href="/ariam.mp4">Ouvrir la vidéo</a>
            </video>
            <figcaption id="demo-description" style={{marginTop:12,lineHeight:1.55}}>
              En une minute, regardez un enfant associer les formes et les couleurs et s’exercer à tracer des chiffres et des lettres.
            </figcaption>
          </figure>
          <p>Sur la page des véhicules du Busy Book, votre enfant détache le bateau et le pose sur les vagues. La fois suivante, demandez-lui qui voyage à bord.</p>
          <p>Nous fabriquons chaque cahier en France, de la première esquisse à l’assemblage. Nous préparons votre commande en <Link href="/livraison"><u>2 à 5 jours ouvrés avant expédition</u></Link>.</p>
          <p><Link href="/notre-histoire">Découvrir notre histoire et la fabrication des cahiers →</Link></p>
          <Link href="/produits/mon-busy-book">Découvrir les 28 activités du Busy Book →</Link>
        </section>
      </main>

      <footer className="siteFooter">
        <div className="container footerGrid">
          <div className="footerBrand">
            <img
              src="/logo-ariam.jpeg"
              alt="Les cahiers d'Ariam"
              className="footerLogo"
            />

            <p>
              Des cahiers et supports éducatifs pensés pour accompagner les
              enfants dans leurs découvertes et leurs apprentissages.
            </p>
          </div>

          <FooterColumn
            title="Les cahiers"
            links={[
              {
                label: "Mon Busy Book",
                href: "/produits/mon-busy-book",
              },
              {
                label: "Mon premier imagier",
                href: "/produits/mon-premier-imagier",
              },
              {
                label: "Petite Section",
                href: "/produits/mon-cahier-d-activites-petite-section",
              },
              {
                label: "Moyenne Section",
                href: "/produits/mon-cahier-d-activites-moyenne-section",
              },
              {
                label: "Fruits & légumes",
                href: "/produits/mon-premier-imagier-fruits-legumes",
              },
              {
                label: "Animaux & véhicules",
                href: "/produits/mon-premier-imagier-animaux-vehicules",
              },
              {
                label: "Imagier interactif",
                href: "/produits/mon-premier-imagier-interactif",
              },
              {
                label: "Pack affiches",
                href: "/produits/pack-affiches-dapprentissage",
              },
            ]}
          />

          <FooterColumn
            title="Fournitures"
            links={[
              {
                label: "Toutes les fournitures",
                href: "/fournitures",
              },
              {
                label: "Écriture & dessin",
                href: "/fournitures",
              },
              {
                label: "Activités créatives",
                href: "/fournitures",
              },
              {
                label: "Accessoires pour cahiers",
                href: "/fournitures",
              },
            ]}
          />

          <FooterColumn
            title="Informations"
            links={[
              {
                label: "Livraison & délais",
                href: "/livraison",
              },
              {
                label: "Paiement sécurisé",
                href: "/paiement",
              },
              { label: "Retours et rétractation", href: "/retours" },
            ]}
          />

          <FooterColumn
            title="Nous contacter"
            links={[
              {
                label: "Contact",
                href: "/contact",
              },
              {
                label: "Instagram",
                href: "https://www.instagram.com/les_cahiers_de_ariam/",
                external: true,
              },
              {
                label: "Notre histoire", href: "/notre-histoire",
              },
              {
                label: "Conseils aux parents", href: "/conseils",
              },
              {
                label: "FAQ",
                href: "/faq",
              },
            ]}
          />
        </div>

        <div className="footerBottom">
          <div className="container footerBottomInner">
            <span>© 2026 Les cahiers d&apos;Ariam</span>

            <span>Apprendre • manipuler • découvrir</span>
          </div>
        </div>
      </footer>
    </>
  );
}

function ProductCard({ product, price, first }: { first: boolean; product: Product; price?: string }) {
  const [showSecondImage, setShowSecondImage] = useState(false);

  const displayedImage =
    showSecondImage && product.secondImage
      ? product.secondImage
      : product.image;

  return (
    <article className="productCard">
      <Link
        href={product.href}
        className="productImageLink"
        aria-label={product.title}
      >
        <div className="productImageWrapper">
          <Image
            fill
            sizes="(max-width: 768px) 95vw, (max-width: 1100px) 46vw, 420px"
            loading={first ? "eager" : "lazy"}
            fetchPriority={first ? "high" : "auto"}
            src={displayedImage}
            alt={product.title}
            className="productImage"
          />

          {product.badge && (
            <span className="productBadge">{product.badge}</span>
          )}
        </div>
      </Link>

      {product.secondImage && (
        <div className="productImageControls">
          <button
            type="button"
            className={!showSecondImage ? "imageDot active" : "imageDot"}
            aria-label="Voir la couverture"
            onClick={() => setShowSecondImage(false)}
          />

          <button
            type="button"
            className={showSecondImage ? "imageDot active" : "imageDot"}
            aria-label="Voir l'intérieur"
            onClick={() => setShowSecondImage(true)}
          />
        </div>
      )}

      <div className="productInfo">
        <p className="productAge">{product.age}</p>

        <h2>
          <Link href={product.href}>{product.title}</Link>
        </h2>

        {price && <p style={{ fontSize: "1.15rem", fontWeight: 700, color: "#403228", margin: "8px 0" }}>{price}</p>}
        <p className="productSubtitle">{product.subtitle}</p>

        <Link href={product.href} className="productDiscoverLink">
          Découvrir →
        </Link>
      </div>
    </article>
  );
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: {
    label: string;
    href: string;
    external?: boolean;
  }[];
}) {
  return (
    <div className="footerColumn">
      <h2>{title}</h2>

      <ul>
        {links.map((link) => (
          <li key={`${title}-${link.label}`}>
            {link.external ? (
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {link.label}
              </a>
            ) : (
              <Link href={link.href}>{link.label}</Link>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

function SearchIcon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </svg>
  );
}

function AccountIcon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="8" r="4" />
      <path d="M5 21c0-4 3-7 7-7s7 3 7 7" />
    </svg>
  );
}