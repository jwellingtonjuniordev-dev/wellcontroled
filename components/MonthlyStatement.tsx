"use client";
import {useState} from "react";
import {money,dateLabel,type Transaction} from "@/lib/data";
import {monthlyStatement} from "@/lib/monthlyStatement";
export function MonthlyStatement({name,month,transactions}:{name:string;month:string;transactions:Transaction[]}){
 const [error,setError]=useState("");
 const s=monthlyStatement(transactions,month);
 const label=new Date(month+"-01T12:00:00").toLocaleDateString("pt-PT",{month:"long",year:"numeric"});
 const totals=[["Saldo inicial",s.opening],["Total de receitas",s.income],["Total de débitos",s.expense],["Saldo atual",s.balance]] as const;
 const categories=Array.from(new Set(s.rows.filter(t=>t.type==="expense").map(t=>t.category))).map(c=>[c,s.rows.filter(t=>t.type==="expense"&&t.category===c).reduce((a,t)=>a+Math.round(t.amount*100),0)/100] as const);
 const largest=s.rows.filter(t=>t.type==="expense").sort((a,b)=>b.amount-a.amount).slice(0,5);
 function exportPdf(){
  const w=window.open("","_blank");if(!w){setError("Permita janelas emergentes para exportar o PDF.");return}setError("");w.opener=null;
  const d=w.document;d.title="WellControled_Relatorio_"+month;
  const style=d.createElement("style");style.textContent="@page{size:A4;margin:16mm}body{font:12px Arial;color:#17233a;margin:24px}h1{color:#2459a6}table{width:100%;border-collapse:collapse}th,td{text-align:left;padding:8px;border-bottom:1px solid #ddd;overflow-wrap:anywhere}thead{display:table-header-group}tr{break-inside:avoid}@media print{body{margin:0}button{display:none}}";d.head.append(style);
  const source=document.getElementById("monthly-statement-content");if(!source){w.close();return}
  d.body.append(d.importNode(source,true));const button=d.createElement("button");button.textContent="Guardar como PDF / Imprimir";button.onclick=()=>w.print();d.body.prepend(button);w.focus();w.print();
 }
 return <section className="panel"><div className="panel-heading"><h2>Relatório Mensal</h2><button className="primary-button" onClick={exportPdf}>Exportar PDF</button></div>{error&&<p role="alert">{error}</p>}<div id="monthly-statement-content"><h1>WellControled — {label}</h1><p>Titular: {name} · Emissão: {new Date().toLocaleDateString("pt-PT")}</p><table><tbody>{totals.map(([k,v])=><tr key={k}><th>{k}</th><td>{money(v)}</td></tr>)}</tbody></table><h2>Operações do mês ({s.rows.length})</h2><div className="table-wrap"><table><thead><tr><th>Data</th><th>Descrição</th><th>Categoria</th><th>Tipo</th><th>Valor</th></tr></thead><tbody>{s.rows.map(t=><tr key={t.id}><td>{dateLabel(t.date)}</td><td>{t.title}</td><td>{t.category}</td><td>{t.type==="income"?"Receita":"Débito"}</td><td>{t.type==="income"?"+":"−"} {money(t.amount)}</td></tr>)}{!s.rows.length&&<tr><td colSpan={5}>Sem operações.</td></tr>}</tbody></table></div><h2>Débitos por categoria</h2>{categories.map(([c,v])=><p key={c}>{c}: {money(v)}</p>)}<h2>Maiores despesas</h2>{largest.map(t=><p key={t.id}>{t.title}: {money(t.amount)}</p>)}{!largest.length&&<p>Sem despesas.</p>}</div></section>
}
