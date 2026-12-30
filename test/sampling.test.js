import test from 'node:test'
import assert from 'node:assert/strict'
import { offsets, sampleCount, nextSample } from '../src/sampling.js'

const paused = { quality:'ultra', mode:0, animate:false, rotate:false }

test('stationary sample patterns are centered, unique and inside the pixel', () => {
  for (const n of [1, 5, 9]) {
    const pattern = offsets.slice(0,n)
    assert.equal(new Set(pattern.map(p => p.join(','))).size,n)
    for (const axis of [0,1]) {
      assert.ok(pattern.every(p => Math.abs(p[axis]) < .5))
      assert.ok(Math.abs(pattern.reduce((sum,p) => sum+p[axis],0)) < 1e-10)
    }
  }
})

test('refinement respects motion, optical animation, exports and software renderers', () => {
  assert.equal(sampleCount(paused),9)
  assert.equal(sampleCount({...paused,quality:'auto'}),5)
  assert.equal(sampleCount({...paused,quality:'fast'}),1)
  assert.equal(sampleCount({...paused,rotate:true}),1)
  assert.equal(sampleCount({...paused,animate:true}),1)
  assert.equal(sampleCount({...paused,animate:true,mode:2}),9)
  assert.equal(sampleCount(paused,true),1)
  assert.equal(sampleCount({...paused,rotate:true},false,true),5)
  assert.equal(sampleCount(paused,false,true,true),1)
})

test('a converged frame is reused, a new view or resuming motion restarts from center', () => {
  let frame={}
  for(let n=1;n<=5;n++) {
    frame=nextSample(frame,'A',5)
    assert.deepEqual(frame,{key:'A',count:n,update:true})
  }
  assert.equal(nextSample(frame,'A',5).update,false)
  assert.deepEqual(nextSample(frame,'B',5),{key:'B',count:1,update:true})
  assert.deepEqual(nextSample(frame,'A',1),{key:'A',count:1,update:true})
})
