import * as THREE from './node_modules/three/build/three.module.js';
export {THREE};
export const V=(x,y,z)=>new THREE.Vector3(x,y,z);
export const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
export const lerp=(a,b,t)=>a+(b-a)*t;
export const ss=(a,b,x)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x)};
export const eo=(a,b,x)=>{x=clamp((x-a)/(b-a));return 1-Math.pow(1-x,3)};
export const back=(a,b,x)=>{x=clamp((x-a)/(b-a));const c=1.9;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
export function rng(s){return()=>{s=(s*16807)%2147483647;return s/2147483647}}
// ---------- materials
const G=128,gd=new Uint8Array(G*4);
for(let i=0;i<G;i++){const x=i/(G-1);let v=.10+.32*ss(.40,.56,x)+.58*ss(.56,.80,x);gd.set([v*255,v*255,v*255,255],i*4)}
export const ramp=new THREE.DataTexture(gd,G,1,THREE.RGBAFormat);ramp.minFilter=ramp.magFilter=THREE.LinearFilter;ramp.needsUpdate=true;
export const INK=0x211c47;
export const toon=(c,o={})=>new THREE.MeshToonMaterial({color:c,gradientMap:ramp,...o});
export const RES={value:new THREE.Vector2(1920,1080)};
function olMat(px,col=INK){return new THREE.ShaderMaterial({side:THREE.BackSide,uniforms:{px:{value:px},res:RES,col:{value:new THREE.Color(col)}},
vertexShader:`attribute vec3 oN;uniform float px;uniform vec2 res;void main(){vec4 mv=modelViewMatrix*vec4(position,1.);vec3 n=normalize(normalMatrix*oN);float d=max(.05,-mv.z);
float w=min(px*2.*d/(projectionMatrix[1][1]*1080.),px*.0052);mv.xyz+=n*w;gl_Position=projectionMatrix*mv;}`,
fragmentShader:`uniform vec3 col;void main(){gl_FragColor=vec4(col,1.);}`})}
const olc={};
function smoothN(g){if(g.attributes.oN)return;const p=g.attributes.position,m=new Map(),n=g.attributes.normal,k=i=>[p.getX(i),p.getY(i),p.getZ(i)].map(v=>Math.round(v*2e3)).join();
for(let i=0;i<p.count;i++){const q=k(i),a=m.get(q)||[0,0,0];a[0]+=n.getX(i);a[1]+=n.getY(i);a[2]+=n.getZ(i);m.set(q,a)}
const o=new Float32Array(p.count*3);for(let i=0;i<p.count;i++){const a=m.get(k(i)),l=Math.hypot(...a)||1;o.set(a.map(v=>v/l),i*3)}g.setAttribute('oN',new THREE.BufferAttribute(o,3))}
export function mesh(g,mat,px=3.4,sh=true){if(typeof mat==='number')mat=toon(mat);const m=new THREE.Mesh(g,mat);m.castShadow=m.receiveShadow=sh;
if(px){smoothN(g);const k=px;const o=new THREE.Mesh(g,olc[k]||(olc[k]=olMat(px)));o.castShadow=o.receiveShadow=false;m.add(o);m.userData.ol=o}return m}
export const at=(o,x,y,z)=>(o.position.set(x,y,z),o);
// rounded box
export function rbox(w,h,d,r=.03,s=3){const g=new THREE.BoxGeometry(w,h,d,s*2+1,s*2+1,s*2+1),p=g.attributes.position,n=g.attributes.normal,v=V(0,0,0),c=V(0,0,0);r=Math.min(r,w/2,h/2,d/2);
const hx=w/2,hy=h/2,hz=d/2,sn=(q,H)=>{const i=Math.round((q/H+1)/2*(2*s+1));const e=H-r;if(i<=s){const a=i/s;return -H+ r*(1-Math.cos(a*Math.PI/2))*1}else{const a=(2*s+1-i)/s;return H-r*(1-Math.cos(a*Math.PI/2))}};
for(let i=0;i<p.count;i++){v.set(sn(p.getX(i),hx),sn(p.getY(i),hy),sn(p.getZ(i),hz));c.set(clamp(v.x,-hx+r,hx-r),clamp(v.y,-hy+r,hy-r),clamp(v.z,-hz+r,hz-r));
const q=v.clone().sub(c);if(q.lengthSq()>1e-12){q.normalize();n.setXYZ(i,q.x,q.y,q.z);v.copy(c).addScaledVector(q,r)}p.setXYZ(i,v.x,v.y,v.z)}return g}
// ---------- sdf surface nets
export const sd={ell:(c,r)=>p=>{const x=(p[0]-c[0])/r[0],y=(p[1]-c[1])/r[1],z=(p[2]-c[2])/r[2],k=Math.hypot(x,y,z),k2=Math.hypot(x/r[0],y/r[1],z/r[2]);return k2<1e-6?-Math.min(...r):k*(k-1)/k2},
cap:(a,b,ra,rb=ra)=>p=>{const ab=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],ap=[p[0]-a[0],p[1]-a[1],p[2]-a[2]],t=clamp((ap[0]*ab[0]+ap[1]*ab[1]+ap[2]*ab[2])/(ab[0]**2+ab[1]**2+ab[2]**2));return Math.hypot(ap[0]-ab[0]*t,ap[1]-ab[1]*t,ap[2]-ab[2]*t)-lerp(ra,rb,t)},
box:(c,h,r)=>p=>{const q=[0,1,2].map(i=>Math.abs(p[i]-c[i])-h[i]+r);return Math.hypot(...q.map(v=>Math.max(v,0)))+Math.min(Math.max(...q),0)-r},
uni:(k,...f)=>p=>{let d=f[0](p);for(let i=1;i<f.length;i++){const e=f[i](p),h=clamp(.5+.5*(e-d)/k);d=lerp(e,d,h)-k*h*(1-h)}return d},
sub:(k,a,b)=>p=>{const d=a(p),e=-b(p),h=clamp(.5-.5*(d-e)/k);return lerp(d,e,h)+k*h*(1-h)}};
export function nets(f,mn,mx,h){const N=[0,1,2].map(i=>Math.ceil((mx[i]-mn[i])/h)+1),[X,Y,Z]=N,F=new Float32Array(X*Y*Z),I=(x,y,z)=>x+X*(y+Y*z);
for(let z=0;z<Z;z++)for(let y=0;y<Y;y++)for(let x=0;x<X;x++)F[I(x,y,z)]=f([mn[0]+x*h,mn[1]+y*h,mn[2]+z*h]);
const id=new Int32Array(X*Y*Z).fill(-1),P=[],T=[];
for(let z=0;z<Z-1;z++)for(let y=0;y<Y-1;y++)for(let x=0;x<X-1;x++){let c=0,s=[0,0,0],neg=0;const v=[];for(let i=0;i<8;i++){const q=F[I(x+(i&1),y+(i>>1&1),z+(i>>2&1))];v.push(q);if(q<0)neg++}if(neg===0||neg===8)continue;
for(let a=0;a<8;a++)for(const b of[1,2,4]){if(a&b)continue;const e=a|b;if((v[a]<0)===(v[e]<0))continue;const t=v[a]/(v[a]-v[e]);s[0]+=(a&1)+(b===1?t:0);s[1]+=(a>>1&1)+(b===2?t:0);s[2]+=(a>>2&1)+(b===4?t:0);c++}
id[I(x,y,z)]=P.length/3;P.push(mn[0]+(x+s[0]/c)*h,mn[1]+(y+s[1]/c)*h,mn[2]+(z+s[2]/c)*h)}
const q=(a,b,c,d,fl)=>{if(a<0||b<0||c<0||d<0)return;fl?T.push(a,b,c,a,c,d):T.push(a,c,b,a,d,c)};
for(let z=1;z<Z-1;z++)for(let y=1;y<Y-1;y++)for(let x=1;x<X-1;x++){const s=F[I(x,y,z)]<0;
if(s!==(F[I(x+1,y,z)]<0))q(id[I(x,y-1,z-1)],id[I(x,y,z-1)],id[I(x,y,z)],id[I(x,y-1,z)],s);
if(s!==(F[I(x,y+1,z)]<0))q(id[I(x-1,y,z-1)],id[I(x-1,y,z)],id[I(x,y,z)],id[I(x,y,z-1)],s);
if(s!==(F[I(x,y,z+1)]<0))q(id[I(x-1,y-1,z)],id[I(x,y-1,z)],id[I(x,y,z)],id[I(x-1,y,z)],s)}
const n=new Float32Array(P.length),e=h*.6;for(let i=0;i<P.length;i+=3){const p=[P[i],P[i+1],P[i+2]],g=[0,1,2].map(k=>{const a=p.slice(),b=p.slice();a[k]+=e;b[k]-=e;return f(a)-f(b)}),l=Math.hypot(...g)||1;n[i]=g[0]/l;n[i+1]=g[1]/l;n[i+2]=g[2]/l}
const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(P),3));g.setAttribute('normal',new THREE.BufferAttribute(n,3));g.setAttribute('oN',new THREE.BufferAttribute(n.slice(),3));g.setIndex(T);return g}
// ---------- canvas texture
export function ctex(w,h,fn,rep){const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;if(rep){t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(...rep)}return t}
// ---------- limbs
const cyl=new THREE.CylinderGeometry(1,1,1,20,1,true);const sph=new THREE.SphereGeometry(1,24,18);
export function limb(mat,r1,r2){const g=new THREE.Group(),c=mesh(new THREE.CylinderGeometry(r2/r1,1,1,22,1,true),mat),a=mesh(sph,mat),b=mesh(sph,mat);a.scale.setScalar(r1);b.scale.setScalar(r2);g.add(c,a,b);const up=V(0,1,0),d=V(0,0,0);
g.set=(p,q)=>{d.subVectors(q,p);const l=d.length();c.position.copy(p).addScaledVector(d,.5);c.scale.set(r1,l,r1);c.quaternion.setFromUnitVectors(up,d.normalize());a.position.copy(p);b.position.copy(q)};return g}
export function ik(s,t,l1,l2,pole){const d=t.clone().sub(s);let L=d.length();const mx=(l1+l2)*.999;if(L>mx){d.multiplyScalar(mx/L);L=mx}const e=s.clone().add(d),u=d.clone().normalize(),a=(l1*l1-l2*l2+L*L)/(2*L),h=Math.sqrt(Math.max(0,l1*l1-a*a)),w=pole.clone().addScaledVector(u,-pole.dot(u)).normalize();return[s.clone().addScaledVector(u,a).addScaledVector(w,h),e]}
export function hand(side,mat){const g=new THREE.Group();const palm=mesh(nets(sd.ell([0,-.055,0],[.062,.068,.036]),[-.08,-.14,-.06],[.08,.03,.06],.009),mat,2.6);g.add(palm);const F=[];
for(let i=0;i<4;i++){const th=i===3,a=new THREE.Group(),b=new THREE.Group(),r=th?.021:.0205,l=th?.038:.043;a.position.set(th?-.05*side:(i-1)*.039,th?-.035:-.105,0);if(th)a.rotation.z=-.85*side;else a.rotation.z=(i-1)*.1;
const cg=new THREE.CapsuleGeometry(r,l,6,14);const m1=mesh(cg,mat,2.6),m2=mesh(cg,mat,2.6);m1.position.y=-l/2;b.position.y=-l;m2.position.y=-l/2;a.add(m1,b);b.add(m2);g.add(a);F.push([a,b,th])}
g.curl=(c,tc=c)=>{for(const[a,b,th]of F){const k=th?tc:c;a.rotation.x=-k*(th?.5:1.25);b.rotation.x=-k*(th?.7:1.45)}};g.curl(.25);return g}
