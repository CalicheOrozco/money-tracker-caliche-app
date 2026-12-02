import assert from 'node:assert/strict'
import { test } from 'node:test'
import { byUse } from '../src/lib/categoryOrder.js'

const cats = [['Housing', 'home'], ['Food', 'cart'], ['Fuel', 'gas'], ['Pets', 'pets']]
const tx = (category, extra = {}) => ({ id: category, amount: -10, category, ...extra })

test('categories come most used first, unused ones in their usual order', () => {
  const list = [tx('Fuel'), tx('Food'), tx('Fuel'), tx('Other')]
  assert.deepEqual(byUse(cats, list).map(c => c[0]), ['Fuel', 'Food', 'Housing', 'Pets'])
})

test('each part of a split counts toward its category', () => {
  const split = tx('Food', { splits: [{ category: 'Pets', amount: 4 }, { category: 'Food', amount: 6 }] })
  assert.deepEqual(byUse(cats, [split, tx('Pets')]).map(c => c[0]), ['Pets', 'Food', 'Housing', 'Fuel'])
})

test('with no transactions the order stays as defined', () => {
  assert.deepEqual(byUse(cats, []), cats)
})
