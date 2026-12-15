import Discovery from "@/app/components/Discovery";

export const metadata = {
  title: "Mon premier imagier interactif | Dès 12 mois",
  description: "Observer, choisir, associer. Votre enfant apprend à rapprocher des objets familiers en manipulant les éléments de son imagier.",
  openGraph: {"title":"Mon premier imagier interactif | Dès 12 mois","description":"Observer, choisir, associer. Votre enfant apprend à rapprocher des objets familiers en manipulant les éléments de son imagier.","images":["/products/premier-imagier-interieur.png"],"url":"/produits/mon-premier-imagier-interactif"},
  twitter: {"title":"Mon premier imagier interactif | Dès 12 mois","description":"Observer, choisir, associer. Votre enfant apprend à rapprocher des objets familiers en manipulant les éléments de son imagier.","images":["/products/premier-imagier-interieur.png"],"card":"summary_large_image"},
  alternates: { canonical: "/produits/mon-premier-imagier-interactif" },
};

export default function Page(){
  return <Discovery path="/produits/mon-premier-imagier-interactif"
    handle="mon-premier-imagier-interactif"
    images={[
  {
    "src": "/products/premier-imagier-interieur.png",
    "alt": "Mon premier imagier interactif"
  }
]}
    text={[
  "Mon premier imagier interactif",
  "Dès 12 mois",
  "Les premières associations",
  "Observer, choisir, associer. Votre enfant apprend à rapprocher des objets familiers en manipulant les éléments de son imagier.",
  "Une paire à la fois",
  "Montrez deux images et nommez-les. Cherchez ensuite avec votre enfant celle qui accompagne le mieux un geste familier, comme se chausser.",
  "Quelle différence avec un imagier classique ?",
  "Le premier imagier invite à regarder et à nommer. La version interactive ajoute la manipulation et le jeu d’association.",
  "Qu’est-ce qui va avec… ?"
]}
    rounds={[
  [
    "Avec la chaussette, que met-on au pied ?",
    "👟 Chaussure",
    "🥄 Cuillère",
    "🧢 Casquette"
  ],
  [
    "Avec le bol, que prend-on pour manger la soupe ?",
    "🥄 Cuillère",
    "🧸 Ourson",
    "🧦 Chaussette"
  ],
  [
    "Avec le dentifrice, que prend-on ?",
    "🪥 Brosse à dents",
    "⚽ Ballon",
    "📕 Livre"
  ]
]}
  />;
}
