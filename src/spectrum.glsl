uniform highp sampler2D spectra;
// RGB and photopic Y at a redshifted blackbody temperature in kelvin.
vec4 blackbody(float T){
  float t=clamp(T/TEMP_STEP,0.,float(textureSize(spectra,0).x-2));
  int i=int(t);
  return mix(texelFetch(spectra,ivec2(i,0),0),texelFetch(spectra,ivec2(i+1,0),0),fract(t));
}

uniform highp sampler2D temperatures;
float diskTemperature(float r,float inner){
  int last=textureSize(temperatures,0).x-1;
  float index=sqrt(clamp((r-inner)/(DISK_OUTER-inner),0.,1.))*float(last);
  int i=min(int(index),last-1);
  return mix(texelFetch(temperatures,ivec2(i,0),0).r,texelFetch(temperatures,ivec2(i+1,0),0).r,index-float(i));
}
