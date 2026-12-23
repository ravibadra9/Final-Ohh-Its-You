import kit from './kit.js';
export default c=>{const K=kit(c);const {driver,wigOn,trio,THREE,V,clamp,lerp,ss,eo,back,mesh,toon,at,box,cyl,ball,tube,C,ST,S,T,L,D,W,sc,gh,face,put,seat,reach,prop,carry,grip,A,sit,run,step,on,two,cm,shot,done,blink,SKY,P,headPos,handPos,post,fin,motes,cam,look,pic,glow,G,rain,splashOn,water,arc,HS,HF,W3,X}=K;
const SH={open:1.25,bh:1,white:1,mouth:'open',mo:.45,mw:.4},SM={mouth:'smile',bh:.3},SAD={lid:.35,ba:-.6,bh:.1,mouth:'frown'},ANG={ba:.8,lid:.25,mouth:'frown'};
const R=ST.street,N={k:'night'};const clear=()=>{R.cars.forEach(q=>q.visible=false);R.truck.visible=true;at(R.truck,-3.55,0,1.1)};
const Y=C.bare;const june=(t,f={},r=-1.35,x=.85,z=.75)=>put(C.june,x,0,z,r,{lid:.05,...f});
// n = how much of you is back: 1 hands, 2 hoodie, 3 face, 4 legs
const parts=(p,n,solid)=>{const S_=(o,k)=>o.visible=(k<=n)===solid;for(const a of p.arms){S_(a.h,1);for(const q of[a.u,a.l,a.cuff])S_(q,2)}for(const m of p.body.children)if(m!==p.head&&!p.arms.some(a=>a.u===m||a.l===m||a.cuff===m||a.h===m))m.visible=((m.position.y>.45&&m.position.y<.55&&m.geometry?4:2)<=n)===solid;S_(p.head,3);for(const l of p.legs)for(const q of[l.u,l.l,l.sh])S_(q,4)};
const both=(t,n,fn)=>{for(const[p,s]of[[Y,true],[gh,false]]){fn(p);parts(p,n,s)}splashOn(Y,t,1.2)};
const pose=(f={},r=.25)=>p=>{put(p,-.35,0,1.0,r,{...f});p.arm(0,.22,.98,.28,-1.0,-.5,0,.1);p.arm(1,-.22,.98,.28,-1.0,.5,0,.1)};
shot(0,'hands','street',(t,u)=>{clear();const k=u>.45?1:0;both(t,k,pose({ly:.5,open:1.1,bh:.6}));cm(-.25,1.35,2.55,-.30,1.08,1.1,33)},{...N,water:.8,ap:.010});
shot(T('r1',.36),'hoodie','street',(t,u)=>{clear();both(t,u>.35?2:1,pose({ly:.5,open:1.15,bh:.7,mouth:'open',mo:.2}));cm(-.2,1.4,2.9,-.33,1.10,1,34)},{...N,water:.8});
shot(T('r1',.66),'face','street',(t,u)=>{clear();both(t,u>.35?3:2,pose({open:1.15,bh:.8,mouth:'smile'}));cm(-.25,1.5,2.65-.2*u,-.33,1.28,1,33)},{...N,water:.8,ap:.012});
shot(T('r2')-.25,'and then your legs','street',(t,u)=>{clear();const n=u>.42?4:3;both(t,n,p=>{pose({open:1.1,ly:.6,bh:.5,mouth:u>.42?'tiny':'smile'},.1)(p);p.head.rotation.x=.2*ss(.3,.5,u)});june(t,{open:1.1,ly:.3});cm(.2,lerp(1.4,.95,ss(.05,.4,u)),3.7,.15,lerp(1.2,.78,ss(.05,.4,u)),.9,37)},{...N,water:.8});
shot(T('r3')-.14,'told you','street',(t,u)=>{clear();const k=ss(.55,.68,u);put(Y,-.35,0,1.0,.0,{open:1.2,ba:-.5,bh:.6,ly:.5,mouth:'wavy',sweat:.3+u});for(const i of[0,1]){const s=i?-1:1;Y.arm(i,s*lerp(.42,.09,k),lerp(.80,.44,k),lerp(.05,.29,k),0,-s*.6,0,.25)}cm(-.35,lerp(.42,.60,ss(.5,1,u)),2.45,-.35,lerp(.42,.62,ss(.5,1,u)),1,33)},{...N});
shot(T('j1')-.35,'nice ducks','street',(t,u)=>{clear();june(t,{open:u<.5?.03:.9,mouth:'smile',bh:.4,ly:.4});C.june.arm(1,-.08,1.06,.32,0,1,0,.2);C.june.body.rotation.x=.03*Math.sin(t*16);on(C.june,{w:-.75,d:1.75,push:.1},u)},{...N,ap:.018});
shot(T('y1')-.12,'a very long day','street',(t,u)=>{clear();put(Y,-.35,0,1.0,.5,{lid:.4,ba:-.3,mouth:'smile'});Y.arm(1,-.16,1.22,.20,0,.6,.4,.3);on(Y,{w:.3,d:1.85,push:.1},u)},{...N,ap:.016});
// the kerb: sitting on the near edge of the far pavement
const kerb=(t,a={},b={})=>{put(Y,-.42,-.17,-2.55,.25,{lid:.15,...a});put(C.june,.42,-.17,-2.55,-.25,{lid:.1,...b});for(const p of[Y,C.june])sit(p,{z:.40,dy:.17});A.lap(Y);A.lap(C.june)};
const cak=(x=0,y=.62,z=-2.05)=>prop(P.flatcake,x,y,z,.25,0,0,1.1);
const NR={k:'night',tx:0};
shot(T('r4')-.12,'the kerb','street',(t,u)=>{R.cars.forEach(q=>q.visible=false);kerb(t,SM,SM);reach(Y,0,-.10,.60,-2.08,{c:.4});reach(C.june,1,.10,.60,-2.08,{c:.4});cak();cm(lerp(1.0,-.2,u),1.25,2.9-.4*u,0,.78,-2.6,37)},NR);
shot(T('r4',.55),'one flat cupcake','street',(t,u)=>{kerb(t);R.cars.forEach(q=>q.visible=false);reach(Y,0,-.10,.60,-2.08,{c:.4});reach(C.june,1,.10,.60,-2.08,{c:.4});cak();cm(.0,1.05,-.85-.1*u,0,.66,-2.1,32)},{...NR,ap:.018});
shot(T('y2')-.14,'how did you know','street',(t,u)=>{R.cars.forEach(q=>q.visible=false);kerb(t,{lx:.6,ba:-.3},{});Y.head.rotation.y=.35;cak();on(Y,{w:.45,d:1.85,push:.1},u)},{...NR,ap:.016});
shot(T('j2')-.14,'the printer','street',(t,u)=>{R.cars.forEach(q=>q.visible=false);kerb(t,{},{lx:-.5,ba:-.4,mouth:'smile'});C.june.head.rotation.y=-.30;on(C.june,{w:-.45,d:1.8,push:.12},u)},{...NR,ap:.018});
shot(T('j2',1)+.05,'oh','street',(t,u)=>{R.cars.forEach(q=>q.visible=false);kerb(t,{ba:-.5,bh:.3,lx:.5,mouth:'smile',open:blink(t,T('j2',1)+.3)},{lx:-.5,mouth:'smile'});Y.head.rotation.y=.3;C.june.head.rotation.y=-.3;two(Y,C.june,{d:2.6,push:.2},u)},NR);
shot(T('r5')-.12,'who doesnt see you','street',(t,u)=>{R.cars.forEach(q=>q.visible=false);kerb(t,{ly:.2,ba:-.3},{ly:.2,ba:-.3});cak(0,.60);cm(0,1.5,lerp(1.2,3.6,ss(0,1,u)),0,.95,-2.6,38)},NR);
shot(T('r5',.55),'who does','street',(t,u)=>{R.cars.forEach(q=>q.visible=false);kerb(t,{lx:.5,mouth:'smile',ba:-.3},{lx:-.5,mouth:'smile',ba:-.3});Y.head.rotation.y=.25;C.june.head.rotation.y=-.25;C.june.head.rotation.z=.10;cm(lerp(-.3,.3,u),1.35,.2-.2*u,0,.98,-2.55,35)},{...NR,ap:.010});
shot(T('r5',1)+.30,'the umbrella','street',(t,u)=>{R.cars.forEach(q=>q.visible=false);kerb(t,SM,{...SM,open:.03});prop(P.umb,.05,1.75,-2.5,0,0,.06*Math.sin(t*1.5));C.june.arm(1,-.30,1.15,.10,0,0,0,.9);cm(0,2.2+1.2*u,4.6+1.6*u,0,1.0,-2.6,40)},NR);
return done()};
