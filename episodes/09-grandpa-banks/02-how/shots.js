import kit from './kit.js';
export default c=>{const K=kit(c);const {THREE,V,clamp,lerp,ss,eo,back,mesh,toon,at,box,cyl,ball,tube,C,ST,S,T,L,D,W,sc,face,put,seat,reach,prop,carry,grip,A,sit,run,step,on,two,cm,shot,done,blink,SKY,P,headPos,handPos,post,fin,setMB,motes,cam,look,pic,glow,G,arc,HS,X,W3,town,pupils,busUp,bumper,inChair,overlay,specs,M,bills,crownOn,scrAt,tears}=K;
const {you,grandma,kid}=C;const SH={open:1.25,bh:1,white:1,mouth:'open',mo:.45,mw:.4},SM={mouth:'smile',bh:.3};
const gr=(x,z,r,o,y=0)=>{put(grandma,x,y,z,r,o);return grandma};const hero=(x,z,r,o,y=0)=>put(you,x,y,z,r,o);const boy=(x,z,r,o,y=0)=>put(kid,x,y,z,r,o);
const cowLap=(t,o={})=>{const q=P.cow,r=-.35;q.visible=true;q.position.set(X.home+2.05+Math.sin(r)*.42,.24,-1.55+Math.cos(r)*.42);q.rotation.set(0,r-Math.PI/2+.12,0);q.scale.setScalar(.60);q.go(t,1);q.head.rotation.y+=.75;ST.home.table.visible=false;return q};
const onHead=p=>{for(const i of[0,1]){const s=i?-1:1;p.arm(i,s*.385,1.20,.13,0,-s*.7,s*.25,.15)}};
const inBus=(p,a,lx,ly,lz,r,f)=>{const S_=Math.sin(a),C_=Math.cos(a),b=P.bus.position;put(p,b.x-X.street+lx*C_+ly*S_,b.y-lx*S_+ly*C_,b.z+lz,r,f);return p};
const hold=(t,a,o,k=0)=>{busUp(a);const[bx,by]=bumper(a);gr(bx-.20,1.38,.55,o);grandma.arm(1,-.29,.60,.10,0,.9,0,.4);reach(grandma,0,bx+.06,by-.07,1.10,{c:.0,rx:-1.4});return[bx,by]};
const noCh=()=>{ST.kitchen.chairs.forEach(q=>q.visible=false);ST.kitchen.pend.visible=ST.kitchen.lamp.visible=false};
const holeOn=()=>{noCh();ST.kitchen.fridge.visible=false;P.hole.visible=true;P.hole.position.set(X.kitchen+1.62,.0,-2.84)};
const tableUp=(o)=>{ST.kitchen.pend.visible=ST.kitchen.lamp.visible=false;const m=C.magnus;put(m,-.15,-.10,-.75,.0,o);sit(m,{z:.34,dy:.06});prop(P.bowl2,-.18,.77,.42,0,0,0,1.05);return m};
const door=(k)=>{ST.home.door.visible=false;const q=P.fdoor;q.visible=true;q.position.set(X.home-2.9,.03,-2.98);q.rotation.set(Math.PI/2*k,0,0);return q};
const loose=()=>{ST.home.table.visible=false};
const magnus=()=>C.magnus;const mg=(x,z,r,o,y=0)=>put(C.magnus,x,y,z,r,o);
// under the tower: d = how far from its foot, everybody at their own height
const TW=(th,who={})=>{const g=ST.arena;g.lean(th);const y=d=>g.under(th,d),X0=-7.5,Z=-2.66;if(who.m){const m=C.magnus,d=6.2,h=y(d);put(m,X0+d,-(who.kneel||0),Z,who.mr??.15,who.m);reach(m,0,X0+d+.42,h-.10,Z+.10,{c:.0,rx:-1.4});reach(m,1,X0+d-.42,y(d-.42)-.10,Z+.10,{c:.0,rx:-1.4});if(who.kneel)for(const i of[0,1])m.foot(i,(i?-1:1)*.16,who.kneel/m.k,.20)}if(who.y){const p=you,d=4.75;put(p,X0+d,-(who.dip||0),Z+.05,who.yr??.12,who.y);reach(p,0,X0+d+.30,y(d+.30)-.08,Z+.12,{c:.0,rx:-1.4});reach(p,1,X0+d-.30,y(d-.30)-.08,Z+.12,{c:.0,rx:-1.4});if(who.dip)for(const i of[0,1])p.foot(i,(i?-1:1)*.13,who.dip/p.k,.06)}if(who.g){const p=grandma,d=3.75;put(p,X0+d,0,Z+.24,who.gr??.25,who.g);p.arm(1,-.20,.74,.34,0,1.3,0,.95);reach(p,0,X0+d+.22,Math.min(y(d+.22)-.06,1.32),Z-.04,{c:.0,rx:-1.4});const q=P.sp2;q.visible=true;q.position.copy(handPos(p,1));q.position.y+=.10;q.position.x-=.06;q.position.z+=.05;q.rotation.set(-1.05,0,0);q.rotateZ(0);q.rotation.z=.75;q.scale.setScalar(1.55)}};
const frontRow=(t,n=9,k=1)=>town(n,i=>[-4.6+i*.95,.0,-5.6,0],t*2*k);
// ---- episode 08
const {mom,old}=C;const usher=()=>{};
const MAD={open:1.1,lid:.06,ba:1.1,mouth:'frown',ms:2.0},SAD={lid:.34,ba:-.7,mouth:'flat'};
const ma=(x,z,r,o,y=0)=>put(mom,x,y,z,r,o);const da=(x,z,r,o,y=0)=>put(C.dad,x,y,z,r,o);
const rage=(t,p=mom,k=.6)=>{A.up(p,k,t);p.g.position.y+=.022*Math.abs(Math.sin(t*23));p.head.rotation.z+=.04*Math.sin(t*37);if(p===mom&&p.f.mouth==='frown'){p.f.mouth='open';p.f.mw=1;p.f.mo=.28+.42*Math.abs(Math.sin(t*11)*Math.cos(t*4.3))}};
const hips=p=>{A.hip(p,0);A.hip(p,1)};
const mouthOf=(p,set)=>{const h=headPos(p);const f=p.g.rotation.y;return[h.x-X[set]+.40*p.k*Math.sin(f),h.y-.12*p.k,h.z+.40*p.k*Math.cos(f)]};
const mobile=(p,i,k,o={})=>{const m=P.mob;m.show(k);m.visible=true;m.position.copy(handPos(p,i));m.position.y+=(o.y??.10)*p.k;m.position.z+=.03;m.rotation.set(o.rx??-.16,p.g.rotation.y+(o.ry??0)*.3,o.rz||0);m.scale.setScalar(p.k*(o.s||1));return m};
const inHand=(o,p,i,dy=0,rx=0,ry=0,rz=0,s=1)=>{o.visible=true;o.position.copy(handPos(p,i));o.position.y+=dy;o.rotation.set(rx,ry,rz);o.scale.setScalar(s);return o};
const inBoth=(o,p,dy=0,dz=0,rx=0,ry=0,s=1)=>{o.visible=true;o.position.copy(handPos(p,0)).lerp(handPos(p,1),.5);o.position.y+=dy;o.position.z+=dz;o.rotation.set(rx,ry,0);o.scale.setScalar(s);return o};
const stairShoes=(i=2,r=.5)=>{const q=ST.hall.stair(i);prop(P.shoes,q[0],q[1]+.03,q[2]+.22,0,r,0,1.25)};
const kit0=()=>{ST.kitchen.pend.visible=ST.kitchen.lamp.visible=false};const kitF=()=>{kit0();ST.kitchen.chairs[0].visible=ST.kitchen.chairs[1].visible=false};
const cardOn=()=>{prop(P.card7,1.72,1.64,-2.115,0,0,-.05,.95);ST.kitchen.note.visible=false};
// the old man on the bench across the street, looking at the house
const BX=-6.2;const oldMan=(f={},o={})=>{prop(P.bench,BX,.10,4.0,0,Math.PI,0);const h=.10+.44-.49*old.k+.07;put(old,BX+(o.dx||0),h,3.96,Math.PI+(o.r||0),{lid:.3,mouth:'flat',...f});sit(old,{z:.36,dy:-(h-.10)/old.k});if(!o.free)A.lap(old);const g=P.pigeon;g.visible=true;g.position.set(X.street+BX,.10,2.9);g.children.forEach((b,i)=>{b.position.set(-1.1+i*.55,0,.35*Math.sin(i*2.3));b.rotation.y=i*1.9;b.rotation.x=.35*Math.max(0,Math.sin((o.t||0)*3+i*2))});return old};
// from behind him: the house shouts
const house=(t,u,k=1)=>{const s=.02*k*Math.sin(t*46);cm(BX+1.75+s,2.15+s,7.9-.4*u,-6.6+s,2.15,-6,44)};
const youB=(r,f,free)=>{const h=.10+.44-.49*you.k+.07;put(you,BX-.95,h,3.96,Math.PI+r,f);sit(you,{z:.36,dy:-(h-.10)/you.k});if(!free)A.lap(you);return you};
// ---- episode 09
const {gp,gpj,plum,barry}=C;const G_=(x,z,r,o,y=0)=>put(gp,x,y,z,r,o),J_=(x,z,r,o,y=0)=>put(gpj,x,y,z,r,o),pl=(x,z,r,o,y=0)=>put(plum,x,y,z,r,o),ba=(x,z,r,o,y=0)=>put(barry,x,y,z,r,o);
const headOf=(o,p,y=0,s=1)=>{p.g.updateMatrixWorld(true);o.visible=true;o.position.copy(p.hs.localToWorld(V(0,y,0)));o.quaternion.copy(p.hs.getWorldQuaternion(new THREE.Quaternion()));o.scale.setScalar(p.k*(p.head.scale.x||1)*s);return o};
const maskOn=(p=gp)=>headOf(P.mask,p,0,1.0);
const chairAt=(p,x,z,r,o,y=.02)=>{put(p,x,y,z,r,o);sit(p,{z:.36,dy:-.03});return p}; // on a dining chair or a bank seat whose middle is x,z
const plantOn=(p,x,z,r,o)=>{put(p,x,.10,z,r,o);prop(P.costume,x,0,z,0,0,0,1.12);headOf(P.leafhat,p,.24,1.15);for(const i of[0,1]){const s=i?-1:1;p.arm(i,s*.44,1.02,.10,0,0,0,.2)}return p};
const jarAt=(i,x,y,z,s=1.3,r=0)=>prop(P['j'+i],x,y,z,0,r,0,s);
const OUTB=(q,n)=>{ST.bank.tint(q);ST.bank.num(n)};
const noS=()=>{ST.bank.seats.forEach(c=>c.visible=false)},O9={ap:.006};
const arm9=(p,f={},o={})=>{const r=-.35;put(p,2.05+Math.sin(r)*.12,.17,-1.55+Math.cos(r)*.12,r,f);sit(p,{z:.40,dy:.0,sp:.10});if(!o.free)A.lap(p);return p}; // Grandpa's armchair at home
const shh=(p,i=1)=>{const s=i?-1:1;p.arm(i,s*.02,1.10,.43,-.2,0,0,.95,.9,V(s,-.8,.1))};
const torchOn=(p,i,t)=>{p.arm(i,(i?-1:1)*.10,.98,.44,0,0,0,.95)};
const step3=(t,a,b)=>clamp((t-a)/(b-a),0,1);
const LOST={open:1.0,lid:.10,ba:-.9,bh:.25,mouth:'tiny'},WARM={lid:.24,ba:-.25,mouth:'smile'};
const deck=(z=1.0)=>{};
const facade=()=>{prop(P.facade,.2,0,-5.0);ST.street.trees[0].visible=ST.street.trees[1].visible=false;ST.street.bench.visible=true};
M.ev=[[T('c8',.50),0,0],[T('c8',.72),4,4]];M.hide=[[T('c8')+20,1e9]];
shot(0,'he takes a number','bank',(t,u,d)=>{noS();ST.bank.clock(2,0);G_(lerp(.6,-.55,ss(0,.5,u)),lerp(1.4,.05,ss(0,.5,u)),lerp(-2.3,-2.6,u),{});step(gp,t,u<.5?6:0,.11);maskOn();if(u>.55){gp.arm(0,.05,1.0,.42,0,-1,0,.8);inHand(P.tick,gp,0,.10,-.2,Math.PI+2.4,0,1.1)}cm(-2.7+.2*u,1.6,2.6,-.4,1.25,-.6,44)},{k:'lamp',ap:.004});
shot(T('c1',.70),'number eight','bank',(t,u,d)=>{ST.bank.clock(2,0);chairAt(gp,1.07,.75,.0,{});maskOn();A.lap(gp);inHand(P.tick,gp,0,.10,-.35,0,0,1.0);cm(1.4,1.25,3.5-.2*u,1.0,1.15,.6,38)},{k:'lamp',ap:.006});
shot(T('c2')-.12,'three hours','bank',(t,u,d)=>{const h=2+3*ss(0,.85,u);ST.bank.clock(Math.floor(h),(h%1)*60);chairAt(gp,1.07,.75,.0,{});gp.head.rotation.z=.16*Math.sin(d*1.4);maskOn();A.lap(gp);cm(1.7,1.9,3.9,1.7,1.9,-1,46)},{k:'lamp',ap:.002});
shot(T('c2',.70),'lets himself in','bank',(t,u,d)=>{noS();ST.bank.vd(ss(.1,.9,u));G_(-2.35,-2.3,-2.7,{});maskOn();gp.arm(1,-.18,1.10,.40,0,0,0,.8);cm(-.6,1.6,1.2,-2.7,1.45,-2.8,42)},{k:'lamp',ap:.004});
shot(T('c3')-.12,'a plant','bank',(t,u,d)=>{noS();OUTB(0xffe0c8,'12');ST.bank.dg.material.color.set(0xbfe8ff);plantOn(gp,3.2,.2,.1,{open:1.0,lid:.05,lx:.5*Math.sin(t*1.7),...SM});cm(2.9,1.35,3.6-.3*u,3.2,1.02,0,40)},{ap:.006});
shot(T('c3',.62),'watered','bank',(t,u,d)=>{noS();OUTB(0xffe0c8,'12');ST.bank.dg.material.color.set(0xbfe8ff);plantOn(gp,3.2,.2,.0,{open:.04,ba:.4,mouth:'wavy'});const c=C.cashier;put(c,1.95,0,.15,1.35,{lid:.25,...SM});c.arm(0,.12,1.38,.36,0,0,0,.8);const q=P.can;q.visible=true;q.position.copy(handPos(c,0));q.position.y-=.10;q.rotation.set(0,0,-.55);q.scale.setScalar(1.2);for(let i=0;i<6;i++){const f=(t*1.7+i/6)%1,m=P.wat.children[i];P.wat.visible=true;P.wat.position.set(0,0,0);m.visible=true;m.position.set(q.position.x+.46+.16*f,q.position.y+.12-.45*f*f-.08*f,q.position.z)}cm(2.6,1.45,3.7-.2*u,2.65,1.20,0,40)},{ap:.006});
shot(T('c4')-.12,'the air vent','bank',(t,u,d)=>{noS();OUTB(0xd8e0ff,'3');ST.bank.grille.visible=u<.25;ST.bank.grille.position.y=-2*Math.max(0,u-.15);G_(4.6,-3.55,.0,{});const f=ss(.25,.7,u);gp.g.position.set(X.bank+4.6,2.05,-4.15+f*.75);maskOn();gp.arm(0,.30,1.02,.40,0,0,0,.2);gp.arm(1,-.30,1.02,.40,0,0,0,.2);gp.g.rotation.z=.05*Math.sin(t*14)*(u>.7?1:0);cm(3.7,2.2,1.0-.2*u,4.5,2.95,-3.4,42)},{k:'lamp',ap:.005});
shot(T('c4',.56),'the bathroom','bank',(t,u,d)=>{noS();OUTB(0xffd8e4,'5');ST.bank.vd(1);J_(-2.35,-1.7,.3,{open:lerp(.6,1.2,ss(.3,.5,u)),lid:.0,bh:.7,mouth:u>.4?'open':'tiny',mo:.35,mw:.4});gpj.arm(1,-.30,.78,.24,0,0,0,.8);cm(-1.4,1.35,1.6-.2*u,-2.4,1.35,-2.0,42)},{k:'lamp',ap:.005});
shot(T('c9')-.12,'he dances','bank',(t,u,d)=>{noS();OUTB(Math.sin(t*9)>0?0xff9a9a:0xffe0e0,'9');ST.bank.vd(1);const b=t*6.4;G_(.2+.25*Math.sin(b*.5),.4,.35*Math.sin(b*.5),{});gp.g.position.y=.06*Math.abs(Math.sin(b));maskOn();gp.arm(0,.36,1.05+.28*Math.sin(b),.18,0,0,0,.3);gp.arm(1,-.36,1.05-.28*Math.sin(b),.18,0,0,0,.3);gp.walk(b,.10,.10);cm(.1,1.3,3.7-.3*u,.1,1.15,0,42,.05*Math.sin(b*.5))},{k:'lamp',ap:.004});
shot(T('c5')-.12,'he fell asleep','vault',(t,u,d)=>{ST.vault.box14(0);put(gp,.35,-.33,-.4,.25,{open:.02,mouth:'open',mo:.2+.2*Math.sin(t*2)});for(const i of[0,1])gp.foot(i,(i?-1:1)*.13,.36,.42);A.lap(gp);gp.head.rotation.z=.32+.03*Math.sin(t*2);ba(lerp(2.4,1.35,ss(0,.5,u)),.1,-1.3,{lid:.2,ba:-.5,lx:.2,ly:.3,mouth:'smile'});step(barry,t,u<.5?5:0,.12);if(u>.5){prop(P.quilt,.38,lerp(.75,.20,ss(.5,.75,u)),-.14,.25,.25,0,1)}cm(.6,1.45,3.2-.3*u,.65,.85,-.4,42)},{k:'lamp',ap:.005});
shot(T('b1')-.20,'so comfortable','vault',(t,u,d)=>{ba(.3,.2,.0,{lid:.28,ba:-.8,mouth:'smile'});barry.arm(0,.10,.92,.36,0,-1,0,.6);barry.arm(1,-.10,.92,.36,0,1,0,.6);on(barry,{w:0,d:2.2,push:.2,y:-.06},u)},{k:'lamp',ap:.012});
shot(T('c10')-.12,'lasers','bank',(t,u,d)=>{noS();OUTB(0xc8e8ff,'2');const l=P.lasers;prop(l,0,0,0);l.children.forEach((m,i)=>m.material.opacity=.75+.25*Math.sin(t*6+i));G_(5.0,1.4,-1.7,{});maskOn();A.hip(gp,0);A.hip(gp,1);cm(5.9,2.1,4.2-.2*u,1.6,1.0,-.8,48)},{k:'torch',ap:.003});
shot(T('c10',.62),'the switch','bank',(t,u,d)=>{noS();OUTB(0xc8e8ff,'2');P.lasers.visible=u<.45;P.lasers.position.set(X.bank,0,0);P.lasers.children.forEach(m=>m.material.opacity=.9);prop(P.sw,5.95,1.35,1.75,0,-Math.PI/2,0,1.6);P.sw.set(u>.45);G_(4.9,1.75,1.45,{});maskOn();reach(gp,1,5.82,1.35,1.75,{c:.7});cm(3.7,1.55,-.5,5.45,1.25,1.6,42)},{k:'lamp',ap:.004});
shot(T('c6')-.12,'wipes his feet','bank',(t,u,d)=>{noS();OUTB(0xe8ffd8,'6');G_(5.5,.6,-.35,{});const s=.10*Math.sin(t*11);gp.foot(0,.10,.0,.02+s);gp.foot(1,-.10,.0,.02-s);cm(4.9,.55,2.1,5.5,.22,.6,38)},{k:'lamp',ap:.008});
shot(T('c6',.48),'sorry about the door','bank',(t,u,d)=>{noS();OUTB(0xe8ffd8,'6');prop(P.sorry,-2.95,1.28,-2.96,0,.05,.05,1.5*back(.0,.25,u)+.001);cm(-2.7,1.55,-1.1-.2*u,-2.95,1.45,-3.0,40)},{k:'lamp',ap:.010});
shot(T('c7')-.12,'the red button','bank',(t,u,d)=>{noS();OUTB(0xf0d8ff,'11');prop(P.red,.6,0,.3);G_(-.35,.1,.9,{});maskOn();gp.head.rotation.x=.18;A.hang(gp,0);A.hang(gp,1);cm(.9,1.55,3.0-.3*u,.25,1.05,.1,42)},{k:'lamp',ap:.005});
shot(T('c7',.62),'do not press','bank',(t,u,d)=>{noS();OUTB(0xf0d8ff,'11');prop(P.red,.6,0,.3);cm(.9,1.35,1.75-.2*u,.6,.80,.4,40)},{k:'lamp',ap:.010});
shot(T('g1')-.25,'go on','bank',(t,u,d)=>{noS();OUTB(0xf0d8ff,'11');G_(.0,.2,.1,{lid:.2,lx:0,...SM});headOf(P.mask,gp,.80,.9);gp.arm(0,.30,1.36,.12,0,0,0,.6);gp.arm(1,-.22,.92,.44,0,1.1,0,.95,.9);on(gp,{w:.05,d:2.2,push:.15,y:.06},u)},{k:'lamp',ap:.010});
shot(T('g1',1)+.20,'you press it','bank',(t,u,d)=>{noS();OUTB(0xf0d8ff,'11');const q=P.sub;P.red.visible=true;P.red.position.set(X.bank+.6,0,.3);P.red.rotation.set(0,0,0);P.red.b.position.y=u>.5?.965:1.02;q.visible=true;q.position.set(X.bank+.6,1.34+.02*Math.sin(t*4),.45);q.rotation.set(-.12,0,0);q.scale.setScalar(.42);q.set(u>.5);cm(.6,1.62,1.9,.6,1.12,.35,36)},{k:'lamp',ap:.010});
shot(T('c8')-.12,'the money was there','vault',(t,u,d)=>{G_(1.75,-.5,.75,{});maskOn();gp.arm(0,.16,.86,.36,0,-1,0,.6);cm(1.5,1.5,2.9-.3*u,2.3,1.0,-.9,42)},{k:'lamp',ap:.005});
shot(T('c8',.68),'four dollars more','vault',(t,u,d)=>{for(let i=0;i<4;i++){const m=P.notes.children[i];P.notes.visible=true;P.notes.position.set(0,0,0);m.visible=true;const f=back(.05+i*.12,.25+i*.12,u);m.position.set(X.vault+2.62+i*.18,lerp(1.5,.90,f),-1.0+.03*i);m.rotation.set(-1.4,.0,-.2+i*.12);m.scale.setScalar(.75)}for(let i=4;i<P.notes.children.length;i++)P.notes.children[i].visible=false;cm(2.2,1.45,.55,2.92,.78,-1.05,36)},{ap:.008});
return done()};
