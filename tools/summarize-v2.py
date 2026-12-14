import json,re
from pathlib import Path
from collections import Counter
root=Path("recovery-output")
r=json.loads((root/"report.json").read_text())
m=json.loads((root/"module-map.json").read_text())
w=json.loads((root/"runtime-map.json").read_text())
assets=r["assets"]; urls={a["url"].split("?")[0] for a in assets}
mods=[x for c in m for x in c["modules"]]
def kind(a):
    c=a.get("content_type") or ""
    if "javascript" in c:return "js"
    if "text/css" in c:return "css"
    if "text/html" in c:return "html"
    if "image/" in c:return "image"
    if "font/" in c:return "font"
    if "video/" in c:return "video"
    return "other"
routes=[{"path":p,"received":r["origin"].rstrip("/")+p in urls} for p in ["/","/work","/about","/blueprintlab","/changelog","/status"]]
css=[]
for a in assets:
    if kind(a)!="css":continue
    s=(root/a["file"]).read_text(errors="replace")
    css.append({"file":a["url"].split("/")[-1],"bytes":a["bytes"],"media_queries":len(re.findall(r"@media\b",s)),"keyframes":len(re.findall(r"@(?:-webkit-)?keyframes\b",s)),"font_face":len(re.findall(r"@font-face\b",s))})
lazy={id for m in mods for id in m["lazy"]}
resolved={x["id"] for x in w["resolved"] if x["method"]=="u"}
available={x["id"] for x in w["resolved"] if x["method"]=="u" and r["origin"].rstrip("/")+x["url"] in urls}
out={"assets":len(assets),"types":dict(Counter(kind(a) for a in assets)),"total_bytes":sum(a["bytes"] for a in assets),"failures":len(r["failures"]),"pending":len(r["pending"]),"sources":len(r["sources"]),"map_failures":sum(".map" in f["url"] for f in r["failures"]),"edges":len(r["edges"]),"js_parse_failures":[c["url"] for c in m if c["parse_error"]],"module_declarations":len(mods),"unique_module_ids":len({x["id"] for x in mods}),"lazy_ids":len(lazy),"runtime_resolved_ids":len(resolved),"runtime_available_ids":len(available),"observed_lazy_unavailable":sorted(lazy-available),"routes":routes,"css":css,"api_path_candidates":sorted({p for x in mods for p in x["route_candidates"] if p.startswith("/api/")})}
(root/"summary-v2.json").write_text(json.dumps(out,indent=2))
print("SUMMARY_V2",json.dumps(out))
