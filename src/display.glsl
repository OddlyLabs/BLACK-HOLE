uniform highp sampler2D imageMap;
uniform float exposure,edgeStrength,aspect,coreOffset;
uniform int mode;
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
    vec2 p=(uv0*2.-1.)*vec2(aspect,1.)*.311*max(1.,.84/aspect);
    float cos2=1./(1.+dot(p,p));
    color*=cos2*cos2;
  }else if(edgeStrength>0.)color=edgeAA(color);
  vec3 rgb=linearToOutputTexel(vec4(film(color*exp2(exposure)),1.)).rgb;
  float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
  outputColor=vec4(rgb+(grain-.5)/255.,1.);
}
