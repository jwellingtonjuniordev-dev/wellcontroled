import test from "node:test";
import assert from "node:assert/strict";
import {monthlyStatement} from "../lib/monthlyStatement.ts";
const row=(id,date,amount,type,reference_month)=>({id,date,amount,type,reference_month,title:id,category:"Outros"});
const rows=[row("a","2026-11-01",500,"income"),row("b","2026-11-02",100,"expense"),row("c","2026-12-01",200,"income"),row("d","2026-12-02",50,"expense"),row("e","2027-01-01",999,"income")];
test("carry forward and exclude future transactions",()=>{const s=monthlyStatement(rows,"2026-12");assert.deepEqual([s.opening,s.income,s.expense,s.balance],[400,200,50,550]);assert.equal(s.rows.length,2)});
test("empty month carries balance",()=>assert.equal(monthlyStatement(rows,"2027-02").balance,1549));
test("reference month overrides date and cents remain exact",()=>{const s=monthlyStatement([row("a","2026-12-01",0.1,"income","2026-11-01"),row("b","2026-11-02",0.2,"income")],"2026-11");assert.equal(s.balance,0.3)});
test("empty account",()=>assert.equal(monthlyStatement([],"2026-12").balance,0));
