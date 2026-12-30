// Gold et al. (2020), ApJ 897, 148. Equations 5–12. For tests only.
// The camera uses 230 GHz. Transport from back to front in affine distance
// is evaluated in reverse order by tracking foreground transmittance.
#define TRANSFER_TEST
#define REFINE
uniform float heightFactor,rotation,absorption,alphaIndex;
float intensity=0.,transmission=1.;
void integrateSegment(vec4 p,float h,float a,float b,float E){
  float r=1./p.w,st2=max(1.e-10,1.-p.z*p.z);
  float R=r*sqrt(st2),L=rotation*R*sqrt(R)/(1.+R);
  float delta=r*r-2.*r+a*a,sigma=r*r+a*a*p.z*p.z;
  float F=r*r+a*a;
  float tt=-(F*F-a*a*delta*st2)/(sigma*delta);
  float tp=-2.*a*r/(sigma*delta);
  float pp=(delta-a*a*st2)/(st2*sigma*delta);
  float ut=inversesqrt(-(tt-2.*tp*L+pp*L*L));
  float localEnergy=ut*(-tt+(b+L)*tp-b*L*pp);
  float g=1./(E*localEnergy);
  float z=heightFactor*p.z;
  float density=exp(-.5*(r*r*.01+z*z));
  // d(length) = rg * Sigma * d(Mino time) * (-u.k) for -k_t = 1.
  float column=3.e-18*density*6.e11*sigma*h*localEnergy;
  float tau=absorption*column*pow(g,2.5+alphaIndex);
  float attenuation=exp(-tau);
  float average=tau<.001?1.-tau*.5:(1.-attenuation)/tau;
  intensity+=transmission*average*column*pow(g,3.+alphaIndex);
  transmission*=attenuation;
}
