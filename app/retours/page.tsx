import Link from "next/link";
export const metadata = { title: "Retours et rétractation", alternates: { canonical: "/retours" } };
export default function RetoursPage() {
  return <main style={{maxWidth:900,margin:"auto",padding:"40px 20px",color:"#403228",lineHeight:1.8}}>
    <Link href="/">← Retour à l’accueil</Link>
    <h1 style={{fontFamily:"Georgia, serif",fontSize:40,marginBlock:24}}>Retours et rétractation</h1>
    <h2>Droit de rétractation</h2>
    <p>Pour les produits non personnalisés, vous disposez de 14 jours à compter de la réception pour nous notifier votre décision de vous rétracter, sans avoir à justifier votre choix. Vous pouvez nous adresser une déclaration claire par courriel à <a href="mailto:contact@lescahiersdeariam.fr">contact@lescahiersdeariam.fr</a>.</p>
    <p>Vous disposez ensuite de 14 jours pour renvoyer les produits. Contactez-nous pour obtenir les instructions et l’adresse de retour. Les frais directs de retour sont à votre charge en cas de rétractation.</p>
    <h2>Remboursement</h2>
    <p>En cas de rétractation de la totalité de la commande, nous remboursons les sommes versées, y compris les frais de livraison standard, dans les 14 jours suivant la notification. Le remboursement peut être différé jusqu’à réception des biens ou de la preuve de leur expédition, selon le premier de ces événements. Il est effectué avec le moyen de paiement initial, sauf accord contraire sans frais pour vous.</p>
    <h2>Produits personnalisés</h2>
    <p>Le droit de rétractation ne s’applique pas aux biens confectionnés selon vos spécifications ou nettement personnalisés, notamment les cahiers réalisés avec le prénom de votre enfant. Vos garanties légales restent applicables.</p>
    <h2>Produit défectueux ou non conforme</h2>
    <p>Contactez-nous en cas de défaut ou de non-conformité. Les frais de retour nécessaires à la mise en œuvre de la garantie légale de conformité sont pris en charge par notre boutique.</p>
    <h2>Exemple de déclaration de rétractation</h2>
    <p>Je vous notifie ma rétractation du contrat portant sur la vente du ou des biens suivants : [produits]. Commandé le : [date]. Reçu le : [date]. Nom et adresse du consommateur : [coordonnées]. Date : [date].</p>
    <p><Link href="/livraison">Consulter les conditions de livraison</Link></p>
  </main>;
}
