import os,sys,json,requests,time
B="https://elevenchimetts.com";H={"x-api-key":os.environ["K"]}
mode=sys.argv[1]
if mode=="info":
    d=requests.get(B+"/api/elevenlabs-v4-library",headers=H,params={"search":"Sarah","page":1,"size":10},timeout=40).json()
    for v in d["data"]["list"]: print(json.dumps(v)[:900])
    h=requests.get(B+"/api/history",headers=H,params={"limit":200},timeout=40).json()["data"]
    from collections import Counter
    print(Counter((x["action"],x["status"]) for x in h));print([ (x["created_at"][:16],x["id"]) for x in h if x["status"]!="failure"][:6]);print(json.dumps(h[0]))
else:
    out,voice,model,text=sys.argv[2:6]
    for i in range(int(sys.argv[6]) if len(sys.argv)>6 else 1):
        t=time.time()
        r=requests.post(B+"/api/tts",headers=H,json=dict(provider=os.environ.get("PROV","elevenlabs"),voice_id=voice,model_id=model,text=text,speed=1.0,stability=.5,similarity_boost=.75,style=0.0,speaker_boost=True),timeout=110)
        print(r.status_code,round(time.time()-t,1),r.text[:400])
        if r.ok and r.json().get("audio_url"):
            u=r.json()["audio_url"];assert u.startswith("https://")
            a=requests.get(u,timeout=90);a.raise_for_status();open(out,"wb").write(a.content);print("saved",out,len(a.content),a.content[:4]);break
        time.sleep(4)
