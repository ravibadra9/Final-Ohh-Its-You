import kit from './kit.js';
export default c=>{const {V,clamp,lerp,ss,eo,back,C,ST,F,S,T,L,face,put,reach,prop,carry,grip,blade,A,sit,tint,on,two,cm,shot,blink,night,dusk,skyc,P,momCall,door,ringing,kow,kowCam,oneCount,cops,horse,ride,fall,cafeAt,orig,headPos,DX,post,fin,setMB,D,W,G,box,cyl,ball,tube}=kit(c);
const {you,nina}=C;const cups=(p,h=.74)=>{A.cup(p,0,h);A.cup(p,1,h);carry(P.cupA,p,0,-.02,.3);carry(P.cupB,p,1,-.02,-.3)};
const gone=()=>{F.mphoto.visible=F.fphoto.visible=false};const helm=()=>{you.helmet.visible=true};const bare=()=>{you.helmet.visible=false};
shot(0,'six fifty-nine','flat',(t,u)=>{gone();F.time(6,59);cm(.42+.1*u,2.38,-.9-.15*u,.5,2.52,-2.4,24,.02)});
shot(T('1b')-.12,'in a helmet','flat',(t,u,d)=>{gone();helm();F.time(6,59);put(you,.95,0,-1.75,-2.5,{});you.g.rotation.y=.15;face(you,{open:1.05,lid:.18,lx:lerp(.6,-.6,ss(.4,.5,u)),bh:.3});you.arm(0,.22,.78,.26,0,-.9,0,.95);blade(P.umbrella,you,0,[.25,1,.25],1,.42);cm(.95+.25*u,1.45,1.0-.25*u,.85,1.25,-1.8,34)},{ap:.018});
shot(T('1c')-.12,'hallway','hall',(t,u,d)=>{const x=lerp(1.35,.72,ss(0,.55,u));put(nina,x,0,-3.75,lerp(-1.4,-.35,ss(.4,.7,u)),{lid:.12,bh:.15,mouth:'smile'});if(u<.55)nina.walk(d*6.5,.13,.04);cups(nina);cm(-1.6+.3*u,1.55,-3.05,.7,1.2,-3.95,36)});
// the two-shot: she is in front, you are behind, busy with your own door
const pair=(o={})=>{bare();helm();door(.62);put(you,.72,0,-2.15,Math.PI-.15,{lid:.25,...(o.y||{})});put(nina,-.28,0,-3.55,Math.PI+.35,{lid:.14,mouth:'flat',...(o.n||{})});cups(nina)};
shot(T('n1')-.22,'the last one','hallback',(t,u)=>{pair({n:{lx:lerp(-.6,.1,ss(.25,.45,u)),bh:.12},y:{lx:.8,ly:.2}});you.head.rotation.y=.35;cm(-.10,1.50,-5.15,.02,1.33,-3.2,36);post.uniforms.fo.value=1.65},{ap:.020});
shot(T('y1')-.22,'back to 1423','hallback',(t,u)=>{pair({y:{lid:.35,lx:lerp(.6,-.3,ss(.1,.3,u)),bh:.1}});nina.g.visible=false;P.cupA.visible=P.cupB.visible=false;on(you,{d:1.75,push:.15,a:-.08},u)},{ap:.028,mx:.011});
shot(T('n2')-.25,'her boots','hallback',(t,u)=>{const k=ss(.50,.60,u);pair({n:{lx:lerp(-.35,.55,k),ly:lerp(0,.45,k),lid:lerp(.14,.30,k),bh:.1,mouth:u>.22&&u<.5?'smile':'flat'}});you.g.visible=false;nina.head.rotation.y=.15*k;on(nina,{d:1.7,push:.3,a:.05},u)},{ap:.034,mx:.012});
shot(T('2a')-.15,'who is isolde','mom',(t,u)=>momCall(t,u,{mouth:'flat',lid:.22,bh:.6,ba:-.2}));
shot(T('2b')-.12,'you should have','hallback',(t,u)=>{pair({y:{lid:.5,lx:-.1,mouth:'flat'},n:{lid:.2,lx:-.5}});nina.g.rotation.y=Math.PI-1.4;cups(nina);cm(-.15,1.5,-5.1+.15*u,.15,1.33,-3,34);post.uniforms.fo.value=lerp(1.6,2.9,ss(.2,.5,u))},{ap:.024});
shot(T('2c')-.10,'but the doorbell','flat',(t,u,d)=>{gone();helm();const r=t>T('2c',.80);ringing(t,r);put(you,.95,0,-1.75,-.1,{open:1.1,lid:.1,lx:.4,ly:-.5,bh:.5,mouth:'flat'});you.head.rotation.x=-.18;cm(.8,1.55,.35-.35*u,1.1,1.72,-2.3,31)},{ap:.016});
shot(T('2c',.98),'bell again','bell',(t,u,d)=>{const w=d*62,h=Math.max(0,Math.sin(w));F.hammer.rotation.z=.20+.42*h;const k=Math.pow(1-h,6);F.dome.position.x=-.55-.035*k*Math.sin(d*190);cm(.35-.2*u+.02*Math.sin(d*97),.10,2.6-.4*u,.05,-.02,-.4,42,-.04);setMB(4)},{t:[-90,0,0],dir:[2.6,2.2,4.5],S:3,L:8,h:1.9,hc:0xfff0dc,hg:0xc98a6a,s:4.2,sc:0xffd490,r:1.6,rc:0xff9a50,vg:.42});
return S};
