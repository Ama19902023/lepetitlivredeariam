import Discovery from "@/app/components/Discovery";

export const metadata = {
  title: "Mon cahier d’activités Petite Section | 3 – 4 ans",
  description: "Des activités de graphisme, d’observation et d’association pour explorer les premiers apprentissages de maternelle. Votre enfant découvre aussi les lettres à son rythme.",
  openGraph: {"title":"Mon cahier d’activités Petite Section | 3 – 4 ans","description":"Des activités de graphisme, d’observation et d’association pour explorer les premiers apprentissages de maternelle. Votre enfant découvre aussi les lettres à son rythme.","images":["/products/petite-section-3-4-ans.png"],"url":"/produits/mon-cahier-d-activites-petite-section"},
  twitter: {"title":"Mon cahier d’activités Petite Section | 3 – 4 ans","description":"Des activités de graphisme, d’observation et d’association pour explorer les premiers apprentissages de maternelle. Votre enfant découvre aussi les lettres à son rythme.","images":["/products/petite-section-3-4-ans.png"],"card":"summary_large_image"},
  alternates: { canonical: "/produits/mon-cahier-d-activites-petite-section" },
};

export default function Page(){
  return <Discovery path="/produits/mon-cahier-d-activites-petite-section"
    handle="mon-cahier-d-activites-petite-section"
    images={[
  {
    "src": "/products/petite-section-3-4-ans.png",
    "alt": "Mon cahier d’activités Petite Section"
  },
  {
    "src": "/products/petite-section-interieur.jpg",
    "alt": "Mon cahier d’activités Petite Section · aperçu intérieur"
  }
]}
    text={[
  "Mon cahier d’activités Petite Section",
  "3 – 4 ans",
  "Petite Section",
  "Des activités de graphisme, d’observation et d’association pour explorer les premiers apprentissages de maternelle. Votre enfant découvre aussi les lettres à son rythme.",
  "La chasse aux formes",
  "Cherchez un rond autour de vous. Une assiette, une horloge ou un couvercle ? Proposez ensuite de suivre son contour avec le doigt.",
  "Comment commencer le graphisme ?",
  "Montrez le geste lentement et proposez de suivre le tracé du doigt avant de passer au crayon.",
  "Retrouve la forme"
]}
    rounds={[
  [
    "Quelle forme est ronde ?",
    "● Disque",
    "▲ Triangle",
    "■ Carré"
  ],
  [
    "Quelle forme a trois côtés ?",
    "▲ Triangle",
    "■ Carré",
    "● Disque"
  ],
  [
    "Quelle forme a quatre côtés égaux et quatre angles droits ?",
    "■ Carré",
    "● Disque",
    "▲ Triangle"
  ]
]}
  />;
}
