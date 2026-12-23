// Look 2: flat, bright characters with a heavy navy line, in front of soft, textured, sunlit sets without lines.
// On when the part, its episode's shared/ folder or the template holds look.json {"v":2}. Without that file nothing here runs.
// It restyles what the scene already built, so sets and characters are written exactly as before.
import {THREE,V,mesh,toon,at,rng,ctex} from './lib.js';
export const LINE=0x1c1566;
const tex=f=>{const n=128,d=new Uint8Array(n*4);for(let i=0;i<n;i++){const v=255*Math.min(1,f(i/(n-1)));d.set([v,v,v,255],i*4)}const t=new THREE.DataTexture(d,n,1,THREE.RGBAFormat);t.minFilter=t.magFilter=THREE.LinearFilter;t.needsUpdate=true;return t};
const st=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)};
const FLAT=tex(x=>.50+.50*st(.30,.42,x)),SOFT=tex(x=>.05+.95*Math.pow(st(.42,1.0,x),.85));
// ---- the line
const olm={},RES={value:new THREE.Vector2(1920,1080)};
const line=(px,col)=>olm[px+'_'+col]||(olm[px+'_'+col]=new THREE.ShaderMaterial({side:THREE.BackSide,uniforms:{px:{value:px},col:{value:new THREE.Color(col)}},
vertexShader:`attribute vec3 oN;uniform float px;void main(){vec4 mv=modelViewMatrix*vec4(position,1.);vec3 n=normalize(normalMatrix*oN);float d=max(.05,-mv.z);float w=min(px*2.*d/(projectionMatrix[1][1]*1080.),px*.0072);mv.xyz+=n*w;gl_Position=projectionMatrix*mv;}`,
fragmentShader:'uniform vec3 col;void main(){gl_FragColor=vec4(col,1.);}'}));
// ---- painted surfaces: grain, brush mottling and dirt near the floor, worked out in the shader so every old set gets it
const NOISE=`varying vec3 vOp;varying vec3 vWp;varying vec3 vOn;
float h3(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fb(vec3 p){return .5*n3(p)+.3*n3(p*2.1+3.)+.2*n3(p*4.3+7.);}`;
const paint=(m,kind,ax)=>{m.userData.l2=1;const K={plain:0,wood:1,leaf:2,cloth:3,wall:4}[kind];
 m.onBeforeCompile=s=>{s.uniforms.ax={value:ax};
 s.vertexShader='varying vec3 vOp;varying vec3 vWp;varying vec3 vOn;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvec3 sc3=vec3(length(modelMatrix[0].xyz),length(modelMatrix[1].xyz),length(modelMatrix[2].xyz));vOp=position*sc3;vOn=normal;vWp=(modelMatrix*vec4(position,1.)).xyz;');
 s.fragmentShader='uniform vec3 ax;\n'+NOISE+'\n'+s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
 {float g=fb(vOp*3.2)-.5,f=fb(vOp*26.)-.5;vec3 k=vec3(1.);
 ${K===1?'vec3 q=vOp*mix(vec3(34.),vec3(1.6),ax);float w=fb(q+2.5*n3(vOp*2.));float r=smoothstep(.42,.62,w);k*=1.+.20*(w-.5)-.12*r;k*=1.+.10*g;':''}
 ${K===2?'float w=fb(vOp*9.);k*=vec3(1.)+vec3(.55,.42,.12)*(w-.5)+.22*(fb(vOp*30.)-.5);k*=mix(.72,1.10,smoothstep(-.6,.7,vOn.y));':''}
 ${K===3?'float w=sin(vOp.x*420.)*sin(vOp.y*420.)*sin(vOp.z*420.+1.57);k*=1.+.05*w+.16*g;':''}
 ${K===4?'k*=1.+.09*g+.05*f;':''}
 ${K===0?'k*=1.+.13*g+.05*f;':''}
 diffuseColor.rgb*=k;}`)};
 m.customProgramCacheKey=()=>'l2'+kind;m.gradientMap=SOFT;m.needsUpdate=true;return m};
const HSL={},guess=(m,geo)=>{if(m.map)return'wall';m.color.getHSL(HSL,THREE.SRGBColorSpace);const{h,s,l}=HSL,d=h*360;if(d>80&&d<150&&s>.25&&l<.62&&geo.type!=='PlaneGeometry')return'leaf';if(d>14&&d<42&&s>.3&&l>.2&&l<.80&&/Box|Cylinder|Buffer/.test(geo.type)&&!(l>.6&&s>.95))return'wood';return'plain'};
const longest=g=>{g.computeBoundingBox();const s=g.boundingBox.getSize(V(0,0,0));return s.x>s.y&&s.x>s.z?V(1,0,0):s.y>s.z?V(0,1,0):V(0,0,1)};
const isLine=o=>o.material?.isShaderMaterial&&o.material.uniforms.px;
// real leaves on every round green thing, blades on every lawn
const leafG=new THREE.SphereGeometry(1,7,5),bladeG=(()=>{const g=new THREE.ConeGeometry(.012,1,3,1);g.translate(0,.5,0);return g})();
const m4=new THREE.Matrix4(),qt=new THREE.Quaternion(),qr=new THREE.Quaternion(),cl=new THREE.Color();
function leaves(o){const g=o.geometry,p=g.attributes.position,n=g.attributes.normal,w=o.getWorldScale(V(0,0,0));g.computeBoundingSphere();const R=g.boundingSphere.radius*Math.max(w.x,w.y,w.z);if(R<.3||R>4)return;
 const N=Math.min(1700,Math.round(520*R*R+200)),r=rng(17+Math.round(R*100)),I=new THREE.InstancedMesh(leafG,paint(toon(0xffffff),'plain',V(0,1,0)),N),s=Math.min(.11,.055+.03*R);
 for(let i=0;i<N;i++){const k=Math.floor(r()*p.count),P=V(p.getX(k),p.getY(k),p.getZ(k)),D=V(n.getX(k),n.getY(k),n.getZ(k));P.add(V(r()-.5,r()-.5,r()-.5).multiplyScalar(.22*R/w.x));D.add(V(r()-.5,r()-.5,r()-.5)).normalize();qt.setFromUnitVectors(V(0,0,1),D);qr.setFromAxisAngle(V(0,0,1),r()*6.28);qt.multiply(qr);const z=s*(.7+.7*r());I.setMatrixAt(i,m4.compose(P,qt,V(z*.62/w.x,z/w.y,z*.22/w.z)));
  I.setColorAt(i,cl.copy(o.material.color).offsetHSL(.02*(r()-.6),.06*r(),.16*(r()-.42)+.05*Math.max(0,D.y)))}
 I.castShadow=I.receiveShadow=true;I.userData.l2x=1;o.add(I)}
function lawn(o){const im=o.material.map?.image;if(!im?.getContext||o.geometry.type!=='PlaneGeometry'||(o.geometry.parameters.width||0)<30)return;const d=im.getContext('2d').getImageData(0,0,im.width,1).data;let a=0,b=0,c=0;for(let i=0;i<d.length;i+=4){a+=d[i];b+=d[i+1];c+=d[i+2]}if(b<a*1.12||b<c*1.4)return;
 const N=9000,r=rng(31),I=new THREE.InstancedMesh(bladeG,paint(toon(0xffffff),'plain',V(0,1,0)),N);for(let i=0;i<N;i++){const x=(r()-.5)*22,z=(r()-.5)*15,h=.05+.09*r()*r();qt.setFromEuler(new THREE.Euler((r()-.5)*.8,r()*6.28,(r()-.5)*.8));I.setMatrixAt(i,m4.compose(V(x,-z,0).add(o.worldToLocal(o.getWorldPosition(V(0,0,0)))),qr.setFromEuler(new THREE.Euler(Math.PI/2,0,0)).multiply(qt),V(1.1,h,1.1)));I.setColorAt(i,cl.setHSL(.255+.05*r(),.52,.36+.20*r()))}
 I.receiveShadow=true;I.frustumCulled=false;I.userData.l2x=1;o.add(I)}
function setLook(root){root.updateMatrixWorld(true);const todo=[];root.traverse(o=>{if(!o.isMesh||o.userData.l2x)return;if(isLine(o)){o.visible=false;o.userData.off=1;return}const m=o.material;if(!m.isMeshToonMaterial)return;m.userData.kind??=guess(m,o.geometry);todo.push(o);if(!m.userData.l2)paint(m,m.userData.kind,longest(o.geometry))});for(const o of todo){if(o.material.userData.kind==='leaf')leaves(o);else if(o.material.map)lawn(o)}}
function heroLook(root,f=1.95,flat=1){root.traverse(o=>{if(!o.isMesh)return;if(isLine(o)){o.material=line(+(o.material.uniforms.px.value*f).toFixed(2),LINE);return}const m=o.material;if(m.isMeshToonMaterial&&!m.userData.l2){m.userData.l2=1;m.gradientMap=FLAT;if(flat&&!m.map){m.color.getHSL(HSL);
 // white skin keeps nearly the same white in sun, shade and night; colours keep a little glow. Colour can change later (Dad's hair), so follow it
 const pale=HSL.l>.85,base=m.color.clone();if(pale){m.color.multiplyScalar(.17);m.emissive.copy(base).multiplyScalar(.70)}else{let b=m.color.clone(),k=1;m.emissiveIntensity=.12;const fit=()=>{if(Math.abs(m.color.r-b.r*k)+Math.abs(m.color.g-b.g*k)+Math.abs(m.color.b-b.b*k)<1e-4)return;b=m.color.clone();step()},step=()=>{b.getHSL(HSL);const grey=HSL.s<.38&&HSL.l>.12;k=grey?.38:1;m.emissiveIntensity=grey?.50:.12;m.emissive.copy(b);m.color.copy(b).multiplyScalar(k)};step();o.onBeforeRender=fit}}m.needsUpdate=true}})}
// ---- cloth folds drawn on the body: the 2D detail that makes a flat character read as finished
const ink=(pts,r,c)=>{const g=new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p=>V(...p))),18,r,6);const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({color:c}));m.castShadow=false;return m};
const PR=[[.0,.20],[.06,.225],[.13,.22],[.24,.222],[.36,.205],[.46,.17],[.525,.12]];
const rad=y=>{y-=.44;for(let i=1;i<PR.length;i++)if(y<PR[i][0]){const[a,b]=PR[i-1],[c,d]=PR[i];return b+(d-b)*Math.max(0,(y-a)/(c-a))}return .12};
const on=(a,y,e=.0035)=>{const r=rad(y)+e;return[Math.sin(a)*r,y,Math.cos(a)*r*.86]};
function folds(p){if(p.l2f||!p.arms)return;p.l2f=1;p.o.browW=(p.o.browW||22)*1.5;p.o.eyeR=(p.o.eyeR||56)*1.10;p.o.eyeH=(p.o.eyeH||88)*1.06;const tor=p.body.children[0];if(!tor?.material?.color)return;const base=tor.material.color,dk=base.clone().multiplyScalar(.30).lerp(new THREE.Color(LINE),.25);
 const G=new THREE.Group();const arc=(a0,y0,a1,y1,b,r=.0036)=>G.add(ink([0,.25,.5,.75,1].map(u=>on(a0+(a1-a0)*u,y0+(y1-y0)*u+b*4*u*(1-u))),r,dk));
 G.add(ink([...Array(25)].map((_,i)=>on(-1.5+i*.125,.545)),.0040,dk));for(let i=0;i<11;i++)arc(-1.25+i*.25,.50,-1.25+i*.25,.535,0,.0026);
 for(const s of[-1,1]){arc(s*1.25,.78,s*.72,.735,-.018);arc(s*1.30,.71,s*.85,.690,-.012);arc(s*1.15,.60,s*.70,.585,.012)}
 p.body.add(G);const ring=(c,ys,a0,len,r=.05)=>{for(const y of ys){const m=new THREE.Mesh(new THREE.TorusGeometry(1.03,r,6,22,len),new THREE.MeshBasicMaterial({color:dk}));m.rotation.set(Math.PI/2,0,a0);m.position.y=y;m.scale.set(1,1,1);c.add(m)}};
 for(const a of p.arms){ring(a.u.children[0],[.40],.3,1.5);ring(a.l.children[0],[-.36,-.20],.6,1.3)}
 const pd=p.legs[0].u.children[0].material.color.clone().multiplyScalar(.35);for(const l of p.legs){for(const[c,y]of[[l.u.children[0],.42],[l.l.children[0],-.30]]){const m=new THREE.Mesh(new THREE.TorusGeometry(1.03,.045,6,22,1.4),new THREE.MeshBasicMaterial({color:pd}));m.rotation.set(Math.PI/2,0,.8);m.position.y=y;c.add(m)}}}
// ---- the run: called once a frame, works only on what it has not seen
export default ctx=>{const {W,sc,post,fin,sun,hemi,rim}=ctx,seen=new WeakSet();
 const people=()=>[ctx.dad,ctx.mum,...ctx.kids,ctx.baby,...ctx.extra];
 fin.uniforms.con.value=.62;post.uniforms.aoR.value=2.4;post.uniforms.aoK.value=1.35;
 return()=>{const sets=new Set([W.shell,W.n,W.k,W.b,W.g,W.sky,W.clouds,...(ctx.groups||[])]);
  for(const p of people())if(!seen.has(p.g)){seen.add(p.g);heroLook(p.g);folds(p);p.hs?.traverse(o=>{if(o.isMesh)o.receiveShadow=false})}
  for(const o of sc.children){if(seen.has(o)||o.isLight)continue;seen.add(o);if(sets.has(o))setLook(o);else heroLook(o,1.6,0)}
  // light: a stronger key against a cooler, lower fill gives the sunny contrast
  sun.intensity*=1.22;hemi.intensity*=.86;rim.intensity*=.5}};
