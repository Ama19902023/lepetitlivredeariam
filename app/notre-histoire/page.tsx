import Link from "next/link";
import s from "./story.module.css";

const title = "Notre histoire";
const description = "Découvrez Les cahiers d’Ariam, des imagiers et des cahiers papier réutilisables à explorer ensemble, des premiers mots à la maternelle.";
const url = "/notre-histoire";
const images = ["/ariam.jpg"];
export const metadata = {
  title, description, alternates: { canonical: url },
  openGraph: { title: "L’histoire des cahiers d’Ariam", description, url, images },
  twitter: { title: "L’histoire des cahiers d’Ariam", description, images, card: "summary_large_image" }
};

export default function Story() {
  return <div className={s.story}>
    <nav aria-label="Boutique"><Link href="/">Les cahiers d’Ariam</Link><Link href="/#collection">Nos cahiers →</Link></nav>
    <main>
      <header>
        <div>
          <small>Notre histoire</small>
          <h1>« On le refait ? »</h1>
          <p>Cette petite question résume ce que nous cherchons à créer avec Les cahiers d’Ariam. Un jeu que l’enfant a envie de retrouver, une page qu’il peut refaire et un moment à partager avec vous.</p>
          <p>Nous avons choisi le papier pour ces petits gestes qui comptent. Tourner une page, déplacer une pièce, revenir en arrière. L’enfant peut refaire une activité autant de fois qu’il le souhaite, sans écran.</p>
        </div>
        <figure>
          <video controls playsInline preload="none" poster="/ariam.jpg" width="480" height="480" aria-describedby="demo">
            <source src="/ariam.mp4" type="video/mp4"/>
            <a href="/ariam.mp4">Voir la vidéo</a>
          </video>
          <figcaption id="demo">Une minute de jeu sans son. Un enfant associe les formes et les couleurs, puis trace des chiffres et des lettres.</figcaption>
        </figure>
      </header>
      <section>
        <h2>Une même page, plusieurs histoires</h2>
        <p>Prenez le bateau de notre Busy Book. La première fois, votre enfant peut avoir envie de détacher la pièce et de la remettre au même endroit. Une autre fois, vous lui demandez où va le bateau. Et si, aujourd’hui, il partait chercher son doudou ?</p>
        <p>La page est la même. Ce qui change, c’est la place que prend votre enfant dans le jeu. À son tour, il peut vous poser la question, vous donner un indice ou inventer la suite.</p>
      </section>
      <section>
        <h2>Des premiers mots à la maternelle</h2>
        <p>Avec nos imagiers, on peut commencer par montrer du doigt un fruit familier et chercher le même dans la cuisine. Avec les cahiers de maternelle, le doigt suit un chemin sur la page avant de laisser la place au crayon.</p>
        <p>Ces petits allers-retours entre le cahier et la maison nous ont donné envie de partager aussi des <Link href="/conseils"><u>idées de jeux avec les objets du quotidien</u></Link>. Pour l’une d’elles, deux paires de chaussettes suffisent.</p>
      </section>
      <section>
        <h2>Du papier entre les mains</h2>
        <p>Pour imaginer une activité, nous partons d’un geste. Sur la page des véhicules, par exemple, il faut pouvoir détacher le bateau, le tenir entre ses doigts et le poser sur les vagues.</p>
        <p>Ce geste guide le dessin des pièces, leur découpe et leur place sur la page. Regardez <Link href="/produits/mon-busy-book#essai"><u>comment jouer avec le bateau</u></Link>, puis laissez votre enfant inventer son trajet.</p>
        <p>Nos cahiers et imagiers sont proposés sur papier, avec la possibilité d’y ajouter un prénom. Nous préparons les commandes en 2 à 5 jours ouvrés.</p>
      </section>
      <aside>
        <h2>Et chez vous, à quoi joue-t-on ?</h2>
        <p>Racontez-nous l’activité que votre enfant réclame encore et encore. Vos idées et vos questions sont les bienvenues.</p>
        <Link className={s.button} href="/contact">Nous écrire</Link>
      </aside>
    </main>
    <footer><Link href="/conseils">Conseils aux parents</Link><Link href="/#collection">Découvrir les cahiers →</Link></footer>
  </div>;
}
