uniform highp sampler2D paths,skyMap,noiseMap;
uniform float simTime,azimuth,spin,innerRadius,sampleWeight;
uniform int mode;
in vec2 uv0;
out vec4 radiance;
vec2 rotateFlow(vec2 p,float t){float c=cos(t),s=sin(t);return mat2(c,s,-s,c)*p;}
float fbm(vec2 p,float footprint){
  float n=0., w=.54;
  float lod=log2(max(.001,footprint));
  for(int i=0;i<5;i++){
    n+=w*(textureLod(noiseMap,p/256.,max(0.,lod)).r-.5);
    p=mat2(1.63,-1.29,1.29,1.63)*p+vec2(12.4,7.7);
    lod+=1.055; w*=.52;
  }
  return n;
}
// Co-moving fluctuations in local surface flux, not an MHD solution. Each
// phase fades to zero before its coordinates wrap. t is the emission time.
float flow(vec2 p,float r,float t,float footprint){
  float omega=1./(r*sqrt(r)+spin);
  float phase=fract(t/90.);
  float w=smoothstep(0.,1.,abs(phase*2.-1.));
  vec2 a=rotateFlow(p,-omega*(phase-.5)*90.);
  vec2 b=rotateFlow(p,-omega*(fract(phase+.5)-.5)*90.+1.8);
  return mix(fbm(a*r*1.3,footprint),fbm(b*r*1.3,footprint),w);
}
vec3 surface(vec4 hit){
  float r=hit.z, g=-hit.w;
  vec2 p=vec2(cos(hit.x+azimuth),sin(hit.x+azimuth));
  float dr=length(vec2(dFdx(r),dFdy(r)));
  float arc=r*max(length(dFdx(p)),length(dFdy(p)));
  vec4 cached=texelFetch(skyMap,ivec2(gl_FragCoord.xy),0);
  if(g<=0. || cached.a==1.)return cached.rgb;
  float t=simTime-hit.y;
  float footprint=max(dr,arc);
  float clouds=flow(p,r,t,footprint*1.3);
  float logR=log(r);
  float radial=logR*36.+clouds*3.2;
  float width=.65*max(dr*36.,arc*3.)/r;
  float streaks=fbm(vec2(radial,clouds+logR*2.),width);
  float fine=fbm(vec2(radial*3.7,clouds*4.+logR),width*3.7);
  float contrast=2.8*clouds+2.45*streaks+1.55*fine;
  float modulation=1.+.88*tanh(contrast);
  float T=diskTemperature(r,innerRadius);
  // Invariance of I_nu/nu^3 makes the observed Planck spectrum B_nu(g*T).
  // Applying another g^3 or g^4 here would double-count the frequency shift.
  return mix(blackbody(g*T*sqrt(sqrt(modulation))).rgb,cached.rgb,cached.a);
}
void main(){
  vec4 ray=texelFetch(paths,ivec2(gl_FragCoord.xy),0);
  vec3 color=vec3(0.);
  if(mode==0)color=surface(ray);
  else if(mode==1)color=ray.w>0.?vec3(.24,.29,.36):ray.z<0.?vec3(.12,.035,.125):vec3(0.);
  else color=texelFetch(skyMap,ivec2(gl_FragCoord.xy),0).rgb;
  radiance=vec4(color,sampleWeight);
}
