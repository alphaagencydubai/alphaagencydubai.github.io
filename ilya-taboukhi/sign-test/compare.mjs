// Ilya Taboukhi • Node.js / OpenJDK • synthetic currency labels • 25 Dec 2026
// Run: java -Djava.locale.providers=CLDR Compare.java > local.tsv
//      node measure.mjs > local.json
//      node compare.mjs local.json local.tsv
// With no arguments this reads the two recorded files next to this script.
import fs from 'node:fs'
import assert from 'node:assert/strict'
const read=(file,stored)=>fs.readFileSync(file || new URL(stored,import.meta.url),'utf8')
const ref=JSON.parse(read(process.argv[2],'results.json'))
const tsv=read(process.argv[3],'openjdk21.tsv').replace(/^\uFEFF/,'').trimEnd().split(/\r?\n/)
assert.equal(ref.currency,'IRR')
assert.equal(ref.rows.length,64)
assert.equal(tsv.length,64)
const java=new Map()
for(const line of tsv){
 const row=line.split('\t')
 assert.equal(row.length,4)
 const [tag,style,n,text]=row
 assert.ok(text.length)
 java.set([tag,style,n].join('/'),text)
}
assert.equal(java.size,64)
const keys=new Set(), labels=[]
for(const {locale,currencySign,n,text} of ref.rows){
 const key=[locale,currencySign,n].join('/')
 assert.ok(java.has(key))
 assert.equal(Math.abs(n),2000037)
 assert.ok(['accounting','standard'].includes(currencySign))
 keys.add(key)
 const j=java.get(key)
 labels.push({key,n,node:text,java:j})
}
assert.equal(keys.size,64)
assert.equal(new Set(ref.rows.map(x=>x.locale)).size,16)
for(const runtime of ['node','java']){
 const misses=labels.filter(x=>x.n<0&&!x[runtime].includes('-'))
 const positives=labels.filter(x=>x.n>0&&x[runtime].includes('-'))
 console.log(runtime,'misses',misses.length,'false positives',positives.length)
}
const different=labels.filter(x=>x.node.includes('-')!==x.java.includes('-'))
console.log('Hyphen results differ',different.map(x=>x.key))
console.log('Strings differ',labels.filter(x=>x.node!==x.java).length)
