import assert from 'node:assert/strict'
import test from 'node:test'
import { matches } from '../src/text.ts'

test('ricerca: ignora accenti, maiuscole e apostrofi', () => {
  assert.ok(matches('probabilita', 'La Probabilità quantistica'))
  assert.ok(matches('poincare', 'Henri Poincaré'))
  assert.ok(matches('onda', 'l’onda pilota'))
})
test('ricerca: tutte le parole, anche solo iniziate, ma mai a metà di un’altra', () => {
  assert.ok(matches('buc ner', 'buco nero'))
  assert.ok(!matches('buco bianco', 'buco nero'))
  assert.ok(!matches('ose', 'Satyendra Nath Bose'))
})
