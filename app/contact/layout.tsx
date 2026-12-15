export const metadata = {
  "title": "Contact",
  "description": "Une question sur un imagier, un cahier de maternelle ou votre commande ? Écrivez-nous.",
  "alternates": {
    "canonical": "/contact"
  },
  "openGraph": {
    "title": "Contacter Les cahiers d’Ariam",
    "description": "Une question sur un imagier, un cahier de maternelle ou votre commande ? Écrivez-nous.",
    "url": "/contact",
    "images": [
      "/logo-ariam.jpeg"
    ]
  },
  "twitter": {
    "title": "Contacter Les cahiers d’Ariam",
    "description": "Une question sur un imagier, un cahier de maternelle ou votre commande ? Écrivez-nous.",
    "images": [
      "/logo-ariam.jpeg"
    ]
  }
};

export default function ContactLayout({children}:{children:React.ReactNode}) { return <>{children}</>; }
