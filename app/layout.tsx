import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import CartProvider from "./components/CartProvider";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.lescahiersdeariam.fr"),

  title: {
    default: "Les cahiers d’Ariam | Cahiers éducatifs pour enfants",
    template: "%s | Les cahiers d’Ariam",
  },

  description:
    "Découvrez Les cahiers d’Ariam : cahiers éducatifs, imagiers, busy books, supports d’apprentissage et activités pour accompagner les enfants dès 12 mois.",

  keywords: [
    "Les cahiers d’Ariam",
    "cahiers éducatifs",
    "cahier activité enfant",
    "busy book",
    "imagier bébé",
    "imagier enfant",
    "activité maternelle",
    "activité petite section",
    "apprentissage enfant",
    "fournitures enfant",
  ],

  authors: [
    {
      name: "Les cahiers d’Ariam",
      url: "https://www.lescahiersdeariam.fr",
    },
  ],

  creator: "Les cahiers d’Ariam",
  publisher: "Les cahiers d’Ariam",

  alternates: {
    canonical: "https://www.lescahiersdeariam.fr",
  },

  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: "https://www.lescahiersdeariam.fr",
    siteName: "Les cahiers d’Ariam",
    title: "Les cahiers d’Ariam | Cahiers éducatifs pour enfants",
    description:
      "Cahiers éducatifs, imagiers, busy books et supports d’apprentissage pour accompagner les enfants dans leurs découvertes.",
    images: [
      {
        url: "/logo-ariam.jpeg",
        width: 1200,
        height: 1200,
        alt: "Les cahiers d’Ariam",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Les cahiers d’Ariam | Cahiers éducatifs pour enfants",
    description:
      "Cahiers éducatifs, imagiers, busy books et supports d’apprentissage pour enfants.",
    images: ["/logo-ariam.jpeg"],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-PFB9DEQXLG"
          strategy="afterInteractive"
        />

        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];

            function gtag() {
              dataLayer.push(arguments);
            }

            gtag('js', new Date());

            gtag('config', 'G-PFB9DEQXLG');
          `}
        </Script>

        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}