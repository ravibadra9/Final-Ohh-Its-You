import kit from './kit.js';
export default c=>{const {V,clamp,lerp,ss,eo,back,C,ST,F,S,T,L,face,put,reach,prop,carry,grip,blade,A,sit,tint,on,two,cm,shot,blink,night,dusk,skyc,P,momCall,door,ringing,kow,kowCam,oneCount,cops,horse,ride,fall,cafeAt,orig,headPos,DX,post,fin,setMB,D,W,G,box,cyl,ball,tube}=kit(c);
const gone=()=>{F.mphoto.visible=F.fphoto.visible=false};
// Three panels for the MON / TUE / WED thumbnail. make.py renders and joins them.
const {you,rosa,isolde,zib}=C;const J=ST.joke;const bg=(a,b)=>{J.children.forEach((q,i)=>q.visible=i<3);J.children[0].material.color.set(a);J.children[1].material.color.set(b);J.door.rotation.y=1.9};
const cam3=()=>{cm(.88,1.62,3.45,.88,1.56,-.4,36);post.uniforms.fo.value=3};const L3={ap:0,still:1,sat:1.3,vg:.1,h:1.45,s:1.75};
shot(0,'mon','joke',()=>{bg(0xffc21f,0xf0a000);put(rosa,1.26,.10,-.55,-.18,{lid:.1,bh:.3,mouth:'smile'});rosa.glasses(0);rosa.head.rotation.z=-.10;A.wave(rosa,0,.4);put(you,.60,-.28,.30,.30,{open:1.05,lid:.30,lx:.6,ly:-.1,bh:.2,br:.9,mouth:'flat'});you.head.rotation.z=.06;cam3()},L3);
shot(1,'tue','joke',()=>{bg(0xff5fa8,0xe0408c);put(isolde,1.26,.10,-.55,-.18,{open:1.1,lid:.02,bh:.4,mouth:'smile'});isolde.head.rotation.z=-.10;A.wave(isolde,0,.4);horse(.44,.06,-1.45,.04,{t:0,lid:.45,lx:.5,pitch:.05});put(you,.60,-.28,.30,.30,{open:1.2,lid:0,lx:.55,ly:-.1,bh:.8,ba:-.6,mouth:'wavy',sweat:.4});cam3()},L3);
shot(2,'wed','joke',()=>{bg(0x25b8f0,0x1496d0);put(zib,1.26,.06,-.55,-.18,{open:1.15,lid:0,bh:.5,mouth:'smile'});zib.head.rotation.z=-.10;A.wave(zib,0,.4);put(you,.60,-.28,.30,.12,{open:1.3,white:1,lx:0,ly:0,bh:1.1,ba:-.7,mouth:'open',mo:1.5,mw:1});you.arm(0,.36,1.12,.20,0,-.5,0,.1);you.arm(1,-.36,1.12,.20,0,.5,0,.1);cam3()},L3);
return S};
