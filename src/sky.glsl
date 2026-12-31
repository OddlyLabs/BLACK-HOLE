uniform highp sampler2D starCatalog;
uniform float azimuth,coreOffset;
uniform int mode;

out vec4 skyLight;
const float PI=3.14159265359;

// Pull local angular offsets back to the detector. Both image parities count.
// The Jacobian changes collected flux; the instrument sets the point width.
vec3 pointSources(vec3 d, float g){
  vec3 dx=dFdx(d), dy=dFdy(d);
  float solidAngle=abs(dot(d,cross(dx,dy)));
  float pole=d.z>=0.?1.:-1.;
  float k=1./(1.+pole*d.z);
  float grid=float(textureSize(starCatalog,0).x);
  vec2 uv=d.xy*k;
  float scale=grid/(2.*CHART_EXTENT);
  vec2 cell=uv*scale+grid*.5;
  mat2 J=mat2(dx.xy-uv*(pole*dx.z),dy.xy-uv*(pole*dy.z))*(k*scale);
  float pixel=2.*.311*max(1.,.84/aspect)/float(textureSize(paths,0).y);
  vec2 screen=((uv0-frameShift)*2.-1.)*vec2(aspect,1.)*.311*max(1.,.84/aspect);
  float cameraArea=pixel*pixel*pow(1.+dot(screen,screen),-1.5);
  // Subtract the shared optical detector's variance from the star PSF.
  float sigma=sqrt(max(.36,pow(.00049/pixel,2.)-(mode==0?coreOffset:0.)));
  float radius=3.5*sigma;
  vec2 reach=radius*sqrt(J[0]*J[0]+J[1]*J[1]);
  float span=max(reach.x,reach.y);
  // Near unresolved higher-order images the linear footprint approximation
  // breaks down. Fade the point component rather than drawing false streaks.
  if(span>=2.5 || abs(determinant(J))<1.e-12)return vec3(0.);
  mat2 toPixel=inverse(J);
  float area=max(solidAngle,cameraArea/80.);
  vec3 sum=vec3(0.);
  int side=int(grid);
  ivec2 lo=max(ivec2(0),ivec2(floor(cell-reach)));
  ivec2 hi=min(ivec2(side-1),ivec2(floor(cell+reach)));
  for(int y=lo.y;y<=hi.y;y++)for(int x=lo.x;x<=hi.x;x++){
    ivec2 index=ivec2(x,y+(pole<0.?side:0));
    ivec2 range=ivec2(texelFetch(starCatalog,index,0).xy);
    for(int i=range.x;i<range.x+range.y;i++){
      vec4 star=texelFetch(starCatalog,ivec2(i%side,i/side),0);
      vec2 offset=toPixel*(star.xy-cell);
      float r2=dot(offset,offset);
      if(r2>radius*radius)continue;
      float psf=exp(-.5*r2/(sigma*sigma))/(2.*PI*sigma*sigma);
      vec3 shifted=blackbody(star.z*g).rgb/blackbody(star.z).a;
      sum+=shifted*(star.w*psf/area);
    }
  }
  return sum*(1.-smoothstep(1.6,2.5,span));
}
vec3 gridLines(vec3 d,vec3 color){
  vec2 coord=vec2(atan(d.y,d.x),asin(clamp(d.z,-1.,1.)))*(18./PI);
  vec2 dx=dFdx(coord),dy=dFdy(coord);
  dx.x-=36.*round(dx.x/36.);dy.x-=36.*round(dy.x/36.);
  vec2 fw=max(abs(dx)+abs(dy),vec2(.001));
  vec2 line=abs(fract(coord+.5)-.5);
  vec2 mask=(1.-smoothstep(fw*.22,fw*1.3,line))*(1.-smoothstep(.12,.65,fw));
  float eq=(1.-smoothstep(0.,max(.012,fw.y),abs(coord.y)))*(1.-smoothstep(.12,.65,fw.y));
  return mix(color+vec3(.009,.02,.041)+vec3(.13,.42,.60)*max(mask.x,mask.y),vec3(.95,.38,.08),eq);
}
void main(){
  vec4 ray=texelFetch(paths,ivec2(gl_FragCoord.xy),0);
  vec3 d=ray.w>0.?normalize(ray.xyz):vec3(1.,0.,0.);
  float c=cos(azimuth),s=sin(azimuth);
  d.xy=mat2(c,s,-s,c)*d.xy;
  vec3 light=pointSources(d,max(1.e-4,ray.w));
  if(mode==2)light=gridLines(d,light);
  skyLight=vec4(ray.w>0.?light:vec3(0.),0.);
  if(mode==0 && ringSamples>0){
    skyLight=resolveRings(ray,skyLight);
    if(skyLight.a==0.)skyLight=resolveDiskEdge(ray,skyLight);
  }
}
