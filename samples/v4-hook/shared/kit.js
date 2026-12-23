// Shot helpers for every part of episode 01. Usage in shots.js:
//   import kit from './kit.js'; export default c=>{const {S,T,shot,...}=kit(c); ... return done()}
// shot(time,name,set,(t,u,d)=>{...}, light?)  shows only that set; x values inside a shot are local to it.
// sets: the keys of X in sets.js, plus the engine's own rooms: nursery, kitchen, breakfast, garden
import {THREE,V,clamp,lerp,ss,eo,back,mesh,toon,at,sd,nets,ctex} from './lib.js';
import {box,cyl} from './set.js';
import {cast,ball,tube} from './cast.js';
import {sets,X,pic,car} from './sets.js';
const LN=await(await fetch('lines.json')).json();
export default c=>{const {D,L,W,sc,mum,dad,y15,look,light,fin,post,cam,setMB,motes}=c;c.props=[];c.groups=[];
const C=cast(c),ST=sets(c),T=(k,f=0)=>lerp(L[k].s,L[k].e,f),you=y15;
let OX=0,OY=0,OZ=0;
const HS=p=>p.head.children[0];
// ---- things Dad and you wear
const reg=o=>{sc.add(o);o.visible=false;c.props.push(o);return o};const G=(...a)=>{const g=new THREE.Group();if(a.length)g.add(...a);return reg(g)};
const wear=(p,where,...a)=>{const g=new THREE.Group();g.add(...a);(where==='head'?HS(p):p.body).add(g);g.visible=false;return g};
const helmet=wear(dad,'head',mesh(new THREE.SphereGeometry(.405,36,18,0,7,0,Math.PI/2.05),toon(0xffc83d),3),mesh(new THREE.CylinderGeometry(.47,.47,.035,40),toon(0xffc83d),2.6));helmet.children[1].position.set(0,.0,.05);helmet.position.y=.10;helmet.rotation.x=-.10;helmet.traverse(m=>m.castShadow=false);
const bike=wear(dad,'head',mesh(new THREE.SphereGeometry(.400,36,18,0,7,0,Math.PI/2.15),toon(0x57bdb1),3),...[-.17,0,.17].map(x=>{const m=mesh(new THREE.TorusGeometry(Math.sqrt(.16-x*x)+.012,.040,12,40,Math.PI*.86),toon(0xfff6e6),2.2);m.rotation.set(0,Math.PI/2,0);m.position.x=x;m.rotation.order='YXZ';m.rotation.z=Math.PI*.07;return m}));bike.position.y=.06;bike.traverse(m=>m.castShadow=false);
const chute=wear(dad,'body',box(.34,.40,.20,0x57a05f,0,.74,-.27,3,.07),box(.24,.14,.06,0x6fc07a,0,.66,-.385,2.4,.03));{for(const s of[-1,1])chute.add(tube([[s*.12,.95,-.18],[s*.14,.97,0],[s*.13,.84,.185],[s*.15,.62,.205]],.020,0x3f7a48,2))}
const chuteY=wear(you,'body',box(.34,.40,.20,0x57a05f,0,.74,-.30,3,.07));{for(const s of[-1,1])chuteY.add(tube([[s*.12,.95,-.18],[s*.145,.98,0],[s*.14,.84,.20],[s*.15,.62,.215]],.020,0x3f7a48,2))}
const hat=wear(you,'head',mesh(new THREE.ConeGeometry(.17,.36,28),toon(0x57bdb1),3),ball(.055,0xffc83d,0,.20,0,2),cyl(.176,.180,.03,0xffc83d,0,-.17,0,2,28));at(hat,.05,.46,0);hat.rotation.z=-.16;
const wearAll=[helmet,bike,chute,chuteY,hat];
// ---- light presets
const base=(o,d)=>({t:[OX+(o.tx||0),1+OY,OZ],S:7,L:22,ap:.012,mx:.010,...d,...o});
const Lt={
 room:o=>base(o,{dir:[3.6,4.8,5.2],h:1.6,hc:0xeaf2ff,hg:0xffd9b0,s:2.4,sc:0xffe6bc,r:1.1,rc:0xffc890,rd:[-3,3,-6],gain:[1.02,1,.98]}),
 out:o=>base(o,{dir:[-5,6,6],S:10,L:30,h:1.15,hc:0xc4d8ff,hg:0xc9c07a,s:3.0,sc:0xffe4b8,r:1.3,rc:0xffc070,rd:[5,5,-6],gain:[1.03,1,.96]}),
 eve:o=>base(o,{dir:[-6,3.4,4],S:10,L:30,h:.95,hc:0xd0ccff,hg:0xc8a098,s:2.4,sc:0xffcc98,r:1.8,rc:0xff9050,rd:[6,4,-8],gain:[1.05,.99,.95],vg:.45}),
 flood:o=>base(o,{dir:[3.5,8,5],S:12,L:32,h:1.15,hc:0xd0d8ff,hg:0x9ac08a,s:2.8,sc:0xfffbe8,r:1.6,rc:0xbfd4ff,rd:[-5,5,-8],gain:[1,1,1.03],vg:.42}),
 night:o=>base(o,{dir:[-3.5,5,5],h:.85,hc:0xc8ccff,hg:0x80708c,s:1.0,sc:0xb8c8ff,r:1.4,rc:0xffb870,rd:[4,3,-5],gain:[.96,.97,1.08],vg:.5,sat:1.05}),
 lamp:o=>base(o,{dir:[-2.2,3.6,3.6],h:1.18,hc:0xd0c8ff,hg:0xc89a90,s:1.8,sc:0xffdcb4,r:1.2,rc:0xffa860,rd:[3,2.6,-4],gain:[1.05,.99,.93],vg:.48}),
 torch:o=>base(o,{dir:[-2,2.4,4],S:5,L:12,h:.62,hc:0xb8bcec,hg:0x705a78,s:2.2,sc:0xffdfb4,r:.8,rc:0xb0bcf4,rd:[4,4,-3],gain:[1,.99,1.02],vg:.62}),
 storm:o=>base(o,{dir:[-2.5,6,5.5],S:13,L:34,h:.98,hc:0xb4c2f4,hg:0x5a5f8c,s:1.7,sc:0xffe0a8,r:1.7,rc:0x9fb8ff,rd:[5,4,-8],gain:[.95,.98,1.08],vg:.5,sat:1.02,ap:.006}),
 moon:o=>base(o,{dir:[4,5,-3],S:12,L:34,h:1.12,hc:0xc8d0ff,hg:0x9aa0d8,s:1.8,sc:0xfff0d0,r:1.5,rc:0xbfc8ff,rd:[-4,3,5],gain:[.99,.98,1.06],vg:.42,ap:.004}),
 tape:o=>base(o,{dir:[-3,4.6,5],h:1.75,hc:0xfff0dc,hg:0xffcf9a,s:2.3,sc:0xffdca0,r:.9,rc:0xffb060,gain:[1.10,1.0,.86],vg:.60,sat:.86}),
 bright:o=>base(o,{dir:[-3,6,6],h:2.0,hc:0xffffff,hg:0xffe0b0,s:2.0,sc:0xffffff,r:.5,ap:.004,vg:.12})};
const skyc=(a,b)=>{const u=W.sky.material.uniforms;u.a.value.set(a);u.b.value.set(b)};
const fogc=(q,n,f)=>{sc.fog.color.set(q);sc.fog.near=n;sc.fog.far=f};
const SKY={day:()=>{skyc(0x4f8fe0,0xffd9a0);fogc(0xffdcb0,45,260)},eve:()=>{skyc(0x4a4a9a,0xffa070);fogc(0xf0a088,40,220)},night:()=>{skyc(0x141a44,0x4a4a8a);fogc(0x3a3f78,30,190)},storm:()=>{skyc(0x20284e,0x59618f);fogc(0x434b7c,26,150)},moon:()=>{skyc(0x0e1440,0x5560a8);fogc(0x8088c8,60,240)},dawn:()=>{skyc(0x5a6ac0,0xffc79a);fogc(0xf4c0a8,45,240)}};
// ---- sets
const ENG={nursery:['n',0],kitchen:['k',7.2],breakfast:['b',14.4],garden:['g',40]};
const show=set=>{dad.hair.visible=true;for(const g of c.groups)g.visible=false;for(const p of c.props)p.visible=false;for(const w of wearAll)w.visible=false;W.shell.visible=W.n.visible=W.k.visible=W.b.visible=W.g.visible=false;W.crib.visible=W.mobile.visible=false;W.clouds.visible=false;OY=OZ=0;SKY.day();W.chair.position.set(-2.55,0,.9);W.chair.rotation.set(0,.7,0);W.hook.visible=false;kitchenReset();
 if(ENG[set]){W[ENG[set][0]].visible=true;OX=ENG[set][1];if(set==='garden')W.clouds.visible=true;else{W.shell.visible=true}if(set==='nursery')W.crib.visible=W.mobile.visible=true}
 else if(set){OX=X[set];const g=ST[set];g.visible=true;RESET[set]?.(g)}else OX=0};
const RESET={living:g=>{g.photo.visible=true;g.photo2.visible=false;g.patch.visible=true;g.hole.visible=false;g.win.color.set(0xbfe6ff)},
 bedroom:g=>{g.clock.time(8,0);g.door.visible=true;g.win.color.set(0x2a3570);g.bed.bl.forEach(m=>{m.visible=true;m.scale.set(1,1,1)});g.back.material.color.set(0xffd9a0);g.cur.forEach(m=>{m.rotation.z=0;m.scale.x=1});g.bed.visible=true},
 hall:g=>{g.doors.forEach(o=>{o.d.rotation.y=0;o.lt.visible=true;o.sp.visible=true;o.position.y=0;o.d.position.set(-.5,0,.03)});g.glass.position.set(.08,1.15,-1.44);g.glass.rotation.z=0},
 yard:g=>{g.truck.visible=true;at(g.truck,5,0,1.2);g.truck.rotation.set(0,-Math.PI/2,0);g.wins.forEach(m=>m.color.set(0xbfe6ff));g.mats.forEach(m=>m.visible=true)},
 pitch:g=>{g.goal.visible=true;g.net(0,0,0);g.stand.visible=g.board.visible=true},
 street:g=>{at(g.bus,0,0,0);g.bus.rotation.set(0,0,0)},
 garage:g=>{at(g.car,.2,0,-1.55);g.car.rotation.set(0,0,0);g.car.visible=true;g.dial.material.color.set(0x5a5040);g.books.forEach((b,i)=>b.visible=true)},
 bridge:g=>{g.near.visible=true;at(g.bus,0,0,0);g.bus.rotation.set(0,0,0);at(g.truck,-13.5,0,0);g.truck.rotation.set(0,Math.PI,0);at(g.slab,3.4,.012,2);g.slab.rotation.set(0,0,0);g.crank.rotation.z=0;g.pin.position.y=.26;g.slab.visible=true;SKY.storm()},
 sky:g=>{g.moon.visible=true;g.up.position.set(0,0,0);g.storm.visible=g.sea.visible=g.foam.visible=true;g.up.visible=g.hole.visible=false;SKY.storm()},
 joke:g=>{g.txt[0].visible=true;g.txt[1].visible=false;at(g.B,1.45,1.05,.1);g.B.rotation.set(0,0,0);g.btn.position.z=.16;g.cur.visible=true}};
// ---- people
const face=(p,o)=>Object.assign(p.f,o);
const put=(p,x,y,z,r=0,o)=>{p.g.visible=true;p.g.position.set(OX+x,OY+y,OZ+z);p.g.rotation.y=r;if(o)face(p,o);return p};
const orig=(x,y=0,z=0)=>{OX=x;OY=y;OZ=z};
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
// ---- cameras. a = angle round the face in radians, d = distance, h = lens above the eyes, x/y = shift of the aim, push = move in during the shot
const on=(p,o={},u=0)=>{const q=headPos(p),r=(o.w??0)+(o.w===undefined?p.g.rotation.y:0)+(o.a||0),d=(o.d||1.9)-(o.push||0)*u,R=V(Math.cos(r),0,-Math.sin(r)),F=V(Math.sin(r),0,Math.cos(r));const tg=q.clone().addScaledVector(R,o.x||0).add(V(0,(o.y??-.10),0));const ps=tg.clone().addScaledVector(F,d).add(V(0,o.h??.06,0));ps.addScaledVector(R,(o.dr||0)*(u-.5));look(ps.x,ps.y,ps.z,tg.x,tg.y,tg.z,o.fov||31,o.roll||0,o.fo??ps.distanceTo(q)-.2)};
const two=(p,q,o={},u=0)=>{const a=headPos(p),b=headPos(q),m=a.clone().add(b).multiplyScalar(.5).add(V(o.x||0,o.y??-.16,0)),r=o.a||0,d=(o.d||2.9)-(o.push||0)*u;const ps=m.clone().add(V(Math.sin(r)*d,o.h??.08,Math.cos(r)*d));ps.x+=(o.dr||0)*(u-.5);look(ps.x,ps.y,ps.z,m.x,m.y,m.z,o.fov||34,o.roll||0,o.fo??ps.distanceTo(o.f?headPos(o.f):m))};
const cm=(px,py,pz,tx,ty,tz,fov=35,roll=0,fo)=>look(OX+px,OY+py,OZ+pz,OX+tx,OY+ty,OZ+tz,fov,roll,fo);
const blink=(t,...b)=>c.blink(t,...b);

// ---- lips and small life of whoever speaks
const WHO={you:()=>you,mom:()=>mum,dad:()=>dad};
const SP=LN.map(l=>[l[0],l[3]]).filter(l=>l[1]);let AGE=null;
c.onFrame=t=>{c.dadAge(AGE??3);for(const[k,w]of SP){const z=L[k];if(t<z.s-.03||t>z.e+.12)continue;const p=WHO[w]?WHO[w]():C[w];if(!p.g.visible||p.mute)continue;const q=(t-z.s)*30,v=q<0||q>=z.env.length?0:z.env[Math.floor(q)];if(v>.12){p.f.mouth='open';p.f.mo=(p.big||0)+.12+.62*v;p.f.mw=.35+.5*Math.abs(Math.sin(q*.9))}p.head.rotation.x+=.05*v;p.f.bh+=.12*v;p.head.rotation.z+=.03*Math.sin(t*4.1)*Math.min(1,(t-z.s)*3)}for(const p of[...c.extra,dad,mum,you])p.mute=0};
// ---- shots
const S=[];const dflt={living:'room',bedroom:'lamp',hall:'lamp',yard:'out',pitch:'flood',lot:'out',school:'room',toilet:'room',street:'out',garage:'torch',bridge:'storm',joke:'bright',airport:'room',camp:'night',sky:'storm',beach:'eve',kitchen:'room',nursery:'room',breakfast:'room',garden:'out'};
// nothing ever stands perfectly still: a slow push in and a breath of handheld on every shot
const live=(t,u,d,n)=>{const z=post.uniforms.fo.value,m=Math.min(z,9),q=cam.matrixWorld.elements,k=(n%3===1?-.045:.075)*m*(u-.0);const mv=V(-q[8],-q[9],-q[10]).multiplyScalar(k).addScaledVector(V(q[0],q[1],q[2]),m*.010*Math.sin(t*1.9+n)).addScaledVector(V(q[4],q[5],q[6]),m*.007*Math.sin(t*2.7+n*2));cam.position.add(mv);cam.updateMatrixWorld();post.uniforms.fo.value=Math.max(.3,z-k)};
const shot=(t,n,set,f,o={})=>{if(typeof o==='string')o={k:o};const S0=S.length;S.push([t,n,(tt,u,d)=>{c.now=tt;AGE=o.age??null;show(set);setMB(o.mb||1);light(Lt[o.k||dflt[set]](o));if(set==='camp'||(o.k==='night'))SKY.night();const r=f(tt,u,d);if(r)light(Lt[r.k||o.k||dflt[set]]({...o,...r}));dad.hair.visible=!(helmet.visible||bike.visible);if(!o.still)live(tt,u,d,S0)}])};
const done=()=>{S.sort((a,b)=>a[0]-b[0]);return S};
// ---- props
const P=new Proxy({},{get:(m,n)=>m[n]??=mk[n]?.()});
const card=(w,h,tw,th,fn)=>{const p=pic(w,h,tw,th,fn);const b=box(w,h,.006,0xfffaf0,0,0,-.005,1.8,.002);return G(b,p)};
const HF='"Segoe Print","Comic Sans MS",cursive';
const book=(q,title)=>()=>{const g=G(box(.30,.40,.045,q,0,0,0,2.6,.012),box(.275,.37,.05,0xfffaf0,.016,0,0,0,.004));if(title){const l=pic(.24,.20,480,400,x=>{x.fillStyle='#fffaf0';x.fillRect(0,0,480,400);x.fillStyle='#2b2660';x.font='bold 74px '+HF;x.textAlign='center';title.split('|').forEach((s,i,a)=>x.fillText(s,240,200+(i-(a.length-1)/2)*92+24))});at(l,0,.05,.0275);g.add(l)}return g};
const mk={
phone:()=>{const g=G(box(.17,.34,.02,0x2b2742,0,0,0,2.4,.02));const s=[['DAD','8:00'],['DAD','']].map(([a,b])=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(.15,.31),new THREE.MeshBasicMaterial({map:ctex(300,620,x=>{x.fillStyle='#3b3f86';x.fillRect(0,0,300,620);x.fillStyle='#c98f54';x.beginPath();x.arc(150,220,74,0,7);x.fill();x.fillStyle='#fbf8ff';x.beginPath();x.arc(150,205,46,0,7);x.fill();x.fillStyle='#fff';x.textAlign='center';x.font='bold 66px Arial';x.fillText(a,150,380);x.font='bold 50px Arial';x.fillText(b,150,96);for(const[X_,q]of[[80,'#f0384a'],[220,'#48c774']]){x.fillStyle=q;x.beginPath();x.arc(X_,510,46,0,7);x.fill();x.strokeStyle='#fff';x.lineWidth=11;x.lineCap='round';x.beginPath();if(X_<100){x.moveTo(62,492);x.lineTo(98,528);x.moveTo(98,492);x.lineTo(62,528)}else{x.moveTo(202,512);x.lineTo(216,528);x.lineTo(242,494)}x.stroke()}})}));at(m,0,0,.0115);g.add(m);return m});const off=new THREE.Mesh(new THREE.PlaneGeometry(.15,.31),new THREE.MeshBasicMaterial({color:0x1b1838}));at(off,0,0,.0116);g.add(off);g.mode=n=>{s[0].visible=n===1;s[1].visible=n===2;off.visible=!n};g.mode(1);return g},
note:book(0x3f6fb5),noteF:book(0xe9573f,'Things|That Are|Not Normal'),noteM:book(0x57bdb1,'MIMI|TEST 1'),
cake:()=>{const g=G(cyl(.17,.17,.12,0xfff1d6,0,.06,0,2.6,34),cyl(.175,.172,.05,0xff9fbc,0,.13,0,2.4,34),cyl(.24,.22,.02,0x9fd2f0,0,-.01,0,2.2,34));for(let i=0;i<7;i++)g.add(ball(.022,0xe0394f,Math.cos(i*.9)*.12,.165,Math.sin(i*.9)*.12,1.6));return g},
pizza:()=>G(cyl(.01,.01,.01,0xffffff)),
fdoor:()=>{const g=G(box(.92,1.22,.06,0x8ad6f3,0,0,0,3.2,.04),box(.05,.42,.05,0xfff6e6,-.36,.28,.07,2.6,.022),box(.24,.3,.008,0xffffff,.16,.23,.035,1.6,.003));g.add(at(c.sign(.21),.16,.23,.042));for(const y of[-.35,0,.35])g.add(box(.80,.05,.10,0xfff6e6,0,y,-.07,2,.01));return g},
fopen:()=>{const g=G(box(.92,1.24,.03,0x4a90b0,0,0,-.005,2.6,.02),box(.80,1.12,.03,0xf4fbff,0,0,.006,1.6,.02));const gl=new THREE.Mesh(new THREE.PlaneGeometry(.78,1.10),new THREE.MeshBasicMaterial({color:0xe8f8ff}));at(gl,0,0,.0225);g.add(gl);for(const y of[-.30,.02,.32])g.add(box(.78,.025,.12,0xb8d8e8,0,y,.05,1.8,.006));g.add(cyl(.06,.06,.2,0xfff6e6,-.25,.44,.07,2,20),ball(.08,0xe0394f,.02,.42,.07,2),ball(.08,0x7ed08a,.2,.42,.07,2),box(.24,.10,.10,0xffc83d,-.18,.09,.07,2,.02),cyl(.05,.05,.15,0xe0394f,.18,.11,.07,2,18),ball(.09,0xff8a1f,-.1,-.19,.07,2),box(.3,.16,.10,0x57bdb1,.17,-.47,.07,2,.02));return g},
tap:()=>{const m=0xd8d3e6;return G(cyl(.035,.045,.05,m,0,.02,0,2,18),tube([[0,.03,0],[0,.26,0],[0,.34,.05],[0,.33,.15],[0,.25,.17]],.024,m,2.2),box(.14,.022,.03,m,0,.10,0,2,.01),ball(.028,0x4f94d8,-.08,.10,0,1.8),ball(.028,0xe0394f,.08,.10,0,1.8))},
sink:()=>G(box(.62,.03,.42,0xe8e2ef,0,0,0,2.2,.02),box(.50,.035,.30,0x9a94b0,0,.002,.02,1.4,.02)),
jet:()=>{const g=G();const m=new THREE.MeshBasicMaterial({color:0x5cbcff,transparent:true,opacity:.92});g.add(new THREE.Mesh(new THREE.CylinderGeometry(.10,.05,1,14),m));g.children[0].position.y=.5;g.dr=[...Array(16)].map((_,i)=>{const b=new THREE.Mesh(new THREE.SphereGeometry(.05,8,6),m);g.add(b);return b});g.go=(t,h)=>{g.children[0].scale.set(1+.2*Math.sin(t*40),h,1+.2*Math.cos(t*37));g.children[0].position.y=h/2;g.dr.forEach((b,i)=>{const k=(t*1.6+i/16)%1,a=i*2.4;b.position.set(Math.cos(a)*k*.55,h+.22*k-1.1*k*k,Math.sin(a)*k*.4)})};return g},
spoon:()=>G(cyl(.010,.013,.20,0xe8e2ef,0,0,0,2,12),(()=>{const b=ball(.035,0xe8e2ef,0,.125,0,2);b.scale.set(.8,1.2,.4);return b})()),
bowl:()=>G(cyl(.15,.09,.12,0xfff6e6,0,.06,0,2.4,32),cyl(.135,.135,.02,0xe8b27a,0,.115,0,0,30)),
sand:()=>{const g=G();const m=toon(0x6a6490);for(let i=0;i<60;i++)g.add(new THREE.Mesh(new THREE.BoxGeometry(.016,.016,.016),i%3?m:toon(0x5fd08a)));g.go=(x,y,z,d)=>{g.visible=true;g.children.forEach((q,i)=>{const a=i*2.4,s=Math.max(0,d-.012*(i%30));q.position.set(OX+x+Math.cos(a)*.05*(1+s),Math.max(OY+.02,OY+y+.14-.28*((i*7%60)/60)-3*s*s),OZ+z+Math.sin(a)*.05*(1+s));q.rotation.set(i,s*9,0)})};return g},
ball:()=>{const g=G(mesh(new THREE.SphereGeometry(.17,30,22),toon(0xffffff,{map:ctex(512,256,x=>{x.fillStyle='#fff';x.fillRect(0,0,512,256);x.fillStyle='#2b2742';for(const[a,b]of[[64,64],[192,64],[320,64],[448,64],[0,128],[128,128],[256,128],[384,128],[512,128],[64,192],[192,192],[320,192],[448,192],[256,8],[256,248]]){x.beginPath();for(let i=0;i<5;i++){const q=i*1.2566-1.57;x.lineTo(a+Math.cos(q)*22,b+Math.sin(q)*22)}x.fill()}})}),2.8));return g},
kite:()=>{const s=new THREE.Shape();s.moveTo(0,.62);s.lineTo(.42,.10);s.lineTo(0,-.62);s.lineTo(-.42,.10);const g=G(mesh(new THREE.ExtrudeGeometry(s,{depth:.03,bevelEnabled:false}),0x7ed08a,3),box(.02,1.2,.05,0x8a5a3c,0,0,.02,1.4,.004),box(.8,.02,.05,0x8a5a3c,0,.10,.02,1.4,.004));for(let i=0;i<5;i++)g.add(ball(.05,[0xffc83d,0xff7d6b][i%2],.05*Math.sin(i*2),-.75-.16*i,0,1.8));return g},
torchlight:()=>{const g=G(cyl(.035,.03,.22,0xffc83d,0,0,0,2.4,18),cyl(.055,.036,.06,0x3b2f55,0,.13,0,2.4,20));const cn=new THREE.Mesh(new THREE.ConeGeometry(.75,2.6,30,1,true),new THREE.MeshBasicMaterial({color:0xfff0c0,transparent:true,opacity:.16,side:THREE.DoubleSide,depthWrite:false}));cn.rotation.x=Math.PI;cn.position.y=1.45;cn.renderOrder=22;g.add(cn);return g},
camera:()=>{const g=G(box(.16,.20,.36,0x4a4470,0,0,0,2.8,.03),cyl(.065,.065,.10,0x2b2742,0,.02,.22,2.6,24),cyl(.05,.05,.012,0x7fc4ff,0,.02,.275,1.4,24),box(.05,.05,.16,0x2b2742,.0,.125,-.05,2.2,.015),box(.012,.17,.24,0x6a6490,-.09,-.0,.0,2,.006));g.children[1].rotation.x=g.children[2].rotation.x=Math.PI/2;return g},
basket:()=>{const m=toon(0xffffff,{side:THREE.DoubleSide,map:ctex(256,128,x=>{x.fillStyle='#e0b070';x.fillRect(0,0,256,128);x.fillStyle='#b8804a';for(let i=0;i<16;i++)for(let j=0;j<6;j++)if((i+j)%2)x.fillRect(i*16,j*22,14,18)},[2,1])});const g=G(mesh(new THREE.CylinderGeometry(.36,.28,.30,34,1,true),m,2.8),cyl(.27,.27,.02,0xb8804a,0,-.14,0,0,30));g.add(mesh(new THREE.TorusGeometry(.36,.025,10,36),toon(0xc99458),2.2));g.children[2].rotation.x=Math.PI/2;g.children[2].position.y=.15;for(const[x,z,q]of[[-.12,.05,0xfff6e6],[.12,-.06,0xffb8a0],[.02,.12,0x9fd2f0]])g.add(ball(.15,q,x,.02,z,2));return g},
blanket:()=>{const g=G(mesh(nets(sd.uni(.05,sd.cap([-.22,.02,0],[0,-.03,.02],.06,.05),sd.cap([0,-.03,.02],[.22,.02,0],.05,.06),sd.cap([-.05,-.03,.02],[-.08,-.30,.02],.055,.03),sd.cap([.06,-.03,.02],[.05,-.36,.02],.055,.03)),[-.34,-.46,-.12],[.34,.14,.14],.018),toon(0xff9a3c),2.8));return g},
butterfly:()=>{const g=G();for(const s of[-1,1]){const w=new THREE.Group();const m=ball(.05,0xffc83d,s*.05,0,0,1.8);m.scale.set(1,1.2,.15);w.add(m);g.add(w)}g.go=t=>{g.children[0].rotation.y=.9*Math.sin(t*22);g.children[1].rotation.y=-.9*Math.sin(t*22)};return g},
parachute:()=>{const g=G();const m=mesh(new THREE.SphereGeometry(1.5,36,14,0,7,0,1.25),toon(0xffffff,{side:THREE.DoubleSide,map:ctex(256,32,x=>{for(let i=0;i<8;i++){x.fillStyle=i%2?'#fff1d6':'#ff8a1f';x.fillRect(i*32,0,32,32)}})}),3);m.scale.y=.75;g.add(m);return g},
cello:()=>{const g=G(mesh(nets(sd.sub(.03,sd.uni(.08,sd.ell([0,-.32,0],[.30,.30,.09]),sd.ell([0,.16,0],[.23,.22,.085])),sd.uni(.02,sd.ell([.31,-.06,0],[.12,.11,.2]),sd.ell([-.31,-.06,0],[.12,.11,.2]))),[-.36,-.68,-.14],[.36,.44,.14],.022),toon(0xb8602e),3),box(.055,.70,.05,0x4a2c25,0,.68,.03,2.2,.01),ball(.05,0x4a2c25,0,1.06,.03,2),box(.14,.03,.05,0x4a2c25,0,.98,.02,1.8,.01),box(.02,.9,.01,0xfff1d6,0,.1,.105,0,.002));return g},
helmetoff:()=>G()};
// ---- the kitchen after you: what is off, what is on
const KET=W.k.children.find(m=>m.isGroup&&Math.abs(m.position.x+1.15)<.01&&Math.abs(m.position.y-.955)<.01);const kitchenReset=()=>{if(KET)KET.visible=true;W.fridge.visible=true;W.jar.position.set(1.55,1.98,-1.82);W.jar.rotation.set(0,0,0);W.fridge.rotation.set(0,0,0);for(const i of[2,4])W.fridge.children[i].visible=true};
const noDoor=()=>{W.fridge.children[4].visible=false;prop(P.fopen,1.55,.70,-1.515)};
const tapOn=()=>{if(KET)KET.visible=false;prop(P.sink,-1.0,.965,-2.05);prop(P.tap,-1.0,.98,-2.22)};
const tapOff=(t,h=.55)=>{if(KET)KET.visible=false;prop(P.sink,-1.0,.965,-2.05);prop(P.jet,-1.0,.98,-2.18);P.jet.go(t,h)};
// ---- rain: streaks in front of the lens. k = strength, stop = freeze it in the air
const rm=new THREE.InstancedMesh(new THREE.BoxGeometry(.012,.62,.012),new THREE.MeshBasicMaterial({color:0xbcd0ff,transparent:true,opacity:.42,depthWrite:false}),420);rm.frustumCulled=false;reg(rm);const RM=new THREE.Matrix4(),RQ=new THREE.Quaternion();
const rain=(t,k=1,o={})=>{rm.visible=true;const sp=o.speed??15,sl=o.slant??.10,s=o.s||1;RQ.setFromEuler(new THREE.Euler(0,0,sl));const q=cam.matrixWorld.elements,f=V(-q[8],0,-q[10]).normalize(),r=V(q[0],0,q[2]).normalize();for(let i=0;i<420;i++){const a=(i*.61803)%1,b=(i*.7548)%1,z=2.0+b*15,x=(a-.5)*(3+z*1.5),y=8-((t*sp+i*3.71)%14);const p=cam.position.clone().addScaledVector(f,z*s).addScaledVector(r,x*s+y*sl*-s);p.y+=(y-4)*s*.8;const g=i<420*k?1:0;RM.compose(p,RQ,V(g,g*(o.len??1),g));rm.setMatrixAt(i,RM)}rm.instanceMatrix.needsUpdate=true};
// ---- spectators in the stand
const crowd=(t,o={})=>{const F=C.fans,n=o.n??96;for(let i=0;i<n;i++){const row=Math.floor(i/24),p=F[i],j=o.up===0?0:Math.abs(Math.sin(t*(7+i%5)+i*1.7))*.22*(o.k??1);p.visible=true;p.position.set(OX-13.8+(i%24)*1.2+.3*(row%2),.98+row*.5+j,OZ-18.5-row*1.1);p.rotation.y=.14*Math.sin(t*3+i)}};
// ---- the old tape: rec dot, frame, wobble
const hud=G();{const m=pic(1.6,.9,1280,720,x=>{x.strokeStyle='rgba(255,255,255,.85)';x.lineWidth=6;for(const[a,b,s,u]of[[60,60,1,1],[1220,60,-1,1],[60,660,1,-1],[1220,660,-1,-1]]){x.beginPath();x.moveTo(a+80*s,b);x.lineTo(a,b);x.lineTo(a,b+80*u);x.stroke()}x.fillStyle='#f0384a';x.beginPath();x.arc(1080,115,17,0,7);x.fill();x.fillStyle='#fff';x.font='bold 46px Consolas,monospace';x.fillText('REC',1108,131);for(let y=0;y<720;y+=6){x.fillStyle='rgba(0,0,0,.055)';x.fillRect(0,y,1280,2)}});m.material=new THREE.MeshBasicMaterial({map:m.material.map,transparent:true,depthTest:false,depthWrite:false,fog:false});m.renderOrder=60;hud.add(m)}
const tape=()=>{hud.visible=true;cam.updateMatrixWorld();const f=V(0,0,0);cam.getWorldDirection(f);const h=2*Math.tan(cam.fov*Math.PI/360)*.4;hud.position.copy(cam.position).addScaledVector(f,.4);hud.quaternion.copy(cam.quaternion);hud.scale.setScalar(h/.9);post.uniforms.ap.value=0};
const wob=(t,k=1)=>[.03*k*Math.sin(t*2.3)+.012*k*Math.sin(t*7.1),.025*k*Math.sin(t*1.9+1)+.012*k*Math.sin(t*6.3),.02*k*Math.sin(t*1.7)];
// lie in bed: head on the pillow, or sitting up against the headboard
const inBed=(o={})=>{const p=you;if(o.sit){put(p,-1.55,.16,-1.72,o.r??0);sit(p,{dy:.34,z:.42})}else{p.g.visible=true;p.g.position.set(OX-1.55,OY+.60,OZ-.62);p.g.rotation.set(-Math.PI/2+.22,0,0)}return p};
const writePad=(p,t,o={})=>{p.arm(1,-.13,.72,.36,0,.9,0,.6);p.arm(0,.10,.76+.012*Math.sin(t*40)*(o.w??1),.38,0,-1.0,0,.8);c.hold(c.pad,p,1,.02,-.10,.06,-1.2,0,Math.PI);if(p===dad){c.hold(c.pen,p,0,0,-.12,.05,-.7,0,Math.PI);c.ear.visible=false;c.pen.scale.setScalar(1.2)}};
return {THREE,V,clamp,lerp,ss,eo,back,mesh,toon,at,box,cyl,ball,tube,C,ST,S,T,L,D,W,sc,mum,dad,you,face,put,reach,prop,carry,grip,blade,A,sit,on,two,cm,shot,done,blink,skyc,SKY,fogc,P,orig,headPos,light,Lt,post,fin,setMB,motes,cam,look,c,pic,ctex,G,helmet,bike,chute,chuteY,hat,noDoor,tapOn,tapOff,rain,crowd,tape,wob,inBed,writePad,rm,X,car,HF,W3,show,kids:c.kids,baby:c.baby}}
