import * as THREE from 'three'
import trace from './trace.glsl?raw'
import refine from './refine.glsl?raw'
import sky from './sky.glsl?raw'
import spectrum from './spectrum.glsl?raw'
import { makeCatalog, extent } from './stars.js'
import { diskTemperatures, blackbodyTable, outerRadius, temperatureStep } from './radiation.js'
import shade from './shade.glsl?raw'
import display from './display.glsl?raw'
import { isco } from './physics.js'
import { offsets, sampleCount, nextSample } from './sampling.js'

const vertexShader = 'out vec2 uv0; void main(){ uv0=uv; gl_Position=vec4(position.xy,0.,1.); }'
function makeTextures() {
  let seed = 4271
  function random() {
    seed = Math.imul(seed,1664525) + 1013904223 >>> 0
    return seed / 4294967296
  }
  const noise = new THREE.DataTexture(Uint8Array.from({length:65536},()=>random()*256),256,256,THREE.RedFormat)
  noise.magFilter=THREE.LinearFilter
  noise.minFilter=THREE.LinearMipmapLinearFilter
  noise.generateMipmaps=true
  noise.wrapS=noise.wrapT=THREE.RepeatWrapping
  noise.needsUpdate=true
  function table(data,w,h=1,format=THREE.RGBAFormat){
    const texture=new THREE.DataTexture(data,w,h,format,THREE.FloatType)
    texture.needsUpdate=true
    return texture
  }
  const stars=makeCatalog()
  const starCatalog=table(stars.data,stars.width,stars.height)
  const colors=blackbodyTable()
  const spectra=table(colors,colors.length/4)
  const profile=diskTemperatures(0)
  const temperatures=table(profile,profile.length,1,THREE.RedFormat)
  return {noiseMap:noise,starCatalog,spectra,temperatures}
}
export function createRenderer(canvas,glass){
  // All passes cover the full target. Preserve the running mean between draws.
  const renderer=new THREE.WebGLRenderer({canvas,alpha:false,antialias:false,depth:false,stencil:false,powerPreference:'high-performance'})
  renderer.autoClear=false
  renderer.outputColorSpace=THREE.SRGBColorSpace
  const gl=renderer.getContext()
  if(!gl.getExtension('EXT_color_buffer_float'))throw Error('需要浮点颜色缓冲区')
  const name=gl.getExtension('WEBGL_debug_renderer_info')
  const software=name && /swiftshader|llvmpipe|software/i.test(gl.getParameter(name.UNMASKED_RENDERER_WEBGL))
  let compileError=''
  renderer.debug.onShaderError=(gl,program,vert,frag)=>{
    compileError=gl.getShaderInfoLog(frag)||gl.getShaderInfoLog(vert)||gl.getProgramInfoLog(program)||'GLSL error'
    console.error(compileError)
  }
  const tables=makeTextures()
  // Full precision is important for ray differentials near Einstein rings.
  const options={depthBuffer:false,minFilter:THREE.NearestFilter,magFilter:THREE.NearestFilter}
  const paths=new THREE.WebGLRenderTarget(1,1,{...options,type:THREE.FloatType})
  const skyMap=new THREE.WebGLRenderTarget(1,1,{...options,type:THREE.HalfFloatType})
  const hdr=new THREE.WebGLRenderTarget(1,1,{type:THREE.HalfFloatType,depthBuffer:false,generateMipmaps:true,minFilter:THREE.LinearMipmapLinearFilter})
  const uniforms={...glass.uniforms}
  for(const [key,value] of Object.entries({spin:0,distanceRG:0,inclination:0,innerRadius:0,aspect:1,stepSize:0,azimuth:0,simTime:0,exposure:0,mode:0,
    frameShift:new THREE.Vector2(),rayOffset:new THREE.Vector2(),ringSamples:0,ringPhase:0,sampleWeight:1,edgeStrength:0,coreOffset:0,
    opaqueDisk:true,paths:paths.texture,skyMap:skyMap.texture,...tables,imageMap:hdr.texture}))uniforms[key]={value}
  const camera=new THREE.OrthographicCamera(-1,1,1,-1,0,2)
  const geometry=new THREE.PlaneGeometry(2,2)
  const defines={MAX_LENSES:glass.capacity,DISK_OUTER:outerRadius.toFixed(1),CHART_EXTENT:extent.toFixed(2),TEMP_STEP:temperatureStep.toFixed(1)}
  const passes=[trace,'#define REFINE\n'+trace+'\n'+spectrum+'\n'+refine+'\n'+sky,spectrum+shade,display].map(fragmentShader=>{
    const material=new THREE.ShaderMaterial({glslVersion:THREE.GLSL3,defines,uniforms,vertexShader,fragmentShader,depthTest:false,depthWrite:false})
    const mesh=new THREE.Mesh(geometry,material); mesh.frustumCulled=false
    return mesh
  })
  // Normal blending with source alpha 1/n gives the new sample equal weight.
  passes[2].material.transparent=true
  let lastPaths='',lastSky='',lastSpin=0,accumulation={}
  function draw(state,moving=false,exporting=false,box=canvas.getBoundingClientRect()){
    // CSS y increases downwards, while ray UVs start at the lower left.
    uniforms.frameShift.value.set(state.panX,-state.panY)
    const aspect=box.width/box.height
    const quality=state.quality
    const preview=moving && software && !exporting
    const maxPixels=exporting?8300000:preview?85000:({fast:290000,auto:software?560000:2000000,high:3100000,ultra:6500000})[quality]
    const factor=exporting?Math.max(2,3200/box.width):preview?1:Math.max(devicePixelRatio,({fast:1,auto:software?1:1.5,high:2,ultra:2.5})[quality])
    const scale=Math.min(factor,Math.sqrt(maxPixels/(box.width*box.height)),4096/Math.max(box.width,box.height))
    const w=Math.max(1,Math.round(box.width*scale)),h=Math.max(1,Math.round(box.height*scale))
    if(canvas.width!==w||canvas.height!==h||paths.width!==w||paths.height!==h){
      renderer.setSize(w,h,false);paths.setSize(w,h);skyMap.setSize(w,h);hdr.setSize(w,h)
      invalidate()
    }
    const stepSize=exporting?.045:preview?.16:({auto:.085,high:.065,ultra:.045,fast:.126})[quality]
    if(lastSpin!==state.spin && state.mode===0){
      tables.temperatures.image.data=diskTemperatures(state.spin)
      tables.temperatures.needsUpdate=true
      lastSpin=state.spin
    }
    const opaqueDisk=state.mode===0
    const traceKey=[w,h,opaqueDisk,state.spin,state.distance,state.tilt,state.panX,state.panY,stepSize,aspect].join('|')
    const target=sampleCount(state,moving,exporting,software)
    // Keep the detector grid and Kerr path cache stable while orbiting. Only
    // the narrow ring integral needs a cheaper pass during interaction.
    const density=moving?(software?0:16):software?16:exporting?40:target>1?24:quality==='fast'?32:80
    const shadeKey=[traceKey,state.mode,state.mode===0?state.time:0,state.azimuth,target,density].join('|')
    // Per-axis variance of a separable [d/2,1-d,d/2] detector kernel.
    const pixelPitch=.622*Math.max(1,.84/aspect)/h
    uniforms.coreOffset.value=Math.min(.48,Math.max(.18,(.00022/pixelPitch)**2))
    const sample=nextSample(accumulation,shadeKey,target)
    const values={opaqueDisk,spin:state.spin,distanceRG:state.distance,inclination:state.tilt*Math.PI/180,innerRadius:isco(state.spin),aspect,stepSize,
      azimuth:state.azimuth,simTime:state.time,mode:state.mode,exposure:state.exposure}
    for(const key in values)uniforms[key].value=values[key]
    const run=(index,target)=>{renderer.setRenderTarget(target);renderer.render(passes[index],camera);if(compileError)throw Error(compileError)}
    if(sample.update){
      const [dx,dy]=offsets[sample.count-1]
      uniforms.rayOffset.value.set(dx/w,dy/h)
      const pathKey=traceKey+'|'+sample.count
      if(lastPaths!==pathKey){run(0,paths);lastPaths=pathKey}
      // The adaptive footprint covers a full pixel. Shift strata between SSAA passes.
      uniforms.ringSamples.value=density;
      uniforms.ringPhase.value=(.5+2*(sample.count-1)/target)%1
      const skyKey=[pathKey,state.azimuth,state.mode,density,uniforms.ringPhase.value].join('|')
      if(state.mode!==1 && lastSky!==skyKey){run(1,skyMap);lastSky=skyKey}
      uniforms.sampleWeight.value=1/sample.count
      run(2,hdr)
      accumulation=sample
    }
    uniforms.edgeStrength.value=sample.count>1?0:preview?1:scale<1.6?.55:0
    glass.update(box,exporting)
    run(3,null)
    return {w,h,samples:sample.count,target}
  }
  function invalidate(){
    lastPaths='';lastSky='';accumulation={}
  }
  return {draw,invalidate,software}
}
