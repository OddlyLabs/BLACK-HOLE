/*!
MIT License

Copyright (c) 2026 Event Horizon contributors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.

The MIT License

Copyright © 2010-2026 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.

*/
(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();function ui(e){let t=1+Math.cbrt(1-e*e)*(Math.cbrt(1+e)+Math.cbrt(1-e)),n=Math.sqrt(3*e*e+t*t);return 3+n-Math.sqrt((3-t)*(3+t+2*n))}var ru={orbit:83.5,edge:87.5,pole:2,close:86,wide:65,below:103},nf={orbit:44,edge:44,pole:76,close:27,wide:92,below:51},cp=(e,t,n)=>Math.min(n,Math.max(t,e));function i(e,t,n){return{panX:cp(e.panX+t,-.5,.5),panY:cp(e.panY+n,-.5,.5)}}function a(e){let[t,n]=e.values();return{x:(t.x+n.x)/2,y:(t.y+n.y)/2,span:Math.max(1,Math.hypot(t.x-n.x,t.y-n.y))}}var o=1e3,s=1001,c=1002,l=1003,u=1004,d=1005,f=1006,p=1007,m=1008,h=1009,g=1010,_=1011,v=1012,y=1013,b=1014,x=1015,S=1016,C=1017,w=1018,T=1020,E=35902,D=35899,O=1021,k=1022,A=1023,j=1026,M=1027,N=1028,P=1029,ee=1030,te=1031,ne=1033,F=33776,I=33777,re=33778,L=33779,ie=35840,ae=35841,oe=35842,se=35843,ce=36196,le=37492,ue=37496,de=37488,fe=37489,pe=37490,me=37491,he=37808,ge=37809,_e=37810,et=37811,tt=37812,nt=37813,rt=37814,it=37815,at=37816,ot=37817,st=37818,ct=37819,lt=37820,ut=37821,dt=36492,ft=36494,pt=36495,mt=36283,ht=36284,gt=36285,R=36286,_t=2300,en=2301,tn=2302,z=2303,nn=2400,B=2401,V=2402,rn=3200,an=`srgb`,on=`srgb-linear`,sn=`linear`,cn=`srgb`,ln=7680,un=35044,dn=2e3;function fn(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var pn={};function mn(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function hn(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function H(...e){e=hn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function U(...e){e=hn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function gn(...e){let t=e.join(` `);t in pn||(pn[t]=!0,H(...e))}var _n={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},er=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},tr=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),nr=Math.PI/180,rr=180/Math.PI;function ir(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(tr[e&255]+tr[e>>8&255]+tr[e>>16&255]+tr[e>>24&255]+`-`+tr[t&255]+tr[t>>8&255]+`-`+tr[t>>16&15|64]+tr[t>>24&255]+`-`+tr[n&63|128]+tr[n>>8&255]+`-`+tr[n>>16&255]+tr[n>>24&255]+tr[r&255]+tr[r>>8&255]+tr[r>>16&255]+tr[r>>24&255]).toLowerCase()}function W(e,t,n){return Math.max(t,Math.min(n,e))}function ar(e,t,n){return(1-n)*e+n*t}function or(e){return 2**Math.floor(Math.log2(e))}function sr(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}var G=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=W(this.x,e.x,t.x),this.y=W(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=W(this.x,e,t),this.y=W(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(W(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(W(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},cr=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:H(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(W(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},K=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ur.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ur.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=W(this.x,e.x,t.x),this.y=W(this.y,e.y,t.y),this.z=W(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=W(this.x,e,t),this.y=W(this.y,e,t),this.z=W(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(W(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return lr.copy(this).projectOnVector(e),this.sub(lr)}reflect(e){return this.sub(lr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(W(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},lr=new K,ur=new cr,q=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return gn(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(dr.makeScale(e,t)),this}rotate(e){return gn(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(dr.makeRotation(-e)),this}translate(e,t){return gn(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(dr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},dr=new q,fr=new q().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pr=new q().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),J=function(){let e={enabled:!0,workingColorSpace:on,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=mr(e.r),e.g=mr(e.g),e.b=mr(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=hr(e.r),e.g=hr(e.g),e.b=hr(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?sn:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[on]:{primaries:t,whitePoint:r,transfer:sn,toXYZ:fr,fromXYZ:pr,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:an},outputColorSpaceConfig:{drawingBufferColorSpace:an}},[an]:{primaries:t,whitePoint:r,transfer:cn,toXYZ:fr,fromXYZ:pr,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:an}}}),e}();function mr(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function hr(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var gr,_r=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{gr===void 0&&(gr=fn(`canvas`)),gr.width=e.width,gr.height=e.height;let t=gr.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=gr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=fn(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=mr(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(mr(t[e]/255)*255):t[e]=mr(t[e]);return{data:t,width:e.width,height:e.height}}return H(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},ei=0,ti=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ei++}),this.uuid=ir(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(ni(r[t].image)):e.push(ni(r[t]))}else e=ni(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function ni(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?_r.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(H(`Texture: Unable to serialize Texture.`),{})}var ri=0,ii=new K,ai=class e extends er{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=s,i=s,a=f,o=m,c=A,l=h,u=e.DEFAULT_ANISOTROPY,d=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ri++}),this.uuid=ir(),this.name=``,this.source=new ti(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=u,this.format=c,this.internalFormat=null,this.type=l,this.offset=new G(0,0),this.repeat=new G(1,1),this.center=new G(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new q,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ii).x}get height(){return this.source.getSize(ii).y}get depth(){return this.source.getSize(ii).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){H(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?H(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case o:e.x-=Math.floor(e.x);break;case s:e.x=e.x<0?0:1;break;case c:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case o:e.y-=Math.floor(e.y);break;case s:e.y=e.y<0?0:1;break;case c:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ai.DEFAULT_IMAGE=null,ai.DEFAULT_MAPPING=300,ai.DEFAULT_ANISOTROPY=1;var oi=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=W(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=W(this.x,e.x,t.x),this.y=W(this.y,e.y,t.y),this.z=W(this.z,e.z,t.z),this.w=W(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=W(this.x,e,t),this.y=W(this.y,e,t),this.z=W(this.z,e,t),this.w=W(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(W(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},si=class extends er{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:f,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new oi(0,0,e,t),this.scissorTest=!1,this.viewport=new oi(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new ai({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:f,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new ti(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},ci=class extends si{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},li=class extends ai{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=l,this.minFilter=l,this.wrapR=s,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},e=class extends ai{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=l,this.minFilter=l,this.wrapR=s,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},di=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/fi.setFromMatrixColumn(e,0).length(),i=1/fi.setFromMatrixColumn(e,1).length(),a=1/fi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(mi,e,hi)}lookAt(e,t,n){let r=this.elements;return ea.subVectors(e,t),ea.lengthSq()===0&&(ea.z=1),ea.normalize(),gi.crossVectors(n,ea),gi.lengthSq()===0&&(Math.abs(n.z)===1?ea.x+=1e-4:ea.z+=1e-4,ea.normalize(),gi.crossVectors(n,ea)),gi.normalize(),_i.crossVectors(ea,gi),r[0]=gi.x,r[4]=_i.x,r[8]=ea.x,r[1]=gi.y,r[5]=_i.y,r[9]=ea.y,r[2]=gi.z,r[6]=_i.z,r[10]=ea.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],ee=r[11],te=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*ee,i[12]=a*w+o*O+s*M+c*te,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*ee,i[13]=l*w+u*O+d*M+f*te,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*ee,i[14]=p*w+m*O+h*M+g*te,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*ee,i[15]=_*w+v*O+y*M+b*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=fi.set(r[0],r[1],r[2]).length(),o=fi.set(r[4],r[5],r[6]).length(),s=fi.set(r[8],r[9],r[10]).length();i<0&&(a=-a),pi.copy(this);let c=1/a,l=1/o,u=1/s;return pi.elements[0]*=c,pi.elements[1]*=c,pi.elements[2]*=c,pi.elements[4]*=l,pi.elements[5]*=l,pi.elements[6]*=l,pi.elements[8]*=u,pi.elements[9]*=u,pi.elements[10]*=u,t.setFromRotationMatrix(pi),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=dn,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=dn,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},fi=new K,pi=new di,mi=new K(0,0,0),hi=new K(1,1,1),gi=new K,_i=new K,ea=new K,ta=new di,na=new cr,ra=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(W(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-W(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(W(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-W(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(W(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-W(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:H(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ta.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ta,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return na.setFromEuler(this),this.setFromQuaternion(na,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ra.DEFAULT_ORDER=`XYZ`;var ia=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},aa=0,oa=new K,sa=new cr,ca=new di,la=new K,ua=new K,da=new K,fa=new cr,pa=new K(1,0,0),ma=new K(0,1,0),ha=new K(0,0,1),ga={type:`added`},_a={type:`removed`},eo={type:`childadded`,child:null},to={type:`childremoved`,child:null},no=!0,ro=!0,io=class e extends er{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:aa++}),this.uuid=ir(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new K,n=new ra,r=new cr,i=new K(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new di},normalMatrix:{value:new q}}),this.matrix=new di,this.matrixWorld=new di,this.matrixAutoUpdate=no,this.matrixWorldAutoUpdate=ro,this.matrixWorldNeedsUpdate=!1,this.layers=new ia,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return sa.setFromAxisAngle(e,t),this.quaternion.multiply(sa),this}rotateOnWorldAxis(e,t){return sa.setFromAxisAngle(e,t),this.quaternion.premultiply(sa),this}rotateX(e){return this.rotateOnAxis(pa,e)}rotateY(e){return this.rotateOnAxis(ma,e)}rotateZ(e){return this.rotateOnAxis(ha,e)}translateOnAxis(e,t){return oa.copy(e).applyQuaternion(this.quaternion),this.position.add(oa.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(pa,e)}translateY(e){return this.translateOnAxis(ma,e)}translateZ(e){return this.translateOnAxis(ha,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ca.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?la.copy(e):la.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ua.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ca.lookAt(ua,la,this.up):ca.lookAt(la,ua,this.up),this.quaternion.setFromRotationMatrix(ca),r&&(ca.extractRotation(r.matrixWorld),sa.setFromRotationMatrix(ca),this.quaternion.premultiply(sa.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?U(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ga),eo.child=e,this.dispatchEvent(eo),eo.child=null):U(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(_a),to.child=e,this.dispatchEvent(to),to.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ca.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ca.multiply(e.parent.matrixWorld)),e.applyMatrix4(ca),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ga),eo.child=e,this.dispatchEvent(eo),eo.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ua,e,da),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ua,fa,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return gn(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),no}static set DEFAULT_MATRIX_AUTO_UPDATE(e){gn(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),no=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return gn(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ro}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){gn(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ro=e}};io.DEFAULT_UP=new K(0,1,0);var ao=class extends io{constructor(){super(),this.isGroup=!0,this.type=`Group`}},oo={type:`move`},so=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ao,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ao,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ao,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(oo)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ao;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},co={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},lo={h:0,s:0,l:0},uo={h:0,s:0,l:0};function fo(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var Y=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=an){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,J.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=J.workingColorSpace){return this.r=e,this.g=t,this.b=n,J.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=J.workingColorSpace){if(e=function(e,t){return(e%t+t)%t}(e,1),t=W(t,0,1),n=W(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=fo(i,r,e+1/3),this.g=fo(i,r,e),this.b=fo(i,r,e-1/3)}return J.colorSpaceToWorking(this,r),this}setStyle(e,t=an){function n(t){t!==void 0&&parseFloat(t)<1&&H(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:H(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);H(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=an){let n=co[e.toLowerCase()];return n===void 0?H(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=mr(e.r),this.g=mr(e.g),this.b=mr(e.b),this}copyLinearToSRGB(e){return this.r=hr(e.r),this.g=hr(e.g),this.b=hr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=an){return J.workingToColorSpace(po.copy(this),e),Math.round(W(po.r*255,0,255))*65536+Math.round(W(po.g*255,0,255))*256+Math.round(W(po.b*255,0,255))}getHexString(e=an){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=J.workingColorSpace){J.workingToColorSpace(po.copy(this),t);let n=po.r,r=po.g,i=po.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=J.workingColorSpace){return J.workingToColorSpace(po.copy(this),t),e.r=po.r,e.g=po.g,e.b=po.b,e}getStyle(e=an){J.workingToColorSpace(po.copy(this),e);let t=po.r,n=po.g,r=po.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(lo),this.setHSL(lo.h+e,lo.s+t,lo.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(lo),e.getHSL(uo),lo.s===0&&(lo.h=uo.h),uo.s===0&&(uo.h=lo.h);let n=ar(lo.h,uo.h,t),r=ar(lo.s,uo.s,t),i=ar(lo.l,uo.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},po=new Y;Y.NAMES=co;var mo=new K,ho=new K,go=new K,_o=new K,es=new K,ts=new K,ns=new K,rs=new K,is=new K,as=new K,os=new oi,ss=new oi,cs=new oi,ls=class e{constructor(e=new K,t=new K,n=new K){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),mo.subVectors(e,t),r.cross(mo);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){mo.subVectors(r,t),ho.subVectors(n,t),go.subVectors(e,t);let a=mo.dot(mo),o=mo.dot(ho),s=mo.dot(go),c=ho.dot(ho),l=ho.dot(go),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,_o)!==null&&_o.x>=0&&_o.y>=0&&_o.x+_o.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,_o)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,_o.x),s.addScaledVector(a,_o.y),s.addScaledVector(o,_o.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return os.setScalar(0),ss.setScalar(0),cs.setScalar(0),os.fromBufferAttribute(e,t),ss.fromBufferAttribute(e,n),cs.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(os,i.x),a.addScaledVector(ss,i.y),a.addScaledVector(cs,i.z),a}static isFrontFacing(e,t,n,r){return mo.subVectors(n,t),ho.subVectors(e,t),mo.cross(ho).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return mo.subVectors(this.c,this.b),ho.subVectors(this.a,this.b),mo.cross(ho).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;es.subVectors(r,n),ts.subVectors(i,n),rs.subVectors(e,n);let s=es.dot(rs),c=ts.dot(rs);if(s<=0&&c<=0)return t.copy(n);is.subVectors(e,r);let l=es.dot(is),u=ts.dot(is);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(es,a);as.subVectors(e,i);let f=es.dot(as),p=ts.dot(as);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(ts,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return ns.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(ns,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(es,a).addScaledVector(ts,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},us=class{constructor(e=new K(1/0,1/0,1/0),t=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(fs.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(fs.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=fs.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,fs):fs.fromBufferAttribute(r,t),fs.applyMatrix4(e.matrixWorld),this.expandByPoint(fs);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ps.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ps.copy(e.boundingBox)),ps.applyMatrix4(e.matrixWorld),this.union(ps)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,fs),fs.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(nc),rc.subVectors(this.max,nc),ms.subVectors(e.a,nc),hs.subVectors(e.b,nc),gs.subVectors(e.c,nc),!sc(oc,ms,hs,gs,rc)))return!1;_s.subVectors(hs,ms),ec.subVectors(gs,hs),tc.subVectors(ms,gs);let t=[0,-_s.z,_s.y,0,-ec.z,ec.y,0,-tc.z,tc.y,_s.z,0,-_s.x,ec.z,0,-ec.x,tc.z,0,-tc.x,-_s.y,_s.x,0,-ec.y,ec.x,0,-tc.y,tc.x,0];return sc(t,ms,hs,gs,rc)?(ic.crossVectors(_s,ec),t=[ic.x,ic.y,ic.z],sc(t,ms,hs,gs,rc)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,fs).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(fs).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ds[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ds[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ds[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ds[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ds[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ds[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ds[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ds[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ds)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ds=[new K,new K,new K,new K,new K,new K,new K,new K],fs=new K,ps=new us,ms=new K,hs=new K,gs=new K,_s=new K,ec=new K,tc=new K,nc=new K,rc=new K,ic=new K,ac=new K,oc=[1,0,0,0,1,0,0,0,1];function sc(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){ac.fromArray(e,a);let o=i.x*Math.abs(ac.x)+i.y*Math.abs(ac.y)+i.z*Math.abs(ac.z),s=t.dot(ac),c=n.dot(ac),l=r.dot(ac);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var cc=new K,lc=new G,uc=0,dc=class extends er{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:uc++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=un,this.updateRanges=[],this.gpuType=x,this.version=0,this._normalizationScale=e===void 0?void 0:sr(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)lc.fromBufferAttribute(this,t),lc.applyMatrix3(e),this.setXY(t,lc.x,lc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)cc.fromBufferAttribute(this,t),cc.applyMatrix3(e),this.setXYZ(t,cc.x,cc.y,cc.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)cc.fromBufferAttribute(this,t),cc.applyMatrix4(e),this.setXYZ(t,cc.x,cc.y,cc.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)cc.fromBufferAttribute(this,t),cc.applyNormalMatrix(e),this.setXYZ(t,cc.x,cc.y,cc.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)cc.fromBufferAttribute(this,t),cc.transformDirection(e),this.setXYZ(t,cc.x,cc.y,cc.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=sr(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=sr(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}(e,this.array):Math.round(e*t)}},fc=class extends dc{constructor(e,t,n){super(new Uint16Array(e),t,n)}},pc=class extends dc{constructor(e,t,n){super(new Uint32Array(e),t,n)}},mc=class extends dc{constructor(e,t,n){super(new Float32Array(e),t,n)}},hc=new us,gc=new K,_c=new K,el=class{constructor(e=new K,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?hc.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;gc.subVectors(e,this.center);let t=gc.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(gc,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(_c.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(gc.copy(e.center).add(_c)),this.expandByPoint(gc.copy(e.center).sub(_c)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},tl=0,nl=new di,rl=new io,il=new K,al=new us,ol=new us,sl=new K,cl=new K,ll=new K,ul=class e extends er{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:tl++}),this.uuid=ir(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?pc:fc)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new q().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return nl.makeRotationFromQuaternion(e),this.applyMatrix4(nl),this}rotateX(e){return nl.makeRotationX(e),this.applyMatrix4(nl),this}rotateY(e){return nl.makeRotationY(e),this.applyMatrix4(nl),this}rotateZ(e){return nl.makeRotationZ(e),this.applyMatrix4(nl),this}translate(e,t,n){return nl.makeTranslation(e,t,n),this.applyMatrix4(nl),this}scale(e,t,n){return nl.makeScale(e,t,n),this.applyMatrix4(nl),this}lookAt(e){return rl.lookAt(e),rl.updateMatrix(),this.applyMatrix4(rl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(il).negate(),this.translate(il.x,il.y,il.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new mc(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&H(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new us);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)U(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];al.setFromBufferAttribute(n),this.morphTargetsRelative?(cl.addVectors(this.boundingBox.min,al.min),ll.addVectors(this.boundingBox.max,al.max),this.boundingBox.expandByPoint(cl),this.boundingBox.expandByPoint(ll)):(this.boundingBox.expandByPoint(al.min),this.boundingBox.expandByPoint(al.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&U(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new el);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)U(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new K,1/0);else if(e){let n=this.boundingSphere.center;if(al.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ol.setFromBufferAttribute(n),this.morphTargetsRelative?(cl.addVectors(al.min,ol.min),ll.addVectors(al.max,ol.max),al.expandByPoint(cl),al.expandByPoint(ll)):(al.expandByPoint(ol.min),al.expandByPoint(ol.max))}al.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)sl.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(sl));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)sl.fromBufferAttribute(a,t),o&&(il.fromBufferAttribute(e,t),sl.add(il)),r=Math.max(r,n.distanceToSquared(sl))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&U(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){U(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new dc(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new K,s[e]=new K;let l=new K,u=new K,d=new K,f=new G,p=new G,m=new G,h=new K,g=new K;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new K,b=new K,x=new K,S=new K;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new dc(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new K,i=new K,a=new K,o=new K,s=new K,c=new K,l=new K,u=new K;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)sl.fromBufferAttribute(e,t),sl.normalize(),e.setXYZ(t,sl.x,sl.y,sl.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new dc(a,r,i)}if(this.index===null)return H(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},dl=new K,fl=new K,pl=new q,ml=class{constructor(e=new K(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=dl.subVectors(n,t).cross(fl.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(dl),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||pl.getNormalMatrix(e),r=this.coplanarPoint(dl).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},hl=0,gl=class extends er{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hl++}),this.uuid=ir(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Y(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ln,this.stencilZFail=ln,this.stencilZPass=ln,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){H(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?H(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Y().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new ml().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new G().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new G().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},_l=new K,eu=new K,tu=new K,nu=new K,t=class{constructor(e=new K,t=new K(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,_l)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=_l.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(_l.copy(this.origin).addScaledVector(this.direction,t),_l.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){eu.copy(e).add(t).multiplyScalar(.5),tu.copy(t).sub(e).normalize(),nu.copy(this.origin).sub(eu);let i=e.distanceTo(t)*.5,a=-this.direction.dot(tu),o=nu.dot(this.direction),s=-nu.dot(tu),c=nu.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(eu).addScaledVector(tu,d),f}intersectSphere(e,t){if(e.radius<0)return null;_l.subVectors(e.center,this.origin);let n=_l.dot(this.direction),r=_l.dot(_l)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,_l)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,ee=C/w,te=1/w,ne=T-P*D,F=E-ee*D,I=O-P*A,re=k-ee*A,L=j-P*N,ie=M-ee*N,ae=L*re-ie*I,oe=ne*ie-F*L,se=I*F-re*ne;if(r){if(ae<0||oe<0||se<0)return null}else if((ae<0||oe<0||se<0)&&(ae>0||oe>0||se>0))return null;let ce=ae+oe+se;if(ce===0)return null;let le=te*(ae*D+oe*A+se*N);return(ce>0?le<0:le>0)?null:this.at(le/ce,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},iu=class extends gl{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new Y(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ra,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},au=new di,ou=new t,su=new el,cu=new K,lu=new K,uu=new K,du=new K,fu=new K,pu=new K,mu=new K,hu=new G,gu=new G,_u=new G,ed=new oi,td=new oi,nd=new K,rd=new K,id=class extends io{constructor(e=new ul,t=new iu){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){td.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(ed.fromBufferAttribute(a[e],t),o?td.addScaledVector(ed,r):td.addScaledVector(ed.sub(n),r))}n.add(td)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),su.copy(n.boundingSphere),su.applyMatrix4(i),ou.copy(e.ray).recast(e.near),su.containsPoint(ou.origin)===!1&&(ou.intersectSphere(su,cu)===null||ou.origin.distanceToSquared(cu)>(e.far-e.near)**2)||(au.copy(i).invert(),ou.copy(e.ray).applyMatrix4(au),(n.boundingBox===null||ou.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,ou)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=ad(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=ad(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=ad(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=ad(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function ad(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,lu),e.getVertexAttribute(`position`,c,uu),e.getVertexAttribute(`position`,l,du);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;rd.copy(s),rd.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(rd);return c<n.near||c>n.far?null:{distance:c,point:rd.clone(),object:e}}(e,t,n,r,lu,uu,du,nd);if(u){let t=new K;ls.getBarycoord(nd,lu,uu,du,t),i&&(e.getVertexAttribute(`uv`,s,hu),e.getVertexAttribute(`uv`,c,gu),e.getVertexAttribute(`uv`,l,_u),u.uv=new G().addScaledVector(hu,t.x).addScaledVector(gu,t.y).addScaledVector(_u,t.z)),a&&(e.getVertexAttribute(`uv1`,s,hu),e.getVertexAttribute(`uv1`,c,gu),e.getVertexAttribute(`uv1`,l,_u),u.uv1=new G().addScaledVector(hu,t.x).addScaledVector(gu,t.y).addScaledVector(_u,t.z)),o&&(e.getVertexAttribute(`normal`,s,fu),e.getVertexAttribute(`normal`,c,pu),e.getVertexAttribute(`normal`,l,mu),u.normal=new K().addScaledVector(fu,t.x).addScaledVector(pu,t.y).addScaledVector(mu,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new K,materialIndex:0};ls.getNormal(lu,uu,du,n.normal),u.face=n,u.barycoord=t}return u}var od=class extends ai{constructor(e=null,t=1,n=1,r,i,a,o,s,c=l,u=l,d,f){super(null,a,o,s,c,u,r,i,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},sd=new el,cd=new G(.5,.5),ld=new K,ud=class{constructor(e=new ml,t=new ml,n=new ml,r=new ml,i=new ml,a=new ml){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=dn,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),sd.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),sd.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(sd)}intersectsSprite(e){return sd.center.set(0,0,0),sd.radius=.7071067811865476+cd.distanceTo(e.center),sd.applyMatrix4(e.matrixWorld),this.intersectsSphere(sd)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(ld.x=r.normal.x>0?e.max.x:e.min.x,ld.y=r.normal.y>0?e.max.y:e.min.y,ld.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ld)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},dd=new di,fd=class e{constructor(){this.coordinateSystem=dn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];dd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new ud),n[e].setFromProjectionMatrix(dd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new ud),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},pd=class extends ai{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},md=class extends ai{constructor(e,t,n=b,r,i,a,o=l,s=l,c,u=j,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,i,a,o,s,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ti(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},hd=class extends md{constructor(e,t=b,n=301,r,i,a=l,o=l,s,c=j){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,i,a,o,s,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},gd=class extends ai{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},_d=class e extends ul{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new mc(c,3)),this.setAttribute(`normal`,new mc(l,3)),this.setAttribute(`uv`,new mc(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new K;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ef=class e extends ul{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new mc(p,3)),this.setAttribute(`normal`,new mc(m,3)),this.setAttribute(`uv`,new mc(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}};function tf(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(rf(i))i.isRenderTargetTexture?(H(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(rf(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function n(e){let t={};for(let n=0;n<e.length;n++){let r=tf(e[n]);for(let e in r)t[e]=r[e]}return t}function rf(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function af(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:J.workingColorSpace}var of={clone:tf,merge:n},sf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,lf=class extends gl{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=sf,this.fragmentShader=cf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=tf(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new Y().setHex(r.value);break;case`v2`:this.uniforms[n].value=new G().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new K().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new oi().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new q().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new di().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},uf=class extends lf{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},df=class extends gl{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=rn,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ff=class extends gl{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function pf(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function mf(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var hf=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},gf=class extends hf{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:nn,endingEnd:nn}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case B:i=e,o=2*t-n;break;case V:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case B:a=e,s=2*n-t;break;case V:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},_f=class extends hf{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},ep=class extends hf{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},tp=class extends hf{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=ip(n,t,g,y,r);i[p]=np(x,o,_,b,m)}return i}};function np(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function rp(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function ip(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=np(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=rp(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var ap=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=pf(t,this.TimeBufferType),this.values=pf(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:pf(e.times,Array),values:pf(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),mf(e.settings)&&(n.settings={inTangents:pf(e.settings.inTangents,Array),outTangents:pf(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ep(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new _f(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new gf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new tp(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case _t:t=this.InterpolantFactoryMethodDiscrete;break;case en:t=this.InterpolantFactoryMethodLinear;break;case tn:t=this.InterpolantFactoryMethodSmooth;break;case z:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return H(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _t;case this.InterpolantFactoryMethodLinear:return en;case this.InterpolantFactoryMethodSmooth:return tn;case this.InterpolantFactoryMethodBezier:return z}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;mf(this.settings)&&(op(this.settings.inTangents,e),op(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;mf(this.settings)&&(sp(this.settings.inTangents,e),sp(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(U(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(U(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){U(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){U(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){U(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===tn,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,mf(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function op(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function sp(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}ap.prototype.ValueTypeName=``,ap.prototype.TimeBufferType=Float32Array,ap.prototype.ValueBufferType=Float32Array,ap.prototype.DefaultInterpolation=en;var r=class extends ap{constructor(e,t,n){super(e,t,n)}};r.prototype.ValueTypeName=`bool`,r.prototype.ValueBufferType=Array,r.prototype.DefaultInterpolation=_t,r.prototype.InterpolantFactoryMethodLinear=void 0,r.prototype.InterpolantFactoryMethodSmooth=void 0;var lp=class extends ap{constructor(e,t,n,r){super(e,t,n,r)}};lp.prototype.ValueTypeName=`color`;var up=class extends ap{constructor(e,t,n,r){super(e,t,n,r)}};up.prototype.ValueTypeName=`number`;var dp=class extends hf{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)cr.slerpFlat(i,0,a,c-o,a,c,s);return i}},fp=class extends ap{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new dp(this.times,this.values,this.getValueSize(),e)}};fp.prototype.ValueTypeName=`quaternion`,fp.prototype.InterpolantFactoryMethodSmooth=void 0;var pp=class extends ap{constructor(e,t,n){super(e,t,n)}};pp.prototype.ValueTypeName=`string`,pp.prototype.ValueBufferType=Array,pp.prototype.DefaultInterpolation=_t,pp.prototype.InterpolantFactoryMethodLinear=void 0,pp.prototype.InterpolantFactoryMethodSmooth=void 0;var mp=class extends ap{constructor(e,t,n,r){super(e,t,n,r)}};mp.prototype.ValueTypeName=`vector`;var hp=new K,gp=new cr,_p=new K,em=class extends io{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new di,this.projectionMatrix=new di,this.projectionMatrixInverse=new di,this.coordinateSystem=dn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(hp,gp,_p),_p.x===1&&_p.y===1&&_p.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(hp,gp,_p.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(hp,gp,_p),_p.x===1&&_p.y===1&&_p.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(hp,gp,_p.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},tm=new K,nm=new G,rm=new G,im=class extends em{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=rr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(nr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return rr*2*Math.atan(Math.tan(nr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){tm.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(tm.x,tm.y).multiplyScalar(-e/tm.z),tm.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(tm.x,tm.y).multiplyScalar(-e/tm.z)}getViewSize(e,t){return this.getViewBounds(e,nm,rm),t.subVectors(rm,nm)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(nr*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},am=class extends em{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},om=-90,sm=1,cm=class extends io{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new im(om,sm,e,t);r.layers=this.layers,this.add(r);let i=new im(om,sm,e,t);i.layers=this.layers,this.add(i);let a=new im(om,sm,e,t);a.layers=this.layers,this.add(a);let o=new im(om,sm,e,t);o.layers=this.layers,this.add(o);let s=new im(om,sm,e,t);s.layers=this.layers,this.add(s);let c=new im(om,sm,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},lm=class extends im{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},um=RegExp(`[\\[\\]\\.:\\/]`,`g`),dm=`[^\\[\\]\\.:\\/]`,fm=`((?:WC+[\\/:])*)`.replace(`WC`,dm),pm=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,dm),mm=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,dm),hm=RegExp(`^`+fm+`([^\\[\\]:\\/]+)?`+pm+mm+`$`),gm=[`material`,`materials`,`bones`,`map`],_m=[`__proto__`,`constructor`,`prototype`],eh=class{constructor(e,t,n){let r=n||th.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},th=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(um,``)}static parseTrackName(e){let t=hm.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);gm.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){H(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(_m.includes(r)||_m.includes(n.objectIndex)||_m.includes(i)||_m.includes(a)){U(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){U(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){U(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){U(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){U(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){U(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){U(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){U(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){U(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){U(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){U(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){U(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};function nh(e,t,n,r){let i=function(e){switch(e){case h:case g:return{byteLength:1,components:1};case v:case _:case S:return{byteLength:2,components:1};case C:case w:return{byteLength:2,components:4};case b:case y:case x:return{byteLength:4,components:1};case E:case D:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case O:return e*t;case N:case P:return e*t/i.components*i.byteLength;case ee:case te:return e*t*2/i.components*i.byteLength;case k:return e*t*3/i.components*i.byteLength;case A:case ne:return e*t*4/i.components*i.byteLength;case F:case I:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case re:case L:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ae:case se:return Math.max(e,16)*Math.max(t,8)/4;case ie:case oe:return Math.max(e,8)*Math.max(t,8)/2;case ce:case le:case de:case fe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ue:case pe:case me:case he:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ge:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case _e:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case et:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case tt:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case nt:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case rt:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case it:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case at:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case ot:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case st:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case ct:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case lt:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case ut:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case dt:case ft:case pt:return Math.ceil(e/4)*Math.ceil(t/4)*16;case mt:case ht:return Math.ceil(e/4)*Math.ceil(t/4)*8;case gt:case R:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}th.Composite=eh,th.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},th.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},th.prototype.GetterByBindingType=[th.prototype._getValue_direct,th.prototype._getValue_array,th.prototype._getValue_arrayElement,th.prototype._getValue_toArray],th.prototype.SetterByBindingTypeAndVersioning=[[th.prototype._setValue_direct,th.prototype._setValue_direct_setNeedsUpdate,th.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[th.prototype._setValue_array,th.prototype._setValue_array_setNeedsUpdate,th.prototype._setValue_array_setMatrixWorldNeedsUpdate],[th.prototype._setValue_arrayElement,th.prototype._setValue_arrayElement_setNeedsUpdate,th.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[th.prototype._setValue_fromArray,th.prototype._setValue_fromArray_setNeedsUpdate,th.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?H(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function rh(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function ih(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var X={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},ah=class extends ci{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new pd(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new _d(5,5,5),i=new lf({name:`CubemapFromEquirect`,uniforms:tf(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new id(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=f),new cm(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},oh=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new cm(1,10,null),this._boxMesh=new id(new _d(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=uh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=lh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=uh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function sh(e,t,n){return new ah(e,{minFilter:m,generateMipmaps:t,type:S,colorSpace:on,depthBuffer:n})}function ch(e,t,n){return new lf({name:e,uniforms:t,vertexShader:X.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function lh(e){return ch(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function uh(e){return ch(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var dh=256,fh=256,ph=512,mh=class{constructor(e){this._cubeMapGenerator=new oh(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(or(6/i),16),dh),o=Math.min(2*a,fh),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=sh(a,!1,!1),n.texture.minFilter=f);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=ch(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`));let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(or(n),fh),ph);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=sh(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},Z={common:{diffuse:{value:new Y(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new q},alphaMap:{value:null},alphaMapTransform:{value:new q},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new q}},envmap:{envMap:{value:null},envMapRotation:{value:new q},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new q}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new q}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new q},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new q},normalScale:{value:new G(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new q},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new q}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new q}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new q}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Y(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Y(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new q},alphaTest:{value:0},uvTransform:{value:new q}},sprite:{diffuse:{value:new Y(0xffffff)},opacity:{value:1},center:{value:new G(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new q},alphaMap:{value:null},alphaMapTransform:{value:new q},alphaTest:{value:0}}},hh={basic:{uniforms:n([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.fog]),vertexShader:X.meshbasic_vert,fragmentShader:X.meshbasic_frag},lambert:{uniforms:n([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new Y(0)},envMapIntensity:{value:1}}]),vertexShader:X.meshlambert_vert,fragmentShader:X.meshlambert_frag},phong:{uniforms:n([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new Y(0)},specular:{value:new Y(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:X.meshphong_vert,fragmentShader:X.meshphong_frag},standard:{uniforms:n([Z.common,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.roughnessmap,Z.metalnessmap,Z.fog,Z.lights,{emissive:{value:new Y(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:X.meshphysical_vert,fragmentShader:X.meshphysical_frag},toon:{uniforms:n([Z.common,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.gradientmap,Z.fog,Z.lights,{emissive:{value:new Y(0)}}]),vertexShader:X.meshtoon_vert,fragmentShader:X.meshtoon_frag},matcap:{uniforms:n([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,{matcap:{value:null}}]),vertexShader:X.meshmatcap_vert,fragmentShader:X.meshmatcap_frag},points:{uniforms:n([Z.points,Z.fog]),vertexShader:X.points_vert,fragmentShader:X.points_frag},dashed:{uniforms:n([Z.common,Z.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:X.linedashed_vert,fragmentShader:X.linedashed_frag},depth:{uniforms:n([Z.common,Z.displacementmap]),vertexShader:X.depth_vert,fragmentShader:X.depth_frag},normal:{uniforms:n([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,{opacity:{value:1}}]),vertexShader:X.meshnormal_vert,fragmentShader:X.meshnormal_frag},sprite:{uniforms:n([Z.sprite,Z.fog]),vertexShader:X.sprite_vert,fragmentShader:X.sprite_frag},background:{uniforms:{uvTransform:{value:new q},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:X.background_vert,fragmentShader:X.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new q}},vertexShader:X.backgroundCube_vert,fragmentShader:X.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:X.cube_vert,fragmentShader:X.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:X.equirect_vert,fragmentShader:X.equirect_frag},distance:{uniforms:n([Z.common,Z.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:X.distance_vert,fragmentShader:X.distance_frag},shadow:{uniforms:n([Z.lights,Z.fog,{color:{value:new Y(0)},opacity:{value:1}}]),vertexShader:X.shadow_vert,fragmentShader:X.shadow_frag}};hh.physical={uniforms:n([hh.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new q},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new q},clearcoatNormalScale:{value:new G(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new q},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new q},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new q},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new q},sheen:{value:0},sheenColor:{value:new Y(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new q},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new q},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new q},transmissionSamplerSize:{value:new G},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new q},attenuationDistance:{value:0},attenuationColor:{value:new Y(0)},specularColor:{value:new Y(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new q},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new q},anisotropyVector:{value:new G},anisotropyMap:{value:null},anisotropyMapTransform:{value:new q}}]),vertexShader:X.meshphysical_vert,fragmentShader:X.meshphysical_frag};var gh={r:0,b:0,g:0},_h=new di,eg=new q;eg.set(-1,0,0,0,1,0,0,0,1);function tg(e,t,n,r,i,a){let o=new Y(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new mh(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(gh,af(e)),n.buffers.color.setClear(gh.r,gh.g,gh.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new id(new _d(1,1,1),new lf({name:`BackgroundCubeMaterial`,uniforms:tf(hh.backgroundCube.uniforms),vertexShader:hh.backgroundCube.vertexShader,fragmentShader:hh.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(_h.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(eg),l.material.toneMapped=J.getTransfer(i.colorSpace)!==cn,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new id(new ef(2,2),new lf({name:`BackgroundMaterial`,uniforms:tf(hh.background.uniforms),vertexShader:hh.background.vertexShader,fragmentShader:hh.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=J.getTransfer(i.colorSpace)!==cn,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function ng(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function rg(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function ig(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(H(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&H(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&H(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function ag(e){let t=this,n=null,r=0,i=!1,a=!1,o=new ml,s=new q,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var og=256,sg=3,cg=20,lg=256,ug=16,dg=3,fg=new K,pg=new Y,mg=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new oh(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=fg}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(pg));let h=new cm(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(og,or(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?og:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=sh(e,!1,!1),n=Math.log2(e)-sg;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=sh(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ch(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${lg}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`),this._integrationMaterial=ch(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ug}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/ug);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-dg)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(lg*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=ch(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${cg}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function hg(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new mg(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new mg(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new ah(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function gg(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&gn(`WebGLRenderer: `+e+` extension not supported.`),t}}}function _g(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?pc:fc)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function e_(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function t_(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:U(`WebGLInfo: Unknown draw mode:`,r)}}}}function n_(e,t,n){let r=new WeakMap,i=new oi;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new li(h,p,m,u);g.type=x,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}d={count:u,texture:g,size:new G(p,m)},r.set(o,d),o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function r_(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var i_={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function a_(e,t,n,r,i,a){let o=new ci(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new ul;u.setAttribute(`position`,new mc([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new mc([0,2,0,0,2,0],2));let d=new uf({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new id(u,d),p=new am(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new ci(t,n,{type:S,depthBuffer:!1,stencilBuffer:!1}),c=new ci(t,n,{type:S,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new md(t,n),a===!0&&(l.format=M,l.type=T)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},J.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=i_[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var o_=new ai,s_=new md(1,1),c_=new hd(1),l_=new li,u_=new e,d_=new pd,f_=[],p_=[],m_=new Float32Array(16),h_=new Float32Array(9),g_=new Float32Array(4);function __(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=f_[i];if(a===void 0&&(a=new Float32Array(i),f_[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function e1(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function t1(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function n1(e,t){let n=p_[t];n===void 0&&(n=new Int32Array(t),p_[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function r1(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function i1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(e1(n,t))return;e.uniform2fv(this.addr,t),t1(n,t)}}function a1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(e1(n,t))return;e.uniform3fv(this.addr,t),t1(n,t)}}function o1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(e1(n,t))return;e.uniform4fv(this.addr,t),t1(n,t)}}function s1(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(e1(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),t1(n,t)}else{if(e1(n,r))return;g_.set(r),e.uniformMatrix2fv(this.addr,!1,g_),t1(n,r)}}function c1(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(e1(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),t1(n,t)}else{if(e1(n,r))return;h_.set(r),e.uniformMatrix3fv(this.addr,!1,h_),t1(n,r)}}function l1(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(e1(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),t1(n,t)}else{if(e1(n,r))return;m_.set(r),e.uniformMatrix4fv(this.addr,!1,m_),t1(n,r)}}function u1(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function d1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(e1(n,t))return;e.uniform2iv(this.addr,t),t1(n,t)}}function f1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(e1(n,t))return;e.uniform3iv(this.addr,t),t1(n,t)}}function p1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(e1(n,t))return;e.uniform4iv(this.addr,t),t1(n,t)}}function m1(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function h1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(e1(n,t))return;e.uniform2uiv(this.addr,t),t1(n,t)}}function g1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(e1(n,t))return;e.uniform3uiv(this.addr,t),t1(n,t)}}function _1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(e1(n,t))return;e.uniform4uiv(this.addr,t),t1(n,t)}}function e0(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function t0(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?e0(s_):o_,n.setTexture2D(t||a,i)}function n0(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||u_,i)}function r0(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?e0(c_):d_,n.setTextureCube(t||a,i)}function i0(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||l_,i)}function a0(e,t){e.uniform1fv(this.addr,t)}function o0(e,t){let n=__(t,this.size,2);e.uniform2fv(this.addr,n)}function s0(e,t){let n=__(t,this.size,3);e.uniform3fv(this.addr,n)}function c0(e,t){let n=__(t,this.size,4);e.uniform4fv(this.addr,n)}function l0(e,t){let n=__(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function u0(e,t){let n=__(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function d0(e,t){let n=__(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function f0(e,t){e.uniform1iv(this.addr,t)}function p0(e,t){e.uniform2iv(this.addr,t)}function m0(e,t){e.uniform3iv(this.addr,t)}function h0(e,t){e.uniform4iv(this.addr,t)}function g0(e,t){e.uniform1uiv(this.addr,t)}function _0(e,t){e.uniform2uiv(this.addr,t)}function ev(e,t){e.uniform3uiv(this.addr,t)}function tv(e,t){e.uniform4uiv(this.addr,t)}function nv(e,t,n){let r=this.cache,i=t.length,a=n1(n,i),o;e1(r,a)||(e.uniform1iv(this.addr,a),t1(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?e0(s_):o_;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function rv(e,t,n){let r=this.cache,i=t.length,a=n1(n,i);e1(r,a)||(e.uniform1iv(this.addr,a),t1(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||u_,a[e])}function iv(e,t,n){let r=this.cache,i=t.length,a=n1(n,i),o;e1(r,a)||(e.uniform1iv(this.addr,a),t1(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?e0(c_):d_;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function av(e,t,n){let r=this.cache,i=t.length,a=n1(n,i);e1(r,a)||(e.uniform1iv(this.addr,a),t1(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||l_,a[e])}var ov=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return r1;case 35664:return i1;case 35665:return a1;case 35666:return o1;case 35674:return s1;case 35675:return c1;case 35676:return l1;case 5124:case 35670:return u1;case 35667:case 35671:return d1;case 35668:case 35672:return f1;case 35669:case 35673:return p1;case 5125:return m1;case 36294:return h1;case 36295:return g1;case 36296:return _1;case 35678:case 36198:case 36298:case 36306:case 35682:return t0;case 35679:case 36299:case 36307:return n0;case 35680:case 36300:case 36308:case 36293:return r0;case 36289:case 36303:case 36311:case 36292:return i0}}(t.type)}},sv=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return a0;case 35664:return o0;case 35665:return s0;case 35666:return c0;case 35674:return l0;case 35675:return u0;case 35676:return d0;case 5124:case 35670:return f0;case 35667:case 35671:return p0;case 35668:case 35672:return m0;case 35669:case 35673:return h0;case 5125:return g0;case 36294:return _0;case 36295:return ev;case 36296:return tv;case 35678:case 36198:case 36298:case 36306:case 35682:return nv;case 35679:case 36299:case 36307:return rv;case 35680:case 36300:case 36308:case 36293:return iv;case 36289:case 36303:case 36311:case 36292:return av}}(t.type)}},cv=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},lv=/(\w+)(\])?(\[|\.)?/g;function uv(e,t){e.seq.push(t),e.map[t.id]=t}function dv(e,t,n){let r=e.name,i=r.length;for(lv.lastIndex=0;;){let a=lv.exec(r),o=lv.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){uv(n,l===void 0?new ov(s,e,t):new sv(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new cv(s),uv(n,e)),n=e}}}var fv=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);dv(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function pv(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var mv=37297,hv=0,gv=new q;function _v(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var ey={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},ty=new K;function ny(e){return e!==``}function ry(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function iy(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ay=/^[ \t]*#include +<([\w\d./]+)>/gm;function oy(e){return e.replace(ay,sy)}function sy(e,t){let n=X[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return oy(n)}var cy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ly(e){return e.replace(cy,uy)}function uy(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function dy(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var fy={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},py={302:`ENVMAP_MODE_REFRACTION`},my={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function hy(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return fy[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:py[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:my[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(ny).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(ny).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(ny).join(`
`)).length>0&&(g+=`
`)):(h=[dy(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(ny).join(`
`),g=[dy(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:X.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=ey[t];return n===void 0?(H(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,X.colorspace_pars_fragment,function(e,t){let n=function(e){J._getMatrix(gv,J.workingColorSpace,e);let t=`mat3( ${gv.elements.map(e=>e.toFixed(4))} )`;switch(J.getTransfer(e)){case sn:return[t,`LinearTransferOETF`];case cn:return[t,`sRGBTransferOETF`];default:return H(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(J.getLuminanceCoefficients(ty),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${ty.x.toFixed(4)}, ${ty.y.toFixed(4)}, ${ty.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(ny).join(`
`)),o=oy(o),o=ry(o,n),o=iy(o,n),s=oy(s),s=ry(s,n),s=iy(s,n),o=ly(o),s=ly(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=pv(i,i.VERTEX_SHADER,v),x=pv(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=_v(i,b,`vertex`),n=_v(i,x,`fragment`);U(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):H(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new fv(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,mv)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=hv++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var gy=0,_y=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new e2(e),t.set(e,n)),n}},e2=class{constructor(e){this.id=gy++,this.code=e,this.usedTimes=0}};function t2(e,t,n,r,i,a){let o=new ia,s=new _y,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&H(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=hh[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,P=m.isBatchedMesh===!0,ee=!!i.map,te=!!i.matcap,ne=!!x,F=ne&&x.isPMREMTexture===!0,I=!!i.aoMap,re=!!i.lightMap,L=!!i.bumpMap&&i.wireframe===!1,ie=!!i.normalMap,ae=!!i.displacementMap,oe=!!i.emissiveMap,se=!!i.metalnessMap,ce=!!i.roughnessMap,le=i.anisotropy>0,ue=i.clearcoat>0,de=i.diffuseRoughness>0,fe=i.dispersion>0,pe=i.retroreflectivity>0,me=i.iridescence>0,he=i.sheen>0,ge=i.transmission>0,_e=le&&!!i.anisotropyMap,et=ue&&!!i.clearcoatMap,tt=ue&&!!i.clearcoatNormalMap,nt=ue&&!!i.clearcoatRoughnessMap,rt=de&&!!i.diffuseRoughnessMap,it=me&&!!i.iridescenceMap,at=me&&!!i.iridescenceThicknessMap,ot=he&&!!i.sheenColorMap,st=he&&!!i.sheenRoughnessMap,ct=!!i.specularMap,lt=!!i.specularColorMap,ut=!!i.specularIntensityMap,dt=ge&&!!i.transmissionMap,ft=ge&&!!i.thicknessMap,pt=!!i.gradientMap,mt=!!i.alphaMap,ht=i.alphaTest>0,gt=!!i.alphaHash,R=!!i.extensions,_t=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(_t=e.toneMapping);let en=F?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,tn={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:P,batchingColor:P&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:J.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ee,matcap:te,envMap:ne,envMapMode:ne&&x.mapping,envMapPMREM:F,envMapMaxLod:F?en.length-1:null,envMapSize:F?en[0].width:null,aoMap:I,lightMap:re,bumpMap:L,normalMap:ie,displacementMap:ae,emissiveMap:oe,normalMapObjectSpace:ie&&i.normalMapType===1,normalMapTangentSpace:ie&&i.normalMapType===0,packedNormalMap:ie&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:se,roughnessMap:ce,anisotropy:le,anisotropyMap:_e,clearcoat:ue,clearcoatMap:et,clearcoatNormalMap:tt,clearcoatRoughnessMap:nt,diffuseRoughness:de,diffuseRoughnessMap:rt,dispersion:fe,retroreflection:pe,iridescence:me,iridescenceMap:it,iridescenceThicknessMap:at,sheen:he,sheenColorMap:ot,sheenRoughnessMap:st,specularMap:ct,specularColorMap:lt,specularIntensityMap:ut,transmission:ge,transmissionMap:dt,thicknessMap:ft,gradientMap:pt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:mt,alphaTest:ht,alphaHash:gt,combine:i.combine,mapUv:ee&&p(i.map.channel),aoMapUv:I&&p(i.aoMap.channel),lightMapUv:re&&p(i.lightMap.channel),bumpMapUv:L&&p(i.bumpMap.channel),normalMapUv:ie&&p(i.normalMap.channel),displacementMapUv:ae&&p(i.displacementMap.channel),emissiveMapUv:oe&&p(i.emissiveMap.channel),metalnessMapUv:se&&p(i.metalnessMap.channel),roughnessMapUv:ce&&p(i.roughnessMap.channel),anisotropyMapUv:_e&&p(i.anisotropyMap.channel),clearcoatMapUv:et&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:tt&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:rt&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:it&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:at&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:ot&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:st&&p(i.sheenRoughnessMap.channel),specularMapUv:ct&&p(i.specularMap.channel),specularColorMapUv:lt&&p(i.specularColorMap.channel),specularIntensityMapUv:ut&&p(i.specularIntensityMap.channel),transmissionMapUv:dt&&p(i.transmissionMap.channel),thicknessMapUv:ft&&p(i.thicknessMap.channel),alphaMapUv:mt&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ie||le),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ee||mt),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ie===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:_t,decodeVideoTexture:ee&&i.map.isVideoTexture===!0&&J.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:oe&&i.emissiveMap.isVideoTexture===!0&&J.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:R&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(R&&i.extensions.multiDraw===!0||P)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return tn.vertexUv1s=c.has(1),tn.vertexUv2s=c.has(2),tn.vertexUv3s=c.has(3),c.clear(),tn},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=hh[t];n=of.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new hy(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function n2(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function r2(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function i2(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function a2(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||r2),r.length>1&&r.sort(t||i2),i.length>1&&i.sort(t||i2)}}}function o2(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new a2,e.set(t,[i])):n>=r.length?(i=new a2,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function s2(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new K,color:new Y};break;case`SpotLight`:n={position:new K,direction:new K,color:new Y,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new K,color:new Y,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new K,skyColor:new Y,groundColor:new Y};break;case`RectAreaLight`:n={color:new Y,position:new K,halfWidth:new K,halfHeight:new K}}return e[t.id]=n,n}}}var c2=0;function l2(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function u2(e){let t=new s2,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new G};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new G,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new K,a=new di,o=new di;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(l2);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Z.LTC_FLOAT_1,r.rectAreaLTC2=Z.LTC_FLOAT_2):(r.rectAreaLTC1=Z.LTC_HALF_1,r.rectAreaLTC2=Z.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=c2++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function d2(e){let t=new u2(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function f2(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new d2(e),t.set(n,[a])):r>=i.length?(a=new d2(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var p2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,m2=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,h2=[new K(1,0,0),new K(-1,0,0),new K(0,1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1)],g2=[new K(0,-1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1),new K(0,-1,0),new K(0,-1,0)],_2=new di,e4=new K,t4=new K;function n4(e,t,n){let r=new ud,i=new G,a=new G,o=new oi,s=new df,c=new ff,u={},d=n.maxTextureSize,p={0:1,1:0,2:2},m=new lf({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new G},radius:{value:4}},vertexShader:p2,fragmentShader:m2}),h=m.clone();h.defines.HORIZONTAL_PASS=1;let g=new ul;g.setAttribute(`position`,new dc(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new id(g,m),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let y=this.type;this.render=function(t,n,s){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||t.length===0)return;this.type===2&&(H(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let h=y!==this.type;h&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,u=t.length;c<u;c++){let u=t[c],p=u.shadow;if(p===void 0){H(`WebGLShadowMap:`,u,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;i.copy(p.mapSize);let g=p.getFrameExtents();i.multiply(g),a.copy(p.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(a.x=Math.floor(d/g.x),i.x=a.x*g.x,p.mapSize.x=a.x),i.y>d&&(a.y=Math.floor(d/g.y),i.y=a.y*g.y,p.mapSize.y=a.y));let _=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=_,p.map===null||h===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(u.isPointLight){H(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new ci(i.x,i.y,{format:ee,type:S,minFilter:f,magFilter:f,generateMipmaps:!1}),p.map.texture.name=u.name+`.shadowMap`,p.map.depthTexture=new md(i.x,i.y,x),p.map.depthTexture.name=u.name+`.shadowMapDepth`,p.map.depthTexture.format=j,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=l,p.map.depthTexture.magFilter=l}else u.isPointLight?(p.map=new ah(i.x),p.map.depthTexture=new hd(i.x,b)):(p.map=new ci(i.x,i.y),p.map.depthTexture=new md(i.x,i.y,b)),p.map.depthTexture.name=u.name+`.shadowMap`,p.map.depthTexture.format=j,this.type===1?(p.map.depthTexture.compareFunction=_?518:515,p.map.depthTexture.minFilter=f,p.map.depthTexture.magFilter=f):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=l,p.map.depthTexture.magFilter=l);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==i.x||p.map.height!==i.y)&&p.map.setSize(i.x,i.y);let v=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();u.isPointLight!==!0&&p.updateMatrices(u,s);let y=p.camera.layers.mask&0xfffffffe?p.camera.layers:s.layers;for(let t=0;t<v;t++){let i=p.getCamera(t);if(u.isPointLight){let e=p.camera,n=p.matrix,r=u.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),e4.setFromMatrixPosition(u.matrixWorld),e.position.copy(e4),t4.copy(e.position),t4.add(h2[t]),e.up.copy(g2[t]),e.lookAt(t4),e.updateMatrixWorld(),n.makeTranslation(-e4.x,-e4.y,-e4.z),_2.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(_2,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),m.viewport(o)}r=p.getFrustum(t),T(n,s,i,u,y,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,s),p.needsUpdate=!1}y=this.type,v.needsUpdate=!1,e.setRenderTarget(c,u,p)};function C(n,r){let a=t.update(_);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,h.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,h.needsUpdate=!0),n.mapPass===null?n.mapPass=new ci(i.x,i.y,{format:ee,type:S}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,m,_,null),h.uniforms.shadow_pass.value=n.mapPass.texture,h.uniforms.resolution.value.set(n.map.width,n.map.height),h.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,h,_,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=u[e];r===void 0&&(r={},u[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in u){let n=u[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function r4(e,t){let n=new function(){let t=!1,n=new oi,r=null,i=new oi(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?L(e.DEPTH_TEST):ie(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=_n[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?L(e.STENCIL_TEST):ie(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new Y(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,P={},ee=e.getParameter(e.SCISSOR_BOX),te=e.getParameter(e.VIEWPORT),ne=new oi().fromArray(ee),F=new oi().fromArray(te);function I(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let re={};re[e.TEXTURE_2D]=I(e.TEXTURE_2D,e.TEXTURE_2D,1),re[e.TEXTURE_CUBE_MAP]=I(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),re[e.TEXTURE_2D_ARRAY]=I(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),re[e.TEXTURE_3D]=I(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),L(e.DEPTH_TEST),r.setFunc(3),ce(!1),le(1),L(e.CULL_FACE),se(0);function L(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ie(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ae={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ae[103]=e.MIN,ae[104]=e.MAX;let oe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function se(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ie(e.BLEND),p=!1);else if(p===!1&&(L(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:U(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:U(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:U(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:U(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(ae[n],ae[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(oe[r],oe[i],oe[o],oe[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function ce(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function le(t){t===0?ie(e.CULL_FACE):(L(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function ue(t,n,i){t?(L(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):ie(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:L,disable:ie,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:se,setMaterial:function(t,a){t.side===2?ie(e.CULL_FACE):L(e.CULL_FACE);let o=t.side===1;a&&(o=!o),ce(o),t.blending===1&&t.transparent===!1?se(0):se(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ue(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?L(e.SAMPLE_ALPHA_TO_COVERAGE):ie(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ce,setCullFace:le,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:ue,setScissorTest:function(t){t?L(e.SCISSOR_TEST):ie(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=P[r];i===void 0&&(i={type:void 0,texture:void 0},P[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||re[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=P[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){U(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){U(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}},scissor:function(t){ne.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ne.copy(t))},viewport:function(t){F.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),F.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,P={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new Y(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ne.set(0,0,e.canvas.width,e.canvas.height),F.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function i4(e,t,n,r,i,a,h){let g=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new G,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function E(e,t){return T?new OffscreenCanvas(e,t):fn(`canvas`)}function D(e,t,n){let r=1,i=it(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=E(n,a));let o=t?E(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),H(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&H(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function O(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function k(t){e.generateMipmap(t)}function A(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function j(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];H(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||H(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?sn:J.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function N(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,H(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function P(e,t){return O(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function ee(e){let t=new WeakRef(e);r.get(e).__ref=t,C.add(t),w.register(e,t,t)}function te(e){let t=r.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function ne(e){I(e.target)}function F(e){re(e.target)}function I(e){e.removeEventListener(`dispose`,ne),te(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=S.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&L(e),Object.keys(i).length===0&&S.delete(n)}r.remove(e)}(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function re(t){t.removeEventListener(`dispose`,F),te(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&I(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),h.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function L(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=S.get(i);delete a[n.__cacheKey],h.memory.textures--}let ie=0;function ae(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)H(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)H(`WebGLRenderer: Texture marked for update but image is incomplete`);else{pe(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function oe(t,o){let s=r.get(t);t.version>0&&s.__version!==t.version?function(t,o,s){if(o.image.length!==6)return;let c=de(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=J.getPrimaries(J.workingColorSpace),r=o.colorSpace===``?null:J.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=D(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=rt(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),v=j(o.internalFormat,g,_,o.normalized,o.colorSpace),y=o.isVideoTexture!==!0,b=u.__version===void 0||c===!0,x=l.dataReady,S=P(o,h),C;if(ue(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(v=N(o.format===M,o.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=m[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];o.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?H(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=o.mipmaps,y&&b){C.length>0&&S++;let t=it(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}O(o)&&o.mipmapsAutoUpdate===!0&&k(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(s,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+o)}let se={[o]:e.REPEAT,[s]:e.CLAMP_TO_EDGE,[c]:e.MIRRORED_REPEAT},ce={[l]:e.NEAREST,[u]:e.NEAREST_MIPMAP_NEAREST,[d]:e.NEAREST_MIPMAP_LINEAR,[f]:e.LINEAR,[p]:e.LINEAR_MIPMAP_NEAREST,[m]:e.LINEAR_MIPMAP_LINEAR},le={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ue(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&gn(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=l,s=s!==1003&&s!==1006&&a.mipmaps.length>0?u:l),e.texParameteri(n,e.TEXTURE_WRAP_S,se[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,se[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,se[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ce[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ce[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,le[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function de(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,ne),ee(n));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let o=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},h.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&L(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function fe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function pe(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=de(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let d=r.get(u);if(u.version!==d.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=J.getPrimaries(J.workingColorSpace),r=o.colorSpace===``?null:J.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=D(o.image,!1,i.maxTextureSize);r=rt(o,r);let f=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=j(o.internalFormat,f,p,o.normalized,o.colorSpace,o.isVideoTexture);ue(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,v=d.__version===void 0||l===!0,y=u.dataReady,x=P(o,r);if(o.isDepthTexture)m=N(o.format===M,o.type),v&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,null));else if(o.isDataTexture){if(g.length>0){_&&v&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data);o.generateMipmaps=!1}else _?(v&&n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height),y&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=fe(n.start,r.width,4),c=fe(t.start,r.width,4);n.start<=i+1&&a===c&&fe(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(o,r,f,p)):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,g[0].width,g[0].height,r.depth);for(let t=0,i=g.length;t<i;t++)if(h=g[t],o.format!==1023){if(f!==null){if(_){if(y){if(o.layerUpdates.size>0){let r=nh(h.width,h.height,o.format,o.type);for(let i of o.layerUpdates){let a=h.data.subarray(i*r/h.data.BYTES_PER_ELEMENT,(i+1)*r/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,h.width,h.height,1,f,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,h.data,0,0)}else H(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?y&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,f,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{_&&v&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],o.format===1023?_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data):f===null?H(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?y&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,r.width,r.height,r.depth),y){if(o.layerUpdates.size>0){let t=nh(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,f,p,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,r.width,r.height,r.depth,0,f,p,r.data)}else if(o.isData3DTexture)_?(v&&n.texStorage3D(e.TEXTURE_3D,x,m,r.width,r.height,r.depth),y&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)):n.texImage3D(e.TEXTURE_3D,0,m,r.width,r.height,r.depth,0,f,p,r.data);else if(o.isFramebufferTexture){if(v){if(_)n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<x;r++)n.texImage2D(e.TEXTURE_2D,r,m,t,i,0,f,p,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),b.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(v||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&v){let t=it(g[0]);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}for(let t=0,r=g.length;t<r;t++)h=g[t],_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,f,p,h):n.texImage2D(e.TEXTURE_2D,t,m,f,p,h);o.generateMipmaps=!1}else if(_){if(v){let t=it(r);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}y&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,f,p,r)}else n.texImage2D(e.TEXTURE_2D,0,m,f,p,r);O(o)&&o.mipmapsAutoUpdate===!0&&k(c),d.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function me(t,i,o,s,c,l){let u=a.convert(o.format,o.colorSpace),d=a.convert(o.type),f=j(o.internalFormat,u,d,o.normalized,o.colorSpace),p=r.get(i),m=r.get(o);if(m.__renderTarget=i,!p.__hasExternalTextures){let t=Math.max(1,i.width>>l),r=Math.max(1,i.height>>l);c===e.TEXTURE_3D||c===e.TEXTURE_2D_ARRAY?n.texImage3D(c,l,f,t,r,i.depth,0,u,d,null):n.texImage2D(c,l,f,t,r,0,u,d,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),nt(i)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,s,c,m.__webglTexture,0,tt(i)):(c===e.TEXTURE_2D||c>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&c<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,s,c,m.__webglTexture,l),n.bindFramebuffer(e.FRAMEBUFFER,null)}function he(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=N(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;nt(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,tt(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,tt(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],s=a.convert(o.format,o.colorSpace),c=a.convert(o.type),l=j(o.internalFormat,s,c,o.normalized,o.colorSpace);nt(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,tt(n),l,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,tt(n),l,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,l,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ge(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let c=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&c.width===i.width&&c.height===i.height||(c.width=i.width,c.height=i.height,i.depthTexture.needsUpdate=!0),o?oe(i.depthTexture,0):ae(i.depthTexture,0);let l=s.__webglTexture,u=tt(i),d=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,f=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)nt(i)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else if(i.depthTexture.format===1027)nt(i)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function _e(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ge(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ge(i.__webglFramebuffer[0],t,0):ge(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),he(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),he(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let et=[];function tt(e){return Math.min(i.maxSamples,e.samples)}function nt(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function rt(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(J.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&H(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):U(`WebGLTextures: Unsupported texture color space:`,n)),t}function it(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=ie;return e>=i.maxTextures&&H(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),ie+=1,e},this.resetTextureUnits=function(){ie=0},this.getTextureUnits=function(){return ie},this.setTextureUnits=function(e){ie=e},this.setTexture2D=ae,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?pe(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?pe(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=oe,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&me(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&_e(t)},this.setupRenderTarget=function(t){let i=t.texture,o=r.get(t),s=r.get(i);t.addEventListener(`dispose`,F),ee(t);let c=t.textures,l=t.isWebGLCubeRenderTarget===!0,u=c.length>1;if(u||(s.__webglTexture===void 0&&(s.__webglTexture=e.createTexture()),s.__version=i.version,h.memory.textures++),l){o.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){o.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)o.__webglFramebuffer[t][n]=e.createFramebuffer()}else o.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){o.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)o.__webglFramebuffer[t]=e.createFramebuffer()}else o.__webglFramebuffer=e.createFramebuffer();if(u)for(let t=0,n=c.length;t<n;t++){let n=r.get(c[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),h.memory.textures++)}if(t.samples>0&&nt(t)===!1){o.__webglMultisampledFramebuffer=e.createFramebuffer(),o.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,o.__webglMultisampledFramebuffer);for(let n=0;n<c.length;n++){let r=c[n];o.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,o.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),s=a.convert(r.type),l=j(r.internalFormat,i,s,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=tt(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,l,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,o.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(o.__webglDepthRenderbuffer=e.createRenderbuffer(),he(o.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(l){n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture),ue(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)me(o.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else me(o.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);O(i)?k(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(u){for(let i=0,a=c.length;i<a;i++){let a=c[i],s=r.get(a),l=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(l=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(l,s.__webglTexture),ue(l,a),me(o.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,l,0),O(a)&&k(l)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,s.__webglTexture),ue(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)me(o.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else me(o.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);O(i)?k(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&_e(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(O(a)&&a.mipmapsAutoUpdate===!0){let t=A(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),k(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(nt(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),_===!0&&(et.length=0,et.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&et.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,et))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&_){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=_e,this.setupFrameBufferTexture=me,this.useMultisampledRTT=nt,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?re(t):I(t))}C.clear(),b.clear()}}function a4(e,t){return{convert:function(n,r=``){let i,a=J.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var o4=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,s4=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,c4=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new gd(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new lf({vertexShader:o4,fragmentShader:s4,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new id(new ef(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},l4=class extends er{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,g=new c4,_={},v=t.getContextAttributes(),y=null,x=null,S=[],C=[],w=new G,E=null,D=null,O=new im;O.viewport=new oi;let k=new im;k.viewport=new oi;let N=[O,k],P=new lm,ee=null,te=null;function ne(e){let t=C.indexOf(e.inputSource);if(t===-1)return;let n=S[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function F(){r.removeEventListener(`select`,ne),r.removeEventListener(`selectstart`,ne),r.removeEventListener(`selectend`,ne),r.removeEventListener(`squeeze`,ne),r.removeEventListener(`squeezestart`,ne),r.removeEventListener(`squeezeend`,ne),r.removeEventListener(`end`,F),r.removeEventListener(`inputsourceschange`,I);for(let e=0;e<S.length;e++){let t=C[e];t!==null&&(C[e]=null,S[e].disconnect(t))}ee=null,te=null,g.reset();for(let e in _)delete _[e];if(e.setRenderTarget(y),f=null,d=null,u=null,r=null,x=null,ie.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(w.width,w.height,!1),D!==null){let e=D.camera;e.fov=D.fov,e.zoom=D.zoom,e.updateProjectionMatrix(),D=null}n.dispatchEvent({type:`sessionend`})}function I(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=C.indexOf(n);r>=0&&(C[r]=null,S[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=C.indexOf(n);if(r===-1){for(let e=0;e<S.length;e++)if(e>=C.length){C.push(n),r=e;break}else if(C[e]===null){C[e]=n,r=e;break}if(r===-1)break}let i=S[r];i&&i.connect(n)}}function re(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=S[e];return t===void 0&&(t=new so,S[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=S[e];return t===void 0&&(t=new so,S[e]=t),t.getGripSpace()},this.getHand=function(e){let t=S[e];return t===void 0&&(t=new so,S[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&H(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&H(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(y=e.getRenderTarget(),r.addEventListener(`select`,ne),r.addEventListener(`selectstart`,ne),r.addEventListener(`selectend`,ne),r.addEventListener(`squeeze`,ne),r.addEventListener(`squeezestart`,ne),r.addEventListener(`squeezeend`,ne),r.addEventListener(`end`,F),r.addEventListener(`inputsourceschange`,I),v.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(w),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;v.depth&&(o=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=v.stencil?M:j,a=v.stencil?T:b);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new ci(d.textureWidth,d.textureHeight,{format:A,type:h,depthTexture:new md(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new ci(f.framebufferWidth,f.framebufferHeight,{format:A,type:h,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ie.setContext(r),ie.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;g.texture!==null&&(g.depthNear>0&&(t=g.depthNear),g.depthFar>0&&(n=g.depthFar)),P.near=k.near=O.near=t,P.far=k.far=O.far=n,(ee!==P.near||te!==P.far)&&(r.updateRenderState({depthNear:P.near,depthFar:P.far}),ee=P.near,te=P.far),P.layers.mask=e.layers.mask|6,O.layers.mask=P.layers.mask&-5,k.layers.mask=P.layers.mask&-3;let i=e.parent,a=P.cameras;re(P,i);for(let e=0;e<a.length;e++)re(a[e],i);P.projectionMatrix.copy(O.projectionMatrix),P.projectionMatrixInverse.copy(O.projectionMatrixInverse),D===null&&e.isPerspectiveCamera&&(D={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=rr*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,P,i)},this.getCamera=function(){return P},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(P)},this.getCameraTexture=function(e){return _[e]};let L=null,ie=new rh;ie.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let i=!1;t.length!==P.cameras.length&&(P.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(x,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(x))}let o=N[n];o===void 0&&(o=new im,o.layers.enable(n),o.viewport=new oi,N[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(P.matrix.copy(o.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),i===!0&&P.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&g.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=_[n];e||(e=new gd,_[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<S.length;e++){let t=C[e],n=S[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}L&&L(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){L=e},this.dispose=function(){}}},u4=new di,d4=new q;d4.set(-1,0,0,0,1,0,0,0,1);function f4(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(u4.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(d4),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,af(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function p4(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?H(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):H(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var m4=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),h4=null,g4=class{constructor(e={}){let{canvas:t=function(){let e=fn(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u=`default`,failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:p=!1,outputBufferType:g=h}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);_=n.getContextAttributes().alpha}else _=a;let y=g,x=new Set([ne,te,P]),E=new Set([h,b,v,T,C,w]),D=new Uint32Array(4),O=new Int32Array(4),k={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,j=null,M=[],N=[],F=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,re=!1,L=null,ie=null,ae=null,oe=null;this._outputColorSpace=an;let se=0,ce=0,le=null,ue=-1,de=null,fe=new oi,pe=new oi,me=null,he=new Y(0),ge=0,_e=t.width,et=t.height,tt=1,nt=null,rt=null,it=new oi(0,0,_e,et),at=new oi(0,0,_e,et),ot=!1,st=new ud,ct=new fd,lt=!1,ut=!1,dt=new di,ft=new K,pt=new oi,mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ht=!1;function gt(){return le===null?tt:1}let R=n;function _t(e,n){return t.getContext(e,n)}let en,tn,z,nn,B,V,rn,on,sn,cn,ln,un,pn,hn,gn,_n,er,tr,nr,rr,ir,W,ar;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,G,!1),t.addEventListener(`webglcontextrestored`,cr,!1),t.addEventListener(`webglcontextcreationerror`,lr,!1),R===null){let t=`webgl2`;if((R=_t(t,e))===null)throw _t(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}or()}catch(e){throw t.removeEventListener(`webglcontextlost`,G,!1),t.removeEventListener(`webglcontextrestored`,cr,!1),t.removeEventListener(`webglcontextcreationerror`,lr,!1),U(`WebGLRenderer: `+e.message),e}function or(){en=new gg(R),en.init(),ir=new a4(R,en),tn=new ig(R,en,e,ir),z=new r4(R,en),tn.reversedDepthBuffer&&p&&z.buffers.depth.setReversed(!0),ie=R.createFramebuffer(),ae=R.createFramebuffer(),oe=R.createFramebuffer(),nn=new t_(R),B=new n2,V=new i4(R,en,z,B,tn,ir,nn),rn=new hg(I),on=new ih(R),W=new ng(R,on),sn=new _g(R,on,nn,W),cn=new r_(R,sn,on,W,nn),tr=new n_(R,tn,V),gn=new ag(B),ln=new t2(I,rn,en,tn,W,gn),un=new f4(I,B),pn=new o2,hn=new f2(en),er=new tg(I,rn,z,cn,_,c),_n=new n4(I,cn,tn),ar=new p4(R,nn,tn,z),nr=new rg(R,en,nn),rr=new e_(R,en,nn),nn.programs=ln.programs,I.capabilities=tn,I.extensions=en,I.properties=B,I.renderLists=pn,I.shadowMap=_n,I.state=z,I.info=nn}y!==1009&&(F=new a_(y,t.width,t.height,o,r,i));let sr=new l4(I,R);function G(e){e.preventDefault(),mn(`WebGLRenderer: Context Lost.`),re=!0}function cr(){mn(`WebGLRenderer: Context Restored.`),re=!1;let e=nn.autoReset,t=_n.enabled,n=_n.autoUpdate,r=_n.needsUpdate,i=_n.type;or(),nn.autoReset=e,_n.enabled=t,_n.autoUpdate=n,_n.needsUpdate=r,_n.type=i}function lr(e){U(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function ur(e){let t=e.target;t.removeEventListener(`dispose`,ur),function(e){(function(e){let t=B.get(e).programs;t!==void 0&&(t.forEach(function(e){ln.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&ln.releaseShaderCache(e)})(e),B.remove(e)}(t)}function q(e,t,n,r){L!==null&&e.isNodeMaterial&&L.setObject(r,e),lt===!0&&gn.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,ri(e,t,r),e.side=0,e.needsUpdate=!0,ri(e,t,r),e.side=2):ri(e,t,r)}this.xr=sr,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let e=en.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=en.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return tt},this.setPixelRatio=function(e){e!==void 0&&e!==tt&&(tt=e,this.setSize(_e,et,!1))},this.getSize=function(e){return e.set(_e,et)},this.setSize=function(e,n,r=!0){sr.isPresenting?H(`WebGLRenderer: Can't change size while VR device is presenting.`):(_e=e,et=n,t.width=Math.floor(e*tt),t.height=Math.floor(n*tt),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(_e*tt,et*tt).floor()},this.setDrawingBufferSize=function(e,n,r){_e=e,et=n,tt=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(y===1009)U(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){H(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}F.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(fe)},this.getViewport=function(e){return e.copy(it)},this.setViewport=function(e,t,n,r){e.isVector4?it.set(e.x,e.y,e.z,e.w):it.set(e,t,n,r),z.viewport(fe.copy(it).multiplyScalar(gt()).round())},this.getScissor=function(e){return e.copy(at)},this.setScissor=function(e,t,n,r){e.isVector4?at.set(e.x,e.y,e.z,e.w):at.set(e,t,n,r),z.scissor(pe.copy(at).multiplyScalar(gt()).round())},this.getScissorTest=function(){return ot},this.setScissorTest=function(e){z.setScissorTest(ot=e)},this.setOpaqueSort=function(e){nt=e},this.setTransparentSort=function(e){rt=e},this.getClearColor=function(e){return e.copy(er.getClearColor())},this.setClearColor=function(){er.setClearColor(...arguments)},this.getClearAlpha=function(){return er.getClearAlpha()},this.setClearAlpha=function(){er.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(le!==null){let t=le.texture.format;e=x.has(t)}if(e){let e=le.texture.type,t=E.has(e),n=er.getClearColor(),r=er.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(D[0]=i,D[1]=a,D[2]=o,D[3]=r,R.clearBufferuiv(R.COLOR,0,D)):(O[0]=i,O[1]=a,O[2]=o,O[3]=r,R.clearBufferiv(R.COLOR,0,O))}else r|=R.COLOR_BUFFER_BIT}t&&(r|=R.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&R.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),L=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,G,!1),t.removeEventListener(`webglcontextrestored`,cr,!1),t.removeEventListener(`webglcontextcreationerror`,lr,!1),F!==null&&F.dispose(),er.dispose(),pn.dispose(),hn.dispose(),V.dispose(),B.dispose(),rn.dispose(),cn.dispose(),sn.dispose(),W.dispose(),ar.dispose(),ln.dispose(),sr.dispose(),sr.removeEventListener(`sessionstart`,fr),sr.removeEventListener(`sessionend`,pr),mr.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=mt);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,c=function(e,t,n,r,i){t.isScene!==!0&&(t=mt),V.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,c=le===null?I.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:J.workingColorSpace,l=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,u=rn.get(r.envMap||o,l),d=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,p=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),m=!!n.morphAttributes.position,h=!!n.morphAttributes.normal,g=!!n.morphAttributes.color,_=0;r.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(_=I.toneMapping);let v=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,y=v===void 0?0:v.length,b=B.get(r),x=j.state.lights;if(lt===!0&&(ut===!0||e!==de)){let t=e===de&&r.id===ue;gn.setState(r,e,t)}let C=!1,w=!1;r.version===b.__version?b.needsLights&&b.lightsStateVersion!==x.state.version||i.isBatchedMesh&&b.batching===!1||!i.isBatchedMesh&&b.batching===!0||i.isBatchedMesh&&b.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&b.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&b.instancing===!1||!i.isInstancedMesh&&b.instancing===!0||i.isSkinnedMesh&&b.skinning===!1||!i.isSkinnedMesh&&b.skinning===!0||i.isInstancedMesh&&b.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&b.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&b.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&b.instancingMorph===!1&&i.morphTexture!==null?C=!0:b.envMap===u?r.fog===!0&&b.fog!==a||b.numClippingPlanes!==void 0&&(b.numClippingPlanes!==gn.numPlanes||b.numIntersection!==gn.numIntersection)?C=!0:b.vertexAlphas===d&&b.vertexTangents===p&&b.morphTargets===m&&b.morphNormals===h&&b.morphColors===g&&b.morphTargetsCount===y&&b.numLightProbeGrids===ni(j.state.lightProbeGridArray)?(b.outputColorSpace!==c||b.toneMapping!==_)&&(w=!0):C=!0:C=!0:(C=!0,b.__version=r.version);let T=b.currentProgram;(C===!0||w===!0)&&(T=w===!0?function(e,t,n,r,i){let a=B.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=ri(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,c,_):ri(r,t,i),L&&r.isNodeMaterial&&L.onUpdateProgram(r,T,b));let E=!1,D=!1,O=!1,A=T.getUniforms(),M=b.uniforms;if(z.useProgram(T.program)&&(O=D=E=!0),r.id!==ue&&(ue=r.id,D=!0),E||de!==e){z.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(R,`projectionMatrix`,e.projectionMatrix),A.setValue(R,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(R,ft.setFromMatrixPosition(e.matrixWorld)),tn.logarithmicDepthBuffer&&A.setValue(R,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(R,`isOrthographic`,e.isOrthographicCamera===!0),de!==e&&(de=e,O=D=!0)}if(b.needsLights&&(x.state.sunShadowMap.length>0&&A.setValue(R,`sunShadowMap`,x.state.sunShadowMap,V),x.state.directionalShadowMap.length>0&&A.setValue(R,`directionalShadowMap`,x.state.directionalShadowMap,V),x.state.spotShadowMap.length>0&&A.setValue(R,`spotShadowMap`,x.state.spotShadowMap,V),x.state.pointShadowMap.length>0&&A.setValue(R,`pointShadowMap`,x.state.pointShadowMap,V)),i.isSkinnedMesh){A.setOptional(R,i,`bindMatrix`),A.setOptional(R,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(R,`boneTexture`,e.boneTexture,V))}i.isBatchedMesh&&(A.setOptional(R,i,`batchingTexture`),A.setValue(R,`batchingTexture`,i._matricesTexture,V),A.setOptional(R,i,`batchingIdTexture`),A.setValue(R,`batchingIdTexture`,i._indirectTexture,V),A.setOptional(R,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(R,`batchingColorTexture`,i._colorsTexture,V));let N=n.morphAttributes;if((N.position!==void 0||N.normal!==void 0||N.color!==void 0)&&tr.update(i,n,T),(D||b.receiveShadow!==i.receiveShadow)&&(b.receiveShadow=i.receiveShadow,A.setValue(R,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(M.envMapIntensity.value=t.environmentIntensity),M.dfgLUT!==void 0&&(M.dfgLUT.value=(h4===null&&(h4=new od(m4,16,16,ee,S),h4.name=`DFG_LUT`,h4.minFilter=f,h4.magFilter=f,h4.wrapS=s,h4.wrapT=s,h4.generateMipmaps=!1,h4.needsUpdate=!0),h4)),D){if(A.setValue(R,`toneMappingExposure`,I.toneMappingExposure),b.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(M,O),a&&r.fog===!0&&un.refreshFogUniforms(M,a),un.refreshMaterialUniforms(M,r,tt,et,j.state.transmissionRenderTarget[e.id]),b.needsLights&&b.numLightProbeGrids>0){let e=k,t=0;for(let n of j.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;M.probesSH.value=e.textures,M.probesMin.value=e.min,M.probesMax.value=e.max,M.probesResolution.value=e.resolution,M.probesIntensity.value=e.intensity}fv.upload(R,ii(b),M,V)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(fv.upload(R,ii(b),M,V),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(R,`center`,i.center),A.setValue(R,`modelViewMatrix`,i.modelViewMatrix),A.setValue(R,`normalMatrix`,i.normalMatrix),A.setValue(R,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];ar.update(n,T),ar.bind(n,T)}}return T}(e,t,n,r,i);z.setMaterial(r,o);let l=n.index,u=1;if(r.wireframe===!0){if((l=sn.getWireframeAttribute(n))===void 0)return;u=2}let d=n.drawRange,p=n.attributes.position,m=d.start*u,h=(d.start+d.count)*u;a!==null&&(m=Math.max(m,a.start*u),h=Math.min(h,(a.start+a.count)*u)),l===null?p!=null&&(m=Math.max(m,0),h=Math.min(h,p.count)):(m=Math.max(m,0),h=Math.min(h,l.count));let g=h-m;if(g<0||g===1/0)return;W.setup(i,r,c,n,l);let _,v=nr;if(l!==null&&(_=on.get(l),(v=rr).setIndex(_)),i.isMesh)r.wireframe===!0?(z.setLineWidth(r.wireframeLinewidth*gt()),v.setMode(R.LINES)):v.setMode(R.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),z.setLineWidth(e*gt()),i.isLineSegments?v.setMode(R.LINES):i.isLineLoop?v.setMode(R.LINE_LOOP):v.setMode(R.LINE_STRIP)}else i.isPoints?v.setMode(R.POINTS):i.isSprite&&v.setMode(R.TRIANGLES);if(i.isBatchedMesh){if(en.get(`WEBGL_multi_draw`))v.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=l?on.get(l).bytesPerElement:1,o=B.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(R,`_gl_DrawID`,r),v.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)v.renderInstances(m,g,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);v.renderInstances(m,g,t)}else v.render(m,g)},this.compile=function(e,t,n=null){n===null&&(n=e),L!==null&&L.renderStart(e,t,n),j=hn.get(n),j.init(t),N.push(j),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),j.setupLights(),L!==null&&L.updateLights(j.state.lightsArray),ut=this.localClippingEnabled,(lt=gn.init(this.clippingPlanes,ut))===!0&&gn.setGlobalState(this.clippingPlanes,t),L!==null&&_n.render(j.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];q(o,n,t,e),r.add(o)}else q(i,n,t,e),r.add(i)}}),j=N.pop(),L!==null&&L.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=B.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}en.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let dr=null;function fr(){mr.stop()}function pr(){mr.start()}let mr=new rh;function hr(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)j.pushLight(e),e.castShadow&&j.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?ct:st;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&pt.setFromMatrixPosition(e.matrixWorld).applyMatrix4(dt);let i=cn.update(e),a=e.material;a.visible&&A.push(e,i,a,n,pt.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?ct:st;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=cn.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),pt.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),pt.copy(e.boundingSphere.center)),pt.applyMatrix4(e.matrixWorld).applyMatrix4(dt)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&A.push(e,i,c,n,pt.z,s,t)}}else a.visible&&A.push(e,i,a,n,pt.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)hr(i[e],t,n,r)}function gr(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;j.setupLightsView(n),lt===!0&&gn.setGlobalState(I.clippingPlanes,n),r&&z.viewport(fe.copy(r)),i.length>0&&ei(i,t,n),a.length>0&&ei(a,t,n),o.length>0&&ei(o,t,n),z.buffers.depth.setTest(!0),z.buffers.depth.setMask(!0),z.buffers.color.setMask(!0),z.setPolygonOffset(!1)}function _r(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(j.state.transmissionRenderTarget[r.id]===void 0){let e=en.has(`EXT_color_buffer_half_float`)||en.has(`EXT_color_buffer_float`);j.state.transmissionRenderTarget[r.id]=new ci(1,1,{generateMipmaps:!0,type:e?S:h,minFilter:m,samples:Math.max(4,tn.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:J.workingColorSpace})}let a=j.state.transmissionRenderTarget[r.id],o=r.viewport||fe;a.setSize(o.z*I.transmissionResolutionScale,o.w*I.transmissionResolutionScale);let s=I.getRenderTarget(),c=I.getActiveCubeFace(),l=I.getActiveMipmapLevel();I.setRenderTarget(a),I.getClearColor(he),(ge=I.getClearAlpha())<1&&I.setClearColor(0xffffff,.5),I.clear(),ht&&er.render(n);let u=I.toneMapping;I.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),j.setupLightsView(r),lt===!0&&gn.setGlobalState(I.clippingPlanes,r),ei(e,n,r),V.updateMultisampleRenderTarget(a),V.updateRenderTargetMipmap(a),en.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,ti(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(V.updateMultisampleRenderTarget(a),V.updateRenderTargetMipmap(a))}I.setRenderTarget(s,c,l),I.setClearColor(he,ge),d!==void 0&&(r.viewport=d),I.toneMapping=u}function ei(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&ti(o,t,n,s,l,c)}}function ti(e,t,n,r,i,a){L!==null&&i.isNodeMaterial&&L.setObject(e,i),e.onBeforeRender(I,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(I,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,I.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,I.renderBufferDirect(n,t,r,i,e,a),i.side=2):I.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(I,t,n,r,i,a)}function ni(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function ri(e,t,n){t.isScene!==!0&&(t=mt);let r=B.get(e),i=j.state.lights,a=j.state.shadowsArray,o=i.state.version,s=ln.getParameters(e,i.state,a,t,n,j.state.lightProbeGridArray),c=ln.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=rn.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,ur),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return ai(e,s),d}else s.uniforms=ln.getUniforms(e),L!==null&&e.isNodeMaterial&&L.build(e,n,s),e.onBeforeCompile(s,I),d=ln.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=gn.uniform),ai(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=ni(j.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function ii(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=fv.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function ai(e,t){let n=B.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function si(e){let t=B.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=tn.textureFormatReadable(e.format),t.__typeReadable=tn.textureTypeReadable(e.type)),t}mr.setAnimationLoop(function(e){dr&&dr(e)}),typeof self<`u`&&mr.setContext(self),this.setAnimationLoop=function(e){dr=e,sr.setAnimationLoop(e),e===null?mr.stop():mr.start()},sr.addEventListener(`sessionstart`,fr),sr.addEventListener(`sessionend`,pr),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){U(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(re===!0)return;L!==null&&L.renderStart(e,t);let n=sr.enabled===!0&&sr.isPresenting===!0,r=F!==null&&(le===null||n)&&F.begin(I,le);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),sr.enabled===!0&&sr.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(sr.cameraAutoUpdate===!0&&sr.updateCamera(t),t=sr.getCamera()),e.isScene===!0&&e.onBeforeRender(I,e,t,le),j=hn.get(e,N.length),j.init(t),j.state.textureUnits=V.getTextureUnits(),N.push(j),dt.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?ct.setFromArrayCamera(t):st.setFromProjectionMatrix(dt,dn,t.reversedDepth),ut=this.localClippingEnabled,lt=gn.init(this.clippingPlanes,ut),A=pn.get(e,M.length),A.init(),M.push(A),this.info.render.frame++,sr.enabled===!0&&sr.isPresenting===!0){let e=I.xr.getDepthSensingMesh();e!==null&&hr(e,t,-1/0,I.sortObjects)}hr(e,t,0,I.sortObjects),A.finish(),L!==null&&L.updateLights(j.state.lightsArray),I.sortObjects===!0&&A.sort(nt,rt),(ht=sr.enabled===!1||sr.isPresenting===!1||sr.hasDepthSensing()===!1)&&er.addToRenderList(A,e),this.info.autoReset===!0&&this.info.reset(),lt===!0&&gn.beginShadows();let i=j.state.shadowsArray;if(_n.render(i,e,t),lt===!0&&gn.endShadows(),(r&&F.hasRenderPass())===!1){let n=A.opaque,r=A.transmissive;if(j.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)_r(n,r,e,i[t]);ht&&er.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];gr(A,e,n,n.viewport)}}else r.length>0&&_r(n,r,e,t),ht&&er.render(e),gr(A,e,t)}le!==null&&ce===0&&(V.updateMultisampleRenderTarget(le),V.updateRenderTargetMipmap(le)),r&&F.end(I),e.isScene===!0&&e.onAfterRender(I,e,t),W.resetDefaultState(),ue=-1,de=null,N.pop(),N.length>0?(j=N[N.length-1],V.setTextureUnits(j.state.textureUnits),lt===!0&&gn.setGlobalState(I.clippingPlanes,j.state.camera)):j=null,M.pop(),A=M.length>0?M[M.length-1]:null,L!==null&&L.renderEnd()},this.getActiveCubeFace=function(){return se},this.getActiveMipmapLevel=function(){return ce},this.getRenderTarget=function(){return le},this.setRenderTargetTextures=function(e,t,n){let r=B.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),B.get(e.texture).__webglTexture=t,B.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=B.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){le=e,se=t,ce=n;let r=null,i=!1,a=!1;if(e){let o=B.get(e);if(o.__useDefaultFramebuffer!==void 0){z.bindFramebuffer(R.FRAMEBUFFER,o.__webglFramebuffer),fe.copy(e.viewport),pe.copy(e.scissor),me=e.scissorTest,z.viewport(fe),z.scissor(pe),z.setScissorTest(me),ue=-1;return}if(o.__webglFramebuffer===void 0)V.setupRenderTarget(e);else if(o.__hasExternalTextures)V.rebindTextures(e,B.get(e.texture).__webglTexture,B.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&B.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);V.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=B.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&V.useMultisampledRTT(e)===!1?B.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,fe.copy(e.viewport),pe.copy(e.scissor),me=e.scissorTest}else fe.copy(it).multiplyScalar(tt).round(),pe.copy(at).multiplyScalar(tt).round(),me=ot;if(n!==0&&(r=ie),z.bindFramebuffer(R.FRAMEBUFFER,r)&&z.drawBuffers(e,r),z.viewport(fe),z.scissor(pe),z.setScissorTest(me),i){let r=B.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=B.get(e.textures[r]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=B.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,t.__webglTexture,n)}ue=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){U(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=B.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=z.getBoundFramebuffer(R.READ_FRAMEBUFFER);z.bindFramebuffer(R.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let u=si(o);if(u.__formatReadable===!1){U(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){U(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&R.readPixels(t,n,r,i,ir.convert(c),ir.convert(l),a)}finally{z.bindFramebuffer(R.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=B.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=z.getBoundFramebuffer(R.READ_FRAMEBUFFER);z.bindFramebuffer(R.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let f=si(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,p),R.bufferData(R.PIXEL_PACK_BUFFER,a.byteLength,R.STREAM_READ),R.readPixels(t,n,r,i,ir.convert(u),ir.convert(d),0),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),z.bindFramebuffer(R.READ_FRAMEBUFFER,o);let m=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(R,m,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,p),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,a),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),R.deleteBuffer(p),R.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;V.setTexture2D(e,0),z.activeTexture(R.TEXTURE0),R.copyTexSubImage2D(R.TEXTURE_2D,n,0,0,o,s,i,a),z.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=ir.convert(t.format),_=ir.convert(t.type),v;t.isData3DTexture?(V.setTexture3D(t,0),v=R.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(V.setTexture2DArray(t,0),v=R.TEXTURE_2D_ARRAY):(V.setTexture2D(t,0),v=R.TEXTURE_2D),z.activeTexture(R.TEXTURE0),z.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,t.flipY),z.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),z.pixelStorei(R.UNPACK_ALIGNMENT,t.unpackAlignment);let y=z.getParameter(R.UNPACK_ROW_LENGTH),b=z.getParameter(R.UNPACK_IMAGE_HEIGHT),x=z.getParameter(R.UNPACK_SKIP_PIXELS),S=z.getParameter(R.UNPACK_SKIP_ROWS),C=z.getParameter(R.UNPACK_SKIP_IMAGES);z.pixelStorei(R.UNPACK_ROW_LENGTH,h.width),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,h.height),z.pixelStorei(R.UNPACK_SKIP_PIXELS,l),z.pixelStorei(R.UNPACK_SKIP_ROWS,u),z.pixelStorei(R.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=B.get(e),r=B.get(t),h=B.get(n.__renderTarget),g=B.get(r.__renderTarget);z.bindFramebuffer(R.READ_FRAMEBUFFER,h.__webglFramebuffer),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,B.get(e).__webglTexture,i,d+n),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,B.get(t).__webglTexture,a,m+n)),R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.DEPTH_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||B.has(e)){let n=B.get(e),r=B.get(t);z.bindFramebuffer(R.READ_FRAMEBUFFER,ae),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,oe);for(let e=0;e<c;e++)w?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,n.__webglTexture,i),T?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,r.__webglTexture,a),i===0?T?R.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):R.copyTexSubImage2D(v,a,f,p,l,u,o,s):R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.COLOR_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?R.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h);z.pixelStorei(R.UNPACK_ROW_LENGTH,y),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,b),z.pixelStorei(R.UNPACK_SKIP_PIXELS,x),z.pixelStorei(R.UNPACK_SKIP_ROWS,S),z.pixelStorei(R.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&R.generateMipmap(v),z.unbindTexture()},this.initRenderTarget=function(e){B.get(e).__webglFramebuffer===void 0&&V.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?V.setTextureCube(e,0):e.isData3DTexture?V.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?V.setTexture2DArray(e,0):V.setTexture2D(e,0),z.unbindTexture()},this.resetState=function(){se=0,ce=0,le=null,z.reset(),W.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return dn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=J._getDrawingBufferColorSpace(e),t.unpackColorSpace=J._getUnpackColorSpace()}},_4=`// Kerr null geodesics, backwards from a zero-angular-momentum observer.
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
`,e3=`uniform highp sampler2D spectra;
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
`;function t3([e,t,n],r){let i=256/(2.4*(1+r*n));return[128+e*i,128+t*i]}function n3(e=96e3){let t=43578,n=()=>(t=Math.imul(t,1664525)+0x3c6ef35f>>>0)/4294967296,r=2*256**2,i=new Uint32Array(r),a=new Float32Array(2*e*4),o=new Uint32Array(2*e),s=0;for(let t=0;t<e;t++){let e=2*n()-1,t=Math.sqrt(1-e*e),r=2*Math.PI*n(),c=[t*Math.cos(r),t*Math.sin(r),e],l=3100+n()**1.8*8100,u=1.05e-8*(.012+.988*n())**-1.38;for(let t of[1,-1]){if(t*e<-.14)continue;let[n,r]=t3(c,t).map(Math.fround),d=Math.floor(n)+256*(Math.floor(r)+(t<0?256:0));i[d]++,o[s]=d,a.set([n,r,l,u],4*s++)}}let c=Math.ceil((r+s)/256),l=new Float32Array(256*c*4),u=r;for(let e=0;e<r;e++)l[4*e]=u,l[4*e+1]=i[e],u+=i[e],i[e]=0;for(let e=0;e<s;e++){let t=o[e],n=l[4*t]+i[t]++;l.set(a.subarray(e*4,e*4+4),4*n)}return{data:l,width:256,height:c,records:s}}function r3(e,t){let n=Math.sqrt(e),r=e*n,i=1/(r+t),a=Math.sqrt(1-3/e+2*t/r)/(1+t/r);return{U:a,L:(e*e-2*t*n+t*t)*i/a,omega:i}}var i3=6301081197556215e5*299792458**2/(4*Math.PI*1476625e7*1476625e7);function a3(e,t=2048,n=30,r=!1){let i=new Float64Array(t),a=ui(e),o=0,s=r3(a,e);for(let c=1;c<t;c++){let l=c/(t-1),u=a+(n-a)*(r?l*l:l),d=r3(u,e);o+=.5*(s.U+d.U)*(d.L-s.L),i[c]=1.5*d.omega**2*o/(Math.sqrt(u)*d.U**2),s=d}return i}function o3(e){return Float32Array.from(a3(e,2048,30,!0),e=>(e*i3/5.670374419e-8)**.25)}var s3=[];for(let e=380;e<=780;e+=5){let t=(t,n,r)=>Math.exp(-.5*((e-t)*(e<t?n:r))**2),n=.362*t(442,.0624,.0374)+1.056*t(599.8,.0264,.0323)-.065*t(501.1,.049,.0382),r=.821*t(568.8,.0213,.0247)+.286*t(530.9,.0613,.0322),i=1.217*t(437,.0845,.0278)+.681*t(459,.0385,.0725);s3.push([14387768.77/e,(550/e)**5,n,r,i])}function c3(e){let t=0,n=0,r=0;if(e<=0)return[0,0,0,0];for(let[i,a,o,s,c]of s3){let l=a/Math.expm1(i/e);t+=o*l,n+=s*l,r+=c*l}return[Math.max(0,3.2406*t-1.5372*n-.4986*r),Math.max(0,-.9689*t+1.8758*n+.0415*r),Math.max(0,.0557*t-.204*n+1.057*r),n]}var l3=[[0,0],[.36,.14],[-.36,-.14],[-.14,.36],[.14,-.36],[.42,-.32],[-.42,.32],[.32,.42],[-.32,-.42]];function u3(e,t){let n=new g4({canvas:e,alpha:!1,antialias:!1,depth:!1,stencil:!1,powerPreference:`high-performance`});n.autoClear=!1,n.outputColorSpace=an;let r=n.getContext();if(!r.getExtension(`EXT_color_buffer_float`))throw Error(`需要浮点颜色缓冲区`);let i=r.getExtension(`WEBGL_debug_renderer_info`),a=i&&/swiftshader|llvmpipe|software/i.test(r.getParameter(i.UNMASKED_RENDERER_WEBGL)),s=``;n.debug.onShaderError=(e,t,n,r)=>{s=e.getShaderInfoLog(r)||e.getShaderInfoLog(n)||e.getProgramInfoLog(t)||`GLSL error`,console.error(s)};let c=function(){let e=4271,t=new od(Uint8Array.from({length:65536},()=>(e=Math.imul(e,1664525)+0x3c6ef35f>>>0)/4294967296*256),256,256,N);t.magFilter=f,t.minFilter=m,t.generateMipmaps=!0,t.wrapS=t.wrapT=o,t.needsUpdate=!0;function n(e,t,n=1,r=A){let i=new od(e,t,n,r,x);return i.needsUpdate=!0,i}let r=n3(),i=n(r.data,r.width,r.height),a=function(){let e=new Float32Array(16384),t=c3(5e3)[3];for(let n=0;n<4096;n++)e.set(c3(n*10).map(e=>e/t),4*n);return e}(),s=n(a,a.length/4),c=o3(0);return{noiseMap:t,starCatalog:i,spectra:s,temperatures:n(c,c.length,1,N)}}(),u={depthBuffer:!1,minFilter:l,magFilter:l},d=new ci(1,1,{...u,type:x}),p=new ci(1,1,{...u,type:S}),h=new ci(1,1,{type:S,depthBuffer:!1,generateMipmaps:!0,minFilter:m}),g={...t.uniforms};for(let[e,t]of Object.entries({spin:0,distanceRG:0,inclination:0,innerRadius:0,aspect:1,stepSize:0,azimuth:0,simTime:0,exposure:0,mode:0,frameShift:new G,rayOffset:new G,ringSamples:0,ringPhase:0,sampleWeight:1,edgeStrength:0,coreOffset:0,opaqueDisk:!0,paths:d.texture,skyMap:p.texture,...c,imageMap:h.texture}))g[e]={value:t};let _=new am(-1,1,1,-1,0,2),v=new ef(2,2),y={MAX_LENSES:t.capacity,DISK_OUTER:30 .toFixed(1),CHART_EXTENT:1.2.toFixed(2),TEMP_STEP:10 .toFixed(1)},b=[_4,`#define REFINE
`+_4+`
`+e3+`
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
`,e3+`uniform highp sampler2D paths,skyMap,noiseMap;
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
`,`uniform highp sampler2D imageMap;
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
`].map(e=>{let t=new lf({glslVersion:`300 es`,defines:y,uniforms:g,vertexShader:`out vec2 uv0; void main(){ uv0=uv; gl_Position=vec4(position.xy,0.,1.); }`,fragmentShader:e,depthTest:!1,depthWrite:!1}),n=new id(v,t);return n.frustumCulled=!1,n});b[2].material.transparent=!0;let C=``,w=``,T=0,E={};function D(){C=``,w=``,E={}}return{draw:function(r,i=!1,o=!1,l=e.getBoundingClientRect()){g.frameShift.value.set(r.panX,-r.panY);let u=l.width/l.height,f=r.quality,m=i&&a&&!o,v=o?83e5:m?85e3:{fast:29e4,auto:a?56e4:2e6,high:31e5,ultra:65e5}[f],y=o?Math.max(2,3200/l.width):m?1:Math.max(devicePixelRatio,{fast:1,auto:a?1:1.5,high:2,ultra:2.5}[f]),x=Math.min(y,Math.sqrt(v/(l.width*l.height)),4096/Math.max(l.width,l.height)),S=Math.max(1,Math.round(l.width*x)),O=Math.max(1,Math.round(l.height*x));(e.width!==S||e.height!==O||d.width!==S||d.height!==O)&&(n.setSize(S,O,!1),d.setSize(S,O),p.setSize(S,O),h.setSize(S,O),D());let k=o?.045:m?.16:{auto:.085,high:.065,ultra:.045,fast:.126}[f];T!==r.spin&&r.mode===0&&(c.temperatures.image.data=o3(r.spin),c.temperatures.needsUpdate=!0,T=r.spin);let A=r.mode===0,j=[S,O,A,r.spin,r.distance,r.tilt,r.panX,r.panY,k,u].join(`|`),M=function(e,t,n,r){return r?1:n?5:t||e.rotate||e.animate&&e.mode===0?1:{fast:1,auto:5,high:5,ultra:9}[e.quality]}(r,i,o,a),N=i?a?0:16:a?16:o?40:M>1?24:f===`fast`?32:80,P=[j,r.mode,r.mode===0?r.time:0,r.azimuth,M,N].join(`|`),ee=.622*Math.max(1,.84/u)/O;g.coreOffset.value=Math.min(.48,Math.max(.18,(22e-5/ee)**2));let te=function(e,t,n){let r=e.key===t&&e.count<=n?e.count:0;return{key:t,count:Math.min(r+1,n),update:r<n}}(E,P,M),ne={opaqueDisk:A,spin:r.spin,distanceRG:r.distance,inclination:r.tilt*Math.PI/180,innerRadius:ui(r.spin),aspect:u,stepSize:k,azimuth:r.azimuth,simTime:r.time,mode:r.mode,exposure:r.exposure};for(let e in ne)g[e].value=ne[e];let F=(e,t)=>{if(n.setRenderTarget(t),n.render(b[e],_),s)throw Error(s)};if(te.update){let[e,t]=l3[te.count-1];g.rayOffset.value.set(e/S,t/O);let n=j+`|`+te.count;C!==n&&(F(0,d),C=n),g.ringSamples.value=N,g.ringPhase.value=(.5+2*(te.count-1)/M)%1;let i=[n,r.azimuth,r.mode,N,g.ringPhase.value].join(`|`);r.mode!==1&&w!==i&&(F(1,p),w=i),g.sampleWeight.value=1/te.count,F(2,h),E=te}return g.edgeStrength.value=te.count>1?0:m?1:x<1.6?.55:0,t.update(l,o),F(3,null),{w:S,h:O,samples:te.count,target:M}},invalidate:D,software:a}}var Q=e=>document.getElementById(e),d3=Q(`sky`),f3=Q(`viewport`),p3={spin:.92,distance:nf.orbit,tilt:ru.orbit,exposure:0,mode:0,azimuth:0,panX:0,panY:0,panMode:!1,time:0,quality:`auto`,animate:!matchMedia(`(prefers-reduced-motion: reduce)`).matches,rotate:!1},$={...p3},m3=Q(`zoom-range`),h3=15,g3=110,_3=g3/h3;Q(`fallback`).src=`data:image/jpeg;base64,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sqkDyVFINlC2TlCZR1UXPVQhNi2XTioLbKFN7INiMtuaW6FEVILeKhSqm6pGL6dUuqotGbLaW4pfRVRAWzdVNwVTRWFlKLZNvBLBLm6lQuxWyWKm6XV3FIrY9EsVZShKRT0T0VrogorYqQAhUIQtYKLDkVVSDYoCbeiWPVRdTcWTcuwt1Sw6Kyi3RC0VI1UK1lVUyEREIFKhEAREQBERAEREAREQBERAEREAREQBERAEREAREQBERAEREAREQBERAEREAREQBERAEREAREQBERAEREAREQBERAEREAREQBERAEREAREQBERAEREBsaW4qMoVdOquCOq5nbkrkCjL4q+YdVUu8E3FRK5DfipynqpzeCZtFbJSK5XX6pqrg3Qi6WWimqgnqr2CjKOqGaZXMfNTm8VGVMvgrsT1Fs/imbiq5VOUqbF9RYP1VswI4rHkU5fRTYvqDib9VUZr8FJabqCHLRNxY34K1jdVuRyTMm5LRfKfBMo6qmYKL34KUy2jJYfeVhbzWIHmrCQKUVNGS6XKpn72iB/e1OiUatF7m6m5UX1QFQoupzKpcFXMlCzJmKZisebTgovqlE1GbNdCQdSseZMwUotkkNVTlupJBCiw5FaISC3/AKoQPJVsbqNRxCUZsty4qqrdLq0ZtE3TMq3KhaozbLZlOc+KorApQtk5vEpm8VFgot4qUi2y2ZLhURWiWy9wlwqIlFsvcKVjRShZkRU1TW6tCy10uqIlCy91KxpdKFmQEeakkEcLLHdSCpRbLJdRqlipQJuo4hQbqPRWiWWHBPVRqmt0BZFHJSoaCIigCIioCIiAIiIAoKlEBCiysoVJQ/BRz6qfREIRc9EuUsoVJuTql1CIBdLqEVIWBUgqilQtlrpe6hTbTRQtkoo58FKGgiJqgIuoup1VSiMsnN4KLqEWiWSoREIEREAREQEpdQiAsDrwU30VEUotl7hSsam5Si2XUXUXS6CyUUX1sVPJQvI5Xsqm3krJpdUjKIrWFlBCGRfgl1CKlJvql1CIQm6hEQBERAEREAREQBERAEREAREQBERAEREAREQBERAEREAREQBERAEREAREQBERAEREAREQBERAEREAREQBERAEREAREQBERAEREAREQBERAEREAREQBERAFINlCIC2bRMyqilItstfVTcBURKFstnN0DteNlVEoWy+Y9UzG/FVuoShbL5+oTN4Kim/glItsyZimYql9EzeClFsvmITMVTMouUoajLmTN4LCrC1uKUNTMhAPBVICi9ihKm5W0LBLBLpfxV3JsSo0TW/FLoCpN0vrorolkojVLHqpRSzRWxTKVa6XVtkpFNQbJqrolkorYpYq/yTTqpZaKa2S5ur6WTRWxRS56Kc3JSoI1TYbi4KWCrYqFaM2TbRQiKkCIiAIiICwFwmXxUA2S5U3LsLWChTdL+CAhFOiX8FSC6XKX8Ev4KFF08gpzJmKDYW06KbKtymqlMbFrJa3BRqp5JuUKVW56Jc2TctllHoouUuUpiyyKtylz0ShaLKbqutlKhSblCoRQBERAEVSdUzK0S0XuoVMxU5koWWRVzJmShaLIq3S+vBKFosirfwS6tC0WRVumZKFot6KtkzaJfVCbEWTS6m6X1VJsRdTfwUXHRSLIBdWWPmiULMiKlymYqUWy6Kt9EulFskqLqLpdWjNhQpS6pCERTdAQiIgCKbqEAREQBERAEREAREQBSoRATdRqiIByUqEQBERAEREAREQBERAEREAREQBERAEREAREQBERAEREAREQBERAEREAREQBERAEREAREQBERAEREAREQBERAEREAREQBERAEREAREQBERAEREAREQBERAEREAREQBERAEREAREQBERAEREARTYqLaoAiIgCIiAIiIAiIgCIiAIiIBdTdQiAm6XPVQiAaqbnqoRATcpcqEQE3N0uVCIApUIgJ101S5UIgLZipzdVRFKLbL3HVNPBURKLZeyWCoiCy1h5JYKLlLlCbE2CmwVblLoW0WsFFlW+im6E2Jsosl9EugFh1U5fFQl9LICcvipsFW5TWybl2LaJYKtylrpQsuiqp5KUWyUVPFLlKJZdFS56pc9UoWXRUuUuUoWXUKt/FLm6tC0XRUuUuVKLZdFW6i50ShZdFX1U3CCyVFgl1BKC0TYJYKtzdWBBV3GwsEsl0vooNiUUE2UZkFosotooul0JaJT0UX0UXVFk2CqpvdQhkmyWKhTdUEIiIAiIgCIiAIiIAiIgCIiAIiIAiIgCIiAIiIAiIgCIiAIiIAiIgCIiAIiIAiIgCIiAIiIAiIgCIiAIiIAiIgCIiAIiIAiIgCIiAIiIAiIgCIiAIiIAiIgCIiAIiIAiIgCIiAIiIAiIgCIiAIiIAiIgCIiAIiIAiIgCIiAIiIAiIgCIiAIiIAiIgCIiAIiICbHomUpdWF7KFRGVTb0U21UkELNmqK28FbKouhKbl2QIVSOite6qTpoqrI6IIsoRFowEREAREQE6KERAEREAREQBERAEREAREQBERAEREAREQBERAEREAREQBERAEREAREQBERAEREAREQBERAEREAS6IgCIiAIiIAiIgCIiAIiIAiIgCIiAIiIBdERALoiIAiIgCIiAIiIAiIgCIiAIiIAiIgCIiAIiIAiIgCIiAIiIAiIgCIiAIiIAiIgCIiAIiIAiIgCIiAIiIAiIgCIiAIiIAiIgCIiAIiIAiIgCIiAIiIAiIgCIiAIiIAiIgCIiAIiIAiIgCIiAIiIAiIgCIiAIiIAiIgCIiAIiIAiIgCIiAIiIAiIgCIiAIiIAiIgCIiAIiICdOiaeShEBOinRVRCl9FKxopRbMiXKx3Km56qULLXPRVN0uVCtEbCIipAiIgCIiAIiIAiIgCIiAIrAeCspZaMamyuilloplKW8VdPRLLRjRXIuq2WjNEIiIQIiIAiIgCIiAIiIAiIgCIiAIiIAiIgCIiAKbJdSHdULsLJZTmCgm4U3LsRwTkoRUyEREAREQBERAEREAREQBERAEREAREQBERAEREAREQBERAEREAREQBERAEREAREQBERAEREAREQBERAEREAREQBERAEREAREQBERAEREAREQBFKICEREAREQBERAEREAREQBERAEREAREQBERAEREAREQBERAEREAREQBERAEREAREQBERAEREAREQBERAEREAREQBERAEREAREQBERAEREAREQBERAERZ6WlnrcSgo6WMy1M0gZEwcXOJsAgMCLYq6SoocTqKOrjMNTBIY5WHi1wNiFroAiIgCIiAlrXPkaxjS57jYNAuSVL2PjmdHIx0cjTZzXCxB8QtrD6+qwrHaPEqGXc1lLM2aB+UHK5puDY6HULLi+LV+O7T12MYnN7RiFZM6aokyhuZx1JsNAs+rV7jXp0+85yIi0ZJcQXkgZQToOizRsgdSzuklLJWgbpgbcP11ueSwIo9yrYIiKkCIiALLNTz07mCeF8JewPYHtIzNPAjwWJbEtRUVc0XtFQ6UsYI2OkcTlaOA8ggNdWDiI3NsLHjpqoIs4i97HiFCAIiIAic1lmjZFUuYyVs7Rwe0aFQpiRZYYJqmpZDTwvnmcbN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zRsoZonU7JJHkZZSTdnktdEQBOaKzQSCQDYcTZARZQvs+B9qGBYR/I72w7MKjs4wXFccxnE4aum2tnB9uw9jLXiZpwNuo946FfGDxKAIiIAiIgCIiAIiIDMaeUUDakt+pL8gdfna6xElzrk3KjlbkiAIivFIYqhkgDXFpuA4XB8wgKIvSbOVGzEWLYhJtVQ1ldSvopRSsoZhGWVBH1bnX4tB4hebWU7dUaapWERFoyEREBu0eI1lBBWR0su7ZVQmGcZQczCb214cFpIitsF3SOdExhIysvl0VEWaSVr4YWthbGWNsXN4v14lZKYURFSBERAEREAREQBERAEREAREQBERAFlmmmqJjJPK+eSwGaRxcbDhqViRAFmp2wvrYWVDzFAXgSPDblrb6m3OwusKID6X2rYH2dbPdqhw/sv2uqttdmfYYJPpGspPZ3iZzLyR5eYadLr5olyiiVIrdsIiKkCIiAIiIAiyMERjk3jnB4HcAGhPisaAIrPcHylwaGA8hwCqgNilnbTYlBUOgZUtjeHGKUXa+3I+CrUSiaummbEyFr3lwjYO62/IeCx5fFQRYqUrstuqIVmve1jmte5rXCzgDYHzVUVIEWR7GNjjLJM7nC7ha2U9FjQBERAFYPc1jmtcQ13vDqqogCKQ1zgcrS6wubDgFCAIsjRGYZC55a8WyNtfN1WNAEW7T0jJ8Mrah1XDA6BrS2KRxD5bm1m9bcVpIAiIgCLPT+z+0j2oyCGxvu7Zr204+Ko5gELHh7XF17tHFvmgMa3XUErMAixEywmGSYxBgkG8BAvct4geK0kUd9CquoREVIEREAREQBERAEREAW1TspHxVJqZnxPbFeAMZmzv6HoPFaqKNWip0wiK8cb5Z2RxtL3uNmtHElUhRFZzXMkcx4yuabEHkVVAEREAVmtLg4gaAXKIoVFURFSBERAEREAREQBERAEREAREQBERAEREAREQGWSCSKOJzxYSNzN14hYkRRbor2YREVIEREB3qGLZx2xWMyYjVVkWPsdH9GQwxtMMgv394TqLDhZcFEWUqb3K3YREWiBERAEREB1MWw2PDKynijrGVolpmTFzI3Nylwvl16dVy0RAEREAREQBERAFlglMFUyUMZIWm+V7btPmERAYybuJsBc8AoREAREQBERAEREAREQBERAEREAREQBERAEREAREQBERAEREAREQBERAEREAREQBERAEREAREQBERAEREAW7FiFXBgtVh8cgbS1DmulZlBzFvDXiERRpPkqbXBpXREVIEREAREQE2OTNbS9lCIgCIiAIiIAtiaWKSGBsdO2FzGZXuaSd4b8SiKUWzXREVIEREBkZGXxyOBADG3N1jRFegCySyCWcvEbYwbd1gsAiKAxoiIAiIgCIiAIiIAiIgCIiAIiIAiIgCIiAIiIAiIgCIiAIiIAiIgCIiAIiIApHFEQH23st7X6fs17Oe0vAJtgcB2wdtbg/0eytxeDPLhZ1+thNuOt+WoGq+Ju4oirbaoDI7dZ7d29r+KqiKAIiIDtUWz+JYhsli+N00bHUGGmMVTnSAOGc2bYc9VxURebFklOc0/2uvon/AMnoyQUYQa6q/q0ERF6TzmRkskbXiN5YHtyvAPEdFjREAREQBERAE5oiAIiIAiIgCIiAIiIAiIgCvFG+apjijGaR7g1ova5JsERRukVbs9PtlsXj+wW3Euzu0tKyjxWOGOZ0cc7ZRlkaHNOZpI4FeVRF5vDZJZsEZy5aR2zQWPLKK4TC3/oyu/m59L7n/u/f7ne52+/a9rXvw52siLeWbhprq0hjgp6r6KzQUgkOBBII4EIi7nAkuu03F3E3zc1VEQH/2Q==`;for(let e of document.querySelectorAll(`[data-preset]`))e.querySelector(`img`).src={orbit:`data:image/webp;base64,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`,edge:`data:image/webp;base64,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`,pole:`data:image/webp;base64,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`,close:`data:image/webp;base64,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`,wide:`data:image/webp;base64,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`,below:`data:image/webp;base64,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`}[e.dataset.preset];var e6=null;function t6(){return $.rotate||$.mode===0&&$.animate}function n6(){o6||(t6()?(e6={animate:$.animate,rotate:$.rotate},$.rotate=!1,$.mode||($.animate=!1)):e6?(Object.assign($,e6),e6=null):$.mode?$.rotate=!0:$.animate=!0,m6())}var r6=[[`optical`,`吸积盘辐射随光线弯曲，多普勒效应让一侧更亮。`,``],[`shadow`,`移除吸积盘，用均匀背光标出被黑洞捕获的光线。`,`黑色 · 被捕获　 灰蓝 · 逃逸　 紫色 · 未分类`],[`lensing`,`用天球网格对照远处星光的偏折和重像。`,`橙线 · 天球赤道　 蓝线 · 经纬网`]],i6,a6,o6=!1,s6=!0,c6=0,l6=0,u6=0,d6,f6=!1;function p6(e){let t=Q(`toast`);t.textContent=e,t.hidden=!1,clearTimeout(d6),d6=setTimeout(()=>t.hidden=!0,3300)}function m6(){var e;for(let e of[`spin`,`exposure`]){let t=Q(e);t.value=$[e],t.style.setProperty(`--pct`,100*(t.value-t.min)/(t.max-t.min)+`%`)}Q(`spin-out`).value=$.spin.toFixed(Math.round($.spin*1e3)%10==0?2:3),Q(`exposure-out`).value=($.exposure>=0?`+`:``)+$.exposure.toFixed(1),Q(`animate`).checked=$.animate,Q(`pan-mode`).checked=$.panMode,d3.classList.toggle(`pan`,$.panMode),Q(`drag-hint`).textContent=$.panMode?`拖动平移`:`拖动环绕`,Q(`rotate`).setAttribute(`aria-pressed`,$.rotate),Q(`spin-value`).textContent=Q(`spin-out`).value,Q(`near`).disabled=$.distance<=h3||o6,Q(`far`).disabled=$.distance>=g3||o6;let t=Math.log($.distance/h3)/Math.log(_3);m3.value=Math.round((1-t)*m3.max),m3.setAttribute(`aria-valuetext`,$.distance.toFixed(1)+` rɡ`),m3.parentElement.style.setProperty(`--zoom`,100*t+`%`),Q(`animate`).disabled=$.mode!==0||o6;let n=Q(`playback`),r=t6();n.classList.toggle(`paused`,!r),Q(`signal`).textContent=r?`实时渲染`:`静止观测`,n.title=r?`暂停动画`:$.mode?`开始环绕`:`继续动画`,n.setAttribute(`aria-label`,n.title),n.querySelector(`path`).setAttribute(`d`,r?`M8 5v14M16 5v14`:`M7 5L18 12L7 19Z`),Q(`quality`).value=$.quality,Q(`horizon`).innerHTML=(e=$.spin,1+Math.sqrt(1-e*e)).toFixed(2)+` <small>rɡ</small>`,Q(`isco`).innerHTML=ui($.spin).toFixed(2)+` <small>rɡ</small>`,Q(`inclination`).innerHTML=$.tilt.toFixed(1)+`<small>°</small>`,Q(`coords`).textContent=$.distance.toFixed(1)+` rɡ`,document.querySelectorAll(`[data-preset]`).forEach(e=>e.setAttribute(`aria-pressed`,!$.panX&&!$.panY&&Math.abs(ru[e.dataset.preset]-$.tilt)<.001&&Math.abs(nf[e.dataset.preset]-$.distance)<.001)),document.querySelectorAll(`[data-mode]`).forEach(e=>e.setAttribute(`aria-pressed`,+e.dataset.mode===$.mode));let[,i,a]=r6[$.mode];Q(`mode-description`).textContent=i,Q(`legend`).hidden=!a,Q(`legend`).textContent=a,s6=!0}function h6(){c6=performance.now()+110,m6()}function g6(e,t,n){$.tilt=cp(e,.2,179.8),Math.abs($.tilt-90)<.02&&($.tilt=$.tilt<90?89.98:90.02),$.distance=cp(t,h3,g3),$.azimuth=n%(Math.PI*2),h6()}function _6(){ub(),Object.assign($,p3),e6=null,c6=0,m6()}function eb(e){console.error(e),o6=!0,Q(`loading`).hidden=!0,d3.hidden=!0,Q(`fallback`).hidden=!1,Q(`view-status`).lastElementChild.textContent=`需启用 WebGL 2`,Q(`signal`).textContent=`静态预览`,Q(`hud`).classList.add(`static`),tb(!1),p6(`当前为静态预览，请启用 WebGL 2 和硬件加速`);for(let e of document.querySelectorAll(`.modes button,.presets button,.zoom button,#zoom-range,#controls input,#controls select,#save,#playback,#rotate,#reset`))e.disabled=!0;Q(`mode-description`).textContent=`当前环境无法运行 WebGL 2 浮点渲染。请在启用硬件加速的浏览器中打开。`}function tb(e){let t=Q(`controls`).contains(document.activeElement);Q(`controls`).hidden=!e,Q(`settings`).setAttribute(`aria-expanded`,e),e?Q(`dismiss`).focus({preventScroll:!0}):t&&Q(`settings`).focus()}Q(`reset`).onclick=_6,Q(`playback`).onclick=n6,Q(`settings`).onclick=()=>tb(Q(`controls`).hidden),Q(`hud`).addEventListener(`click`,e=>{e.detail&&e.target.closest(`button`)&&e.target.closest(`.presets,.modes,.zoom,.dock`)&&Q(`controls`).hidden&&!o6&&d3.focus({preventScroll:!0})}),Q(`dismiss`).onclick=()=>tb(!1);var nb=null;f3.addEventListener(`pointerdown`,e=>{!e.target.closest(`#controls,#settings`)&&!Q(`controls`).hidden&&(e.target===d3&&(nb=e.pointerId),tb(!1))},!0);var rb;function ib(e,t=!1){tb(!1),s6=!0,Q(`hud`).hidden=e,Q(`reveal`).hidden=!e,clearTimeout(rb),Q(`reveal`).classList.toggle(`idle`,!t),e&&t&&(rb=setTimeout(()=>Q(`reveal`).classList.add(`idle`),1800)),o6||d3.focus({preventScroll:!0})}Q(`clean`).onclick=()=>ib(!0,!0),Q(`reveal`).onclick=()=>ib(!1),f3.addEventListener(`click`,e=>{o6&&e.target===f3&&ib(!Q(`hud`).hidden)});var ab=function(e){let t=[...document.querySelectorAll(`.modes, #about, #full, .dock, #near, #far, #controls`)],n=t.map(()=>new oi),r=new Float32Array(t.length),i={glassCount:{value:0},glassRects:{value:n},glassRadii:{value:r},glassSize:{value:new G},glassPointer:{value:new G(-1e3,-1e3)}},a=!0,o=0,s=new ResizeObserver(()=>{a=!0,e()});s.observe(document.getElementById(`viewport`)),s.observe(document.querySelector(`.tools`));for(let e of t)s.observe(e);let c=document.getElementById(`hud`),l=matchMedia(`(prefers-reduced-motion: no-preference)`);function u(t){let n=i.glassPointer.value;if(t.type===`pointermove`&&l.matches&&t.target.closest(`button, .dock, .modes, #controls`))n.set(t.clientX,t.clientY);else if(n.x>=0)n.set(-1e3,-1e3);else return;e()}return c.addEventListener(`pointermove`,u),c.addEventListener(`pointerleave`,u),c.addEventListener(`pointercancel`,u),c.addEventListener(`pointerup`,e=>{e.pointerType===`touch`&&u(e)}),{uniforms:i,capacity:t.length,update:function(e,s){if(s||c.hidden)i.glassCount.value=0,a=!0;else{if(a){a=!1,o=0,i.glassSize.value.set(e.width,e.height);for(let e of t){let{left:t,top:i,width:a,height:s}=e.getBoundingClientRect();if(!a||!s)continue;let c=parseFloat(getComputedStyle(e).borderTopLeftRadius);r[o]=Math.min(a/2,s/2,c),n[o++].set(t+a/2,i+s/2,a/2,s/2)}}i.glassCount.value=o}}}}(()=>{s6=!0});Q(`about`).onclick=()=>Q(`model`).showModal(),Q(`close`).onclick=()=>Q(`model`).close(),Q(`model`).addEventListener(`click`,e=>{e.target===Q(`model`)&&(e.clientX<e.target.getBoundingClientRect().left||e.clientX>e.target.getBoundingClientRect().right||e.clientY<e.target.getBoundingClientRect().top||e.clientY>e.target.getBoundingClientRect().bottom)&&e.target.close()});for(let e of[`spin`,`exposure`])Q(e).oninput=t=>{$[e]=+t.target.value,e===`spin`?h6():m6()};function ob(){let e=!!document.fullscreenElement;Q(`full`).querySelector(`use`).setAttribute(`href`,e?`#collapse`:`#expand`);let t=e?`退出全屏 (F)`:`全屏 (F)`;Q(`full`).setAttribute(`aria-label`,t),Q(`full`).title=t,document.body.style.overflow=e?`hidden`:``,s6=!0}Q(`animate`).onchange=e=>{e6=null,$.animate=e.target.checked,m6()},Q(`pan-mode`).onchange=e=>{$.panMode=e.target.checked,m6()},Q(`rotate`).onclick=()=>{e6=null,$.rotate=!$.rotate,m6()},m3.oninput=()=>{let e=h3*_3**(1-m3.valueAsNumber/m3.max);g6($.tilt,e,$.azimuth)},m3.onchange=sb,Q(`near`).onclick=()=>g6($.tilt,$.distance*.87,$.azimuth),Q(`far`).onclick=()=>g6($.tilt,$.distance/.87,$.azimuth),Q(`quality`).onchange=e=>{$.quality=e.target.value,m6()},document.querySelectorAll(`[data-mode]`).forEach(e=>e.onclick=()=>{e6=null,$.mode=+e.dataset.mode,m6()}),document.querySelectorAll(`[data-preset]`).forEach(e=>e.onclick=()=>{ub(),$.panX=$.panY=0,$.tilt=ru[e.dataset.preset],$.distance=nf[e.dataset.preset],m6()}),Q(`full`).onclick=async()=>{if(document.fullscreenElement)await document.exitFullscreen();else try{await f3.requestFullscreen()}catch{ib(!0),p6(`浏览器不支持全屏，已隐藏界面`)}ob()},document.addEventListener(`fullscreenchange`,ob);function sb(){c6&&(c6=0,s6=!0)}var cb=function(e){let t=new Map,n,r;function o(){r=t.size===2?{...a(t),panX:e.panX,panY:e.panY,distance:e.distance}:null}function s(e){return n&&Math.hypot(e.clientX-n.x,e.clientY-n.y)<=n.radius}return{begin:function(r,i){let a=r.button===2||r.shiftKey||e.panMode,s={x:r.clientX,y:r.clientY,pan:a};n=!t.size&&r.isPrimary&&i&&r.button===0&&!r.shiftKey?{...s,time:r.timeStamp,radius:r.pointerType===`touch`?8:3}:null,t.set(r.pointerId,s),o()},drag:function(o,c,l){let u=t.get(o.pointerId);if(!u||s(o)||!c||!l)return;n=null;let d=(o.clientX-u.x)/c,f=(o.clientY-u.y)/l;if(u.x=o.clientX,u.y=o.clientY,d||f){if(r){let{x:e,y:n,span:o}=a(t);return{...i(r,(e-r.x)/c,(n-r.y)/l),distance:r.distance*r.span/o}}if(t.size===1)return u.pan?i(e,d,f):{tilt:e.tilt-f*155,azimuth:e.azimuth-d*4.7}}},end:function(e){if(!t.delete(e.pointerId))return!1;let r=e.type===`pointerup`&&s(e)&&e.timeStamp-n.time<500;return n=null,o(),!!r},cancel:function(){t.clear(),n=r=null},cancelTap(){n=null},get active(){return t.size>0}}}($);d3.oncontextmenu=e=>e.preventDefault(),d3.onpointerdown=e=>{o6||e.button!==0&&e.button!==2||(d3.setPointerCapture(e.pointerId),cb.begin(e,e.pointerId!==nb),nb=null)},d3.onpointermove=lb;function lb(e){if(!cb.active)return;let t=cb.drag(e,d3.clientWidth,d3.clientHeight);if(!t)return;let{tilt:n,distance:r,azimuth:i,panX:a,panY:o}={...$,...t};$.panX=a,$.panY=o,g6(n,r,i)}for(let e of[`pointerup`,`pointercancel`,`lostpointercapture`])d3.addEventListener(e,t=>{cb.active&&(e===`pointerup`&&lb(t),cb.end(t)&&ib(!Q(`hud`).hidden),cb.active||sb())});function ub(){cb.cancel(),nb=null,sb()}function db(e){if(o6)return;let t=Math.min(.1,(e-l6)/1e3);if(l6=e,!f6&&!document.hidden){$.animate&&!$.mode&&($.time+=t*2.1),$.rotate&&($.azimuth=($.azimuth+t*.095)%(2*Math.PI));let n=e<c6,r=t6();if(s6||!n&&c6||r&&e-u6>=(i6.software?95:16)){n||(c6=0);try{let{w:t,h:r,samples:i,target:a}=i6.draw($,n);Q(`loading`).hidden=!0,Q(`fallback`).hidden=!0;let o=t+` × `+r+(n?` · 交互中`:a>1?` · `+i+`× SSAA`:``),s=Q(`view-status`).lastElementChild;s.textContent!==o&&(s.textContent=o),s6=i<a,u6=e}catch(e){eb(e);return}}}a6=requestAnimationFrame(db)}window.addEventListener(`blur`,ub),document.addEventListener(`visibilitychange`,ub),d3.addEventListener(`wheel`,e=>{e.preventDefault(),cb.cancelTap(),g6($.tilt,$.distance*Math.exp(cp(e.deltaY*(e.deltaMode?16:1),-200,200)*.0014),$.azimuth)},{passive:!1}),window.addEventListener(`keydown`,e=>{if(Q(`model`).open||e.altKey||e.ctrlKey||e.metaKey)return;if(e.key===`Escape`){Q(`hud`).hidden?ib(!1):Q(`controls`).hidden||tb(!1);return}if(e.target.matches(`select,input`)&&e.target!==m3||(e.key.toLowerCase()===`h`&&!e.repeat&&ib(!Q(`hud`).hidden),e.key.toLowerCase()===`f`&&!e.repeat&&Q(`full`).click(),o6)||(e.key.toLowerCase()===`r`&&_6(),e.code===`Space`&&!e.target.matches(`button`)&&(e.preventDefault(),e.repeat||n6()),e.key.toLowerCase()===`m`&&!e.repeat&&($.panMode=!$.panMode,m6(),p6($.panMode?`拖动平移 · M 切换环绕`:`拖动环绕 · M 切换平移`)),e.key===`Home`&&e.target!==m3&&(e.preventDefault(),ub(),$.panX=$.panY=0,m6()),e.target!==d3))return;if(e.shiftKey&&[`ArrowLeft`,`ArrowRight`,`ArrowUp`,`ArrowDown`].includes(e.key)){e.preventDefault(),cb.cancelTap();let t=Number(e.key===`ArrowRight`)-Number(e.key===`ArrowLeft`),n=Number(e.key===`ArrowDown`)-Number(e.key===`ArrowUp`);Object.assign($,i($,t*.03,n*.03)),h6();return}let{tilt:t,distance:n,azimuth:r}=$,a={ArrowUp:[t-3,n,r],ArrowDown:[t+3,n,r],ArrowLeft:[t,n,r-.13],ArrowRight:[t,n,r+.13],"+":[t,n*.9,r],"=":[t,n*.9,r],"-":[t,n*1.1,r]};Object.hasOwn(a,e.key)&&(e.preventDefault(),cb.cancelTap(),g6(...a[e.key]))}),Q(`save`).onclick=async()=>{if(!(!i6||o6||f6)){f6=!0,Q(`save`).disabled=!0,Q(`view-status`).lastElementChild.textContent=`正在输出 PNG`;try{let e={...$},t=d3.getBoundingClientRect(),n;do{if(await new Promise(requestAnimationFrame),o6)throw Error(`渲染中断`);n=i6.draw(e,!1,!0,t),Q(`view-status`).lastElementChild.textContent=`正在输出 PNG · `+n.samples+`/`+n.target}while(n.samples<n.target);let r=await new Promise(e=>d3.toBlob(e,`image/png`));if(!r)throw Error(`PNG 导出失败`);let i=document.createElement(`a`);i.href=URL.createObjectURL(r),i.download=`kerr-`+r6[e.mode][0]+`-`+Date.now()+`.png`,i.click(),setTimeout(()=>URL.revokeObjectURL(i.href),3e4),p6(`已生成 `+d3.width+` × `+d3.height+` PNG`)}catch(e){console.error(e),p6(`导出失败，请降低画面尺寸后重试`)}finally{f6=!1,Q(`save`).disabled=o6,s6=!0}}},d3.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),ub(),cancelAnimationFrame(a6),Q(`loading`).hidden=!1,o6=!0}),d3.addEventListener(`webglcontextrestored`,()=>{i6&&!d3.hidden&&(i6.invalidate(),o6=!1,Q(`save`).disabled=f6,m6(),a6=requestAnimationFrame(db))}),m6(),requestAnimationFrame(function(){try{i6=u3(d3,ab),m6(),a6=requestAnimationFrame(db)}catch(e){eb(e)}});