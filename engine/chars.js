import {THREE,V,clamp,lerp,ss,mesh,toon,at,rbox,sd,nets,limb,ik,hand,ctex,INK} from './lib.js';
const S=new THREE.SphereGeometry(1,48,36);
function drawFace(c,f,o){const W=1100,H=950;c.clearRect(0,0,W,H);c.lineCap='round';c.lineJoin='round';const ink='#1d1940';
const ex=205*(o.eyeGap||1),ey=430;
if(o.blush!==0){c.fillStyle='rgba(255,140,120,.42)';for(const s of[-1,1]){c.beginPath();c.ellipse(550+s*330,585,62,30,0,0,7);c.fill()}}
for(const s of[-1,1]){const x=550+s*ex,op=clamp(f.open*(s<0?f.ol??1:f.or??1),0,1.35);
 if(op<.09){c.strokeStyle=ink;c.lineWidth=17;c.beginPath();c.moveTo(x-62,ey+18);c.quadraticCurveTo(x,ey+44,x+62,ey+18);c.stroke();}
 else{const rx=(o.eyeR||56)*(1+.1*(op>1?op-1:0)*3),ry=(o.eyeH||88)*Math.min(op,1.3);const yy=ey+f.ly*30-ry-8,hh=2*ry*f.lid+8,L=f.lid>0&&!f.white;c.save();if(L){c.beginPath();c.moveTo(x-140,yy+hh+4);c.lineTo(x-72,yy+hh+4);c.quadraticCurveTo(x,yy+hh-14,x+72,yy+hh+4);c.lineTo(x+140,yy+hh+4);c.lineTo(x+140,H);c.lineTo(x-140,H);c.clip()}c.beginPath();
  if(f.white){c.fillStyle='#fff';c.strokeStyle=ink;c.lineWidth=13;c.ellipse(x,ey,rx*1.55,ry*1.28,0,0,7);c.fill();c.stroke();c.clip();c.beginPath();c.fillStyle=ink;c.ellipse(x+f.lx*42,ey+f.ly*34,rx*.52,rx*.62,0,0,7);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(x+f.lx*42-10,ey+f.ly*34-13,10,0,7);c.fill()}
  else{c.fillStyle=ink;c.ellipse(x+f.lx*46,ey+f.ly*30,rx,ry,0,0,7);c.fill();c.clip();c.fillStyle='#4a4390';c.beginPath();c.ellipse(x+f.lx*46,ey+f.ly*30+ry*.75,rx*.75,ry*.5,0,0,7);c.fill();c.fillStyle='#fff';c.beginPath();c.ellipse(x+f.lx*46-17,ey+f.ly*30-ry*.42,18,Math.min(25,ry*.34),0,0,7);c.fill();c.beginPath();c.arc(x+f.lx*46+18,ey+f.ly*30+ry*.36,9,0,7);c.fill()}
  c.restore();
  if(L){c.strokeStyle=ink;c.lineWidth=17;c.beginPath();c.moveTo(x-72,yy+hh+4);c.quadraticCurveTo(x,yy+hh-14,x+72,yy+hh+4);c.stroke()}
  if(o.lash){c.strokeStyle=ink;c.lineWidth=11;for(const k of[0,1]){c.beginPath();c.moveTo(x+s*(50+k*8),ey-45+k*32);c.lineTo(x+s*(88+k*4),ey-68+k*36);c.stroke()}}}
 c.strokeStyle=o.brow||ink;c.lineWidth=o.browW||22;const by=ey-158-f.bh*58-(s<0?f.bl||0:f.br||0)*46,a=f.ba*30*s;c.beginPath();c.moveTo(x-64,by+(s<0?-1:1)*0+ -a*s*0 +(s*f.ba*-26));c.quadraticCurveTo(x,by-20,x+64,by+(s*f.ba*26));c.stroke()}
if(o.glasses){c.strokeStyle='#2b2660';c.lineWidth=17;for(const s of[-1,1]){c.beginPath();c.roundRect(550+s*ex-118,ey-112,236,226,86);c.stroke();c.fillStyle='rgba(255,255,255,.13)';c.fill()}c.beginPath();c.moveTo(550-ex+118,ey-12);c.quadraticCurveTo(550,ey-34,550+ex-118,ey-12);c.stroke()}
const mx=550+(f.mx||0)*30,my=655;c.strokeStyle=ink;c.lineWidth=16;const m=f.mouth,mo=f.mo||0;
if(m==='open'){const w=lerp(34,64,f.mw??.5),h=14+72*mo;c.fillStyle='#5a1f3c';c.beginPath();c.ellipse(mx,my,w,h,0,0,7);c.fill();c.save();c.clip();c.fillStyle='#ff7f8e';c.beginPath();c.ellipse(mx,my+h*.85,w*.8,h*.6,0,0,7);c.fill();if(h>28){c.fillStyle='#fff';c.fillRect(mx-w*.62,my-h-3,w*1.24,h*.36)}c.restore();c.beginPath();c.lineWidth=13;c.ellipse(mx,my,w,h,0,0,7);c.stroke()}
else{c.beginPath();const w=m==='flat'?52:m==='tiny'?18:62,k=m==='smile'?34:m==='frown'?-28:m==='wavy'?0:0;if(m==='wavy'){c.moveTo(mx-64,my);c.quadraticCurveTo(mx-32,my-24,mx,my);c.quadraticCurveTo(mx+32,my+24,mx+64,my)}else{c.moveTo(mx-w,my);c.quadraticCurveTo(mx,my+k,mx+w,my)}c.stroke()}
if(o.age>1){c.strokeStyle='rgba(70,45,90,.42)';c.lineWidth=8;for(const s of[-1,1]){for(const k of(o.age>2?[-1,0,1]:[-.5,.5])){c.beginPath();c.moveTo(550+s*(ex+92),ey+20+k*22);c.quadraticCurveTo(550+s*(ex+112),ey+22+k*30,550+s*(ex+132),ey+18+k*40);c.stroke()}c.beginPath();c.moveTo(550+s*(ex-52),ey+96);c.quadraticCurveTo(550+s*ex,ey+118,550+s*(ex+50),ey+94);c.stroke()}for(let k=0;k<o.age-1;k++){c.beginPath();c.moveTo(440,ey-262-k*34);c.quadraticCurveTo(550,ey-280-k*34,660,ey-262-k*34);c.stroke()}}
if(o.bandage){c.save();c.translate(835,640);c.rotate(-.42);c.fillStyle='#e9a763';c.strokeStyle=ink;c.lineWidth=9;c.beginPath();c.roundRect(-66,-23,132,46,22);c.fill();c.stroke();c.fillStyle='#f6cf9c';c.fillRect(-23,-19,46,38);c.fillStyle='#b9703a';for(const[x,y]of[[-10,-8],[10,-8],[-10,8],[10,8]]){c.beginPath();c.arc(x,y,3.6,0,7);c.fill()}c.restore()}
if(f.sweat){c.fillStyle='#8fd4ff';c.strokeStyle=ink;c.lineWidth=8;c.beginPath();c.moveTo(905,250+f.sweat*60);c.quadraticCurveTo(950,320+f.sweat*60,905,335+f.sweat*60);c.quadraticCurveTo(860,320+f.sweat*60,905,250+f.sweat*60);c.fill();c.stroke()}}
export const face0=()=>({open:1,lx:0,ly:0,bh:0,ba:0,lid:0,mouth:'flat',mo:0});
export function person(o){const g=new THREE.Group(),body=new THREE.Group(),skin=toon(o.skin||0xfbf8ff),top=toon(o.top),k=o.k||1;g.add(body);
const pr=[[0,0],[.20,0],[.225,.02],[.225,.06],[.205,.085],[.22,.13],[.222,.24],[.205,.36],[.17,.46],[.12,.525],[.06,.55],[0,.55]].map(p=>new THREE.Vector2(...p)),lg=new THREE.LatheGeometry(new THREE.SplineCurve(pr).getPoints(48),44);lg.scale(1,1,.86);
const torso=mesh(lg,top);torso.position.y=.44;body.add(torso);
if(o.hood){const hd=mesh(new THREE.TorusGeometry(.148,.055,18,40),top);hd.rotation.x=Math.PI/2-.12;at(hd,0,.965,-.012);hd.scale.set(1.12,1,1.1);body.add(hd);const bh=mesh(nets(sd.ell([0,0,0],[.17,.12,.09]),[-.2,-.15,-.12],[.2,.15,.12],.016),top);at(bh,0,.9,-.19);bh.rotation.x=.35;body.add(bh);
 for(const s of[-1,1]){const c=new THREE.CatmullRomCurve3([V(s*.05,.93,.15),V(s*.062,.86,.188),V(s*.058,.775,.196)]);const st=mesh(new THREE.TubeGeometry(c,12,.0105,8),toon(o.string||0xfff3dd),2);body.add(st);const e=mesh(new THREE.CapsuleGeometry(.0145,.022,4,10),toon(0x2c67ff),2);at(e,s*.058,.76,.197);body.add(e)}
 const pk=mesh(nets(sd.box([0,0,0],[.115,.066,.022],.02),[-.15,-.1,-.05],[.15,.1,.05],.011),top,2.4);at(pk,0,.615,.176);pk.rotation.x=-.02;body.add(pk)}
if(o.collar){for(const s of[-1,1]){const c=new THREE.CatmullRomCurve3([V(s*.12,.96,-.04),V(s*.10,.93,.12),V(0,.74,.2),V(-s*.02,.68,.197)]);body.add(mesh(new THREE.TubeGeometry(c,24,.026,10),toon(o.collar),2.6))}const b=mesh(new THREE.TorusGeometry(.215,.028,12,40),toon(o.collar),2.6);b.rotation.x=Math.PI/2;b.scale.set(1,.87,1.2);at(b,0,.66,0);body.add(b)}
const head=new THREE.Group();head.position.y=1.0;body.add(head);const hs=new THREE.Group();hs.position.y=.31;head.add(hs);const R=.345;const sk=mesh(S,skin,3.8);sk.scale.set(R,R*.985,R);hs.add(sk);
const cv=document.createElement('canvas');cv.width=1100;cv.height=950;const tx=new THREE.CanvasTexture(cv);tx.colorSpace=THREE.SRGBColorSpace;tx.anisotropy=8;
const fg=new THREE.SphereGeometry(R*1.006,64,56,Math.PI/2-1.1,2.2,Math.PI/2-.95,1.9);const fm=new THREE.Mesh(fg,new THREE.MeshBasicMaterial({map:tx,transparent:true,depthWrite:false}));fm.renderOrder=3;hs.add(fm);
let hairMesh=null;if(o.hair){hairMesh=mesh(nets(o.hair.f,...o.hair.b),toon(o.hair.c),3.8);hs.add(hairMesh)}
const arms=[1,-1].map(s=>{const u=limb(top,.066,.06),l=limb(top,.06,.064),cuff=mesh(new THREE.CylinderGeometry(.069,.066,.04,20),top,2.6),h=hand(s,skin);body.add(u,l,cuff,h);return{s,u,l,cuff,h}});
const pant=toon(o.pants||0x2b2f63);const legs=[1,-1].map(s=>{const u=limb(pant,.092,.08),l=limb(pant,.08,.074),sh=new THREE.Group();const m=mesh(nets(sd.uni(.05,sd.ell([0,.05,.05],[.075,.062,.13]),sd.ell([0,.075,-.02],[.066,.07,.075])),[-.1,-.03,-.13],[.1,.17,.21],.012),toon(o.shoe||0xffffff),3);const so=mesh(rbox(.158,.034,.30,.016),toon(o.sole||0x2c67ff),2.6);at(so,0,.006,.042);sh.add(m,so);g.add(u,l,sh);return{s,u,l,sh}});
const f=face0();let last='';
const P={hair:hairMesh,g,body,head,hs,arms,legs,f,k,
 drawFace(){const key=JSON.stringify(f)+(o.age||0);if(key===last)return;last=key;drawFace(cv.getContext('2d'),f,o);tx.needsUpdate=true},
 // targets in body space
 arm(i,tx_,ty,tz,rx=0,ry=0,rz=0,curl=.25,tc=curl,pole=null){const a=arms[i],s=V(a.s*.185,.875,0),[e,w]=ik(s,V(tx_,ty,tz),.215,.215,pole||V(a.s*.7,-.75,-.5));a.u.set(s,e);a.l.set(e,w);const d=w.clone().sub(e).normalize();a.cuff.position.copy(w).addScaledVector(d,-.005);a.cuff.quaternion.setFromUnitVectors(V(0,1,0),d);a.h.position.copy(w).addScaledVector(d,.02);a.h.quaternion.setFromUnitVectors(V(0,-1,0),d).multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(rx,ry,rz)));a.h.curl(curl,tc)},
 rest(t=0,sw=0){for(const i of[0,1]){const s=arms[i].s;P.arm(i,s*.295,.545+.004*Math.sin(t*2),.04+sw*s,0,-s*.9,0,.35)}},
 refoot(){for(const i of[0,1])P.foot(i,...P.lf[i])},lf:[[],[]],
 foot(i,x,y,z,rx=0){P.lf[i]=[x,y,z,rx];body.updateMatrix();const l=legs[i],hip=V(l.s*.095,.49,0).applyMatrix4(body.matrix),[kn,an]=ik(hip,V(x,y+.1,z),.21,.21,V(l.s*.12,0,1));l.u.set(hip,kn);l.l.set(kn,an);l.sh.position.set(an.x,an.y-.1,an.z);l.sh.rotation.set(rx,l.s*.12,0)},
 stand(){P.foot(0,.1,0,0);P.foot(1,-.1,0,0)},
 walk(ph,st=.2,lift=.09){for(const i of[0,1]){const p=ph+(i?Math.PI:0),z=Math.sin(p)*st,y=Math.max(0,Math.cos(p))*lift;P.foot(i,legs[i].s*.09,y,z,-Math.cos(p)*.25*(y>0?1:.2))}body.position.y=Math.abs(Math.cos(ph))*lift*.35},
};P.rest();P.stand();P.drawFace();g.scale.setScalar(k);return P}
// hair helpers
export const bob=c=>({c,f:sd.sub(.03,sd.uni(.05,sd.ell([0,.035,-.035],[.392,.378,.372]),sd.box([0,-.17,-.10],[.37,.24,.235],.13)),sd.uni(.05,sd.ell([-.02,-.09,.42],[.335,.275,.44]),sd.box([.0,-.33,.36],[.31,.24,.44],.12))),b:[[-.46,-.48,-.46],[.46,.46,.42],.0165]});
export const kid=c=>({c,f:sd.uni(.03,sd.sub(.03,sd.ell([0,.03,-.03],[.385,.375,.38]),sd.uni(.04,sd.ell([0,-.07,.44],[.345,.29,.46]),sd.box([0,-.36,.05],[.5,.2,.5],.1))),sd.ell([.43,.0,-.08],[.085,.10,.085]),sd.ell([-.43,.0,-.08],[.085,.10,.085]),sd.ell([.47,-.13,-.08],[.06,.12,.06]),sd.ell([-.47,-.13,-.08],[.06,.12,.06])),b:[[-.58,-.4,-.46],[.58,.46,.42],.02]});
// ---------- camel
export function camel(o={}){const g=new THREE.Group(),C=o.c||0xe2a35c,D=0xb8763b,mat=toon(C);
const L=(x,z)=>sd.uni(.05,sd.cap([x,1.15,z],[x*.95,.62,z+.02],.15,.082),sd.cap([x*.95,.62,z+.02],[x*.95,.08,z],.082,.07),sd.ell([x*.95,.06,z+.04],[.105,.075,.125]));
const body=mesh(nets(sd.uni(.14,sd.ell([0,1.36,0],[.44,.42,.8]),sd.ell([0,1.83,-.08],[.25,.32,.32]),sd.ell([0,1.3,.6],[.33,.36,.34]),L(.24,.55),L(-.24,.55),L(.24,-.55),L(-.24,-.55)),[-.62,-.05,-.98],[.62,2.3,1.08],.038),mat,3.6);g.add(body);
const tuft=mesh(nets(sd.uni(.06,sd.ell([0,2.07,-.08],[.17,.13,.2]),sd.ell([.05,2.16,-.02],[.08,.08,.09]),sd.ell([-.05,2.15,-.14],[.08,.08,.09])),[-.25,1.85,-.35],[.25,2.32,.2],.025),toon(D),3);g.add(tuft);
if(o.saddle){const s=mesh(nets(sd.sub(.03,sd.ell([0,1.52,-.02],[.5,.42,.46]),sd.uni(.1,sd.ell([0,1.36,0],[.445,.425,.9]),sd.box([0,.9,0],[.8,.42,.9],.02))),[-.6,1.2,-.6],[.6,2.05,.6],.03),toon(o.saddle),3.2);g.add(s)}
const neck=new THREE.Group();at(neck,0,1.42,.72);g.add(neck);const nk=mesh(nets(sd.uni(.1,sd.cap([0,-.05,-.12],[0,-.1,.24],.23,.175),sd.cap([0,-.1,.24],[0,.18,.47],.165,.14),sd.cap([0,.18,.47],[0,.56,.52],.14,.13)),[-.3,-.42,-.45],[.3,.78,.78],.032),mat,3.6);neck.add(nk);
const nf=mesh(nets(sd.uni(.05,sd.ell([0,-.2,.32],[.1,.12,.12]),sd.ell([0,-.05,.5],[.09,.12,.09]),sd.ell([0,.1,.58],[.07,.1,.06])),[-.2,-.4,.1],[.2,.3,.75],.025),toon(D),3);neck.add(nf);
const head=new THREE.Group();at(head,0,.55,.52);neck.add(head);
const hd=mesh(nets(sd.uni(.09,sd.ell([0,.12,.03],[.21,.2,.23]),sd.ell([0,.05,.30],[.17,.135,.21]),sd.ell([.075,.045,.43],[.095,.085,.09]),sd.ell([-.075,.045,.43],[.095,.085,.09])),[-.3,-.18,-.3],[.3,.42,.62],.022),mat,3.8);head.add(hd);
const jaw=new THREE.Group();at(jaw,0,-.05,.12);head.add(jaw);const jm=mesh(nets(sd.ell([0,-.02,.17],[.135,.075,.2]),[-.2,-.13,-.08],[.2,.1,.42],.02),toon(0xf0c48a),3.4);jaw.add(jm);
const hf=mesh(nets(sd.uni(.05,sd.ell([0,.32,-.02],[.14,.09,.14]),sd.ell([.05,.38,.04],[.06,.07,.07]),sd.ell([-.06,.37,.02],[.06,.07,.07])),[-.25,.2,-.2],[.25,.5,.2],.02),toon(D),3);head.add(hf);
const ears=[1,-1].map(s=>{const e=new THREE.Group();at(e,s*.19,.22,-.06);const m=mesh(nets(sd.sub(.02,sd.ell([0,.0,0],[.05,.11,.045]),sd.ell([0,.01,.05],[.028,.07,.035])),[-.08,-.14,-.08],[.08,.14,.08],.013),mat,3);m.position.set(s*.05,.06,0);m.rotation.z=-s*.95;e.add(m);head.add(e);return e});
const eyes=[1,-1].map(s=>{const e=new THREE.Group();at(e,s*.135,.185,.155);e.rotation.y=s*.42;const w=mesh(S,toon(0xffffff),2.8);w.scale.set(.082,.09,.07);const p=new THREE.Mesh(S,new THREE.MeshBasicMaterial({color:0x1d1940}));p.scale.set(.043,.05,.02);p.position.set(0,-.012,.062);const hi=new THREE.Mesh(S,new THREE.MeshBasicMaterial({color:0xffffff}));hi.scale.set(.013,.015,.008);hi.position.set(-.014,.014,.082);
 const lid=mesh(new THREE.SphereGeometry(1,28,16,0,7,0,Math.PI/2),toon(0xd08f4c),2.8);lid.scale.set(.093,.1,.084);e.add(w,p,hi,lid);const la=new THREE.Group();for(const a of[-.5,0,.5]){const m=new THREE.Mesh(new THREE.CapsuleGeometry(.006,.045,3,6),new THREE.MeshBasicMaterial({color:0x1d1940}));m.position.set(Math.sin(a)*.09,.004,Math.cos(a)*.09);m.rotation.set(1.25,0,-a*1.1,'YXZ');la.add(m)}lid.add(la);la.scale.set(1/.093,1/.1,1/.084);head.add(e);return{e,p,hi,lid}});
for(const s of[1,-1]){const n=new THREE.Mesh(S,new THREE.MeshBasicMaterial({color:0x5b3322}));n.scale.set(.021,.012,.01);n.position.set(s*.06,.105,.497);n.rotation.set(-.5,s*.3,s*.5);head.add(n)}
const fl=flower(o.fc||0xff5d7a);head.add(fl);fl.scale.setScalar(1.25);
const tail=limb(mat,.04,.025);g.add(tail);const tt=mesh(S,toon(D),3);tt.scale.set(.05,.08,.05);g.add(tt);
const C_={g,neck,head,jaw,ears,eyes,fl,pose({t=0,chew=1,pitch=.55,hp=-.35,yaw=0,lx=0,lid=.5,ph=0,flower=1,roll=0}={}){const w=t*7.2+ph;neck.rotation.set(pitch,yaw*.4,0);head.rotation.set(-pitch-hp*0+.10+Math.sin(w*.5)*.015*chew,yaw*.6,roll+Math.sin(w)*.022*chew);
 jaw.position.set(Math.sin(w)*.05*chew,-.05-(.5+.5*Math.cos(w*1))*.045*chew,.12);jaw.rotation.set((.5+.5*Math.cos(w))*.13*chew,0,Math.sin(w)*.08*chew);
 for(const[i,e]of eyes.entries()){e.p.position.x=lx*.035;e.hi.position.x=lx*.035-.014;e.lid.rotation.x=lerp(-.75,1.15,lid)}
 ears[0].rotation.z=Math.sin(t*2.1+ph)*.12;ears[1].rotation.z=-Math.sin(t*1.7+ph)*.12;
 fl.visible=flower>.02;fl.position.set(.12+Math.sin(w)*.03,-.035,.42-(1-flower)*.16);fl.rotation.set(.5+Math.cos(w)*.12*chew,0,-1.25+Math.sin(w)*.22*chew);
 const sw=Math.sin(t*2.4+ph)*.16;const a=V(0,1.45,-.78),b=V(sw,1.02,-.98);tail.set(a,b);tt.position.copy(b).add(V(sw*.2,-.06,0))}};C_.pose();return C_}
const petG=new THREE.SphereGeometry(1,14,10),stemG=new THREE.CylinderGeometry(.008,.008,1,8);
export function flower(c,h=.2){const g=new THREE.Group(),s=mesh(stemG,toon(0x4da356),1.8);s.scale.y=h;s.position.y=h/2;g.add(s);const f=new THREE.Group();f.position.y=h;f.rotation.x=.75;g.add(f);const m=toon(c);for(let i=0;i<5;i++){const a=i/5*6.283,p=mesh(petG,m,2.2);p.scale.set(.034,.012,.034);p.position.set(Math.cos(a)*.038,0,Math.sin(a)*.038);f.add(p)}const k=mesh(petG,toon(0xffd24a),2);k.scale.set(.024,.018,.024);k.position.y=.01;f.add(k);const l=mesh(petG,toon(0x4da356),1.8);l.scale.set(.035,.007,.015);l.position.set(.03,h*.45,0);l.rotation.z=.5;g.add(l);return g}
