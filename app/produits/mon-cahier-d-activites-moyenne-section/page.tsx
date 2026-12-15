import Discovery from "@/app/components/Discovery";

export const metadata = {
  title: "Mon cahier d’activités Moyenne Section | 4 – 5 ans",
  description: "Des lettres à repérer, des quantités à comparer et des tracés à suivre. Le cahier aborde aussi la logique, les émotions, les saisons et la découverte du monde.",
  openGraph: {"title":"Mon cahier d’activités Moyenne Section | 4 – 5 ans","description":"Des lettres à repérer, des quantités à comparer et des tracés à suivre. Le cahier aborde aussi la logique, les émotions, les saisons et la découverte du monde.","images":["/products/moyenne-section-4-5-ans.jpeg"],"url":"/produits/mon-cahier-d-activites-moyenne-section"},
  twitter: {"title":"Mon cahier d’activités Moyenne Section | 4 – 5 ans","description":"Des lettres à repérer, des quantités à comparer et des tracés à suivre. Le cahier aborde aussi la logique, les émotions, les saisons et la découverte du monde.","images":["/products/moyenne-section-4-5-ans.jpeg"],"card":"summary_large_image"},
  alternates: { canonical: "/produits/mon-cahier-d-activites-moyenne-section" },
};

export default function Page(){
  return <Discovery path="/produits/mon-cahier-d-activites-moyenne-section"
    handle="mon-cahier-dactivites-moyenne-section"
    images={[
  {
    "src": "/products/moyenne-section-4-5-ans.jpeg",
    "alt": "Mon cahier d’activités Moyenne Section"
  },
  {
    "src": "/products/moyenne-section-accessoires.jpeg",
    "alt": "Mon cahier d’activités Moyenne Section · accessoires"
  },
  {
    "src": "/products/moyenne-section-interieur.jpeg",
    "alt": "Mon cahier d’activités Moyenne Section · aperçu intérieur"
  }
]}
    text={[
  "Mon cahier d’activités Moyenne Section",
  "4 – 5 ans",
  "Moyenne Section",
  "Des lettres à repérer, des quantités à comparer et des tracés à suivre. Le cahier aborde aussi la logique, les émotions, les saisons et la découverte du monde.",
  "Compter en pointant",
  "Invitez votre enfant à toucher chaque objet une seule fois en comptant à voix haute. Changez les objets de place puis recomptez ensemble.",
  "Comment varier les apprentissages ?",
  "Alternez les activités sur les nombres avec le graphisme, la reconnaissance des lettres et les jeux d’observation.",
  "Compte avec moi"
]}
    rounds={[
  [
    "Combien de pommes ? 🍎 🍎",
    "2",
    "3",
    "1"
  ],
  [
    "Combien de poires ? 🍐 🍐 🍐",
    "3",
    "2",
    "4"
  ],
  [
    "Combien de citrons ? 🍋 🍋 🍋 🍋",
    "4",
    "3",
    "5"
  ]
]}
  />;
}
