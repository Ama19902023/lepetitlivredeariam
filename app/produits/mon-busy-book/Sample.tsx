"use client";

import { useState } from "react";

const cards = [
  ["Le bateau", "Sur l’eau", "Le bateau flotte sur l’eau. Montrez les vagues ensemble."],
  ["L’avion", "Dans le ciel", "L’avion vole dans le ciel. Faites-le décoller avec la main !"],
  ["La voiture", "Sur la route", "La voiture roule sur la route. Suivez son chemin du doigt."],
];

export default function Sample() {
  const [index, setIndex] = useState(0);
  const [answer, setAnswer] = useState("");
  const card = cards[index];
  const right = answer === card[1];
  return <div>
    <p style={{fontWeight:700,color:"#845344"}}>À essayer ensemble · {index+1} / 3</p>
    <h2 style={{font:"normal clamp(30px,4vw,48px)/1.15 Georgia,serif",margin:"14px 0"}}>Où va {card[0].toLowerCase()} ?</h2>
    <p>Lisez la question à votre enfant et laissez-le montrer sa réponse sur la photo.</p>
    <div role="group" aria-label="Choisir le bon endroit" style={{display:"flex",gap:8,flexWrap:"wrap",marginTop:18}}>
      {["Dans le ciel","Sur l’eau","Sur la route"].map(place=>
        <button key={place} type="button" aria-pressed={answer===place} onClick={()=>setAnswer(place)}
          style={{padding:"12px 16px",borderRadius:24,border:"1px solid #456651",cursor:"pointer",fontWeight:600,
            color:answer===place?"white":"#34513f",background:answer===place?"#385944":"white"}}>{place}</button>)}
    </div>
    <p aria-live="polite" style={{minHeight:"3.3em",margin:"16px 0",color:"#365040"}}>
      {answer ? right ? "Bravo ! "+card[2] : "Regardez encore la photo et essayez un autre endroit." : "Choisissez une réponse pour la vérifier."}
    </p>
    <button type="button" onClick={()=>{setIndex((index+1)%cards.length);setAnswer("")}}
      style={{border:0,background:"transparent",padding:"12px 0",textDecoration:"underline",color:"#403228",cursor:"pointer",fontWeight:700}}>
      {index===2?"Recommencer":"Question suivante →"}
    </button>
  </div>;
}