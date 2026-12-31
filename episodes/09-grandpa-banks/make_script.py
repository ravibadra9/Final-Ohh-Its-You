import json,os,re  # lang/all.txt holds every line in four languages. This writes lines.json, look.json, SCRIPT.md and lang/lines.txt
E=os.path.dirname(os.path.abspath(__file__))+'/';P=[];cl=lambda s:re.sub(r'\[[^\]]*\] ?','',s)
for l in open(E+'lang/all.txt',encoding='utf8'):
    l=l.strip()
    if not l or l[0]=='#':continue
    q=[x.strip() for x in l.lstrip('= ').split('|')]
    if l[0]=='=':P.append((q[0],q[1],float(q[2]),[]));continue
    assert len(q)==7,l;t=len(re.findall(r'\[',q[3]));assert all(x.count('^')==t-1 for x in q[4:]),l
    P[-1][3].append(q)
o=open(E+'STORY.md',encoding='utf8').read();n=0;T=[]
for i,(p,t,tail,L) in enumerate(P):
    os.makedirs(E+p,exist_ok=True)
    json.dump([[q[0],q[3],round(float(q[2])+.28,2)]+([q[1]] if q[1]!='narrator' else []) for q in L],open(E+p+'/lines.json','w',encoding='utf8'),ensure_ascii=False,indent=0);json.dump({'v':2,'tail':tail+.8},open(E+p+'/look.json','w'))
    for f,s in(('body.js','shot(0,"todo","home",()=>{});\n'),('sound.py','\n')):
        if not os.path.exists(E+p+'/'+f):open(E+p+'/'+f,'w').write(s)
    o+=f'\n\n## {i}. {t}\n\n'+'\n\n'.join(f"**{q[1].upper()}:** {cl(q[3])}" for q in L);n+=sum(len(cl(q[3]).split()) for q in L);T+=[p+'/'+q[0]+'|'+'|'.join(q[4:]) for q in L]
open(E+'SCRIPT.md','w',encoding='utf8',newline='\n').write(o+'\n');open(E+'lang/lines.txt','w',encoding='utf8',newline='\n').write('\n'.join(T)+'\n');print(n,'words',len(T),'lines')
w=[sum(len(cl(q[3]))/14.8+float(q[2]) for q in L)+tail for p,t,tail,L in P];print([round(x) for x in w],round(sum(w)),'s expected')
