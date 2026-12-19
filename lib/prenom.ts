export const supplement = 10;
export function validName(name:string) {
  return name.length <= 30 && /^\p{L}[\p{L}\p{M}]*(?:[ ’'\-]\p{L}[\p{L}\p{M}]*)*$/u.test(name);
}

export const personalizedBooks = [
  {handle:"mon-busy-book", id:"55395430236502", title:"Mon Busy Book",
   letter:"J’ai un petit bateau. Tu veux le voir ? Il se cache dans ton cahier !",
   message:"On adore quand tu fais le bruit des vagues ! On t’aime, Papa et Maman."},
  {handle:"mon-cahier-d-activites-petite-section", id:"55395519234390", title:"Petite Section",
   letter:"Regarde le petit bateau en bas de la page. Peux-tu faire des vagues avec ta main ?",
   message:"On adore dessiner des vagues avec toi ! Papa et Maman."},
  {handle:"mon-cahier-dactivites-moyenne-section", id:"57235595460950", title:"Moyenne Section",
   letter:"Ton prénom cache un trésor. Sais-tu quelle lettre vient en premier ?",
   message:"Bravo pour toutes tes découvertes ! On t’aime, Papa et Maman."},
];
