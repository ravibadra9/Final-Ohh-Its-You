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
const NG={k:'night',ap:.006},stp=()=>{facade()};
const four=(t)=>{stp();prop(P.shelf9,.2,.62,-2.5,0,0,0,.42);prop(P.bcake,.2,.66,-2.5,0,0,0,.95)};
shot(0,'you fill it','street',(t,u)=>{four(t);J_(-.55,-3.2,.25,{lid:.2,...SM});hero(.75,-3.2,-.15,{open:1.1,...SM});ba(-1.65,-3.2,.4,{lid:.2,...SM});pl(1.75,-3.1,-.4,{lid:.2,...{mouth:'smile'}});cm(.1,1.5,1.0-.4*u,.1,1.15,-3.0,44)},NG);
shot(T('m1',.48),'barry sings','street',(t,u)=>{stp();ba(-.6,-3.2,.1,{open:.03,ba:-.9,bh:.7,mouth:'open',mo:.4+.5*Math.abs(Math.sin(t*4.4)),mw:1,ms:1.35});barry.arm(0,.46,1.05+.08*Math.sin(t*4.4),.22,-1,0,0,.1);barry.arm(1,-.46,1.05-.08*Math.sin(t*4.4),.22,-1,0,0,.1);barry.head.rotation.z=.10*Math.sin(t*2.2);on(barry,{w:.05,d:2.5,push:.2,y:-.08},u)},{k:'night',ap:.008});
shot(T('m1',.84),'hes terrible','street',(t,u)=>{stp();J_(-.2,-3.2,.2,{open:.04,ba:.5,...SM});hero(.65,-3.2,-.1,{open:.05,ba:.4,mouth:'wavy'});pl(1.55,-3.2,-.3,{open:.05,ba:.4,mouth:'wavy'});cm(.65,1.45,-.7-.2*u,.65,1.25,-3.2,42)},NG);
shot(T('m2')-.12,'the handcuffs','street',(t,u)=>{stp();const k=ss(.15,.45,u);pl(.35,-3.1,-.05,{lid:.32,ly:.45,ba:-.4,mouth:'smile'});plum.arm(0,.10,lerp(1.02,.96,k),.44,0,-1,0,.8);prop(P.shelf9,.35,.60,-2.55,0,0,0,.35);jarAt(10,.45,.63,-2.6,1.7);P.j10.lid.visible=false;const q=P.cuffs;q.visible=true;const h=handPos(plum,0);q.position.set(lerp(h.x,X.street+.45,k),lerp(h.y,.80,k*k),lerp(h.z,-2.6,k));q.rotation.set(0,.4+2*k,.4);q.scale.setScalar(1.0);cm(.3,1.5,-.7-.25*u,.38,1.08,-2.9,40)},NG);
shot(T('m2',.56),'finished looking','street',(t,u)=>{stp();pl(.35,-3.1,.1,{lid:.2,ba:-.8,mouth:'smile',bh:.2});on(plum,{w:.15,d:1.9,push:.25,y:-.04},u)},{k:'night',ap:.012});
shot(T('m3')-.12,'he writes the label','street',(t,u)=>{stp();P.j10.lid.visible=true;put(gpj,-.15,.28,-3.55,.15,{lid:.35,ly:.5,ba:-.2,mouth:'flat'});sit(gpj,{z:.40,dy:.05});gpj.arm(1,-.12,.66,.40,0,1.1,0,.6);gpj.arm(0,.06+.03*Math.sin(t*9),.84,.44,0,-.9,0,.95);const q=P.j10;q.visible=true;q.position.copy(handPos(gpj,1));q.position.x+=.10;q.position.y-=.05;q.rotation.set(-.2,.1,0);q.scale.setScalar(1.15);const n=P.pen;n.visible=true;n.position.copy(handPos(gpj,0));n.position.y+=.01;n.rotation.set(.6,0,-.5);n.scale.setScalar(1);cm(.30,1.45,-1.1-.2*u,-.08,1.12,-3.4,42)},NG);
shot(T('m3',.55),'a long time','street',(t,u)=>{stp();hero(.65,-3.25,-.5,{lid:.25,lx:-.4,ba:-.8,mouth:'smile'});on(you,{w:-.35,d:2.0,push:.2,y:-.04},u)},{k:'night',ap:.012});
shot(T('g1')-.50,'came to find me','street',(t,u)=>{stp();J_(-.2,-3.2,.35,{...WARM,lx:.35,ly:.05});hero(.62,-3.2,-.5,{open:1.0,lid:.15,lx:-.35,ba:-.9,mouth:'smile'});tears(you,t,.9);tears(gpj,t+.4,.7);cm(.2,1.45,-.8-.35*u,.2,1.18,-3.2,40)},NG);
shot(T('g1',1)+.35,'the hug','street',(t,u)=>{stp();J_(-.02,-3.2,.55,{open:.03,ba:-.5,mouth:'smile'});hero(.56,-3.0,-1.0,{open:.03,ba:-.4,mouth:'smile'});reach(gpj,0,.62,.92,-2.75,{c:.2});reach(gpj,1,.40,.84,-2.70,{c:.2});reach(you,1,-.02,.98,-2.90,{c:.2});gpj.head.rotation.z=-.10;you.head.rotation.z=.14;for(let i=0;i<10;i++)jarAt(i,-1.55+i*.385,.37,-3.98,1.15);cm(.25,1.55,lerp(-.3,.6,u),.25,1.15,-3.1,42)},NG);
shot(T('m4')-.20,'some mornings','home',(t,u)=>{ST.home.table.visible=false;arm9(gp,{...LOST,lx:lerp(-.5,.4,u)});cm(.4,1.5,2.2-.4*u,1.7,1.1,-1.4,42)},O9);
shot(T('m4',.38),'he doesnt know you','home',(t,u)=>{ST.home.table.visible=false;arm9(gp,{...LOST,lx:-.4});put(you,.95,0,-.75,.75,{lid:.15,lx:.3,ba:-.6,mouth:'smile'});cm(.5,1.5,1.5-.2*u,1.45,1.15,-1.3,42)},O9);
const tell=(gf,yf)=>{ST.home.table.visible=false;arm9(gp,gf);put(you,1.02,-.16,-.62,.85,yf);sit(you,{z:.40,dy:.18});you.arm(0,.12,.62,.38,0,-1.1,0,.6);you.arm(1,-.12,.62,.38,0,1.1,0,.6);const q=P.j2;q.visible=true;q.position.copy(handPos(you,0)).lerp(handPos(you,1),.5);q.position.y-=.05;q.rotation.set(0,.6,0);q.scale.setScalar(1.05)};
shot(T('m4',.68),'you open a jar','home',(t,u)=>{tell({lid:.15,lx:-.4,ly:.2,ba:-.4,mouth:'tiny'},{lid:.1,lx:.4,...SM});cm(.55,1.35,1.4-.2*u,1.5,1.02,-1.1,42)},O9);
shot(T('g2')-.30,'did you land on me','home',(t,u)=>{tell({open:1.15,lid:.05,lx:-.4,bh:.6,mouth:'tiny'},{});on(gp,{w:-.45,d:2.0,push:.15,y:-.05},u)},{ap:.012});
shot(T('y1')-.20,'on your back','home',(t,u)=>{tell({},{open:.03,bh:.5,mouth:'open',mo:.3});on(you,{w:.45,d:1.9,push:.15,y:-.04},u)},{ap:.012});
shot(T('g3')-.30,'good','home',(t,u)=>{tell({open:u>.5?.03:1,lid:.25,lx:-.3,bh:.4,mouth:'smile'},{});on(gp,{w:-.4,d:1.8,push:.2,y:-.05},u)},{ap:.012});
shot(T('m6')-.20,'he knows everything','home',(t,u)=>{ST.home.table.visible=false;ST.home.cab.visible=true;for(let i=0;i<5;i++)jarAt(i,-.05+i*.30,.92,-2.70,.9);arm9(gp,{open:1.2,lid:.0,lx:-.4,bh:.7,mouth:'open',mo:.2+.4*Math.abs(Math.sin(t*7))},{free:1});gp.arm(0,.34,.95+.18*Math.sin(t*5),.28,-.8,0,0,.1);gp.arm(1,-.38,1.0-.18*Math.sin(t*5),.28,-.8,0,0,.1);put(you,.72,-.16,-.35,1.0,{open:1.1,lid:.05,lx:.4,bh:.4,mouth:'smile'});sit(you,{z:.40,dy:.18});A.lap(you);cm(.1,1.45,2.5-.3*u,1.05,1.05,-1.2,44)},O9);
shot(T('m6',.70),'the one youd forgotten','home',(t,u)=>{ST.home.table.visible=false;put(you,.72,-.16,-.35,.9,{open:lerp(1.1,1.25,ss(.1,.4,u)),lid:.0,lx:.3,bh:.7,ba:-.4,mouth:u>.4?'open':'tiny',mo:.35});sit(you,{z:.40,dy:.18});A.lap(you);on(you,{w:.55,d:1.9,push:.25,y:-.04},u)},{ap:.012});
shot(T('m5')-.20,'box fourteen for ever','vault',(t,u)=>{const p=ST.vault.pos(14);ST.vault.box14(ss(.1,.4,u));jarAt(10,p[0],p[1]-.19,-2.06,.95);G_(p[0]-.45,-1.1,2.75,{lid:.2,...SM});hero(p[0]+.55,-1.0,-2.75,{...SM});ba(-2.1,-1.35,.7,{lid:.2,...SM});cm(-.2,1.65,2.7-.3*u,-.45,1.45,-1.8,44)},{k:'lamp',ap:.005});
shot(T('m5',.55),'the front door','bank',(t,u)=>{noS();ST.bank.dg.material.color.set(0xbfe8ff);G_(lerp(5.7,3.9,u),lerp(.6,.9,u),-1.3,{lid:.2,...SM});step(gp,t,6,.12);A.wave(gp,0,t);pl(2.4,.4,.7,{lid:.2,...{mouth:'smile'}});A.wave(plum,1,t+1);cm(2.6,1.5,4.0,3.7,1.1,.5,44)},{ap:.005});
const endS=()=>{noS();ST.bank.dg.material.color.set(0xbfe8ff);ST.bank.num('14')};
shot(T('b1')-.50,'good evening sir','bank',(t,u)=>{endS();plantOn(gp,2.6,.2,-.15,{open:1,lid:.05,lx:-.4,mouth:'flat'});ba(lerp(.4,1.25,ss(0,.4,u)),.35,.75,{lid:.25,lx:.4,...SM});if(u<.4)step(barry,t,5,.12);cm(1.8,1.45,3.8-.2*u,1.95,1.15,.2,42)},{k:'lamp',ap:.005});
shot(T('g4')-.45,'im a plant','bank',(t,u)=>{endS();plantOn(gp,2.6,.2,-.05,{open:1.0,lid:.12,lx:-.3,mouth:'flat'});gp.arm(1,-.02,1.10,.43,-.2,0,0,.95,.9,V(-1,-.8,.1));on(gp,{w:0,d:2.5,push:.35,y:-.06},u)},{k:'lamp',ap:.010});
shot(T('g4',1)+.40,'the end','bank',(t,u,d)=>{endS();plantOn(gp,2.6,.2,-.05,{open:1.0,lid:.10,lx:-.3+.6*(Math.sin(t*1.1)>0?1:0),mouth:'smile'});gp.head.rotation.z=.05*Math.sin(t*1.6);const k=back(.10,.18,u);put(you,1.05,lerp(-1.4,.10,k),.45,.1,{open:1.1,lid:.05,lx:.3,...SM});prop(P.pot2,1.05,0,.45,0,0,0,1.12);headOf(P.hat2,you,.24,1.05);for(const i of[0,1])you.arm(i,(i?-1:1)*.42,1.02,.10,0,0,0,.2);ba(lerp(4.4,4.0,u),-.15,-.6,{open:1.1,lid:.1,lx:-.4,bh:.4,mouth:'smile'});const q=P.sub;prop(q,1.9,lerp(4.2,2.50,back(.16,.28,u)),.2,0,0,0,.85);q.set(u>.62);cm(2.1,1.45,lerp(3.8,5.0,ss(0,1,u)),2.1,1.35,.2,42)},{k:'lamp',S:9,ap:.002});
return done()};
