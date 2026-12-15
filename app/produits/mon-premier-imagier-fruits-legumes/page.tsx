import Discovery from "@/app/components/Discovery";

export const metadata = {
  title: "Mon premier imagier – Fruits & légumes | Dès 12 mois",
  description: "Du panier de courses à l’assiette, retrouvez en images les fruits et légumes du quotidien. Comparez ensemble leurs couleurs et leurs formes.",
  openGraph: {"title":"Mon premier imagier – Fruits & légumes | Dès 12 mois","description":"Du panier de courses à l’assiette, retrouvez en images les fruits et légumes du quotidien. Comparez ensemble leurs couleurs et leurs formes.","images":["/products/imagiers-fruits-legumes.png"],"url":"/produits/mon-premier-imagier-fruits-legumes"},
  twitter: {"title":"Mon premier imagier – Fruits & légumes | Dès 12 mois","description":"Du panier de courses à l’assiette, retrouvez en images les fruits et légumes du quotidien. Comparez ensemble leurs couleurs et leurs formes.","images":["/products/imagiers-fruits-legumes.png"],"card":"summary_large_image"},
  alternates: { canonical: "/produits/mon-premier-imagier-fruits-legumes" },
};

export default function Page(){
  return <Discovery path="/produits/mon-premier-imagier-fruits-legumes"
    handle="mon-premier-imagier-fruits-legumes"
    images={[
  {
    "src": "/products/imagiers-fruits-legumes.png",
    "alt": "Mon premier imagier – Fruits & légumes"
  }
]}
    text={[
  "Mon premier imagier – Fruits & légumes",
  "Dès 12 mois",
  "Les mots du marché",
  "Du panier de courses à l’assiette, retrouvez en images les fruits et légumes du quotidien. Comparez ensemble leurs couleurs et leurs formes.",
  "Au retour du marché",
  "Posez un fruit devant votre enfant et cherchez ensemble son image. Dites son nom, puis cherchez un autre aliment de la même couleur.",
  "Quand utiliser cet imagier ?",
  "Au retour des courses ou en préparant le repas, choisissez un seul aliment à retrouver ensemble.",
  "Dans mon panier"
]}
    rounds={[
  [
    "Quel fruit est jaune et courbé ?",
    "🍌 Banane",
    "🍓 Fraise",
    "🥕 Carotte"
  ],
  [
    "Quel légume orange pousse sous terre ?",
    "🥕 Carotte",
    "🍇 Raisin",
    "🍐 Poire"
  ],
  [
    "Quel fruit pousse en grappe ?",
    "🍇 Raisin",
    "🍋 Citron",
    "🥒 Concombre"
  ]
]}
  />;
}
