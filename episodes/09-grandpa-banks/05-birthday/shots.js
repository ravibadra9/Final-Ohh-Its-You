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
const oldB=()=>{ST.bank.tint(0xffeccc);ST.bank.num('8')};
shot(0,'the empty chair','home',(t,u)=>{ST.home.table.visible=false;prop(P.bcake,.55,.92,-2.70,0,0,0,.8);cm(lerp(.4,1.2,u),1.35,lerp(2.0,1.0,u),2.0,.85,-1.5,42)},{k:'lamp',ap:.005});
shot(T('f1',.55),'ten past eight','home',(t,u)=>{hero(-.2,.0,2.3,{open:1.15});ST.home.table.visible=false;cm(-.75,1.55,1.9-.2*u,1.3,1.05,-1.6,46)},{k:'lamp',ap:.004});
shot(T('f2')-.12,'the door is open','home',(t,u)=>{ST.home.door.rotation.y=-1.35-.08*Math.sin(t*1.5);hero(-1.5,-1.0,-2.5,{open:1.25,white:1,bh:.9,mouth:'tiny'});cm(-.9+.1*u,1.5,1.6,-2.3,1.2,-2.4,42)},{k:'lamp',ap:.004});
shot(T('f2',.52),'the bag is gone','shed',(t,u)=>{hero(.2,-.3,.1,{open:1.25,white:1,bh:.9,ba:-.4,mouth:'open',mo:.35});on(you,{w:.1,d:2.1,push:.3,y:-.04},u)},{k:'lamp',ap:.010});
shot(T('f3')-.12,'you run','street',(t,u)=>{const x=lerp(-5,3,u);hero(x,-1.4,Math.PI/2,{open:1.2,bh:.5,mouth:'open',mo:.4});run(you,t);cm(x+.9,1.35,2.6,x+.25,1.05,-1.4,42)},{k:'night',ap:.004});
shot(T('f3',.52),'the oldest bank','street',(t,u)=>{facade();hero(lerp(1.8,.4,u),lerp(2.4,-1.8,u),Math.PI-.15,{});run(you,t);cm(2.6,1.5,6.2,.3,2.6,-4.5,48)},{k:'night',S:12,ap:.002});
shot(T('f4')-.12,'there he is','bank',(t,u)=>{oldB();chairAt(gpj,1.07,.75,.0,{lid:.25,lx:.2,mouth:'smile'});A.lap(gpj);inHand(P.tick,gpj,0,.10,-.35,0,0,1.0);cm(lerp(4.0,2.4,ss(0,1,u)),1.7,lerp(5.0,3.9,ss(0,1,u)),1.0,1.05,.3,44)},{k:'lamp',ap:.003});
shot(T('f4',.66),'he took a number','bank',(t,u)=>{oldB();chairAt(gpj,1.07,.75,.0,{lid:.25,...SM});gpj.arm(0,.12,.74,.42,0,-1,0,.8);inHand(P.tick,gpj,0,.12,-.1,0,0,1.25);A.hang(gpj,1);on(gpj,{w:.1,d:2.2,push:.2,y:-.20},u)},{k:'lamp',ap:.008});
shot(T('b1')-.35,'an appointment','bank',(t,u)=>{oldB();noS();ba(-.6,.6,.5,{open:1.05,lid:.15,ba:-.6,lx:.3,mouth:'flat'});A.shrug(barry,.6);on(barry,{w:.4,d:2.2,push:.15,y:-.06},u)},{k:'lamp',ap:.010});
shot(T('f5')-.12,'detective plum','bank',(t,u)=>{oldB();chairAt(gpj,1.07,.75,.2,{lid:.3,mouth:'smile'});A.lap(gpj);pl(2.25,.55,-.75,{lid:.2,ba:.2,lx:-.4,ly:.2,mouth:'flat'});plum.arm(0,.20,.70,.30,0,-1,0,.7);const q=P.cuffs;q.visible=true;q.position.copy(handPos(plum,0));q.position.y-=.05;q.rotation.set(0,-.6,.3);q.scale.setScalar(1.3);ba(-.35,-.3,.4,{lid:.2,ba:-.5});hero(3.6,1.2,-1.1,{open:1.15});cm(1.4,1.55,4.2-.4*u,1.5,1.15,.4,46)},{k:'lamp',ap:.004});
shot(T('p1')-.35,'what did you steal','bank',(t,u)=>{oldB();noS();pl(2.25,.55,-.55,{lid:.15,ba:-.2,lx:-.3,ly:.25,mouth:'flat'});on(plum,{w:-.4,d:2.0,push:.2,y:-.03},u)},{k:'lamp',ap:.012});
shot(T('g1')-.60,'i dont know','bank',(t,u)=>{oldB();chairAt(gpj,1.07,.75,.25,{...LOST,ba:-1.1,ly:lerp(.0,-.2,u)});A.lap(gpj);on(gpj,{w:.35,d:2.1,push:.55,y:-.05},u)},{k:'lamp',ap:.012});
shot(T('f6')-.20,'the handcuffs','bank',(t,u)=>{oldB();noS();pl(2.0,.4,-.2,{lid:.35,ly:.5,ba:-.6,mouth:'flat'});const k=ss(.55,.8,u);plum.arm(0,lerp(.14,.30,k),lerp(.94,.62,k),lerp(.40,.12,k),0,-1,0,.8);const q=P.cuffs;q.visible=k<.7;q.position.copy(handPos(plum,0));q.position.y-=.05;q.rotation.set(0,.0,.3);q.scale.setScalar(1.4);on(plum,{w:-.1,d:2.3,push:.2,y:-.18},u)},{k:'lamp',ap:.010});
shot(T('f7')-.12,'something in his pocket','bank',(t,u)=>{oldB();chairAt(gpj,1.07,.75,.2,{lid:.2,ba:-.5,ly:.3,mouth:'tiny'});gpj.arm(1,-.10,.92,.38,0,1,0,.8);const q=P.key14;q.visible=true;q.position.copy(handPos(gpj,1));q.position.y-=.02;q.rotation.set(0,.1*Math.sin(t*2),0);q.scale.setScalar(1.1);hero(2.0,.6,-.9,{open:1.2,lid:.05,ly:.3,bh:.6,mouth:'tiny'});cm(1.4,1.45,3.0-.3*u,1.4,1.10,.5,40)},{k:'lamp',ap:.006});
shot(T('f7',.62),'fourteen','bank',(t,u)=>{oldB();noS();prop(P.key14,1.0,1.40,1.4,0,.22*Math.sin(t*1.6),.06*Math.sin(t*2),2.4);cm(1.08,1.36,2.75-.35*u,1.08,1.30,1.4,36)},{k:'lamp',ap:.014});
return done()};
