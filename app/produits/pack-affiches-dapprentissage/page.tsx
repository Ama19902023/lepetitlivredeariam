import Discovery from "@/app/components/Discovery";

export const metadata = {
  title: "Pack affiches d’apprentissage | Affiches éducatives",
  description: "Des repères visuels à regarder chaque jour. Utilisez les affiches pour retrouver une couleur, reconnaître une lettre ou compter les objets qui vous entourent.",
  openGraph: {"title":"Pack affiches d’apprentissage | Affiches éducatives","description":"Des repères visuels à regarder chaque jour. Utilisez les affiches pour retrouver une couleur, reconnaître une lettre ou compter les objets qui vous entourent.","images":["/products/supports-apprentissage.png"],"url":"/produits/pack-affiches-dapprentissage"},
  twitter: {"title":"Pack affiches d’apprentissage | Affiches éducatives","description":"Des repères visuels à regarder chaque jour. Utilisez les affiches pour retrouver une couleur, reconnaître une lettre ou compter les objets qui vous entourent.","images":["/products/supports-apprentissage.png"],"card":"summary_large_image"},
  alternates: { canonical: "/produits/pack-affiches-dapprentissage" },
};

export default function Page(){
  return <Discovery path="/produits/pack-affiches-dapprentissage"
    handle="pack-affiches-dapprentissage"
    images={[
  {
    "src": "/products/supports-apprentissage.png",
    "alt": "Pack affiches d’apprentissage"
  }
]}
    text={[
  "Pack affiches d’apprentissage",
  "Affiches éducatives",
  "Formes, couleurs, lettres et chiffres",
  "Des repères visuels à regarder chaque jour. Utilisez les affiches pour retrouver une couleur, reconnaître une lettre ou compter les objets qui vous entourent.",
  "Un petit défi chaque matin",
  "Choisissez une couleur sur une affiche. Qui trouvera le premier trois objets de cette couleur dans la pièce ? Le lendemain, essayez une lettre.",
  "Où installer les affiches ?",
  "Choisissez un endroit bien éclairé à hauteur de regard de votre enfant et fixez les affiches avec un support adapté au mur.",
  "Le défi des affiches"
]}
    rounds={[
  [
    "Quelle couleur a le soleil sur ce dessin ? ☀️",
    "🟡 Jaune",
    "🟢 Vert",
    "🔵 Bleu"
  ],
  [
    "Quelle lettre commence le mot « avion » ?",
    "A",
    "V",
    "O"
  ],
  [
    "Quel chiffre vient après 3 ?",
    "4",
    "2",
    "5"
  ]
]}
  />;
}
