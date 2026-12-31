uniform highp sampler2D imageMap;
uniform float exposure,edgeStrength,aspect,coreOffset;
uniform int mode;
uniform vec2 frameShift;
in vec2 uv0;
out vec4 outputColor;

// Blend adjacent mip levels at a constant apparent radius across resolutions.
vec3 bloom(float lod){
  lod=max(0.,lod);
  vec2 d=exp2(lod)*.58/vec2(textureSize(imageMap,0));
  return (textureLod(imageMap,uv0,lod).rgb*2.+textureLod(imageMap,uv0+d,lod).rgb+
    textureLod(imageMap,uv0-d,lod).rgb+textureLod(imageMap,uv0+vec2(d.x,-d.y),lod).rgb+
    textureLod(imageMap,uv0+vec2(-d.x,d.y),lod).rgb)/6.;
}
vec3 film(vec3 x){
  // Compress highlights smoothly before the film curve clips the hot rim.
  // Extend the shoulder in log exposure so hot areas keep tonal detail.
  x=log(1.+1.25*x)/1.25;
  return (x*(2.43*x+.03))/(x*(2.43*x+.59)+.14);
}
float edgeLuma(vec2 uv){
  float l=dot(textureLod(imageMap,uv,0.).rgb,vec3(.2126,.7152,.0722));
  return sqrt(l/(1.+l));
}
// Filter along the edge tangent only for single-sample, low-resolution views.
vec3 edgeAA(vec3 center){
  vec2 px=1./vec2(textureSize(imageMap,0));
  float nw=edgeLuma(uv0+px*vec2(-1.,1.));
  float ne=edgeLuma(uv0+px);
  float sw=edgeLuma(uv0-px);
  float se=edgeLuma(uv0+px*vec2(1.,-1.));
  vec2 tangent=vec2(nw+ne-sw-se,nw+sw-ne-se);
  float slope=length(tangent);
  if(slope<.12)return center;
  vec2 d=px*.78*tangent/slope;
  vec3 adjacent=.5*(textureLod(imageMap,uv0+d,0.).rgb+textureLod(imageMap,uv0-d,0.).rgb);
  return mix(center,adjacent,.6*edgeStrength*smoothstep(.12,.48,slope));
}
// Screen-space lenses. Rectangles and normals use top-left CSS coordinates.
// Bending the HDR lookup keeps the DOM labels and the saved image undistorted.
uniform vec4 glassRects[MAX_LENSES];
uniform float glassRadii[MAX_LENSES];
uniform vec2 glassSize,glassPointer;
uniform int glassCount;
vec3 glass(vec3 scene){
  vec2 pixel=vec2(uv0.x,1.-uv0.y)*glassSize;
  for(int i=0;i<glassCount;i++){
    vec4 rect=glassRects[i];
    vec2 local=pixel-rect.xy;
    if(any(greaterThan(abs(local),rect.zw)))continue;
    float r=glassRadii[i];
    vec2 q=abs(local)-rect.zw+r;
    vec2 arc=max(q,0.);
    float depth=r-length(arc)-min(max(q.x,q.y),0.);
    if(depth<=0.)continue;
    vec2 n=sign(local)*arc/max(.001,length(arc));
    float bevel=min(13.,r*.67);
    float slope=clamp(1.-depth/bevel,0.,1.);
    vec3 normal=vec3(n*slope,sqrt(1.-slope*slope));
    vec3 ray=refract(vec3(0.,0.,-1.),normal,1./1.47);
    float pointer=1.-smoothstep(0.,86.,distance(pixel,glassPointer));
    vec2 shift=vec2(1.,-1.)*ray.xy*(bevel*(1.52+.4*pointer)/-ray.z)/glassSize;
    // Keep the lip clear. Roughness increases towards the flat interior.
    float lod=max(0.,log2(float(textureSize(imageMap,0).y)/glassSize.y)+mix(1.75,.25,slope));
    vec3 transmitted=vec3(textureLod(imageMap,uv0+shift*.96,lod).r,
                          textureLod(imageMap,uv0+shift,lod).g,
                          textureLod(imageMap,uv0+shift*1.04,lod).b);
    vec3 base=linearToOutputTexel(vec4(film(transmitted*exp2(exposure)),1.)).rgb;
    float facing=dot(n,vec2(-.6,-.8));
    float light=.09+.76*pow(abs(facing),5.)+.16*max(0.,facing);
    float fresnel=pow(1.-normal.z,3.);
    float rim=1.-smoothstep(.3,1.35,depth);
    float shine=(light+pointer*.64)*(rim*.78+fresnel*.7+pow(slope,4.)*.21);
    // Keep readable contrast over the bright side of the disk.
    vec3 material=base*(.39+.46*slope)+vec3(.045,.052,.065)+shine;
    return mix(scene,material,smoothstep(0.,.8,depth));
  }
  return scene;
}

void main(){
  vec3 color=textureLod(imageMap,uv0,0.).rgb;
  if(mode==0){
    // A normalized separable 3x3 detector response, using four linear taps.
    vec2 d=coreOffset/vec2(textureSize(imageMap,0));
    color=.25*(textureLod(imageMap,uv0-d,0.).rgb+textureLod(imageMap,uv0+d,0.).rgb+
      textureLod(imageMap,uv0+vec2(d.x,-d.y),0.).rgb+textureLod(imageMap,uv0+vec2(-d.x,d.y),0.).rgb);
    float scale=log2(float(textureSize(imageMap,0).y)/760.);
    vec3 glow=bloom(2.1+scale)*.048+bloom(3.9+scale)*.028+bloom(5.5+scale)*.014+bloom(6.7+scale)*.006;
    // Scatter 9.6% into wider wings. Rectilinear camera falloff is cos^4.
    color=.904*color+glow;
    vec2 p=((uv0-frameShift)*2.-1.)*vec2(aspect,1.)*.311*max(1.,.84/aspect);
    float cos2=1./(1.+dot(p,p));
    color*=cos2*cos2;
  }else if(edgeStrength>0.)color=edgeAA(color);
  vec3 rgb=linearToOutputTexel(vec4(film(color*exp2(exposure)),1.)).rgb;
  if(glassCount>0)rgb=glass(rgb);
  float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
  outputColor=vec4(rgb+(grain-.5)/255.,1.);
}
