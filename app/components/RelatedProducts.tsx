import Link from "next/link";

const products = {
  "mon-cahier-d-activites-moyenne-section": { title: "Moyenne Section · 4 à 5 ans", activity: "Poursuivre les activités de maternelle" },
  "mon-busy-book": { title: "Mon Busy Book · Dès 18 mois", activity: "Manipuler les pièces et associer les formes" },
  "mon-premier-imagier": { title: "Mon premier imagier · Dès 12 mois", activity: "Montrer et nommer les objets du quotidien" },
  "mon-premier-imagier-fruits-legumes": { title: "Fruits et légumes · Dès 12 mois", activity: "Retrouver les aliments du marché" },
  "mon-premier-imagier-animaux-vehicules": { title: "Animaux et véhicules · Dès 12 mois", activity: "Reconnaître les animaux et les véhicules" },
  "mon-cahier-d-activites-petite-section": { title: "Petite Section · 3 à 4 ans", activity: "Découvrir les activités de maternelle" },
  "mon-premier-imagier-interactif": { title: "Imagier interactif · Dès 12 mois", activity: "Jouer à associer les objets familiers" },
  "pack-affiches-dapprentissage": { title: "Affiches d’apprentissage", activity: "Afficher des repères dans la chambre" },
};
type Slug = keyof typeof products;
const choices: Record<string, Slug[]> = {
  "/produits/mon-cahier-d-activites-moyenne-section": ["mon-cahier-d-activites-petite-section","pack-affiches-dapprentissage"],
  "/produits/mon-busy-book": ["mon-premier-imagier-animaux-vehicules","mon-premier-imagier-interactif"],
  "/produits/mon-premier-imagier": ["mon-premier-imagier-interactif","mon-busy-book"],
  "/produits/mon-premier-imagier-fruits-legumes": ["mon-premier-imagier-animaux-vehicules","mon-premier-imagier"],
  "/produits/mon-premier-imagier-animaux-vehicules": ["mon-premier-imagier-fruits-legumes","mon-busy-book"],
  "/produits/mon-cahier-d-activites-petite-section": ["mon-cahier-d-activites-moyenne-section","pack-affiches-dapprentissage"],
  "/produits/mon-premier-imagier-interactif": ["mon-premier-imagier","mon-premier-imagier-fruits-legumes"],
  "/produits/pack-affiches-dapprentissage": ["mon-cahier-d-activites-petite-section","mon-cahier-d-activites-moyenne-section"],
};

export default function RelatedProducts({path}: {path:string}) {
  if (!choices[path]) return null;
  return <section aria-labelledby="related-title" style={{width:"min(1100px, calc(100% - 40px))",margin:"24px auto 36px"}}>
    <h2 id="related-title" style={{fontSize:24,color:"#375942",marginBottom:16}}>D’autres idées pour jouer sans écran</h2>
    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(100%, 300px),1fr))",gap:14}}>
      {choices[path].map(slug => <Link key={slug} href={"/produits/"+slug} style={{padding:20,borderRadius:18,background:"#f8f5ed",color:"#365a46",textDecoration:"none"}}>
        <strong style={{display:"block",marginBottom:8,textDecoration:"underline",textUnderlineOffset:4}}>{products[slug].title} →</strong>
        <span style={{color:"#493c30"}}>{products[slug].activity}</span>
      </Link>)}
    </div>
  </section>;
}
