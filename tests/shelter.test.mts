import { test } from 'node:test'
import assert from 'node:assert/strict'
import { change } from '../lib/change.ts'
import { seed } from '../lib/seed.ts'
import { estimate } from '../lib/rations.ts'

function data(values: Record<string, string>) {
  const form = new FormData()
  for (const [k,v] of Object.entries(values)) form.append(k,v)
  return form
}
const lena = { op: 'add', name: 'Lena Roth', job: 'Scout', status: 'Resting' }

test('The door, delivery and reset affect one shelter only', () => {
  const a = seed(), b = seed()
  const days = () => estimate(a.stock, a.people.length)?.days
  assert.equal(days(), 2)
  assert.ok(change(a,'person',data(lena)).ok)
  assert.equal(days(), 1)
  assert.ok(change(a,'stock',data({food:'39',water:'72'})).ok)
  assert.equal(days(), 2)
  assert.deepEqual(b, seed())
  assert.ok(!change(a, 'reset', data({})).ok)
  assert.ok(change(a, 'reset', data({confirm:'yes'})).ok)
  assert.deepEqual(a, b)
  assert.equal(estimate(a.stock, 0), null)
})
test('Invalid values leave data intact', () => {
  const s = seed()
  for (const food of ['', '-1','3.5','1e3','10000',' 4']) {
    assert.ok(!change(s,'stock',data({food,water:'5'})).ok)
  }
  for (const fields of [{name:' '},{job:'Guest'},{status:'Fine'},{name:'x'.repeat(29)}]) {
    assert.ok(!change(s,'person',data({...lena,...fields})).ok)
  }
  assert.deepEqual(s,seed())
})
test('Capacity and monotonic ids within a run', () => {
  const s = seed()
  for (let i=0;i<8;i++) assert.ok(change(s,'person',data(lena)).ok)
  assert.ok(!change(s,'person',data(lena)).ok)
  assert.ok(change(s,'person',data({op:'remove',id:'17'})).ok)
  assert.ok(change(s,'person',data(lena)).ok)
  assert.equal(s.people.at(-1)?.id,21)
})
test('A repeated care submission cannot skip a stage', () => {
  const s = seed()
  const move = () => change(s,'care',data({id:'5',from:'Injured'}))
  assert.ok(move().ok)
  assert.ok(!move().ok)
  assert.equal(s.people[4].status,'Resting')
  assert.ok(change(s,'care',data({id:'5',from:'Resting'})).ok)
  assert.equal(s.people[4].status,'Healthy')
})
