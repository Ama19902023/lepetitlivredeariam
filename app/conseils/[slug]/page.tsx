import Link from "next/link";
import {notFound} from "next/navigation";
import {guides} from "../guides";
import s from "../guide.module.css";

type Props={params:Promise<{slug:string}>};
export function generateStaticParams(){return guides.map(({slug})=>({slug}))}
async function guide({params}:Props){
 const {slug}=await params;
 return guides.find(g=>g.slug===slug)??notFound();
}
export async function generateMetadata(props:Props){
 const {title,description,slug}=await guide(props);
 const url="/conseils/"+slug;
 return {title,description,alternates:{canonical:url},openGraph:{type:"article",title,description,url,images:["/logo-ariam.jpeg"]},twitter:{title,description,images:["/logo-ariam.jpeg"]}};
}
export default async function Guide(props:Props){
 const g=await guide(props);
 const next=guides[[3,0,4,2,1][guides.indexOf(g)]];
 return <article className={s.article}>
 <Link href="/conseils">← Tous les conseils</Link>
 <div className={s.intro}>
 <small><span aria-hidden="true">{g.icon}</span> {g.age}</small>
 <h1>{g.title}</h1><p>{g.intro}</p></div>
 {g.steps.map(([title,body],i)=><section key={title}>
 <h2><b>{i+1}</b>{title}</h2><p>{body}</p>
 </section>)}
 <aside><h2>{g.question}</h2><p>{g.answer}</p></aside>
 <section><small>Pour prolonger le jeu</small><h2>{g.label}</h2><p>{g.tip}</p>
 <Link className={s.button} href={g.product}>Découvrir le produit →</Link></section>
 <div className={s.more}><small>À lire aussi</small><Link href={"/conseils/"+next.slug}>{next.title} →</Link></div>
 </article>
}