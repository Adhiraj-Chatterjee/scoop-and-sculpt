import test from 'node:test'
import assert from 'node:assert/strict'
import {custom,toggle,restore,adjust,menu} from '../src/catalog.js'

const item=custom({v:0,s:[3,2,1],t:[0,1]})
test('includes the vessel, scoops and extras once',()=>{
  assert.equal(item.price,385)
  assert.equal(item.kcal,555)
})
test('a fourth flavor replaces the oldest and a second tap removes it',()=>{
  const next=toggle(item.s,5,3)
  assert.deepEqual(next,[2,1,5])
  assert.deepEqual(toggle(next,5,3),[2,1])
})
test('identical orders merge and zero quantities disappear',()=>{
  const rows=adjust(adjust([],item,1),item,1)
  assert.equal(rows.length,1)
  assert.equal(rows[0].qty,2)
  assert.deepEqual(adjust(rows,item,-2),[])
})
test('restore recomputes totals and rejects invalid rows',()=>{
  assert.deepEqual(restore([null,{}, {qty:1,s:[44],t:[],v:1},{...item,price:0,qty:2},
    {id:'menu0',qty:1}]),[{...item,qty:2},{...menu[0],qty:1}])
})
