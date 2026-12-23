// Ilya Taboukhi · Round trip, release 1.0 · 23 December 2026
// Run: node compare.mjs apple.json > results.json
// Optional: node compare.mjs > node-only.json
import fs from 'node:fs'
import assert from 'node:assert/strict'
const locales = ['fa-IR','ar-AE','ar-SA','ar-EG','ur-PK','tr-TR','it-IT','de-CH','en-CA','fr-CA','fr-FR','en-IN','bn-BD','en-GB','en-US','ja-JP']
const inputs = [12345678, 12345679]
const apple = process.argv[2] ? JSON.parse(fs.readFileSync(process.argv[2], 'utf8')) : null
assert.deepEqual(Intl.NumberFormat.supportedLocalesOf(locales), locales)
const points = s => Array.from(s,c=>'U+'+c.codePointAt(0).toString(16).toUpperCase().padStart(4,'0'))
const one = (s, n) => {
  const integer = Number.parseInt(s,10)
  return {text:s,codepoints:points(s),parseInt:Number.isNaN(integer)?null:integer,number:Number.isFinite(Number(s))?Number(s):null,exact:integer===n}
}
const data = locales.map(locale => {
  const f = new Intl.NumberFormat(locale, {style:'decimal',useGrouping:true,maximumFractionDigits:0})
  const node = inputs.map(n=>one(f.format(n),n))
  const mac = apple ? inputs.map(n=>one(apple[locale][String(n)],n)) : null
  const same = mac ? mac.every((r,i)=>r.text===node[i].text) : null
  return {locale, node, mac, same}
})
const out = {node:process.version,icu:process.versions.icu,cldr:process.versions.cldr,inputs,data}
console.log(JSON.stringify(out,null,2))
