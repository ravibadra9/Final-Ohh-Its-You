import kit from './kit.js';
export default c=>{const {V,clamp,lerp,ss,eo,back,C,ST,F,S,T,L,face,put,reach,prop,carry,grip,blade,A,sit,tint,on,two,cm,shot,blink,night,dusk,skyc,P,momCall,door,ringing,kow,kowCam,oneCount,cops,horse,ride,fall,cafeAt,orig,headPos,DX,post,fin,setMB,D,W,G,box,cyl,ball,tube}=kit(c);
const {you,rosa,nina,kowalski,tonys,pigeon}=C;const tony=(i,x,y,z,r,o={})=>put(tonys[i],x,y,z,r,{lid:.42,ba:.4,...o});
// ---- out of the window
const flatTo=(p,t)=>{for(const i of[0,1])p.arm(i,(i?-1:1)*.42,.70+.02*Math.sin(t*9+i),-.02,0,0,0,.05)};
shot(0,'three on a ledge','ledge',(t,u)=>{put(you,5.35,7,-3.92,.0,{open:1.15,lx:.7,ly:.5,bh:.6,mouth:'wavy'});flatTo(you,t);put(rosa,6.75,7,-3.92,-.15,{lid:.15,lx:-.4,mouth:'smile'});rosa.glasses(1);flatTo(rosa,t);prop(pigeon,6.06,7.0,-3.86,0,.1,0,1.5);pigeon.look(.1+.0*u,-.6,.0);cm(6.05-.15*u,7.95,.2-.35*u,6.05,7.72,-4,36)});
shot(T('1',.24),'pigeon too','ledge',(t,u)=>{put(you,5.35,7,-3.92,0,{open:1.1,lx:.8,ly:.8,mouth:'wavy'});flatTo(you,t);prop(pigeon,6.06,7.0,-3.80,0,-.2,0,1.5);pigeon.look(.35,u<.5?-.8:.8,u<.5?-.4:.3);cm(6.05,7.32,-2.6-.1*u,6.0,7.24,-4,28)},{ap:.03});
shot(T('1',.36),'long way down','ledge',(t,u,d)=>{put(you,5.35+.25*u,7,-3.92,.5,{lid:.1,mouth:'tiny'});you.walk(d*5,.10,.03);flatTo(you,t);put(rosa,6.35+.5*u,7,-3.92,.7);rosa.walk(d*6,.14,.04);cm(5.9+.4*u,10.7,-4.5,6.1+.2*u,5.6,-2.35,50,.10*u);post.uniforms.fo.value=2.4},{ap:.010});
const enter=(t,u,d,x0,x1,z=.45)=>{const x=lerp(x0,x1,u);put(rosa,x-.5,0,z-.30,-Math.PI/2+.35,{lid:.25,mouth:'smile'});rosa.glasses(0);rosa.walk(d*7.2,.20,.05);put(you,x+.55,0,z+.25,-Math.PI/2+.35,{open:1.1,lx:-.5,lid:.1,bh:.4,mouth:'flat'});you.walk(d*7.2+.4,.17,.05);for(const p of[you,rosa])for(const i of[0,1]){const s=i?-1:1;p.arm(i,s*.28,.57,.05+.12*s*Math.sin(d*7.2),0,-s*.9,0,.35)}};
shot(T('1',.54),'front door','lobby',(t,u,d)=>{enter(t,u,d,5.2,3.2);tony(0,1.4,0,-1.4,.9);tony(1,1.2,0,1.9,1.3);cm(.2,1.7,3.9,2.8,1.15,.2,36);setMB(2)});
shot(T('1',.80),'past two tonys','lobby',(t,u,d)=>{enter(t,u,d,2.2,1.05,.55);tony(0,1.75,0,-.55,.25,{lx:lerp(.7,-.5,u)});tony(1,.30,0,-.60,.05,{lx:lerp(.8,.1,u)});cm(1.05,1.55,4.1-.2*u,1.05,1.32,0,35)});
shot(T('r1')-.10,'never run','lobby',(t,u,d)=>{put(rosa,-.2,0,.6,-.15,{lid:.2,lx:.5,mouth:'smile'});rosa.glasses(.0);rosa.walk(d*7,.16,.05);put(you,.75,0,.1,-.2,{lid:.1,lx:-.7,bh:.4});you.walk(d*8.5,.14,.05);on(rosa,{d:2.1,x:.22,push:.25,h:.03},u)},{ap:.026});
shot(T('r1',.34),'like you own it','lobby',(t,u,d)=>{const z=lerp(-.6,.9,u);put(rosa,-.5,0,z,0,{lid:.25,mouth:'smile'});rosa.glasses(0);rosa.walk(d*6.8,.22,.05);const k=ss(.15,.5,u);put(you,.5,0,z,0,{lid:lerp(.1,.5,k),bh:lerp(.5,-.1,k),ba:.3*k,mouth:k>.5?'smile':'flat'});you.walk(d*6.8,.22,.06);you.body.rotation.x=-.10*k;you.head.rotation.x=-.10*k;for(const i of[0,1]){const s=i?-1:1;you.arm(i,s*lerp(.28,.33,k),.58,.05+.17*s*Math.sin(d*6.8),0,-s*.9,0,.35);rosa.arm(i,s*.28,.58,.05+.13*s*Math.sin(d*6.8),0,-s*.9,0,.35)}cm(-.0,1.35,3.9+.3*u,0,1.15,0,34);setMB(2)});
shot(T('2a')-.2,'tony nods','lobby',(t,u)=>{tony(0,-.35,0,.3,.1,{lid:.5});tony(1,.55,0,.2,-.05,{lid:.45});for(const i of[0,1])tonys[i].head.rotation.x=.26*Math.sin(Math.PI*ss(.25,.85,u));cm(.1,1.62,2.35,.1,1.52,0,33)},{ap:.024});
// ---- Nina
const cups=(p,h=.74)=>{A.cup(p,0,h);A.cup(p,1,h);carry(P.cupA,p,0,-.02,.3);carry(P.cupB,p,1,-.02,-.3)};
shot(T('2b')-.12,'yellow apron','lobby',(t,u)=>{put(nina,-.75,0,.2,.35,{lid:.10,lx:.5,bh:.1,mouth:'smile'});cups(nina);put(you,1.35,0,1.15,-1.9);you.g.rotation.y=-2.1;const f=ss(.18,.40,u);cm(1.95-.25*u,1.58,3.1-.25*u,-.35,1.28,.1,33);post.uniforms.fo.value=lerp(1.9,3.95,f)},{ap:.030,mx:.012});
shot(T('2b',.68),'two coffees','lobby',(t,u)=>{put(nina,-.75,0,.2,.1,{lid:.10,ly:.4});nina.head.rotation.x=.12;cups(nina,.72);const h=headPos(nina);cm(-.75+.10-.08*u,1.22,2.0,-.75,1.0,.2,30);post.uniforms.fo.value=1.45},{ap:.034,mx:.012});
shot(T('2c')-.08,'thats nina','lobby',(t,u)=>{put(nina,-.75,0,.2,.2,{lid:.08,lx:.35*Math.sin(t*1.2),bh:.15,mouth:'smile'});nina.head.rotation.z=.06*Math.sin(t*1.7);cups(nina);on(nina,{d:1.75,a:.12,push:.2},u)},{ap:.030,mx:.012});
shot(T('2c',.27),'across the hall','hall',(t,u)=>{F.table.visible=true;put(nina,1.0,0,-3.7,-2.3);cups(nina);put(you,.0,0,-3.3,2.6);cm(3.7-.5*u,1.75,-3.7,-.4,1.15,-4.0,40)});
shot(T('2c',.62),'her own cafe','lobby',(t,u)=>{const p=P.flyer;prop(p,0,1.2,.6,-.10,.12-.2*u,.05*Math.sin(t*2));cm(.02,1.24,1.55-.18*u,0,1.2,.6,31,.02);},{ap:.028});
shot(T('n1')-.16,'rough morning','lobby',(t,u)=>{put(nina,-.45,0,.2,.35,{lid:.12,lx:.35,bh:.2,mouth:'smile'});cups(nina);on(nina,{d:1.7,a:-.05,push:.1},u)},{ap:.03,mx:.012});
shot(T('y1')-.2,'whos the other','lobby',(t,u)=>{put(you,.75,0,.55,-.45,{lid:.25,lx:-.4,ly:lerp(0,.7,ss(.1,.35,u)*(1-ss(.8,.95,u))),bh:.15});A.talk(you,1,t);on(you,{d:1.75,a:.05,push:.1},u)},{ap:.03,mx:.012});
shot(T('n2')-.25,'too many','lobby',(t,u)=>{const k=ss(.40,.52,u)*(1-ss(.80,.92,u));put(nina,-.45,0,.2,.35,{lid:lerp(.10,.42,k),lx:lerp(.4,-.5,k),ly:.6*k,bh:.15,mouth:u>.86?'smile':'flat'});nina.head.rotation.x=.14*k;cups(nina);on(nina,{d:1.62,a:-.05,push:.22},u)},{ap:.034,mx:.012});
// ---- Mrs. Kowalski
shot(T('3a')-.2,'above you','lobby',(t,u)=>{put(you,.55,0,.5,Math.PI-.5,{});you.head.rotation.x=-.45*ss(.1,.4,u);put(nina,-.45,0,.2,2.4);nina.head.rotation.x=-.4*ss(.2,.5,u);cm(.6,.75,3.1,-1.2,lerp(1.5,2.5,ss(0,1,u)),-2,42)});
shot(T('3a',.48),'the chain','hall',(t,u,d)=>{kow(t,{open:.95*back(.1,.55,u)});cm(-1.6-.3*u,1.5,-3.9,-4.5,1.9,-4.4,34)});
shot(T('3b')-.05,'mrs kowalski','hall',(t,u)=>{kow(t,{f:{lid:.40,lx:.6*Math.sin(t*1.4),ly:.5}});kowCam(u,{d:2.1})},{ap:.03,mx:.011});
shot(T('3b',.40),'before it had stairs','well',(t,u,d)=>{const q=F.step(29+u*3);put(you,q[0],q[1]+.03,q[2],-q[3]);you.walk(d*8,.16,.09);const z=F.step(33+u*3);put(nina,z[0],z[1]+.03,z[2],-z[3]);nina.walk(d*8+1,.16,.09);const r=.4+u*.35;orig(230);cm(Math.cos(r)*.2,12.2,Math.sin(r)*.2,0,0,0,50);c.cam.up.set(Math.sin(r),0,-Math.cos(r));c.cam.lookAt(230,0,0);post.uniforms.fo.value=8},{dir:[1.2,9,1.6],t:[230,3,0],S:5,h:1.35,s:2.4,r:.4,vg:.5});
shot(T('3b',.72),'still watching','hall',(t,u)=>{kow(t,{f:{lid:.5,lx:lerp(-.8,.8,ss(.2,.8,u)),ly:.6}});kowCam(u,{d:1.65,h:.02})},{ap:.034,mx:.012});
shot(T('k1')-.22,'thats one','hall',(t,u,d)=>{const s=ss(.62,.92,u);kow(t,{open:.95*(1-s),f:{lid:.45,lx:.2}});kowCam(u,{d:1.75})},{ap:.034,mx:.012});
// ---- fish
const crate=(t,o={})=>{night();put(you,-.62,-.08,-.2,.25,o.y);put(rosa,.82,-.08,-.25,-.25,o.r);rosa.glasses(1);ST.dock.tower.time(11,58)};
const hat=G(...[0].map(()=>{const f=ball(.09,0x8fb8d8,0,0,0,2.2);f.scale.set(2.2,.9,.55);return f}),ball(.055,0x8fb8d8,-.22,0,0,2));hat.children[1].scale.set(.7,1.5,.35);hat.add(ball(.016,0x1d1940,.12,.02,.05,0));
const onHead=t=>{const h=headPos(you);hat.visible=true;hat.position.set(h.x+.02,h.y+.40,h.z);hat.rotation.set(0,.25,.08*Math.sin(t*3))};
shot(T('4a')-.35,'fish crates','dock',(t,u)=>{crate(t,{y:{lid:.45,lx:.4},r:{lid:.15,mouth:'smile'}});onHead(t);cm(-.8+.7*u,1.55,5.2-.5*u,0,1.15,-1,37)});
shot(T('4a',.42),'most interesting','dock',(t,u)=>{crate(t,{y:{lid:.18,lx:.6,bh:.3,mouth:'smile'},r:{lid:.12,lx:-.4,bh:.3,mouth:'smile'}});rosa.head.rotation.z=.08*Math.sin(t*5);for(const i of[0,1])rosa.arm(i,(i?-1:1)*(.28+.08*Math.sin(t*4+i)),.95+.08*Math.sin(t*5+i*2),.24,-.6,0,0,.15);onHead(t);two(you,rosa,{d:2.7,a:.12-.2*u,fov:33})},{ap:.02});
shot(T('4b')-.2,'she looks at you','dock',(t,u)=>{crate(t,{y:{lid:.3,lx:.2,ly:-.4,mouth:'smile'},r:{lid:.15,lx:lerp(.4,-.6,ss(.25,.5,u)),bh:.1}});onHead(t);rosa.head.rotation.y=-.35*ss(.3,.6,u);on(rosa,{d:2.1,x:-.35,a:.1,push:.15},u)},{ap:.03,mx:.012});
shot(T('r2')-.15,'one question','dock',(t,u)=>{crate(t,{r:{lid:.18,lx:-.35,bh:.15,mouth:'smile'}});rosa.head.rotation.y=-.2;on(rosa,{d:1.75,a:-.10,push:.3},u)},{ap:.036,mx:.012});
shot(T('r2',.97),'oh','dock',(t,u)=>{crate(t,{y:{open:1.05*blink(t,T('r2')+2.4),lid:.15,lx:.5,bh:.45*ss(.2,.6,u),mouth:u>.5?'tiny':'flat'}});onHead(t);on(you,{d:1.75,a:.12,push:.1},u)},{ap:.034,mx:.012});
shot(T('5a')-.25,'twelve','dock',(t,u)=>{night();ST.dock.tower.time(12,0);cm(-15+1.5,8.2,-27+2.4,-15,7.0,-34,34,.05-.04*u)});
shot(T('5b')-.55,'nobody there','dock',(t,u)=>{crate(t,{y:{lid:.1,lx:.7*ss(.12,.25,u),bh:.35,mouth:'flat'}});rosa.g.visible=false;onHead(t);you.head.rotation.y=.35*ss(.15,.35,u);cm(.25,1.5,4.0+.5*u,.1,1.10,-1,35)});
return S};
