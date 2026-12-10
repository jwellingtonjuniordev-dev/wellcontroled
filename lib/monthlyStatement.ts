import type {Transaction} from "./data";
export function monthlyStatement(all:Transaction[], month:string){
 const period=(t:Transaction)=>(t.reference_month||t.date).slice(0,7);
 const cents=(t:Transaction)=>Math.round(t.amount*100);
 const signed=(t:Transaction)=>t.type==="income"?cents(t):-cents(t);
 const opening=all.filter(t=>period(t)<month).reduce((a,t)=>a+signed(t),0);
 const rows=all.filter(t=>period(t)===month).sort((a,b)=>a.date.localeCompare(b.date)||a.id.localeCompare(b.id));
 const income=rows.filter(t=>t.type==="income").reduce((a,t)=>a+cents(t),0);
 const expense=rows.filter(t=>t.type==="expense").reduce((a,t)=>a+cents(t),0);
 return {rows,opening:opening/100,income:income/100,expense:expense/100,balance:(opening+income-expense)/100};
}
