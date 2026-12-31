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
const V9={k:'lamp',ap:.006},p14=()=>ST.vault.pos(14);
const inBox=(i=0,s=.95)=>{const p=p14();jarAt(i,p[0],p[1]-.19,-2.06,s)};
shot(0,'a wall of little boxes','vault',(t,u)=>{hero(.9,-.3,Math.PI,{});pl(-.95,-.1,Math.PI-.2,{});cm(.2,1.6,lerp(3.6,3.0,u),.0,1.7,-2,46)},{k:'lamp',ap:.003});
shot(T('h1',.42),'box fourteen','vault',(t,u)=>{const p=p14();cm(p[0]+.3-.2*u,p[1]+.05,.2-.6*u,p[0],p[1],-2.1,36)},{k:'lamp',ap:.006});
shot(T('h1',.76),'nothing was missing','vault',(t,u)=>{pl(-.2,.1,.1,{open:1.1,lid:.2,ba:-.4,lx:.2,bh:.5,mouth:'wavy'});A.shrug(plum,.8);on(plum,{w:.1,d:2.2,push:.15,y:-.05},u)},{k:'lamp',ap:.010});
shot(T('h2')-.12,'the key','vault',(t,u)=>{const p=p14(),k=ss(.45,.8,u);ST.vault.box14(ss(.86,1,u)*.4);prop(P.key14,p[0],p[1]-.09,lerp(-1.80,-1.97,ss(0,.35,u)),Math.PI/2,0,0,.6);P.key14.rotateY(k*1.5);cm(p[0]+.45,p[1]+.18,-.95,p[0],p[1]-.02,-2.05,34)},{k:'lamp',ap:.012});
shot(T('h2',1)+.10,'it opens','vault',(t,u)=>{const p=p14();ST.vault.box14(ss(0,.7,u));inBox();hero(p[0]+.10,-1.25,Math.PI,{});cm(p[0]-.85,p[1]+.05,-.35,p[0],p[1]-.02,-2.1,42)},{k:'lamp',ap:.008});
const holdJar=(p,i,o={})=>{p.arm(0,.13,o.y??.86,.42,0,-1.2,0,.6);p.arm(1,-.13,o.y??.86,.42,0,1.2,0,.6);const q=P['j'+i];q.visible=true;q.position.copy(handPos(p,0)).lerp(handPos(p,1),.5);q.position.y-=.12*(o.s||1.3)*.8;q.position.z+=.03;q.rotation.set(0,p.g.rotation.y,0);q.scale.setScalar(o.s||1.3);return q};
shot(T('y1')-.20,'a jam jar','vault',(t,u)=>{ST.vault.box14(1);hero(.2,-.2,.05,{open:1.15,lid:.05,ly:.35,bh:.6,mouth:'tiny'});holdJar(you,0,{y:.72});on(you,{w:.05,d:2.3,push:.2,y:-.22},u)},{k:'lamp',ap:.010});
const big=(i,u,y=.0)=>{jarAt(i,0,1.0,.4,2.6,.12*Math.sin(u*2));cm(.05,1.48,2.4-.35*u,0,1.40+y,.4,38)};
shot(T('h3')-.12,'a birthday candle','vault',(t,u)=>{big(0,u)},{k:'lamp',ap:.010});
shot(T('h4')-.12,'five today','kitchen',(t,u)=>{kitF();prop(P.bcake,.0,.77,.45,0,0,0,1.0);boy(0,-.35,.0,{lid:.0,open:1.1,mouth:'tiny',bh:.4},.18);G_(-.85,-.4,.55,{lid:.2,...SM});A.cheeks(gp);cm(.0,1.35,2.6-.2*u,-.1,1.05,0,42)},{sat:.62,ap:.006});
shot(T('h4',.20),'the cake fell','kitchen',(t,u)=>{kitF();const f=ss(.05,.5,u);prop(P.bcake,.0,lerp(.77,.10,f*f),lerp(.45,1.35,f),1.6*f,0,0,1.0);boy(0,-.35,.0,{open:1.2,white:1,bh:.8,mouth:'open',mo:.3},.18);G_(-.85,-.4,.55,{open:1.2,bh:.8,mouth:'open',mo:.3});cm(.4,1.25,3.0,-.05,.85,.2,44)},{sat:.62,ap:.005});
shot(T('h4',.48),'hiccups','kitchen',(t,u)=>{kitF();const h=Math.max(0,Math.sin(t*5))**6;boy(0,-.35,.0,{open:.03,bh:.5,mouth:'open',mo:.6,mw:.9},.18+.07*h);G_(-.62,-.4,.6,{open:.03,bh:.4,mouth:'open',mo:.5,mw:.8});gp.head.rotation.x=-.08+.04*Math.sin(t*15);cm(-.1,1.25,2.1-.2*u,-.25,1.05,-.3,40)},{sat:.62,ap:.007});
shot(T('h4',.80),'dont lose this','vault',(t,u)=>{big(0,u,-.05)},{k:'lamp',ap:.012});
shot(T('p1')-.55,'never took anything','vault',(t,u)=>{ST.vault.box14(1);pl(-.2,.1,.2,{open:1.15,lid:.05,ba:-.8,bh:.6,mouth:'tiny'});on(plum,{w:.15,d:1.9,push:.3,y:-.03},u)},{k:'lamp',ap:.012});
shot(T('h5')-.35,'putting something in','vault',(t,u)=>{const p=p14();ST.vault.box14(1);G_(p[0]-.25,-1.38,Math.PI-.25,{});maskOn();gp.arm(1,-.05,1.36,.34,0,0,0,.6);jarAt(0,p[0],p[1]-.19,lerp(-1.55,-2.06,ss(.1,.6,u)),.95);cm(.9,2.15,-.1,p[0]-.05,p[1]-.12,-1.9,42)},{k:'lamp',ap:.006});
shot(T('h6')-.12,'ten birthdays','vault',(t,u)=>{for(let i=0;i<10;i++){const k=back(.02+i*.05,.12+i*.05,u);jarAt(i,-1.62+i*.36,.55,.55,1.35*Math.max(.001,k))}prop(P.shelf9,0,.50,.55);cm(-.6+1.0*u,1.15,2.6,-.4+.8*u,.80,.5,42)},{k:'lamp',ap:.005});
shot(T('h6',.36),'he felt it first','home',(t,u)=>{ST.home.table.visible=false;arm9(gp,{...LOST,lid:.3,ly:.4,lx:-.2});gp.arm(0,.12,.78,.36,0,-1,0,.5);gp.arm(1,-.12,.78,.36,0,1,0,.5);inBoth(P.j11,gp,-.26,.05,0,-.35,1.2);cm(1.35,1.45,.8-.3*u,1.95,1.12,-1.4,40)},{k:'lamp',ap:.008});
shot(T('h6',.80),'somewhere safe','vault',(t,u)=>{const p=p14();ST.vault.box14(1-ss(.2,.8,u));inBox();cm(p[0]+.25,p[1]+.05,-.35,p[0],p[1],-2.1,34)},{k:'lamp',ap:.010});
shot(T('y2')-.45,'why a bank','vault',(t,u)=>{ST.vault.box14(1);hero(.2,-.2,.05,{open:1.0,lid:.10,ba:-1,bh:.3,mouth:'tiny'});holdJar(you,0,{y:.74});tears(you,t,1);on(you,{w:.05,d:1.8,push:.2,y:-.06},u)},{k:'lamp',ap:.012});
shot(T('g1')-.30,'i asked a lady','vault',(t,u)=>{J_(.0,-.1,.0,{...WARM,lx:-.2});A.lap(gpj);on(gpj,{w:.05,d:2.0,push:.2,y:-.05},u)},{k:'lamp',ap:.012});
shot(T('g1',.20),'the best thing','bank',(t,u)=>{noS();ST.bank.dg.material.color.set(0xbfe8ff);const c=C.cashier;put(c,.95,0,-2.95,.5,{lid:.15,...SM});G_(1.75,-1.45,Math.PI+.6,{...SM});prop(P.j0,1.25,1.13,-2.0,0,.1,0,1.0);cm(-.35+.1*u,1.6,-.55,1.25,1.38,-2.4,44)},{sat:.70,ap:.006});
shot(T('g1',.72),'what it costs','bank',(t,u)=>{noS();ST.bank.dg.material.color.set(0xbfe8ff);G_(1.0,-1.2,.0,{open:lerp(1,1.2,u),lid:.1,bh:.6,ba:-.4,mouth:'tiny'});prop(P.j0,1.0,1.13,-2.0,0,.1,0,1.0);on(gp,{w:.1,d:2.1,push:.2,y:-.05},u)},{sat:.70,ap:.010});
shot(T('g2')-.30,'let myself in','vault',(t,u)=>{J_(.0,-.1,.0,{lid:.22,...SM});A.shrug(gpj,.55);on(gpj,{w:.05,d:1.9,push:.25,y:-.05},u)},{k:'lamp',ap:.012});
shot(T('g2',1)+.35,'all three','vault',(t,u)=>{ST.vault.box14(1);J_(-.05,-.3,.15,{...WARM,lx:.4});hero(.62,-.2,-.5,{open:.03,mouth:'smile'});you.head.rotation.z=.16;reach(you,1,.18,.95,-.05,{c:.3});pl(-1.05,-.5,.5,{lid:.25,ba:-.7,lx:.3,...{mouth:'smile'}});ba(1.75,-.7,-.4,{lid:.2,ba:-.7,mouth:'smile'});cm(.25,1.5,lerp(3.0,3.5,u),.25,1.15,-.4,42)},{k:'lamp',ap:.005});
return done()};
