import { isco } from './physics.js'

// Prograde circular orbits, Boyer-Lindquist r in GM/c². The flux omits
// the common factor Mdot c²/(4 pi rg²). Integrate (E-Omega L) dL from ISCO.
export function orbit(r,a){
  const root=Math.sqrt(r), r32=r*root, omega=1/(r32+a)
  const U=Math.sqrt(1-3/r+2*a/r32)/(1+a/r32) // 1/u^t = E-Omega L
  const L=(r*r-2*a*root+a*a)*omega/U
  return {U,L,omega}
}
export const outerRadius=30
export const massSolar=1e10, accretionSolarPerYear=.01
const rg=1476.625*massSolar
const fluxUnit=accretionSolarPerYear*1.98847e30/31557600*299792458**2/(4*Math.PI*rg*rg)
export function diskProfile(a, size=2048, outer=outerRadius, quadratic=false){
  const profile=new Float64Array(size), inner=isco(a)
  let integral=0, prev=orbit(inner,a)
  for(let i=1;i<size;i++){
    const x=i/(size-1)
    const r=inner+(outer-inner)*(quadratic?x*x:x)
    const curr=orbit(r,a)
    integral+=.5*(prev.U+curr.U)*(curr.L-prev.L)
    profile[i]=1.5*curr.omega**2*integral/(Math.sqrt(r)*curr.U**2)
    prev=curr
  }
  return profile
}
export function diskTemperatures(a){
  // Near a zero-torque inner edge T scales as sqrt(r-r_ISCO). Sample
  // uniformly in that coordinate to resolve the inner rim at large spin.
  return Float32Array.from(diskProfile(a,2048,outerRadius,true),flux=>(flux*fluxUnit/5.670374419e-8)**.25)
}

// CIE 1931 2° matching functions, asymmetric Gaussian approximation
// (Wyman, Sloan & Shirley, JCGT 2013, eq. 4). Integrate B_lambda at 5 nm.
const bands=[]
for(let nm=380;nm<=780;nm+=5){
  const bell=(center,left,right)=>Math.exp(-.5*((nm-center)*(nm<center?left:right))**2)
  const x=.362*bell(442,.0624,.0374)+1.056*bell(599.8,.0264,.0323)-.065*bell(501.1,.049,.0382)
  const y=.821*bell(568.8,.0213,.0247)+.286*bell(530.9,.0613,.0322)
  const z=1.217*bell(437,.0845,.0278)+.681*bell(459,.0385,.0725)
  bands.push([1.438776877e7/nm,(550/nm)**5,x,y,z])
}
export function spectrum(T){
  let X=0,Y=0,Z=0
  if(T<=0)return [0,0,0,0]
  for(const [k,w,x,y,z] of bands){
    const value=w/Math.expm1(k/T)
    X+=x*value;Y+=y*value;Z+=z*value
  }
  return [Math.max(0,3.2406*X-1.5372*Y-.4986*Z),Math.max(0,-.9689*X+1.8758*Y+.0415*Z),Math.max(0,.0557*X-.204*Y+1.057*Z),Y]
}
export const temperatureStep=10
export function blackbodyTable(){
  const data=new Float32Array(4096*4), unit=spectrum(5000)[3]
  for(let i=0;i<4096;i++)data.set(spectrum(i*temperatureStep).map(x=>x/unit),4*i)
  return data
}
