import test from 'node:test'
import assert from 'node:assert/strict'
import { orbit,diskProfile,diskTemperatures,spectrum,blackbodyTable } from '../src/radiation.js'
import { makeCatalog,gridSize,project,starCount } from '../src/stars.js'
import { isco } from '../src/physics.js'

// Closed form of the Page–Thorne integral, x = sqrt(r), evaluated
// independently from the numerical integral of (E - Omega L) dL.
function exactFlux(a,r){
  const x=Math.sqrt(r),x0=Math.sqrt(isco(a))
  let integral=x-x0-1.5*a*Math.log(x/x0)
  for(let k=0;k<3;k++){
    const root=2*Math.cos((Math.acos(-a)+2*k*Math.PI)/3)
    const residue=(root-a)**2/(root*(root*root-1))
    integral-=residue*Math.log((x-root)/(x0-root))
  }
  return 1.5*integral/(x**4*(x**3-3*x+2*a))
}

test('spinning thin disk agrees with the closed form through the inner temperature peak',()=>{
  for(const a of [.1,.5,.92,.998]){
    const profile=diskProfile(a,2048,30,true)
    const inner=isco(a)
    for(const i of [4,8,16,32,64,128,256,512,1024,2047]){
      const radius=inner+(30-inner)*(i/2047)**2
      const error=Math.abs(profile[i]/exactFlux(a,radius)-1)
      assert.ok(error<.0002,JSON.stringify({a,radius,error}))
    }
  }
})

test('Schwarzschild circular orbit and analytic zero-torque flux',()=>{
  const {U,L,omega}=orbit(6,0)
  assert.ok(Math.abs(U-Math.sqrt(.5))<1e-14)
  assert.ok(Math.abs(L-Math.sqrt(12))<1e-14)
  assert.ok(Math.abs(omega-6**-1.5)<1e-14)
  const f=diskProfile(0,4097)
  const b=Math.sqrt(3)
  const F=x=>x-.5*b*Math.log((x-b)/(x+b))
  for(const i of [256,1024,2048,4096]){
    const r=6+24*i/4096
    const exact=1.5*(F(Math.sqrt(r))-F(Math.sqrt(6)))/(r**3.5*(1-3/r))
    assert.ok(Math.abs(f[i]/exact-1)<2e-6)
  }
})
test('thin disk has zero flux at ISCO, stays finite, and converges at high spin',()=>{
  for(const a of [0,.5,.92,.998]){
    const t=diskTemperatures(a)
    assert.equal(t[0],0)
    assert.ok(t.slice(1).every(v=>v>0&&Number.isFinite(v)))
    const peak=n=>Math.max(...diskProfile(a,n))
    assert.ok(Math.abs(peak(2048)/peak(8192)-1)<.001)
  }
})
test('blackbody lookup preserves temperature ordering and color shifts',()=>{
  const table=blackbodyTable()
  assert.equal(table[4*500+3],1)
  for(let i=7;i<table.length;i+=4)assert.ok(table[i]>=table[i-4])
  const cool=spectrum(3200), hot=spectrum(10500)
  assert.ok(cool[0]>cool[2]&&hot[2]>hot[0])
})
test('stereographic catalogs retain all stars and resolve both poles',()=>{
  const {data,records}=makeCatalog()
  let total=0, unique=0
  for(let i=0;i<2*gridSize**2;i++){
    const start=data[4*i], count=data[4*i+1]
    total+=count
    for(let j=start;j<start+count;j++){
      const x=data[4*j], y=data[4*j+1]
      assert.equal(Math.floor(x),i%gridSize)
      assert.equal(Math.floor(y),Math.floor(i/gridSize)%gridSize)
      if(Math.hypot(x-128,y-128)<128/1.2)unique++
    }
  }
  assert.equal(total,records);assert.equal(unique,starCount)
  for(const z of [-1,1])assert.deepEqual(project([0,0,z],z),[128,128])
})
