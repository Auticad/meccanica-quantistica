import assert from 'node:assert/strict'
import test from 'node:test'
import { current, passages, render } from '../strumenti/indice.ts'

test('indice: il file letto dal backend è aggiornato (altrimenti: npm run indice)', () => assert.equal(current(), render()))
test('indice: chiavi uniche, formule mai spezzate', () => {
  const all = passages()
  assert.equal(new Set(all.map((p) => p.key)).size, all.length)
  for (const p of all) {
    assert.equal((p.body.match(/(?<!\\)\$/g) ?? []).length % 2, 0, p.key)
    assert.ok(p.body.length < 2600, `${p.key}: ${p.body.length}`)
  }
})
