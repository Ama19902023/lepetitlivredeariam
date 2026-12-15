"use client";
import {useState} from "react";
import styles from "./Discovery.module.css";

export default function Activity({rounds}:{rounds:string[][]}) {
  const [step,setStep]=useState(0);
  const [pick,setPick]=useState("");
  const [question,correct,b,c]=rounds[step];
  const choices=[[b,correct,c],[c,b,correct],[correct,c,b]][step];
  return <div className={styles.board}>
    <small>QUESTION {step+1} / {rounds.length}</small>
    <h3 aria-live="polite">{question}</h3>
    <div role="group" aria-label={question} className={styles.choices}>
      {choices.map(option=><button type="button" key={option} aria-pressed={pick===option} onClick={()=>setPick(option)}>{option}</button>)}
    </div>
    <p role="status">{!pick?"Choisissez une réponse.":pick===correct?"Bravo, c’est la bonne réponse !":"Encore un essai ? Regardez les autres choix."}</p>
    <button className={styles.next} type="button" onClick={()=>{setPick("");setStep((step+1)%rounds.length)}}>{step===rounds.length-1?"Recommencer":"Question suivante →"}</button>
  </div>;
}