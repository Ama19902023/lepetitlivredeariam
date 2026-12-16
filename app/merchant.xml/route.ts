import { getShopifyProducts } from "@/lib/shopify";

export const dynamic = "force-dynamic";
const origin = "https://www.lescahiersdeariam.fr";
// Keep Merchant Center offer IDs stable, including leading zeros.
const catalog = [
  {
    "id": "0679113113",
    "handle": "mon-premier-imagier",
    "path": "/produits/mon-premier-imagier",
    "image": "/products/premier-imagier-12-mois.png",
    "description": "Un objet familier, un mot, une petite conversation. Feuilletez les images ensemble et invitez votre enfant à montrer ce qu’il reconnaît."
  },
  {
    "id": "1148567907",
    "handle": "mon-cahier-d-activites-petite-section",
    "path": "/produits/mon-cahier-d-activites-petite-section",
    "image": "/products/petite-section-3-4-ans.png",
    "description": "Des activités de graphisme, d’observation et d’association pour explorer les premiers apprentissages de maternelle. Votre enfant découvre aussi les lettres à son rythme."
  },
  {
    "id": "3596525780",
    "handle": "mon-premier-imagier-animaux-vehicules",
    "path": "/produits/mon-premier-imagier-animaux-vehicules",
    "image": "/products/imagiers-animaux-vehicules.png",
    "description": "Un miaulement, un moteur, un battement d’ailes… Partez des bruits que votre enfant aime imiter pour donner un nom aux animaux et aux véhicules."
  },
  {
    "id": "9265068193",
    "handle": "mon-premier-imagier-fruits-legumes",
    "path": "/produits/mon-premier-imagier-fruits-legumes",
    "image": "/products/imagiers-fruits-legumes.png",
    "description": "Du panier de courses à l’assiette, retrouvez en images les fruits et légumes du quotidien. Comparez ensemble leurs couleurs et leurs formes."
  },
  {
    "id": "0164075171",
    "handle": "pack-affiches-dapprentissage",
    "path": "/produits/pack-affiches-dapprentissage",
    "image": "/products/supports-apprentissage.png",
    "description": "Des repères visuels à regarder chaque jour. Utilisez les affiches pour retrouver une couleur, reconnaître une lettre ou compter les objets qui vous entourent."
  },
  {
    "id": "1620716751",
    "handle": "mon-busy-book",
    "path": "/produits/mon-busy-book",
    "image": "/products/busy-book-18-mois.png",
    "description": "Mon Busy Book dès 18 mois, 28 activités à manipuler en famille. Découvrez les pages du cahier et essayez le jeu des véhicules avec votre enfant."
  },
  {
    "id": "ariam-interactif",
    "handle": "mon-premier-imagier-interactif",
    "path": "/produits/mon-premier-imagier-interactif",
    "image": "/products/premier-imagier-interieur.png",
    "description": "Observer, choisir, associer. Votre enfant apprend à rapprocher des objets familiers en manipulant les éléments de son imagier."
  },
  {
    "id": "ariam-moyenne-section",
    "handle": "mon-cahier-dactivites-moyenne-section",
    "path": "/produits/mon-cahier-d-activites-moyenne-section",
    "image": "/products/moyenne-section-4-5-ans.jpeg",
    "description": "Des lettres à repérer, des quantités à comparer et des tracés à suivre. Le cahier aborde aussi la logique, les émotions, les saisons et la découverte du monde."
  }
];

function xml(value: string) {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

export async function GET(request: Request) {
  const unavailable = () => new Response("Catalogue temporairement indisponible", {status: 503});
  try {
    const products = await getShopifyProducts();
    const additions = new URL(request.url).searchParams.get("scope") === "new";
    const items: string[] = [];
    for (const row of catalog) {
      if (additions && !row.id.startsWith("ariam-")) continue;
      const p = products.find(product => product.handle === row.handle);
      if (!p) return unavailable();
      if (p.status !== "active") continue;
      const price = Number(p.price);
      if (!Number.isFinite(price) || price <= 0 || p.inventoryQuantity == null || !p.variantId) return unavailable();
      const fields = {
        id: row.id, title: p.title, description: row.description,
        link: origin + row.path, image_link: origin + row.image,
        price: price.toFixed(2) + " EUR", condition: "new",
        availability: p.inventoryQuantity > 0 ? "in_stock" : "out_of_stock",
        brand: "Les cahiers d’Ariam"
      };
      items.push("<item>" + Object.entries(fields).map(([k,v]) =>
        `<g:${k}>${xml(v)}</g:${k}>`).join("") + "</item>");
    }
    if (!items.length) return unavailable();
    const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss xmlns:g="http://base.google.com/ns/1.0" version="2.0"><channel>
<title>Les cahiers d’Ariam</title><link>${origin}</link>
<description>Cahiers et supports éducatifs</description>
${items.join("\n")}</channel></rss>`;
    return new Response(rss, {headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=300, stale-while-revalidate=60"
    }});
  } catch {
    return unavailable();
  }
}
