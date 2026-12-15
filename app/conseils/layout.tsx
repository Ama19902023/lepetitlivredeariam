import Link from "next/link";
import s from "./guide.module.css";
export default function Layout({children}:{children:React.ReactNode}){
 return <div className={s.wrap}>
  <header><Link href="/">Les cahiers d’Ariam</Link><Link href="/#collection">Nos cahiers →</Link></header>
  <main>{children}</main>
  <footer><Link href="/conseils">Tous les conseils</Link><Link href="/contact">Contact</Link></footer>
 </div>
}