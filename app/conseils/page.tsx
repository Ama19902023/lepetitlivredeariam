import Link from "next/link";
import {guides} from "./guides";
import s from "./guide.module.css";
const title = "Conseils pour les parents, de 18 mois à la maternelle";
const description = "Des jeux sans écran, des idées pour découvrir les couleurs et des repères pour choisir un cahier ou préparer la maternelle.";
export const metadata={title,description,alternates:{canonical:"/conseils"},openGraph:{title,description,url:"/conseils",images:["/logo-ariam.jpeg"]},twitter:{title,description,images:["/logo-ariam.jpeg"]}};
export default function Guides(){
 return <>
 <div className={s.intro}><small>Conseils aux parents</small>
 <h1>À quoi on joue aujourd’hui ?</h1>
 <p>Des idées à essayer en famille, du panier de linge à la première rentrée.</p></div>
 <div className={s.grid}>{guides.map(g=><Link className={s.card} key={g.slug} href={"/conseils/"+g.slug}>
 <small><span aria-hidden="true">{g.icon}</span> {g.age}</small>
 <h2>{g.title}</h2><p>{g.description}</p><strong>Lire le guide →</strong>
 </Link>)}</div></>
}