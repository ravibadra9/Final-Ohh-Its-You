// TEMPLATE PART. Replace every shot. Full worked example: episodes/01-dad-tests/00-hook/shots.js
// To change a set or character for this part only, copy that file from engine/ into this folder and edit it here.
import {box,cyl} from './set.js';
export default c=>{const {THREE,V,clamp,lerp,ss,eo,back,D,L,W,sc,dad,mum,y3,y7,y11,y15,look,light,NUR,KIT,WST,GAR,blink,writing,motes,RX,GX,fin,setMB}=c;
// T('line', 0..1) = a moment inside a spoken line. Hang every cut on it so a new voice re-times the film.
const T=(k,f=0)=>lerp(L[k].s,L[k].e,f),K=RX[1];
const face=(p,o)=>Object.assign(p.f,o),put=(p,x,y,z,r=0)=>{p.g.visible=true;p.g.position.set(x,y,z);p.g.rotation.y=r};
const lips=(p,k,t)=>{const q=(t-L[k].s)*30,e=L[k].env,v=q<0||q>=e.length?0:e[Math.floor(q)];if(v>.12){p.f.mouth='open';p.f.mo=.12+.62*v;p.f.mw=.35+.5*Math.abs(Math.sin(q*.9))}};
const S=[],shot=(t,name,f)=>S.push([t,name,f]);          // f(time, 0..1 inside the shot, seconds since the cut)
c.onFrame=(t,name)=>c.dadAge(2);                          // 0 young, 1 moustache, 2 greying, 3 grey with glasses
const jar=()=>{W.jar.position.set(1.55,1.98,-1.82)};
shot(0,'jar, too close',(t,u)=>{jar();put(y11,K+.9,0,.6,Math.PI);face(y11,{open:1.1,ly:-.6,bh:.6});look(K+1.30-.1*u,2.55,-2.7,K+1.35,1.5,0,46,.03,lerp(.95,3.2,ss(.3,.7,u)));light(KIT(K,{dir:[-2.2,5,5],ap:.034,mx:.012}))});
shot(T('2')-.12,'the kitchen',(t,u)=>{jar();put(y11,K+1.15,0,-.35,2.7);y11.head.rotation.x=-.35;look(lerp(K-1.2,K+.3,ss(0,1,u)),1.6,5.2,K+.6,1.25,0,33);light(KIT(K,{ap:.010}));setMB(2)});
shot(T('d1')-.20,'mom does not look up',(t,u)=>{put(mum,K-.6,0,.5,.25);face(mum,{open:1,lid:.35,lx:-.2,bh:.1});lips(mum,'d1',t);look(K-.45,1.55,2.9-.2*u,K-.55,1.45,.4,31);light(KIT(K,{ap:.030,mx:.011,h:1.5,s:2.3}))});
shot(T('3')-.15,'he is thinking about it',(t,u)=>{put(y11,K+.6,0,.8,-.1);face(y11,{open:blink(t,T('3',.6)),lid:.42,lx:lerp(0,.8,ss(.3,.5,u)),br:.9*ss(.5,.6,u),mouth:u>.6?'smile':'flat'});look(K+.55,1.35,2.7-.25*u,K+.6,1.22,.8,30);light(KIT(K,{ap:.034,mx:.012,h:1.5,s:2.3}))});
return S};
