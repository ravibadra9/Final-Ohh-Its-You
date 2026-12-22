import json,os
t=dict(a=.3,b=3.2,c=5.6,d=8.75,e=12.8,f=14.9,g=16.05,y=18.1,m=20.35)
W=json.load(open('vo/words.json'));mw=json.load(open('vo/mwords.json')) if os.path.exists('vo/mwords.json') else [[0,.6,'Tuesday'],[1,1.2,'Why'],[1.2,1.3,'is'],[1.3,1.5,'there'],[1.5,1.8,'sand'],[1.8,1.9,'in'],[1.9,2.0,'my'],[2.0,2.5,'coffee']]
s=[a for a,b,w in mw if 'sand' in w.lower()]
json.dump(dict(t=t,off=dict(y=0,m=0),photo=.98,sand=round(t['m']+(s[0] if s else 1.4)-.30,2),words=dict(y=W['y1'],m=mw)),open('r3/timing.json','w'))
