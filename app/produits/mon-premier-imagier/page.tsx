import Discovery from "@/app/components/Discovery";

export const metadata = {
  title: "Mon premier imagier | Dès 12 mois",
  description: "Un objet familier, un mot, une petite conversation. Feuilletez les images ensemble et invitez votre enfant à montrer ce qu’il reconnaît.",
  openGraph: {"title":"Mon premier imagier | Dès 12 mois","description":"Un objet familier, un mot, une petite conversation. Feuilletez les images ensemble et invitez votre enfant à montrer ce qu’il reconnaît.","images":["/products/premier-imagier-12-mois.png"],"url":"/produits/mon-premier-imagier"},
  twitter: {"title":"Mon premier imagier | Dès 12 mois","description":"Un objet familier, un mot, une petite conversation. Feuilletez les images ensemble et invitez votre enfant à montrer ce qu’il reconnaît.","images":["/products/premier-imagier-12-mois.png"],"card":"summary_large_image"},
  alternates: { canonical: "/produits/mon-premier-imagier" },
};

export default function Page(){
  return <Discovery path="/produits/mon-premier-imagier"
    handle="mon-premier-imagier"
    images={[
  {
    "src": "/products/premier-imagier-12-mois.png",
    "alt": "Mon premier imagier"
  },
  {
    "src": "/products/premier-imagier-interieur.png",
    "alt": "Mon premier imagier · aperçu intérieur"
  }
]}
    text={[
  "Mon premier imagier",
  "Dès 12 mois",
  "Les mots du quotidien",
  "Un objet familier, un mot, une petite conversation. Feuilletez les images ensemble et invitez votre enfant à montrer ce qu’il reconnaît.",
  "Du livre à la maison",
  "Choisissez une image, nommez-la lentement, puis cherchez le même objet dans la pièce. Inversez les rôles et laissez votre enfant choisir la page.",
  "Faut-il déjà savoir parler ?",
  "Non. Un regard ou un geste suffit pour participer. Dites le mot à voix haute et laissez le temps de répondre.",
  "Montre-moi…"
]}
    rounds={[
  [
    "Où est la chaussure ?",
    "👟 Chaussure",
    "🧸 Ourson",
    "🥄 Cuillère"
  ],
  [
    "Où est la cuillère ?",
    "🥄 Cuillère",
    "🧢 Casquette",
    "⚽ Ballon"
  ],
  [
    "Où est le ballon ?",
    "⚽ Ballon",
    "👟 Chaussure",
    "📕 Livre"
  ]
]}
  />;
}
