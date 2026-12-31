// Optional standalone GPU regression check. Requires Chrome and playwright-core.
import { createRequire } from 'node:module'
import { readFileSync } from 'node:fs'
import assert from 'node:assert/strict'
import { isco } from '../src/physics.js'
import { outerRadius, diskTemperatures, blackbodyTable, temperatureStep } from '../src/radiation.js'
const { chromium } = createRequire(import.meta.url)('playwright-core')
const source=readFileSync(new URL('../src/trace.glsl',import.meta.url),'utf8')
const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
try {
  const page=await browser.newPage()
  console.log(await page.evaluate(({source,outerRadius})=>{
    const gl=document.createElement('canvas').getContext('webgl2')
    if(!gl?.getExtension('EXT_color_buffer_float'))throw Error('Missing floating point WebGL2')
    let p
    function compile(kind,text){
      const shader=gl.createShader(kind)
      gl.shaderSource(shader,'#version 300 es\nprecision highp float;\n'+text)
      gl.compileShader(shader)
      if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(shader))
      gl.attachShader(p,shader)
    }
    window.makeProgram=(vertex,fragment)=>{
      p=gl.createProgram()
      compile(gl.VERTEX_SHADER,vertex)
      compile(gl.FRAGMENT_SHADER,'#define DISK_OUTER '+outerRadius.toFixed(1)+'\n'+fragment)
      gl.linkProgram(p)
      if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p))
      gl.useProgram(p)
      return p
    }
    window.gl=gl
    window.makeProgram('layout(location=0) in vec2 uv; uniform float size; out vec2 uv0; void main(){uv0=uv; gl_PointSize=1.; gl_Position=vec4((float(gl_VertexID)+.5)*2./size-1.,0.,0.,1.);}',source)
    gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer())
    gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0)
    gl.enableVertexAttribArray(0)
    gl.bindFramebuffer(gl.FRAMEBUFFER,gl.createFramebuffer())
    gl.bindTexture(gl.TEXTURE_2D,gl.createTexture())
    gl.texStorage2D(gl.TEXTURE_2D,1,gl.RGBA32F,4096,1)
    gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,gl.getParameter(gl.TEXTURE_BINDING_2D),0)
    window.probe=({uv,disk,...uniforms})=>{
      const size=uv.length/2
      if(size>4096)throw Error('too many samples')
      gl.viewport(0,0,size,1)
      gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(uv),gl.STREAM_DRAW)
      for(const [key,x] of Object.entries({...uniforms,size}))gl.uniform1f(gl.getUniformLocation(p,key),x)
      gl.uniform1i(gl.getUniformLocation(p,'opaqueDisk'),+disk)
      gl.clearColor(0,0,-2,0);gl.clear(gl.COLOR_BUFFER_BIT)
      gl.drawArrays(gl.POINTS,0,size)
      const pixels=new Float32Array(size*4)
      gl.readPixels(0,0,size,1,gl.RGBA,gl.FLOAT,pixels)
      if(gl.getError())throw Error('GL readback failed')
      return Array.from(pixels)
    }
    const info=gl.getExtension('WEBGL_debug_renderer_info')
    return info?gl.getParameter(info.UNMASKED_RENDERER_WEBGL):'WebGL2'
  },{source,outerRadius}))
  function trace(uv,spin,distanceRG,tilt,stepSize,disk=false){
    return page.evaluate(args=>window.probe(args),{spin,distanceRG,inclination:tilt*Math.PI/180,innerRadius:isco(spin),stepSize,disk,uv,aspect:1})
  }
  // Double roots R=R'=0 of the radial potential give spherical photon orbits.
  // Project their constants into a finite-distance ZAMO's tangent plane.
  function critical(a,r,tilt){
    const points=[]
    if(a===0){
      const s=Math.sqrt(27*(1-2/r))/r, radius=s/Math.sqrt(1-s*s)
      for(let i=0;i<48;i++)points.push([radius*Math.cos(i*Math.PI/24),radius*Math.sin(i*Math.PI/24)])
      return points
    }
    const st=Math.sin(tilt*Math.PI/180),ct=Math.cos(tilt*Math.PI/180)
    const sigma=r*r+a*a*ct*ct,delta=r*r-2*r+a*a,A=(r*r+a*a)**2-a*a*delta*st*st
    for(let i=0;i<=20000;i++){
      const u=1+3*i/20000
      if(u<=1+Math.sqrt(1-a*a))continue
      const l=(u*u*(3-u)-a*a*(u+1))/(a*(u-1))
      const q=u**3*(4*a*a-u*(u-3)**2)/(a*a*(u-1)**2)
      const theta=q+ct*ct*(a*a-l*l/(st*st))
      if(theta<0)continue
      const E=Math.sqrt(sigma*delta/A)/(1-2*a*r*l/A)
      const x=-l*E*Math.sqrt(sigma/A)/st,y=E*Math.sqrt(theta/sigma),z=Math.sqrt(1-x*x-y*y)
      points.push([x/z,y/z],[x/z,-y/z])
    }
    assert.ok(points.length>48)
    return Array.from({length:48},(_,i)=>points[Math.floor((points.length/2-1)*Math.floor(i/2)/23)*2+i%2])
  }
  const views=[[0,15,2],[0,44,83.5],[0,110,87.5],[.92,44,83.5],[.998,44,87.5],[.998,76,2],[.998,15,130]]
  for(const [spin,r,tilt] of views){
    const points=critical(spin,r,tilt)
    for(const step of [.085,.045]){
      const uv=[]
      for(const [x,y] of points)for(const sign of [-1,1]){
        const k=1+sign*.00001/Math.hypot(x,y)
        uv.push(.5+x*k/.622,.5+y*k/.622)
      }
      const result=await trace(uv,spin,r,tilt,step)
      let bad=0,unresolved=0
      for(let i=0;i<result.length;i+=8){
        if(result[i+3]!==0||result[i+2]!==0||!(result[i+7]>0))bad++
        if(result[i+2]<0&&result[i+3]===0||result[i+6]<0&&result[i+7]===0)unresolved++
      }
      console.log({spin,r,tilt,step,bad,unresolved})
      if(bad)process.exitCode=1
    }
  }
  // Independent finite-camera variant of Gold et al. 2020, §3.1.
  // Equatorial rays separate. Factor the cubic using its first positive
  // root and substitute u=uTurn-s² to remove the turning-point singularity.
  function equatorialAzimuth(a,b,r){
    const c=a*a-b*b,d=2*(b-a)**2
    let lo=0,hi=-2*c/(3*d)
    assert.ok(1+hi*hi*(c+d*hi)<0)
    for(let i=0;i<60;i++){
      const mid=(lo+hi)*.5
      if(1+mid*mid*(c+d*mid)>0)lo=mid
      else hi=mid
    }
    const root=(lo+hi)*.5
    function segment(from){
      const n=4096,h=Math.sqrt(root-from)/n
      let sum=0
      for(let i=0;i<=n;i++){
        const u=root-(i*h)**2
        const div=Math.sqrt(-c*(u+root)-d*(u*u+u*root+root*root))
        const rate=-(b+2*(a-b)*u)/(1-2*u+a*a*u*u)
        sum+=(i===0||i===n?1:i%2?4:2)*2*rate/div
      }
      return h*sum/3
    }
    return segment(1/r)+segment(0)
  }
  for(const a of [0,.9,.998]){
    const r=44,delta=r*r-2*r+a*a,A=(r*r+a*a)**2-a*a*delta
    const uv=[],phi=[]
    for(const sign of [-1,1]){
      const photonRadius=2*(1+Math.cos(2*Math.acos(-sign*a)/3))
      for(const offset of [.04,.2,1,2,4,7]){
        const b=a+sign*(photonRadius**1.5+offset)
        const dx=-b*r*r*Math.sqrt(delta)/(A-2*a*r*b)
        uv.push(.5+dx/Math.sqrt(1-dx*dx)/.622,.5)
        phi.push(equatorialAzimuth(a,b,r))
      }
    }
    for(const step of [.085,.045]){
      const rays=await trace(uv,a,r,90,step)
      const errors=phi.map((angle,i)=>{
        const [x,y,z,g]=rays.slice(4*i,4*i+4)
        assert.ok(g>0)
        return Math.hypot(x-Math.cos(angle),y-Math.sin(angle),z)
      })
      const maxAngle=2*Math.asin(Math.max(...errors)/2)
      console.log('Deflection (radians)',a,step,maxAngle)
      assert.ok(maxAngle<.0005,'excessive deflection error')
    }
  }
  for(const step of [.126,.085,.045,.025]){
    const uv=[]
    for(let i=0;i<3200;i++)uv.push(.5+(-245+i/64)/2158,.5+90/2158)
    const result=await trace(uv,.92,44,83.5,step,true)
    let prev='',start,range=[]
    for(let i=0;i<=3200;i++){
      const [phi,t,r,g]=result.slice(4*i,4*i+4)
      const type=i===3200?'end':g<0?'disk':g>0?'sky':r===0?'capture':'unresolved'
      if(type!==prev){
        if(prev)range.push([prev,start,i/64-245])
        start=i/64-245;prev=type
      }
    }
    const disks=range.filter(([name])=>name==='disk')
    console.log('Optical slice',step,disks)
    assert.ok(!range.some(([name])=>name==='unresolved'))
    assert.ok(disks.length>=3 && range[1][0]==='sky' && range[3][0]==='sky')
    assert.ok(Math.abs(disks[2][1]+206.89)<.05 && Math.abs(disks[2][2]+206)<.05)
  }
  // Direct 2D pixel integral over the fine arcs at 1000 x 1000.
  // Compare linear, unmodulated disk radiance before any camera filtering.
  const read=name=>readFileSync(new URL('../src/'+name+'.glsl',import.meta.url),'utf8')
  const fragment=[
    '#define REFINE','#define TEMP_STEP '+temperatureStep.toFixed(1),source,read('spectrum'),read('refine'),
    `out vec4 stats;
    float luminance(vec4 ray){
      return ray.w<0.?dot(blackbody(-ray.w*diskTemperature(ray.z,innerRadius)).rgb,vec3(.2126,.7152,.0722)):0.;
    }
    void main(){
      #ifdef CLOSE_UP
      vec4 ray=texelFetch(paths,ivec2(gl_FragCoord.xy),0);
      vec4 avg=resolveDiskEdge(ray,vec4(0.));
      #else
      vec4 ray=traceRay(uv0,stepSize);
      vec4 avg=resolveRings(ray,vec4(0.));
      #endif
      stats=vec4(0.);
      if(avg.a<=0.)return;
      float full=0.;
      for(int y=0;y<32;y++)for(int x=0;x<32;x++){
        vec2 offset=((vec2(x,y)+.5)/32.-.5)/1000.;
        full+=luminance(traceRay(uv0+offset,.045));
      }
      float Y=luminance(ray);
      float filtered=dot(avg.rgb,vec3(.2126,.7152,.0722));
      stats=vec4(Y,ray.w<0.?mix(Y,filtered,avg.a):filtered,full/1024.,avg.a);
    }`
  ].join('\n')
  const checkCrop=(close,density=80)=>page.evaluate(({fragment,source,T,colors,inner,close,density})=>{
    const gl=window.gl
    // Use absolute framebuffer coordinates so the test exercises neighbor fetches.
    const [x,y,width,height]=close?[171,550,26,100]:[393,501,42,114]
    const vertex='out vec2 uv0;void main(){vec2 xy=vec2(gl_VertexID==1?2.:0.,gl_VertexID==2?2.:0.);uv0=xy;gl_Position=vec4(xy*2.-1.,0.,1.);}'
    function program(shader){
      const p=window.makeProgram(vertex,shader)
      for(const [k,v] of Object.entries({spin:.92,distanceRG:close?15:44,inclination:(close?60.7:83.5)*Math.PI/180,innerRadius:inner,stepSize:.085,aspect:1,ringPhase:.5}))gl.uniform1f(gl.getUniformLocation(p,k),v)
      gl.uniform1i(gl.getUniformLocation(p,'opaqueDisk'),1)
      gl.uniform1i(gl.getUniformLocation(p,'ringSamples'),density)
      gl.viewport(0,0,1000,1000)
      return p
    }
    function target(){
      const texture=gl.createTexture()
      gl.bindTexture(gl.TEXTURE_2D,texture)
      gl.texStorage2D(gl.TEXTURE_2D,1,gl.RGBA32F,1000,1000)
      for(const param of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,param,gl.NEAREST)
      gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,texture,0)
      return texture
    }
    gl.enable(gl.SCISSOR_TEST)
    const paths=target()
    if(close){
      // Keep the travel time from the full trace pass at a disk-to-disk boundary.
      program(source)
      gl.scissor(x-1,y-1,width+2,height+2)
      gl.drawArrays(gl.TRIANGLES,0,3)
    }
    target()
    gl.activeTexture(gl.TEXTURE0)
    gl.bindTexture(gl.TEXTURE_2D,paths)
    gl.scissor(x,y,width,height)
    const p=program((close?'#define CLOSE_UP\n':'')+fragment)
    const u=k=>gl.getUniformLocation(p,k)
    gl.uniform1i(u('paths'),0)
    function texture(slot,name,width,height,format,channels,data){
      gl.activeTexture(gl.TEXTURE0+slot)
      gl.bindTexture(gl.TEXTURE_2D,gl.createTexture())
      gl.texImage2D(gl.TEXTURE_2D,0,format,width,height,0,channels,gl.FLOAT,data)
      for(const param of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,param,gl.NEAREST)
      gl.uniform1i(u(name),slot)
    }
    texture(1,'temperatures',T.length,1,gl.R32F,gl.RED,new Float32Array(T))
    texture(2,'spectra',colors.length/4,1,gl.RGBA32F,gl.RGBA,new Float32Array(colors))
    gl.drawArrays(gl.TRIANGLES,0,3)
    gl.disable(gl.SCISSOR_TEST)
    const samples=new Float32Array(width*height*4)
    gl.readPixels(x,y,width,height,gl.RGBA,gl.FLOAT,samples)
    if(gl.getError())throw Error('Crop readback failed')
    let pixels=0,base=0,refined=0,total=0
    for(let i=0;i<samples.length;i+=4){
      const [center,mean,reference,coverage]=samples.subarray(i,i+4)
      if(!coverage)continue
      pixels++
      total+=reference
      base+=Math.abs(center-reference)
      refined+=Math.abs(mean-reference)
    }
    return {pixels,base:base/total,refined:refined/total}
  },{fragment,source,close,density,T:Array.from(diskTemperatures(.92)),colors:Array.from(blackbodyTable()),inner:isco(.92)})
  const errors=await checkCrop(false)
  console.log('Crop relative L1 vs 32x32',errors)
  assert.ok(errors.pixels>100 && errors.refined<.08 && errors.refined<errors.base*.25)
  const close=await checkCrop(true)
  console.log('Close-up edge relative L1 vs 32x32',close)
  assert.ok(close.pixels>100 && close.refined<.08 && close.refined<close.base*.25)
  const moving=await checkCrop(true,16)
  console.log('Moving close-up edge relative L1 vs 32x32',moving)
  assert.ok(moving.pixels===close.pixels && moving.refined<.08 && moving.refined<moving.base*.25)
  // Standardized 230 GHz imaging cases, Gold et al., Tables 1 & 2.
  const transport=readFileSync(new URL('./eht.glsl',import.meta.url),'utf8')+'\n'+source+`
    out vec4 result;
    void main(){
      vec4 end=traceRay(uv0,stepSize);
      result=vec4(intensity,transmission,end.z,1.);
    }`
  const fluxes=await page.evaluate(fragment=>{
    const gl=window.gl,size=128
    const p=window.makeProgram(`out vec2 uv0;uniform float span;
      void main(){
        vec2 xy=vec2(gl_VertexID==1?2.:0.,gl_VertexID==2?2.:0.);
        gl_Position=vec4(xy*2.-1.,0.,1.);
        uv0=(xy-.5)*span+.5;
      }`,fragment)
    const target=gl.createTexture()
    gl.bindTexture(gl.TEXTURE_2D,target)
    gl.texStorage2D(gl.TEXTURE_2D,1,gl.RGBA32F,size,size)
    gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,target,0)
    gl.viewport(0,0,size,size)
    const pixels=new Float32Array(size*size*4)
    const cases=[[0,-3,0,0,.9],[0,-2,0,1,0],[0,0,10/3,1,.9],[1e5,0,10/3,1,.9],[1e6,0,100/3,1,.9]]
    function render(stepSize,span){return cases.map(([absorption,alphaIndex,heightFactor,rotation,spin])=>{
      const settings={span,spin,absorption,alphaIndex,heightFactor,rotation,distanceRG:1000,inclination:Math.PI/3,stepSize}
      for(const [key,value] of Object.entries(settings))gl.uniform1f(gl.getUniformLocation(p,key),value)
      gl.drawArrays(gl.TRIANGLES,0,3)
      gl.readPixels(0,0,size,size,gl.RGBA,gl.FLOAT,pixels)
      if(gl.getError())throw Error('Transfer test readback failed')
      let total=0
      for(let i=0;i<pixels.length;i+=4){
        if(!Number.isFinite(pixels[i])||pixels[i]<0||pixels[i+2]<0)throw Error('Invalid transfer ray '+i/4)
        total+=pixels[i]
      }
      return total*(30/size*6e11/2.4e22)**2*1e23
    })}
    // Keep the same image solid angle in both camera conventions.
    return {centers:render(.045,1),edges:render(.045,size/(size-1)),fine:render(.025,1)}
  },transport)
  const reference=[1.6465,1.4360,.4418,.2710,.0255]
  for(const [name,flux] of Object.entries(fluxes)){
    const residual=flux.map((v,i)=>100*(v/reference[i]-1))
    console.log(name,'Jy',flux.map(v=>v.toFixed(6)),'error %',residual.map(v=>v.toFixed(3)))
    // Local regression bounds, not thresholds specified by the EHT.
    assert.ok(residual.every(e=>Math.abs(e)<1.6),'deviation from Table 2')
  }
  assert.ok(fluxes.centers.every((f,i)=>Math.abs(f/fluxes.fine[i]-1)<.001),'step convergence')
} finally {await browser.close()}
