import Discovery from "@/app/components/Discovery";

export const metadata = {
  title: "Mon premier imagier – Animaux & véhicules | Dès 12 mois",
  description: "Un miaulement, un moteur, un battement d’ailes… Partez des bruits que votre enfant aime imiter pour donner un nom aux animaux et aux véhicules.",
  openGraph: {"title":"Mon premier imagier – Animaux & véhicules | Dès 12 mois","description":"Un miaulement, un moteur, un battement d’ailes… Partez des bruits que votre enfant aime imiter pour donner un nom aux animaux et aux véhicules.","images":["/products/imagiers-animaux-vehicules.png"],"url":"/produits/mon-premier-imagier-animaux-vehicules"},
  twitter: {"title":"Mon premier imagier – Animaux & véhicules | Dès 12 mois","description":"Un miaulement, un moteur, un battement d’ailes… Partez des bruits que votre enfant aime imiter pour donner un nom aux animaux et aux véhicules.","images":["/products/imagiers-animaux-vehicules.png"],"card":"summary_large_image"},
  alternates: { canonical: "/produits/mon-premier-imagier-animaux-vehicules" },
};

export default function Page(){
  return <Discovery path="/produits/mon-premier-imagier-animaux-vehicules"
    handle="mon-premier-imagier-animaux-vehicules"
    images={[
  {
    "src": "/products/imagiers-animaux-vehicules.png",
    "alt": "Mon premier imagier – Animaux & véhicules"
  }
]}
    text={[
  "Mon premier imagier – Animaux & véhicules",
  "Dès 12 mois",
  "Les animaux et les transports",
  "Un miaulement, un moteur, un battement d’ailes… Partez des bruits que votre enfant aime imiter pour donner un nom aux animaux et aux véhicules.",
  "Un imagier à écouter aussi",
  "Imitez le bruit d’un animal puis laissez votre enfant le rechercher sur la page. Au tour suivant, il fait le bruit et vous cherchez.",
  "Comment jouer sans lire ?",
  "Faites un son et laissez votre enfant pointer une image. Dites ensuite le nom ensemble.",
  "Qui fait ce bruit ?"
]}
    rounds={[
  [
    "Qui fait miaou ?",
    "🐱 Chat",
    "🐮 Vache",
    "🚗 Voiture"
  ],
  [
    "Qui fait tchou-tchou ?",
    "🚂 Train",
    "🐶 Chien",
    "🚲 Vélo"
  ],
  [
    "Qui fait meuh ?",
    "🐮 Vache",
    "🚁 Hélicoptère",
    "🐱 Chat"
  ]
]}
  />;
}
