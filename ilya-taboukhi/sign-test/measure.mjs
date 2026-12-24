// Ilya Taboukhi · Sign test · Version 1, December 2026
// node measure.mjs > local.json  OR  node measure.mjs --check
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const locales = 'fa-IR ar-AE ar-SA ar-EG ur-PK tr-TR it-IT de-CH en-CA fr-CA fr-FR en-IN bn-BD en-GB en-US ja-JP'.split(' ')
const signs = ['standard','accounting']
const amount = 2000037
const currency = 'IRR'
const points = s => Array.from(s,c=>'U+'+c.codePointAt(0).toString(16).toUpperCase().padStart(4,'0'))
const rows = []
assert.deepEqual(Intl.NumberFormat.supportedLocalesOf(locales),locales)
for (const locale of locales) for (const currencySign of signs) {
  const f = new Intl.NumberFormat(locale,{style:'currency',currency,currencySign})
  for (const n of [-amount,amount]) {
    const text=f.format(n), parts=f.formatToParts(n)
    assert.equal(text,parts.map(p=>p.value).join(''))
    rows.push({locale,currencySign,n,text,codepoints:points(text),
      starts:text.startsWith('-'),contains:text.includes('-'),
      minusPart:parts.some(p=>p.type==='minusSign')})
  }
}
function summarize(data){
  return signs.map(currencySign=>{
    const neg=data.filter(r=>r.currencySign===currencySign&&r.n<0)
    const pos=data.filter(r=>r.currencySign===currencySign&&r.n>0)
    assert.equal(neg.length,16)
    assert.equal(pos.length,16)
    const counts=items=>Object.fromEntries(['starts','contains','minusPart'].map(k=>[k,items.filter(r=>r[k]).length]))
    return {currencySign,detected:counts(neg),falsePositives:counts(pos)}
  })
}
const {node,icu,cldr}=process.versions
const out={version:1,node,icu,cldr,currency,counts:summarize(rows),rows}
if(process.argv[2]==='--check'){
  const ref=JSON.parse(readFileSync(new URL('./results.json',import.meta.url),'utf8'))
  assert.equal(ref.currency,currency)
  assert.equal(ref.rows.length,64)
  const mismatches=[]
  for (const [i, x] of ref.rows.entries()) {
    const y=rows[i]
    for(const k of ['locale','currencySign','n']) assert.equal(x[k],y[k])
    assert.deepEqual(x.codepoints,points(x.text))
    assert.equal(x.starts,x.text.startsWith('-'))
    assert.equal(x.contains,x.codepoints.includes('U+002D'))
    if(x.text!==y.text||x.minusPart!==y.minusPart) mismatches.push([x.locale,x.currencySign,x.n])
  }
  assert.deepEqual(ref.counts,summarize(ref.rows))
  assert.deepEqual(ref.counts.map(c=>c.detected.contains),[15,5])
  assert.equal(ref.rows.filter(x=>x.n>0&&x.contains).length,0)
  console.log('Checked all 64 reference strings. Local differences (runtime versions may vary):',mismatches)
  console.log('Local counts:',out.counts)
} else console.log(JSON.stringify(out,null,2))
