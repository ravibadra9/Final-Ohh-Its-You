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
const mapW=()=>prop(P.map10,1.42,2.02,-2.88,0,0,0,.84);
const tea=(o={})=>{ST.home.table.visible=false;mapW();arm9(plum,{lid:.2,...o});};
const tr=(x=1.05,z=-.9)=>{prop(P.tray,x,.74,z,0,.3,0,1.0);ST.home.table.visible=true;at9(ST.home.table,x,0,z)};const at9=(o,x,y,z)=>o.position.set(x,y,z);
shot(0,'the doorbell','home',(t,u)=>{arm9(gp,{lid:.2,lx:-.5,...SM});hero(-.6,-.6,-1.9,{open:1.2,bh:.7,mouth:'tiny'});mapW();cm(-1.0,1.6,3.0-.2*u,-.8,1.2,-1.6,46)},O9);
shot(T('p1')-.40,'detective plum','home',(t,u)=>{ST.home.door.rotation.y=-1.5*ss(0,.12,u);pl(-2.9,-2.75,.25,{lid:.1,ba:.4,mouth:'flat'});A.hip(plum,1);plum.arm(0,.26,.96,.36,0,-.6,0,.7);const q=P.cuffs;q.visible=true;q.position.copy(handPos(plum,0));q.position.y-=.05;q.rotation.set(0,.3,.3);q.scale.setScalar(1.4);cm(-2.2,1.45,-.35-.2*u,-2.78,1.32,-2.7,42)},O9);
shot(T('d2')-.10,'come in','home',(t,u)=>{pl(-1.3,-.9,.95,{lid:.2,lx:.4,mouth:'flat'});G_(.0,-.55,-.9,{...SM,lid:.2});gp.arm(0,.40,.78,.20,-1.2,0,0,.1);gp.arm(1,-.40,.78,.20,-1.2,0,0,.1);hero(1.3,-1.1,-.8,{open:1.2,white:1,bh:.8,mouth:'tiny'});mapW();cm(-.2,1.5,2.6-.2*u,-.1,1.2,-1,46)},O9);
shot(T('d2',.24),'tea and cake','home',(t,u)=>{tr();mapW();arm9(plum,{lid:.25,...SM});G_(.25,-.55,.9,{...SM});gp.arm(0,.12,.80,.40,-1.2,0,0,.3);gp.arm(1,-.12,.80,.40,-1.2,0,0,.3);cm(.9,1.35,2.0-.2*u,1.2,1.05,-1.2,44)},O9);
shot(T('d2',.62),'the map','home',(t,u)=>{tea({...SM});cm(lerp(1.4,1.9,u),lerp(1.4,1.85,u),lerp(1.6,.1,ss(.2,.9,u)),lerp(1.95,1.5,u),lerp(1.2,1.95,u),-2.4,42)},O9);
shot(T('d2',.90),'oh no','home',(t,u)=>{mapW();hero(-.2,-.2,.9,{open:1.3,white:1,bh:1,mouth:'open',mo:.5});on(you,{w:.6,d:1.7,push:.15,y:-.04},u)},{ap:.012});
shot(T('p2')-.20,'nice slipper','home',(t,u)=>{tea({lid:.35,ba:.4,lx:-.5,ly:.4,mouth:'flat'});plum.arm(0,.10,.86,.36,0,-1,0,.7);on(plum,{w:-.35,d:2.1,push:.2,y:-.02},u)},{ap:.010});
shot(T('y1')-.12,'the dog ate it','home',(t,u)=>{mapW();hero(-.2,-.2,.9,{open:1.25,white:1,bh:1,mouth:'open',mo:.4});you.arm(0,.34,1.0,.24,0,0,0,.1);you.arm(1,-.34,1.0,.24,0,0,0,.1);on(you,{w:.7,d:2.0,push:.1,y:-.08},u)},{ap:.010});
shot(T('p3')-.25,'a dog','home',(t,u)=>{tea({open:1.1,lid:.12,lx:-.5,br:.7,mouth:'flat'});on(plum,{w:-.4,d:1.9,push:.2,y:-.02},u)},{ap:.010});
shot(T('d3')-.12,'no dog','home',(t,u)=>{tr(1.25);mapW();arm9(plum,{lid:.2,lx:-.5});G_(.35,-1.3,.3,{lid:.3,lx:-.3,...SM});hero(-1.1,-.35,.7,{open:1.2,lx:.4*Math.sin(t*5),bh:.5,mouth:'wavy'});cm(.2,1.45,3.0-.2*u,.3,1.1,-1,46)},O9);
shot(T('y2')-.45,'woof','home',(t,u)=>{mapW();hero(-.2,-.2,.9,{open:1.1,lid:.0,ba:-.7,bh:.5,mouth:'tiny'});for(const i of[0,1])you.arm(i,(i?-1:1)*.15,1.02+.02*Math.sin(t*12),.36,1.2,0,0,.9);you.head.rotation.z=.12;on(you,{w:.7,d:2.0,push:.15,y:-.10},u)},{ap:.012});
shot(T('d4')-.20,'writes it down','home',(t,u)=>{tea({lid:.35,ly:.5,ba:.2,mouth:'flat'});plum.arm(1,-.10,.80,.38,-.6,.8,0,.7);plum.arm(0,.02+.03*Math.sin(t*16),.90,.42,0,-.8,0,.95);const q=P.book;q.visible=true;q.position.copy(handPos(plum,1));q.position.y+=.06;q.position.x+=.10;q.rotation.set(-.9,-.35,0);q.scale.setScalar(1.1);cm(1.15,1.45,.9-.15*u,1.95,1.08,-1.4,42)},O9);
shot(T('d4',.45),'fourteenth of june','home',(t,u)=>{tea({lid:.15,lx:-.5,ba:.5,mouth:'flat'});A.lap(plum);on(plum,{w:-.35,d:1.7,push:.25,y:-.02},u)},{ap:.012});
shot(T('g1')-.40,'in a bank','home',(t,u)=>{mapW();G_(.0,-.4,.7,{lid:.15,...SM,bh:.5});A.hip(gp,0);A.hip(gp,1);on(gp,{w:.45,d:2.0,push:.15,y:-.06},u)},{ap:.010});
shot(T('d5')-.35,'nobody breathes','home',(t,u)=>{tr(1.25);mapW();arm9(plum,{open:1.1,lid:.1,lx:-.4,mouth:'flat'});G_(.35,-1.2,.5,{lid:.15,...SM});hero(-.9,-.5,.5,{open:1.3,white:1,bh:1,mouth:'wavy'});cm(.3,1.45,2.9-.5*u,.45,1.15,-1,44)},{ap:.004,still:1});
shot(T('g2')-.30,'it was lovely','home',(t,u)=>{mapW();G_(.0,-.4,.7,{open:.03,lid:0,...SM,bh:.5});A.lap(gp);on(gp,{w:.45,d:1.9,push:.2,y:-.06},u)},{ap:.012});
shot(T('p4')-.45,'youre funny','home',(t,u,d)=>{const L_=ss(.2,.35,u);tea(L_<.5?{open:1.1,lid:.1,lx:-.4,mouth:'flat'}:{open:.03,mouth:'open',mo:.5,mw:.8,bh:.5});A.lap(plum);if(L_>.5)plum.head.rotation.x=-.12+.05*Math.sin(t*16);on(plum,{w:-.3,d:2.0,push:.1,y:-.02},u)},{ap:.010});
shot(T('d6')-.12,'cake to go','home',(t,u)=>{ST.home.door.rotation.y=-1.4;mapW();pl(lerp(-1.4,-2.35,ss(0,.8,u)),lerp(-.9,-1.9,ss(0,.8,u)),-2.5,{});step(plum,t,u<.8?6:0,.11);G_(-.6,-.7,-1.1,{lid:.2,...SM});A.wave(gp,0,t);cm(-.7,1.5,2.4,-1.5,1.2,-1.6,44)},O9);
shot(T('d6',.44),'every year','home',(t,u)=>{ST.home.door.rotation.y=-1.4;pl(-2.75,-2.35,.55,{open:1.05,lid:.12,ba:.3,lx:.3,mouth:'flat'});inHand(P.toast,plum,0,-9);A.hang(plum,0);A.hip(plum,1);on(plum,{w:.55,d:1.9,push:.4,y:-.02},u)},{k:'lamp',ap:.012});
shot(T('d7')-.12,'you know','home',(t,u)=>{hero(-.3,-.4,-.2,{open:1.1,lid:.1,lx:0,ba:-.4,bh:.4,mouth:'tiny'});on(you,{w:-.15,d:2.0,push:.4,y:-.04},u)},{k:'lamp',ap:.012});
shot(T('d7',.55),'your birthday','kitchen',(t,u)=>{kitF();cm(2.18,1.78,-1.35-.3*u,2.28,1.72,-2.85,34)},{k:'lamp',ap:.010});
return done()};
