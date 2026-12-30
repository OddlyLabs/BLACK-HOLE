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
