// Shot helpers for every part of episode 02. Usage in shots.js:
//   import kit from './kit.js'; export default c=>{const {S,T,shot,...}=kit(c); ... return S}
// shot(time,name,set,(t,u,d)=>{...}, light?)  shows only that set; x values inside a shot are local to it.
import {THREE,V,clamp,lerp,ss,eo,back,mesh,toon,at,sd,nets,ctex} from './lib.js';
import {box,cyl} from './set.js';
import {cast} from './cast.js';import {ball,tube} from './cast.js';
import {sets,cupIcon,pic,pod,mothership,tower,city} from './sets.js';
const LN=await(await fetch('lines.json')).json();
export default c=>{const {D,L,W,sc,mum,look,light,fin,post,cam,setMB,motes}=c;c.props=[];c.groups=[];
const C=cast(c),ST=sets(c),T=(k,f=0)=>lerp(L[k].s,L[k].e,f);
let OX=0,OY=0,OZ=0;
// ---- light presets
const Lt={
 flat:(o={})=>({t:[OX,1,0],dir:[4.2,4.6,5.2],S:6,L:18,h:1.62,hc:0xeaf4ff,hg:0xffd9b0,s:2.5,sc:0xffe3b8,r:1.2,rc:0xffc890,rd:[-3,3,-6],gain:[1.02,1,.98],ap:.012,mx:.010,...o}),
 hall:(o={})=>({t:[OX-.5,1,-4],dir:[3.5,4.6,1.2],S:6,L:14,h:1.62,hc:0xfff0e4,hg:0xf0b890,s:1.7,sc:0xffe0b0,r:.8,rc:0xffc890,rd:[3,3,-3],gain:[1.02,1,.97],ap:.012,mx:.010,...o}),
 hallback:(o={})=>({t:[OX-.5,1,-4],dir:[1.5,4.6,-4.2],S:6,L:14,h:1.62,hc:0xfff0e4,hg:0xf0b890,s:1.8,sc:0xffe0b0,r:.8,rc:0xffc890,rd:[3,3,3],gain:[1.02,1,.97],ap:.012,mx:.010,...o}),
 night:(o={})=>({t:[OX,1,0],dir:[-3.5,5,5],S:8,L:22,h:.92,hc:0xc4c8ff,hg:0x7a6a90,s:1.25,sc:0xbfd0ff,r:1.5,rc:0xffb870,rd:[4,3,-5],gain:[.97,.97,1.07],ap:.014,mx:.010,vg:.5,sat:1.05,...o}),
 out:(o={})=>({t:[OX,1.5,-1],dir:[-5,6,6],S:9,L:30,h:1.3,hc:0xcfe0ff,hg:0xe0b090,s:2.8,sc:0xffe8c0,r:1.2,rc:0xffc890,rd:[5,5,-6],ap:.012,mx:.010,...o}),
 warm:(o={})=>({t:[OX,1,0],dir:[-6,3.8,4],S:9,L:30,h:1.2,hc:0xd8ccff,hg:0xd9a080,s:2.9,sc:0xffc888,r:1.9,rc:0xffa050,rd:[6,4,-8],gain:[1.05,1,.93],ap:.014,mx:.010,...o}),
 cafe:(o={})=>({t:[OX,1+OY,OZ],dir:[2.5,5,6],S:6,L:18,h:1.65,hc:0xfff4e4,hg:0xffcfa0,s:2.3,sc:0xffe8c4,r:1.0,rc:0xffc890,rd:[-3,3,-5],gain:[1.02,1,.97],ap:.014,mx:.010,...o}),
 flatbright:(o={})=>({t:[OX,1,0],dir:[-3,6,6],S:7,L:22,h:2.0,hc:0xffffff,hg:0xffe0b0,s:2.0,sc:0xffffff,r:.5,ap:.004,vg:.12,...o})};
const skyc=(a,b)=>{const u=W.sky.material?.uniforms;if(u){u.a.value.set(a);u.b.value.set(b)}};
// ---- sets
const X0={flat:100,hall:100,hallback:100,hallopen:100,street:170,ledge:170,well:230,bell:-90,lobby:300,dock:330,roof:360,cockpit:400,bath:430,lock:445,stunt:480,corner:540,cafe:540,park:600,sky:700,joke:660,mom:7.2};
const reset=S=>{S.door.rotation.y=0;S.cup_door.rotation.y=0;S.time(7,0);S.fphoto.visible=S.mphoto.visible=true;S.kd(0);S.chain.visible=true;S.wool.visible=S.bow.visible=false;S.wire.visible=true;S.lit(0);S.hwin.color.set(0xbfe6ff);S.bellbox.position.x=1.28;S.button.visible=true;S.knob.position.z=-.025;S.hall.visible=S.land.visible=true;S.table.visible=true;S.bellbox.visible=true};
const show=(set,o={})=>{for(const g of c.groups)g.visible=false;for(const p of c.props)p.visible=false;W.shell.visible=W.n.visible=W.k.visible=W.b.visible=W.g.visible=false;W.crib.visible=W.mobile.visible=false;W.clouds.visible=false;OX=X0[set]??0;OY=OZ=0;skyc(0x4f8fe0,0xffd9a0);
 if(set==='flat'||set==='hall'||set==='hallback'||set==='hallopen'){const S=ST.flat;reset(S);S.flat.visible=true;const op=set==='hallopen';for(const q of S.flat.children)if(q!==S.bow)q.visible=!op||q===S.hall||q===S.land;S.front.forEach(q=>q.visible=!op)}
 else if(set==='street'||set==='ledge'){const S=set==='ledge'?ST.ledge:ST.flat;S.street.visible=true;for(const q of S.cars){q.visible=true;q.position.y=0;q.userData.ds.forEach(z=>z.rotation.y=0)}}
 else if(set==='well')ST.flat.well.visible=true;else if(set==='bell')ST.flat.bell.visible=true;
 else if(set==='mom'){W.k.visible=true}
 else if(set==='cafe'||set==='corner'){ST.corner.visible=true;ST.corner.position.set(540,0,0);ST.corner.rotation.set(0,0,0);ST.corner.hole.visible=false;const g=ST.cafe;g.visible=true;g.position.set(540,0,0);g.rotation.set(0,0,0);g.mode(set==='cafe'?'in':'out')}
 else if(set)ST[set].visible=true};
// stand the café somewhere else: cafeAt(x,y,z) and shot coordinates follow it
const cafeAt=(x,y,z,m='in',o={})=>{const g=ST.cafe;g.visible=true;g.position.set(x,y,z);g.mode(m,o);OX=x;OY=y;OZ=z};
const orig=(x,y=0,z=0)=>{OX=x;OY=y;OZ=z};
// ---- people
const face=(p,o)=>Object.assign(p.f,o);
const put=(p,x,y,z,r=0,o)=>{p.g.visible=true;p.g.position.set(OX+x,OY+y,OZ+z);p.g.rotation.y=r;p.shape?.();if(o)face(p,o);return p};
const W3=(x,y,z)=>V(OX+x,OY+y,OZ+z);
const reach=(p,i,x,y,z,o={})=>{p.g.updateMatrixWorld(true);const l=p.body.worldToLocal(W3(x,y,z));p.arm(i,l.x,l.y,l.z,o.rx||0,o.ry||0,o.rz||0,o.c??.5,o.tc??o.c??.5,o.pole?V(...o.pole):null)};
const prop=(o,x,y,z,rx=0,ry=0,rz=0,s)=>{o.visible=true;o.position.set(OX+x,OY+y,OZ+z);o.rotation.set(rx,ry,rz);if(s)o.scale.setScalar(s);return o};
// upright thing in a fist; rigid=true follows the hand's rotation
const carry=(o,p,i,dy=.0,ry=0,rx=0)=>{p.g.updateMatrixWorld(true);const h=p.arms[i].h;o.visible=true;o.position.copy(h.localToWorld(V(0,-.09,.05)));o.position.y+=dy;o.rotation.set(rx,ry,0)};
const grip=(o,p,i,rx=0,ry=0,rz=0,x=0,y=-.10,z=.05)=>c.hold(o,p,i,x,y,z,rx,ry,rz);
// a stick, sword or umbrella in a fist, pointing along dir (in the person's own frame)
const blade=(o,p,i,dir,s=1,off=0)=>{p.g.updateMatrixWorld(true);const h=p.arms[i].h,d=V(...dir).normalize().applyAxisAngle(V(0,1,0),p.g.rotation.y);o.visible=true;o.position.copy(h.localToWorld(V(0,-.10,.035))).addScaledVector(d,off);o.quaternion.setFromUnitVectors(V(0,1,0),d);o.scale.setScalar(s)};
const headPos=p=>{p.g.updateMatrixWorld(true);return p.hs.getWorldPosition(V(0,0,0))};
// arm poses
const A={cup:(p,i,h=.74,z=.30)=>{const s=i?-1:1;p.arm(i,s*.19,h,z,0,-s*1.1,0,.8,.7)},hang:(p,i)=>{const s=i?-1:1;p.arm(i,s*.29,.56,.06,0,-s*.9,0,.35)},hip:(p,i)=>{const s=i?-1:1;p.arm(i,s*.24,.66,.12,0,s*.4,0,.7,.7,V(s,-.1,-.5))},wave:(p,i,t)=>{const s=i?-1:1;p.arm(i,s*(.40+.07*Math.sin(t*11)),1.28,.12,0,0,s*.2*Math.sin(t*11),.05)},point:(p,i,x=.1,y=.95)=>{const s=i?-1:1;p.arm(i,s*x,y,.42,0,-s*1.2,0,.35)},cross:p=>{p.arm(0,-.08,.74,.26,0,-1.3,0,.7);p.arm(1,.08,.68,.27,0,1.3,0,.7)},shrug:(p,k)=>{for(const i of[0,1]){const s=i?-1:1;p.arm(i,s*lerp(.28,.38,k),lerp(.58,.78,k),lerp(.08,.22,k),-1.3*k,0,0,.1)}},talk:(p,i,t)=>{const s=i?-1:1;p.arm(i,s*(.27+.04*Math.sin(t*5.3)),.80+.05*Math.sin(t*6.7),.26,-.7,-s*.4,0,.2)},out:(p,k=1,t=0)=>{for(const i of[0,1]){const s=i?-1:1;p.arm(i,s*.43,.88+.05*Math.sin(t*17+i),.02,0,0,s*.3,.05)}},hug:p=>{p.arm(0,.30,.92,.30,0,-.4,0,.1);p.arm(1,-.30,.92,.30,0,.4,0,.1)}};
const sit=(p,o={})=>{for(const i of[0,1])p.foot(i,(i?-1:1)*(o.sp||.11),o.dy||0,o.z||.33)};
const tint=(p,k)=>p.hs.children[0].material.color.set(k||0xfbf8ff);
// ---- cameras. a = angle round the face in radians, d = distance, h = lens above the eyes, x/y = shift of the aim, push = move in during the shot
const on=(p,o={},u=0)=>{const q=headPos(p),r=(o.w??0)+(o.w===undefined?p.g.rotation.y:0)+(o.a||0),d=(o.d||1.9)-(o.push||0)*u,R=V(Math.cos(r),0,-Math.sin(r)),F=V(Math.sin(r),0,Math.cos(r));const tg=q.clone().addScaledVector(R,o.x||0).add(V(0,(o.y??-.10),0));const ps=tg.clone().addScaledVector(F,d).add(V(0,o.h??.06,0));ps.addScaledVector(R,(o.dr||0)*(u-.5));look(ps.x,ps.y,ps.z,tg.x,tg.y,tg.z,o.fov||31,o.roll||0,o.fo??ps.distanceTo(q)-.2)};
const two=(p,q,o={},u=0)=>{const a=headPos(p),b=headPos(q),m=a.clone().add(b).multiplyScalar(.5).add(V(o.x||0,o.y??-.16,0)),r=o.a||0,d=(o.d||2.9)-(o.push||0)*u;const ps=m.clone().add(V(Math.sin(r)*d,o.h??.08,Math.cos(r)*d));ps.x+=(o.dr||0)*(u-.5);look(ps.x,ps.y,ps.z,m.x,m.y,m.z,o.fov||34,o.roll||0,o.fo??ps.distanceTo(o.f?headPos(o.f):m))};
const cm=(px,py,pz,tx,ty,tz,fov=35,roll=0,fo)=>look(OX+px,OY+py,OZ+pz,OX+tx,OY+ty,OZ+tz,fov,roll,fo);
const blink=(t,...b)=>c.blink(t,...b);
// ---- lips and small life of whoever speaks
const WHO={you:()=>C.you,mom:()=>mum,tonys:()=>null};
const SP=LN.map(l=>[l[0],l[3]]).filter(l=>l[1]);
c.onFrame=t=>{for(const[k,w]of SP){const z=L[k];if(t<z.s-.03||t>z.e+.12)continue;const ps=w==='tonys'?C.tonys:[WHO[w]?WHO[w]():C[w]];for(const p of ps){if(!p.g.visible||p.mute)continue;const q=(t-z.s)*30,v=q<0||q>=z.env.length?0:z.env[Math.floor(q)];if(v>.12){p.f.mouth='open';p.f.mo=(p.big||0)+.12+.62*v;p.f.mw=.35+.5*Math.abs(Math.sin(q*.9))}p.head.rotation.x+=.05*v;p.f.bh+=.12*v;p.head.rotation.z+=.03*Math.sin(t*4.1)*Math.min(1,(t-z.s)*3)}}for(const p of c.extra)p.mute=0};
// ---- shots
const S=[];const dflt={hallopen:'hall',street:'out',ledge:'out',well:'flat',bell:'flat',lobby:'flat',dock:'night',roof:'out',cockpit:'flat',bath:'flat',lock:'flat',stunt:'out',corner:'out',cafe:'cafe',park:'warm',sky:'out',joke:'flatbright',mom:'flat'};
// nothing ever stands perfectly still: a slow push in and a breath of handheld on every shot
const live=(t,u,d,n)=>{const z=post.uniforms.fo.value,m=Math.min(z,9),q=cam.matrixWorld.elements,k=(n%3===1?-.045:.075)*m*(u-.0);const mv=V(-q[8],-q[9],-q[10]).multiplyScalar(k).addScaledVector(V(q[0],q[1],q[2]),m*.010*Math.sin(t*1.9+n)).addScaledVector(V(q[4],q[5],q[6]),m*.007*Math.sin(t*2.7+n*2));cam.position.add(mv);cam.updateMatrixWorld();post.uniforms.fo.value=Math.max(.3,z-k)};
const shot=(t,n,set,f,o={})=>{if(typeof o==='string')o={k:o};const S0=S.length;S.push([t,n,(tt,u,d)=>{show(set);setMB(o.mb||1);if(set!=='mom')light(Lt[o.k||dflt[set]||set](o));tint(C.you);C.you.helmet.visible=C.you.glove.visible=false;C.you.jacket.forEach(m=>m.visible=false);C.you.g.scale.setScalar(C.you.k);const r=f(tt,u,d);if(r)light(Lt[r.k||o.k||dflt[set]||set]({...o,...r}));if(set!=='mom'&&!o.still)live(tt,u,d,S0)}])};
const night=()=>{skyc(0x141a44,0x4a4a8a);if(ST.flat)ST.flat.hwin.color.set(0x2a3570)};
const dusk=()=>skyc(0x4a4a9a,0xffa070);
// ---- props
const P=new Proxy({},{get:(m,n)=>m[n]??=mk[n]?.()});const reg=o=>{sc.add(o);o.visible=false;c.props.push(o);return o};const G=(...a)=>{const g=new THREE.Group();if(a.length)g.add(...a);return reg(g)};
const wrap=(txt)=>ctex(512,170,x=>{x.fillStyle='#1f8f8a';x.fillRect(0,0,512,170);x.fillStyle='#ffc83d';x.fillRect(0,146,512,24);if(!txt)for(const q of[128,384])cupIcon(x,q,70,1.15,'#fffaf0');else{cupIcon(x,256,50,.85,'#fffaf0');x.fillStyle='#fffaf0';x.font='bold 38px "Segoe Print","Comic Sans MS",cursive';x.textAlign='center';x.fillText('6 o’clock',256,126)}});
const paper=(txt)=>{const b=mesh(new THREE.CylinderGeometry(.062,.046,.155,30),toon(0xffffff,{map:wrap(txt)}),2.4);b.position.y=.078;const l=cyl(.066,.066,.018,0xfff1d6,0,.160,0,2,30);return G(b,l)};
const card=(w,h,tw,th,fn)=>{const p=pic(w,h,tw,th,fn);const b=box(w,h,.006,0xfffaf0,0,0,-.005,1.8,.002);return G(b,p)};
const mk={cupA:()=>paper(),cupB:()=>paper(),cupC:()=>paper(),cold:()=>paper(1),
mug:()=>G(cyl(.058,.048,.12,0xfff6e6,0,.06,0,2.2,28)),mug2:()=>G(cyl(.058,.048,.12,0xfff6e6,0,.06,0,2.2,28)),
espresso:()=>{const g=G(cyl(.042,.032,.075,0xfff6e6,0,.04,0,2,26));return g},
baguette:()=>G(mesh(nets(sd.sub(.01,sd.cap([0,-.12,0],[0,.62,0],.045,.038),sd.uni(.01,...[.02,.16,.30,.44].map(y=>sd.cap([-.05,y,.045],[.05,y+.05,.045],.010)))),[-.08,-.2,-.08],[.08,.7,.08],.012),toon(0xe0a050),2.6)),
sword:()=>G(box(.055,.95,.014,0xe6ebff,0,.62,0,2.6,.006),box(.26,.045,.05,0xffc83d,0,.12,0,2.2,.015),cyl(.02,.02,.18,0x7a4a35,0,.02,0,2,12),ball(.035,0xffc83d,0,-.09,0,2)),
umbrella:()=>G(mesh(new THREE.ConeGeometry(.075,.62,12),toon(0x5676d0),2.6),cyl(.011,.011,.30,0x3b2f55,0,-.40,0,1.8,10),cyl(.009,.004,.10,0x3b2f55,0,.35,0,1.4,8),tube([[0,-.54,0],[0,-.60,.0],[.03,-.63,0],[.06,-.60,0]],.012,0xb8743c,1.8)),
pin:()=>G(tube([[-.06,0,0],[.05,.006,0],[.065,0,0],[.05,-.008,0],[-.05,-.010,0]],.0055,0x2b2742,1.6)),
diamond:()=>{const g=G();const q=mesh(new THREE.ConeGeometry(.15,.16,8),toon(0x9fe8ff,{emissive:0x5fc8ff,emissiveIntensity:.35,flatShading:true}),2.4);q.rotation.x=Math.PI;q.position.y=-.03;const t=mesh(new THREE.CylinderGeometry(.095,.15,.06,8),toon(0xd8f8ff,{emissive:0x8fe0ff,emissiveIntensity:.3,flatShading:true}),2.4);t.position.y=.08;g.add(q,t);return g},
bowl:()=>G(cyl(.17,.11,.15,0xfff6e6,0,.075,0,2.6,34),cyl(.155,.155,.02,0xffffff,0,.145,0,0,30)),
flyer:()=>card(.26,.34,390,510,x=>{x.fillStyle='#fffaf0';x.fillRect(0,0,390,510);cupIcon(x,185,200,3.2);x.fillStyle='#e9573f';x.font='bold 54px "Segoe Print","Comic Sans MS",cursive';x.textAlign='center';x.fillText('Saturday',195,420);x.fillText('6 o’clock',195,482)}),
note:()=>card(.34,.24,510,360,x=>{x.fillStyle='#ffe58a';x.fillRect(0,0,510,360);x.fillStyle='#3b2f55';x.font='bold 74px "Segoe Print","Comic Sans MS",cursive';x.textAlign='center';x.fillText('You can',255,110);x.fillText('sleep now.',255,200);x.fillText('N.',400,300)}),
tally:()=>card(.42,.30,840,600,x=>{x.fillStyle='#fffaf0';x.fillRect(0,0,840,600)}),
flowers:()=>{const g=G(mesh(new THREE.ConeGeometry(.10,.28,16),toon(0x9fd2f0),2));g.children[0].rotation.x=Math.PI;for(let i=0;i<12;i++){const a=i*2.4,r=i?.05+.008*i:0;g.add(ball(.055,[0xff5d7a,0xffd24a,0xffffff,0xb48cf0][i%4],Math.cos(a)*r,.24-.004*i,Math.sin(a)*r,1.8));if(i%2){const l=ball(.05,0x4da356,Math.cos(a+.6)*.15,.15,Math.sin(a+.6)*.15,1.6);l.scale.set(1,.45,1);g.add(l)}}return g},
phone:()=>G(box(.17,.34,.02,0x2b2742,0,0,0,2.4,.02),at(new THREE.Mesh(new THREE.PlaneGeometry(.15,.31),new THREE.MeshBasicMaterial({color:0x5fd08a})),0,0,.0115)),
tray:()=>G(cyl(.21,.19,.025,0xe0a63a,0,0,0,2.4,40)),rope:()=>G(),
cheese:()=>G(mesh(nets(sd.sub(.01,sd.box([0,0,0],[.17,.09,.12],.02),sd.uni(.01,sd.ell([.05,.03,.12],[.04,.035,.03]),sd.ell([-.08,-.02,.12],[.03,.03,.03]),sd.ell([.0,.09,.0],[.04,.03,.04]))),[-.22,-.13,-.16],[.22,.13,.16],.013),toon(0xffcf4a),2.6)),
sofa:()=>G(box(1.5,.32,.7,0x57bdb1,0,.26,0,3.2,.09),box(1.5,.5,.2,0x57bdb1,0,.56,-.27,3.2,.08),box(.2,.44,.7,0x4aa89e,-.72,.38,0,3,.07),box(.2,.44,.7,0x4aa89e,.72,.38,0,3,.07)),
pod:()=>reg(pod()),ship:()=>reg(mothership()),
chairs:()=>{const g=G();for(let i=0;i<11;i++){const a=i/11*6.283,q=new THREE.Group();q.add(box(.42,.05,.42,0x5676d0,0,.45,0,2.4,.02),box(.42,.42,.05,0x5676d0,0,.78,-.19,2.4,.02));for(const x of[-.17,.17])for(const z of[-.17,.17])q.add(cyl(.018,.018,.45,0x3b2f55,x,.22,z,1.6,8));q.position.set(Math.sin(a)*2.3,0,Math.cos(a)*2.3);q.rotation.y=a+Math.PI;g.add(q)}return g},
sand:()=>G(...[...Array(9)].map((_,i)=>ball(.012,0xf0d8a0,.03*Math.cos(i*2.1),-.02*i*.6,.03*Math.sin(i*1.7),1)))};
// Mom, live from her kitchen, inside a phone held up to the lens
const frame=G();{const o=new THREE.Shape();o.moveTo(-4,-3);o.lineTo(4,-3);o.lineTo(4,3);o.lineTo(-4,3);o.closePath();const rr=(s,w,h,r)=>{s.moveTo(-w+r,-h);s.lineTo(w-r,-h);s.quadraticCurveTo(w,-h,w,-h+r);s.lineTo(w,h-r);s.quadraticCurveTo(w,h,w-r,h);s.lineTo(-w+r,h);s.quadraticCurveTo(-w,h,-w,h-r);s.lineTo(-w,-h+r);s.quadraticCurveTo(-w,-h,-w+r,-h)};const ho=new THREE.Path();rr(ho,.62,.94,.12);o.holes.push(ho);frame.add(new THREE.Mesh(new THREE.ShapeGeometry(o,12),new THREE.MeshBasicMaterial({color:0x8fbcc4})));const b=new THREE.Shape();rr(b,.68,1,.16);const h2=new THREE.Path();rr(h2,.60,.92,.11);b.holes.push(h2);const e=mesh(new THREE.ExtrudeGeometry(b,{depth:.05,bevelEnabled:true,bevelSize:.012,bevelThickness:.012,bevelSegments:2,curveSegments:12}),0x2b2742,3.4,false);e.position.z=.01;frame.add(e);for(const s of[-1,1]){const th=mesh(new THREE.CapsuleGeometry(.12,.34,8,18),0xfbf8ff,3.4,false);th.position.set(s*.72,-.45,.10);th.rotation.z=s*.55;const sl=mesh(new THREE.CylinderGeometry(.24,.30,.6,26),0xff8a1f,3.4,false);sl.position.set(s*1.05,-.92,.05);sl.rotation.z=s*.75;frame.add(th,sl)}}
const momCall=(t,u,o={})=>{const K=c.RX[1];orig(0);mum.g.visible=true;mum.g.position.set(K-.35,0,.75);mum.g.rotation.y=.05;face(mum,{open:1,lid:.10,bh:.4+.15*Math.sin(t*5),mouth:'smile',...o});mum.head.rotation.z=.06*Math.sin(t*2.4);mum.arm(1,-.29,.60,.10,0,.9,0,.35);look(K-.30,1.60,3.55,K-.34,1.50,.75,33,.02*Math.sin(t*1.6));frame.visible=true;const a=V(K-.30,1.60,3.55),q=V(K-.34,1.50,.75).sub(a).normalize();frame.position.copy(a).addScaledVector(q,1.72);frame.scale.setScalar(.485);frame.quaternion.copy(cam.quaternion);light(c.KIT(K,{h:1.6,s:2.3,ap:0}))};
// ---- moments that come back
const F=ST.flat,DX=.5;
const door=o=>{F.door.rotation.y=o*1.75};
const ringing=(t,on=1)=>{F.bellbox.position.x=DX+.78+(on?.012*Math.sin(t*150):0)};
// Mrs. Kowalski behind her chain
const kow=(t,o={})=>{const k=C.kowalski,a=o.open??.95;F.kd(a);F.chain.visible=!o.nochain;put(k,F.kx-.36+(o.x||0),.92,F.kz-.16+(o.z||0),Math.PI/2+.10);face(k,{open:1,lid:.42,mouth:'flat',lx:.1,...(o.f||{})});k.arm(0,.12,.74,.26,0,-.9,0,.8);return k};
const kowCam=(u,o={})=>{const k=o.d||2.0;cm(F.kx+k-.25*u,2.02+(o.h||0),F.kz+.10+(o.z||0),F.kx-.3,1.93,F.kz-.13,o.fov||30,o.roll||0)};
const oneCount=(t0,name,o={})=>shot(t0,name,'hall',(t,u,d)=>{if(o.night)night();kow(t,{open:.95*ss(-.2,.35,d),...o});kowCam(u,o);return o.l},o.l||{k:'hall',ap:.03,mx:.011});
// a crowd of officers in rows
const cops=(n,fn)=>{const l=C.cops;for(let i=0;i<Math.min(n,40);i++){const[x,y,z,r]=fn(i);l[i].visible=true;l[i].position.set(OX+x,OY+y,OZ+z);l[i].rotation.set(0,r,0)}return l};
const horse=(x,y,z,r,o={})=>{const b=C.brian;b.g.visible=true;b.g.position.set(OX+x,OY+y,OZ+z);b.g.rotation.set(0,r,0);b.pose(o);return b};
// Sir Gerald in the saddle
const ride=(x,y,z,r,o={},f)=>{horse(x,y,z,r,o);const g=C.gerald;put(g,x+Math.sin(r)*-.08,y+1.02+(o.bob||0),z+Math.cos(r)*-.08,r,f);for(const i of[0,1])g.foot(i,(i?-1:1)*.36,.0,.10);g.saddle=1;return g};
const fall=(p,x,y,z,o={},t=0)=>{put(p,x,y,z,o.r||0);p.g.rotation.x=o.rx??.9;A.out(p,1,t);for(const i of[0,1])p.foot(i,(i?-1:1)*.16,-.05,-.12+.05*Math.sin(t*15+i*2));p.head.rotation.x=o.hx??-.55};
return {THREE,V,clamp,lerp,ss,eo,back,mesh,toon,at,box,cyl,ball,tube,C,ST,F,S,T,L,D,W,sc,mum,face,put,reach,prop,carry,grip,blade,A,sit,tint,on,two,cm,shot,blink,night,dusk,skyc,P,momCall,door,ringing,kow,kowCam,oneCount,cops,horse,ride,fall,cafeAt,orig,headPos,DX,light,Lt,post,fin,setMB,motes,cam,look,c,pic,ctex,cupIcon,G}}
