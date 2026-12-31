"""Checks for the dubbed lines.
python tools/dub_check.py <episode> fit                       which recorded lines are too long, also while recording still runs
python tools/dub_check.py <episode> read fr [00 04 | a/n1..]  reads the lines back (faster-whisper) and prints the ones that differ from the text
python tools/dub_check.py <episode> new  hi new.txt           'part/id|new text' lines: writes them into lang/all.txt or lines.txt and deletes the old takes"""
import difflib,glob,os,re,subprocess,sys,unicodedata
sys.stdout.reconfigure(encoding='utf8');E,DO=sys.argv[1],sys.argv[2];A=sys.argv[3:];G=['fr','es','hi']
if DO=='fit':
    sys.argv=['dub',E,'none'];sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));import dub
    L=list(dub.lines())
    for g in G:
        dub.lines=lambda g=g:[q for q in L if os.path.exists(f'{dub.E}/lang/{g}/raw/{q[0]}_{q[1]}.wav')]
        n=len(dub.lines())
        if n:print(g,n,'of',len(L));dub.fit(g)
elif DO=='read':
    from faster_whisper import WhisperModel
    g=A[0];m=WhisperModel('small',device='cpu',compute_type='int8',cpu_threads=4);i=G.index(g)+1;K=A[1:]
    n=lambda s:''.join(c for c in unicodedata.normalize('NFKD',s.lower()) if unicodedata.category(c)[0] in 'LM' and not(unicodedata.combining(c) and g!='hi'))
    c=0
    for l in open(E+'/lang/lines.txt',encoding='utf8'):
        q=l.rstrip('\n').split('|')
        if len(q)<4 or not(q[0] in K or (len(K)==2 and '/' not in K[0] and K[0]<=q[0][:2]<=K[1]) or not K):continue
        s=' '.join(x.text for x in m.transcribe(f'{E}/lang/{g}/raw/{q[0].replace("/","_")}.wav',language=g,beam_size=2)[0]);r=difflib.SequenceMatcher(None,n(q[i]),n(s)).ratio();c+=1
        if r<(.72 if g=='hi' else .85) or '/' in ''.join(K):print(g,round(r,2),q[0],'|',q[i],'|',s,flush=True)
    print(g,*K[:2],c,'lines read')
elif DO=='new':
    g=A[0];N=dict(l.rstrip('\n').split('|') for l in open(A[1],encoding='utf8') if l.strip());al=E+'/lang/all.txt';f=al if os.path.exists(al) else E+'/lang/lines.txt';o=[];p='';n=0
    for l in open(f,encoding='utf8').read().split('\n'):
        q=l.split('|')
        if l[:1]=='=':p=q[0][1:].strip()
        k=(p+'/'+q[0].strip()) if f==al else q[0]
        if k in N and l[:1]!='=':
            j=(4 if f==al else 1)+G.index(g);assert q[j].count('^')==N[k].count('^'),k;q[j]=(f' {N[k]} ' if f==al else N[k]);l='|'.join(q).rstrip();n+=1;w=f'{E}/lang/{g}/raw/{k.replace("/","_")}.wav';os.path.exists(w) and os.remove(w)
        o.append(l)
    assert n==len(N),(n,len(N));open(f,'w',encoding='utf8',newline='\n').write('\n'.join(o));print(n,'rewritten')
    if f==al:subprocess.run([sys.executable,E+'/make_script.py'],check=True)
