#!/usr/bin/env python3
"""Collect public same-origin build evidence; never execute downloaded JS."""
import argparse, base64, hashlib, json, re
from collections import deque
from pathlib import Path
from urllib.parse import urljoin, urlsplit, unquote, unquote_to_bytes
from urllib.request import Request, build_opener, HTTPRedirectHandler
from html.parser import HTMLParser

class Links(HTMLParser):
    def __init__(self):
        super().__init__(); self.refs=[]
    def handle_starttag(self, tag, attrs):
        a=dict(attrs)
        if tag=="script" and a.get("src"): self.refs.append(a["src"])
        if tag in ("img","video","source","audio"):
            for k in ("src","poster"):
                if a.get(k): self.refs.append(a[k])
            for part in a.get("srcset","").split(","):
                if part.strip(): self.refs.append(part.strip().split()[0])
        if tag=="link" and a.get("href") and any(x in a.get("rel","").split() for x in ("stylesheet","modulepreload","preload","manifest")): self.refs.append(a["href"])

def main():
    p=argparse.ArgumentParser()
    p.add_argument("--url",required=True)
    p.add_argument("--local",type=Path)
    p.add_argument("--entry",action="append",default=[])
    p.add_argument("--entry-list",type=Path)
    p.add_argument("--media",action="store_true",help="collect same-origin media references, not external resources")
    p.add_argument("--out",type=Path,default=Path("recovery-output"))
    p.add_argument("--limit",type=int,default=300)
    a=p.parse_args()
    origin=urlsplit(a.url)
    if origin.scheme not in ("http","https"): p.error("HTTP(S) URL required")
    class SameOriginRedirect(HTTPRedirectHandler):
        def redirect_request(self, req, fp, code, msg, headers, newurl):
            s=urlsplit(newurl)
            if (s.scheme,s.netloc)!=(origin.scheme,origin.netloc): raise ValueError("cross-origin redirect blocked")
            return super().redirect_request(req,fp,code,msg,headers,newurl)
    opener=build_opener(SameOriginRedirect())
    out=a.out; out.mkdir(parents=True,exist_ok=True)
    queue=deque(); seen=set(); records=[]; edges=[]; sources=[]; failures=[]
    def add(ref, parent, kind):
        u=urljoin(parent,ref).split("#")[0]
        s=urlsplit(u)
        if (s.scheme,s.netloc)!=(origin.scheme,origin.netloc): return
        edges.append({"from":parent,"to":u,"kind":kind})
        if u not in seen: seen.add(u); queue.append(u)
    def put(folder, name, body):
        f=out/folder/name; f.parent.mkdir(parents=True,exist_ok=True); f.write_bytes(body)
        return str(f.relative_to(out))
    def map_extract(body, owner):
        try:
            m=json.loads(body)
            if m.get("version")!=3: raise ValueError("not a v3 map")
            digest=hashlib.sha256(body).hexdigest()
            put("maps",digest+".json",body)
            def section(obj, trail=""):
                for i,sec in enumerate(obj.get("sections",[])):
                    if "map" in sec: section(sec["map"],trail+str(i)+".")
                    else: failures.append({"url":owner,"error":"external indexed-map section not resolved"})
                content=obj.get("sourcesContent") or []
                for i,name in enumerate(obj.get("sources",[])):
                    value=content[i] if i<len(content) else None
                    row={"map":digest,"owner":owner,"sourceRoot":obj.get("sourceRoot"),"source":name,"status":"missing"}
                    if isinstance(value,str):
                        data=value.encode("utf-8")
                        # Preserve original path in report, never trust it for filesystem writes.
                        leaf=re.sub(r"[^a-zA-Z0-9._-]","_",name.rsplit("/",1)[-1])[:120] or "source"
                        if leaf in (".",".."): leaf="source"
                        row.update(status="exact_sourcesContent",sha256=hashlib.sha256(data).hexdigest(),file=put("extracted",digest+"/"+trail+str(i)+"-"+leaf,data))
                    sources.append(row)
            section(m)
            return True
        except Exception as e:
            failures.append({"url":owner,"error":"invalid map: "+str(e)}); return False
    add(a.url,a.url,"entry")
    for ref in a.entry: add(ref,a.url,"entry")
    if a.entry_list:
        for ref in json.loads(a.entry_list.read_text()): add(ref,a.url,"discovered_entry")
    for ref in ("/.vite/manifest.json","/manifest.json","/assets/manifest.json"): add(ref,a.url,"manifest_probe")
    if a.local:
        for f in sorted(a.local.rglob("*")):
            if f.is_file() and f.suffix in (".js",".mjs",".css",".map",".html"): add("/"+f.relative_to(a.local).as_posix(),a.url,"local_inventory")
    while queue and len(records)+sum(1 for f in failures if f.get("fetch"))<a.limit:
        u=queue.popleft(); path=urlsplit(u).path; headers={}; status=None; final_url=u
        try:
            if a.local:
                root=a.local.resolve()
                f=(root/unquote(path).lstrip("/")).resolve()
                if not f.is_relative_to(root): raise ValueError("outside local root")
                if f.is_dir(): f=f/"index.html"
                body=f.read_bytes()
            else:
                with opener.open(Request(u,headers={"User-Agent":"SourceRecovery/2.1"}),timeout=15) as r:
                    status=r.status; final_url=r.geturl()
                    final=urlsplit(r.geturl())
                    if (final.scheme,final.netloc)!=(origin.scheme,origin.netloc): raise ValueError("cross-origin redirect")
                    headers={k.lower():v for k,v in r.headers.items()}
                    body=r.read(32*1024*1024+1)
            if len(body)>32*1024*1024: raise ValueError("asset too large")
        except Exception as e:
            failures.append({"url":u,"fetch":True,"error":str(e)}); continue
        sha=hashlib.sha256(body).hexdigest()
        suffix=Path(path).suffix[:12]
        records.append({"url":u,"sha256":sha,"bytes":len(body),"file":put("raw",sha+suffix,body),"content_type":headers.get("content-type"),"status":status,"final_url":final_url})
        txt=body.decode("utf-8",errors="replace")
        if path.endswith(".map"):
            map_extract(body,u); continue
        if "text/html" in headers.get("content-type","") or txt.lstrip().lower().startswith(("<!doctype html","<html")):
            parser=Links(); parser.feed(txt)
            for ref in parser.refs:
                if a.media or not re.search(r"\.(?:png|jpe?g|webp|avif|gif|svg|mp4|webm|mp3|woff2?)(?:\?|$)|/_next/image\?",ref,re.I): add(ref,u,"html")
            for ref in re.findall(r"(?:/_next/|static/chunks/|static/css/)[A-Za-z0-9_./()%+-]+\.(?:js|css)",txt):
                add("/_next/"+ref if ref.startswith("static/") else ref,u,"embedded_next_reference")
            continue
        if path.endswith(".json"):
            try:
                manifest=json.loads(txt)
                for v in manifest.values():
                    if isinstance(v,dict):
                        for ref in [v.get("file")]+v.get("css",[])+v.get("assets",[]):
                            if isinstance(ref,str): add("/"+ref.lstrip("/"),u,"manifest")
            except (ValueError,AttributeError,TypeError): pass
        if path.endswith(".css") and a.media:
            for ref in re.findall(r"""url\(\s*[\'"]?([^\s\'"\)]+)""",txt):
                if not ref.startswith(("data:","#")): add(ref,u,"css_media")
        if path.endswith((".js",".mjs",".css")):
            refs=re.findall(r"""['"]((?:\.{1,2}/|/|assets/)[^'"\s]{1,500}\.(?:m?js|css)(?:\?[^'"\s]*)?)['"]""",txt)
            for ref in refs: add("/"+ref if ref.startswith("assets/") else ref,u,"heuristic_reference")
            for ref in re.findall(r"sourceMappingURL\s*=\s*([^\s*]+)",txt)+[headers[k] for k in ("sourcemap","x-sourcemap") if k in headers]:
                if ref.startswith("data:"):
                    try:
                        meta, payload=ref.split(",",1)
                        data=base64.b64decode(payload) if ";base64" in meta else unquote_to_bytes(payload)
                        map_extract(data,u)
                    except Exception as e: failures.append({"url":u,"error":"invalid inline map: "+str(e)})
                else: add(ref,u,"map_directive")
            add(path+".map",u,"adjacent_map_probe")
            if path.endswith((".js",".mjs")) and "SourceMappingURL" not in txt and "sourceMappingURL" not in txt:
                pass  # Header and adjacent probes above are authoritative; do not guess private paths.
    report={"origin":a.url,"mode":"local" if a.local else "http","assets":records,"edges":edges,"sources":sources,"failures":failures,"pending":list(queue)}
    (out/"report.json").write_text(json.dumps(report,ensure_ascii=False,indent=2),encoding="utf-8")
    print(f"assets={len(records)} sources={len(sources)} failures={len(failures)} pending={len(queue)}")
    return 0 if records else 1
if __name__=="__main__": raise SystemExit(main())
