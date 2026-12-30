// Each record is a point on the celestial sphere, never a painted sprite.
// Two overlapping stereographic charts keep the grid conformal at both poles.
export const gridSize=256, extent=1.2, starCount=96000
export function project([x,y,z],pole){
  const scale=gridSize/(2*extent*(1+pole*z))
  return [gridSize/2+x*scale, gridSize/2+y*scale]
}
export function makeCatalog(count=starCount){
  let seed=43578
  const random=()=> (seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296
  const cells=2*gridSize**2, counts=new Uint32Array(cells)
  const entries=new Float32Array(2*count*4), indices=new Uint32Array(2*count)
  let n=0
  for(let i=0;i<count;i++){
    const z=2*random()-1, r=Math.sqrt(1-z*z), lon=2*Math.PI*random()
    const direction=[r*Math.cos(lon),r*Math.sin(lon),z]
    const temperature=3100+Math.pow(random(),1.8)*8100
    // Truncated power law in apparent flux. Bright stars are uncommon.
    const flux=1.05e-8*Math.pow(.012+.988*random(),-1.38)
    for(const pole of [1,-1]){
      if(pole*z<-.14)continue
      const [x,y]=project(direction,pole).map(Math.fround)
      const cell=Math.floor(x)+gridSize*(Math.floor(y)+(pole<0?gridSize:0))
      counts[cell]++
      indices[n]=cell
      entries.set([x,y,temperature,flux],4*n++)
    }
  }
  // Header texels hold an exact start index and count. No cell truncation.
  const height=Math.ceil((cells+n)/gridSize)
  const data=new Float32Array(gridSize*height*4)
  let start=cells
  for(let i=0;i<cells;i++){
    data[4*i]=start;data[4*i+1]=counts[i]
    start+=counts[i];counts[i]=0
  }
  for(let i=0;i<n;i++){
    const cell=indices[i], dest=data[4*cell]+counts[cell]++
    data.set(entries.subarray(i*4,i*4+4),4*dest)
  }
  return {data,width:gridSize,height,records:n}
}
