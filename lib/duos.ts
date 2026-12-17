export const duos = [
  {title:"Duo thématique", age:"Dès 12 mois", ids:[55429664244054,55429664276822], discount:190,
   handles:["mon-premier-imagier-animaux-vehicules","mon-premier-imagier-fruits-legumes"]},
  {title:"Busy Book + premier imagier", age:"Dès 18 mois", ids:[55395430236502,55395466838358], discount:290,
   handles:["mon-busy-book","mon-premier-imagier"]}
];
export function savings(items: {variantId:string|number;quantity:number}[]) {
  const count = (id:number) => items.reduce((n,i) =>
    (String(i.variantId)===String(id) || i.variantId==="gid://shopify/ProductVariant/"+id)
      ? n+Number(i.quantity) : n,0);
  return duos.reduce((sum,d)=>sum+d.discount*Math.min(...d.ids.map(count)),0)/100;
}

export function protectShipping(gross:number, discount:number) {
  const cents = Math.round(gross*100);
  return cents >= 4900 ? Math.min(discount,(cents-4900)/100) : discount;
}
