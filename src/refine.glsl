uniform highp sampler2D paths;
uniform int ringSamples;
uniform float ringPhase;

// A pixel projected onto the normal of a locally straight ring has a
// trapezoidal density. Integrate along that normal with the square pixel's
// chord lengths as weights. Lensing preserves surface brightness, so there
// is no extra magnification factor for the disk. Alpha marks cached coverage.
vec4 resolveRings(vec4 ray,vec4 sky){
  // Use the radial potential to find the ring even when no pixel center
  // happens to hit it. Its screen gradient is normal to the critical curve.
  vec4 p,v;float E;
  initialRay(uv0,p,v,E);
  float f=criticalLevel();
  vec2 df=vec2(dFdx(f),dFdy(f));
  float slope=max(length(df),1.e-9);
  float distancePx=abs(f)/slope;
  float variation=max(fwidth(ray.z),.2*fwidth(ray.y));
  if(distancePx>2.5)return sky;
  // Keep resolved foreground disk structure animated even in projection
  // onto the critical curve. Only highly compressed images are averaged.
  float blend=(1.-smoothstep(1.6,2.5,distancePx))*(ray.w<0.?smoothstep(.15,.7,variation):1.);
  if(blend==0.)return sky;
  vec2 n=df/slope;
  float halfWidth=.5*(abs(n.x)+abs(n.y));
  float ramp=max(.00001,min(abs(n.x),abs(n.y)));
  vec2 du=n/vec2(textureSize(paths,0));
  // Subimages accumulate at x = -f/|grad f|. Use a signed quadratic
  // change of variables there. Include dx/ds in the quadrature weight.
  float origin=clamp(-f/slope,-halfWidth,halfWidth);
  float lo=-sqrt(halfWidth+origin), hi=sqrt(halfWidth-origin);
  vec3 sum=vec3(0.);
  float weight=0.;
  for(int i=0;i<ringSamples;i++){
    float s=mix(lo,hi,(float(i)+ringPhase)/float(ringSamples));
    float x=origin+s*abs(s);
    float w=abs(s)*clamp((halfWidth-abs(x))/ramp,0.,1.);
    vec4 hit=traceRay(uv0+x*du,min(.085,stepSize));
    if(hit.w<0.)sum+=w*blackbody(-hit.w*diskTemperature(hit.z,innerRadius)).rgb;
    weight+=w;
  }
  vec3 mean=sum/max(weight,1.e-6);
  return vec4(ray.w<0.?mean:mix(sky.rgb,mean,blend),blend);
}

// The projected inner disk edge can be tens of pixels from the critical
// curve. A jump in travel time detects a switch between two disk images
// even when both rays hit the disk. Test both sides, including quad seams.
bool differentImage(vec4 a,vec4 b){
  return (a.w<0.)!=(b.w<0.) || (a.w<0. && abs(a.y-b.y)>6.);
}
vec4 resolveDiskEdge(vec4 ray,vec4 sky){
  ivec2 size=textureSize(paths,0), p=ivec2(gl_FragCoord.xy);
  if(p.x<1 || p.y<1 || p.x>=size.x-1 || p.y>=size.y-1)return sky;
  if(!differentImage(ray,texelFetchOffset(paths,p,0,ivec2(1,0))) &&
     !differentImage(ray,texelFetchOffset(paths,p,0,ivec2(-1,0))) &&
     !differentImage(ray,texelFetchOffset(paths,p,0,ivec2(0,1))) &&
     !differentImage(ray,texelFetchOffset(paths,p,0,ivec2(0,-1))))return sky;
  // A rank-1 lattice stratifies both axes. Integrate one whole pixel, as
  // for the ring above, independent of the full-screen jitter offset.
  int count=ringSamples<=16?16:32;
  int stride=count==16?7:13;
  vec3 sum=vec3(0.);
  for(int i=0;i<count;i++){
    vec2 offset=(vec2(i,(i*stride)%count)+vec2(ringPhase,1.-ringPhase))/float(count)-.5;
    vec4 hit=traceRay(uv0+offset/vec2(size),min(.085,stepSize));
    if(hit.w<0.)sum+=blackbody(-hit.w*diskTemperature(hit.z,innerRadius)).rgb;
    else sum+=sky.rgb;
  }
  return vec4(sum/float(count),1.);
}
