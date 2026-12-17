// Aufruf: node tests.mjs  (liest die Logik direkt aus index.html)
import fs from "node:fs";import vm from "node:vm";import assert from "node:assert";
const h=fs.readFileSync(new URL("./index.html",import.meta.url),"utf8");
const pick=n=>{const m=h.match(new RegExp("^const "+n+"=.*$","m"));assert(m,n+" nicht gefunden");return m[0]};
const c={};vm.createContext(c);
vm.runInContext(["iso","wk","mon","sh","ST5","clean","ml","esc","fmt"].map(pick).join("\n")+";this.f={wk,sh,clean,mon,iso,ml,fmt}",c);
const {wk,sh,clean,ml,fmt}=c.f;let ok=0;const t=(n,f)=>{try{f();ok++;console.log("OK   "+n)}catch(e){console.log("FEHLER "+n+" -> "+e.message);process.exitCode=1}};
t("Jahreswechsel 2026/27",()=>{assert.equal(wk("2026-12-31"),"2026-W53");assert.equal(wk("2027-01-01"),"2026-W53");assert.equal(wk("2027-01-04"),"2027-W01")});
t("Jahreswechsel 2024/25",()=>assert.equal(wk("2024-12-30"),"2025-W01"));
t("Wochenanzahl 2026 = 53, 2027 = 52",()=>{assert.equal(wk("2026-12-28"),"2026-W53");assert.equal(wk("2027-12-28"),"2027-W52")});
t("Wochen vor/zurück über Jahresgrenze",()=>{assert.equal(sh("2026-W53",1),"2027-W01");assert.equal(sh("2027-W01",-1),"2026-W53")});
t("Montag gibt dieselbe Woche",()=>assert.equal(wk("2026-11-23"),"2026-W48"));
t("Import: gültige Daten werden bereinigt",()=>{const r=clean([{titel:"A",status:"Quatsch",datum:"x"}]);assert.equal(r[0].status,"");assert.equal(r[0].datum,"");assert(r[0].id)});
t("Import: kaputte Datei wird abgelehnt",()=>{assert.throws(()=>clean([{foo:1}]));assert.throws(()=>clean("x"))});
t("Formatierung über mehrere Zeilen",()=>assert.equal(ml("__a\nb__"),"__a__\n__b__"));
t("Kursiv über zwei Zeilen und verschachtelt",()=>{assert.equal(fmt("*a\nb*"),"<em>a</em>\n<em>b</em>");assert.equal(ml("__*a\nb*__"),"__*a*__\n__*b*__");assert.equal(fmt("*a *"),"<em>a</em> ")});
console.log("\n"+ok+" Tests bestanden")
