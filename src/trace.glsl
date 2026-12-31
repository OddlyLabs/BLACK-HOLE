// Kerr null geodesics, backwards from a zero-angular-momentum observer.
// State = (unit angular vector in a co-dragging frame, inverse BL radius).
// Independent variable is past-directed Mino time scaled to unit energy.
uniform float spin, distanceRG, inclination, innerRadius, aspect, stepSize;
uniform vec2 rayOffset, frameShift;
uniform bool opaqueDisk;
in vec2 uv0;
// Escaped (unit direction, g), disk (azimuth, travel time, radius, -g),
// captured (0,0,0,0), or unresolved (0,0,-1,0).
#ifndef REFINE
out vec4 path;
#endif
float a2, ell, carter, j2, B, C;
vec4 acceleration(vec4 s) {
  float u=s.w;
  vec3 angular=vec3(0.,0.,a2*s.z)-(j2+2.*a2*s.z*s.z)*s.xyz;
  return vec4(angular, u*(C+u*(3.*B-2.*a2*carter*u)));
}
float drag(float u) {
  return -spin*u*(2.-spin*ell*u)/max(0.000001,1.+u*(a2*u-2.));
}
float timeRate(vec4 p){
  float r=1./p.w, R=r*r+a2;
  return R*(R-spin*ell)/max(.000001,R-2.*r)+spin*ell-a2*(1.-p.z*p.z);
}
// Cubic Hermite dense output of an accepted step. dv0 and dv1 are h*v.
vec4 interpolatePath(vec4 p,vec4 q,vec4 dv0,vec4 dv1,float t){
  vec4 delta=q-p;
  return mix(p,q,t)+t*(1.-t)*mix(dv0-delta,delta-dv1,t);
}
float crossing(float p,float q,float v0,float v1){
  float t=p/(p-q),d=q-p;
  float correction=mix(v0-d,d-v1,t);
  float err=t*(1.-t)*correction;
  float slope=d+(1.-2.*t)*correction+t*(1.-t)*(2.*d-v0-v1);
  return clamp(t-err/slope,0.,1.);
}
// Radial potential at its first minimum (clipped at the horizon).
// The stable quadratic root of R'(u)/(2u) avoids subtractive cancellation.
float criticalLevel(){
  float disc=9.*B*B+8.*a2*carter*C;
  float u=clamp(-2.*C/max(1.e-8,3.*B+sqrt(max(0.,disc))),0.,1./(1.+sqrt(1.-a2)));
  return 1.+u*u*(C+u*(2.*B-a2*carter*u));
}
vec2 rotateZ(vec2 p,float t){float c=cos(t),s=sin(t);return mat2(c,s,-s,c)*p;}
void initialRay(vec2 uv,out vec4 pos,out vec4 vel,out float E){
  float r=distanceRG, a=spin; a2=a*a;
  float ct=cos(inclination), st=sin(inclination);
  float sigma=r*r+a2*ct*ct, delta=r*r-2.*r+a2;
  float A=(r*r+a2)*(r*r+a2)-a2*delta*st*st;
  // Screen x follows e_phi, y follows -e_theta. Narrow frames retain the shadow.
  vec2 screen=((uv-frameShift)*2.-1.)*vec2(aspect,1.)*.311*max(1.,.84/aspect);
  #ifdef TRANSFER_TEST
  screen=(uv*2.-1.)*(15./distanceRG);
  #endif
  vec3 d=normalize(vec3(screen,1.));
  float pphi=-d.x*sqrt(A/sigma)*st;
  E=sqrt(sigma*delta/A)+(2.*a*r/A)*pphi;
  ell=pphi/E;
  float th=-d.y*sqrt(sigma)/E;
  carter=th*th+ct*ct*(ell*ell/(st*st)-a2);
  j2=ell*ell+carter;
  C=a2-j2; B=j2-2.*a*ell+a2;
  pos=vec4(st,0.,ct,1./r);
  vel=vec4(th*ct,-ell/st,-th*st,d.z*sqrt(delta/sigma)*sigma/(E*r*r));
}
vec4 traceRay(vec2 uv,float stepAngle){
  vec4 pos,vel;
  float E,a=spin;
  initialRay(uv,pos,vel,E);
  float stopU=1./(1.+sqrt(1.-a2));
  // Deflection is very sensitive to launch error near a double root. Use
  // the finer step along the entire ray, including the incoming segment.
  float sensitivity=smoothstep(.025,.22,abs(criticalLevel()));
  stepAngle=mix(min(.045,stepAngle),stepAngle,sensitivity);
  float baseStep=stepAngle/sqrt(max(5.,j2+2.*a2));
  float winding=0., flight=0.;
  // Fourth-order Runge-Kutta-Nystrom. Turning points need no sign branch.
  // Allow tightly winding rays to escape even at the finest 0.045 step.
  for(int i=0;i<1024;i++){
    // Resolve the steep coordinate-time gradients far from the hole and
    // frame dragging close to the horizon. Never sample a pole beyond it.
    float h=baseStep;
    if(opaqueDisk && vel.w!=0. && (vel.w>0. || pos.w>1./DISK_OUTER))
      h=min(h,.18*pos.w/abs(vel.w));
    if(vel.w>0.)h=min(h,max(.00001,.34*(stopU-pos.w)/vel.w));
    #ifdef TRANSFER_TEST
    if(vel.w!=0.)h=min(h,.04*pos.w/abs(vel.w));
    #endif
    float hh=h*h;
    vec4 k1=acceleration(pos);
    vec4 mid=pos+.5*h*vel+(hh*.125)*k1;
    vec4 k2=acceleration(mid);
    vec4 k3=acceleration(pos+.5*h*vel+(hh*.125)*k2);
    vec4 k4=acceleration(pos+h*vel+.5*hh*k3);
    vec4 nextPos=pos+h*vel+(hh/6.)*(k1+k2+k3);
    vec4 nextVel=vel+(h/6.)*(k1+2.*(k2+k3)+k4);

    #ifdef TRANSFER_TEST
    vec4 segment=interpolatePath(pos,nextPos,h*vel,h*nextVel,.5);
    integrateSegment(segment,h,a,ell,E);
    if(nextPos.w>=1./(1./stopU+.0001) || nextPos.w<=1./distanceRG)return vec4(0.);
    #endif

    if(opaqueDisk && pos.z*nextPos.z<=0. && pos.z!=nextPos.z){
      float t=crossing(pos.z,nextPos.z,h*vel.z,h*nextVel.z);
      vec4 hit=interpolatePath(pos,nextPos,h*vel,h*nextVel,t);
      if(hit.w>=1./DISK_OUTER && hit.w<1./innerRadius){
        float rad=1./hit.w;
        float root=rad*sqrt(rad);
        // Keplerian emitter four-velocity and observed / emitted frequency.
        float g=sqrt(max(0.,1.-3./rad+2.*a/root))/((1.+(a-ell)/root)*E);
        #ifdef REFINE
        // Only the mean thermal emission survives unresolved windings.
        return vec4(0.,0.,rad,-g);
        #else
        vec4 halfway=interpolatePath(pos,nextPos,h*vel,h*nextVel,t*.5);
        winding+=h*t/6.*(drag(pos.w)+4.*drag(halfway.w)+drag(hit.w));
        flight+=h*t/6.*(timeRate(pos)+4.*timeRate(halfway)+timeRate(hit));
        return vec4(atan(hit.y,hit.x)+winding,flight,rad,-g);
        #endif
      }
    }
    if(nextPos.w>=stopU)return vec4(0.);
    #ifdef REFINE
    if(nextPos.w<=0.)return vec4(0.);
    #else
    if(nextPos.w<=0.){
      float t=crossing(pos.w,nextPos.w,h*vel.w,h*nextVel.w);
      vec3 exitDir=normalize(interpolatePath(pos,nextPos,h*vel,h*nextVel,t).xyz);
      winding+=h*t/6.*(drag(pos.w)+4.*drag(interpolatePath(pos,nextPos,h*vel,h*nextVel,t*.5).w));
      return vec4(rotateZ(exitDir.xy,winding),exitDir.z,1./E);
    }
    mid=interpolatePath(pos,nextPos,h*vel,h*nextVel,.5);
    winding+=h/6.*(drag(pos.w)+4.*drag(mid.w)+drag(nextPos.w));
    if(opaqueDisk)flight+=h/6.*(timeRate(pos)+4.*timeRate(mid)+timeRate(nextPos));
    #endif
    pos=nextPos; vel=nextVel;
  }
  return vec4(0.,0.,-1.,0.);
}
#ifndef REFINE
void main(){path=traceRay(uv0+rayOffset,stepSize);}
#endif
