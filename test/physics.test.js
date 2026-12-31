import {test} from 'node:test'
import {ok,equal} from 'node:assert/strict'
import {horizon,isco,presets,presetDistances} from '../src/physics.js'

test('Schwarzschild horizon and ISCO in mass units',()=>{
  equal(horizon(0),2)
  equal(isco(0),6)
})
test('Prograde radii remain ordered down to the fastest supported spin',()=>{
  for(let i=0;i<=998;i++){
    const a=i/1000
    ok(isco(a)>horizon(a))
    if(i){ok(isco(a)<isco(a-.001));ok(horizon(a)<horizon(a-.001))}
  }
  ok(Math.abs(isco(.998)-1.236970655)<1e-8)
})
test('View presets avoid coordinate singularities and remain outside the disk inner edge',()=>{
  for(const name of Object.keys(presets)){
    ok(presets[name]>0 && presets[name]<180 && Math.abs(presets[name]-90)>.02)
    ok(presetDistances[name]>=15 && presetDistances[name]<=110)
    ok(presetDistances[name]>isco(0))
  }
})
