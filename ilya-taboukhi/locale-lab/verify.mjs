// Recheck the frozen release without relying on the local machine's locale defaults.
// Run `node verify.mjs` in this directory. Requires Node.js, no other packages.
import assert from 'node:assert/strict'
import fs from 'node:fs'
const load = path => JSON.parse(fs.readFileSync(new URL(path, import.meta.url), 'utf8'))
const release = load('./results.json')
const apple = load('./apple.json')
assert.deepEqual(release.inputs, [12345678, 12345679])
assert.equal(release.data.length, 16)
const locales = new Set(release.data.map(d => d.locale))
assert.equal(locales.size, 16)
assert.deepEqual([...locales].sort(), Object.keys(apple).sort())
const discrepancies = []
const collisions = {node: 0, mac: 0}
for (const r of release.data) {
  const same = r.node.every((n,i) => n.text === r.mac[i].text)
  assert.equal(r.same, same)
  if (!same) discrepancies.push(r.locale)
  for (const key of Object.keys(collisions)) {
    const rendered = r[key]
    assert.equal(rendered.length, 2)
    assert.notEqual(rendered[0].text, rendered[1].text)
    for (const [i, measurement] of rendered.entries()) {
      const input = measurement.text
      if (key === 'mac') assert.equal(input, apple[r.locale][String(release.inputs[i])])
      const points = Array.from(input, ch => 'U+'+ch.codePointAt(0).toString(16).toUpperCase().padStart(4, '0'))
      assert.deepEqual(points, measurement.codepoints)
      const n = Number.parseInt(input, 10)
      assert.equal(Number.isNaN(n) ? null : n, measurement.parseInt)
      assert.equal(measurement.exact, n === release.inputs[i])
      assert.equal(Number.isNaN(Number(input)), true)
      assert.equal(measurement.number, null)
      assert.equal(Number.parseInt(String(release.inputs[i]), 10), release.inputs[i])
    }
    const [first,second] = rendered.map(d => d.parseInt)
    assert.equal(first, second)
    if (first !== null) collisions[key]++
  }
}
assert.deepEqual(discrepancies.sort(), ['bn-BD','de-CH','ur-PK'])
assert.deepEqual(collisions, {node:12,mac:13})
console.log('All 64 reference strings matched. Disagreements:', discrepancies.join(', '))
console.log('Same shortened integer for both amounts:', collisions)
