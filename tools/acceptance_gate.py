#!/usr/bin/env python3
"""Independent acceptance evaluation; successful test execution is not parity."""
import json,sys
from pathlib import Path
def evaluate(rows):
    expected={(p,w) for p in ("/","/work","/about","/blueprintlab","/changelog","/status") for w in (390,1440)}
    results=[]
    for row in rows:
        a=row.get("original",{});b=row.get("reconstruction",{});am=a.get("metrics",{});bm=b.get("metrics",{})
        checks={}
        checks["http"]=a.get("status")==b.get("status")==200 and a.get("finalPath")==b.get("finalPath")==row.get("route")
        checks["no_local_runtime_errors"]=b.get("errors")==[] and bm.get("overflow") is False
        for key in ("headingCount","links","buttons","images","navCount"):
            x,y=am.get(key),bm.get(key)
            checks[key]=isinstance(x,int) and isinstance(y,int) and abs(x-y)<=max(1,x*.1)
        x,y=am.get("scrollHeight"),bm.get("scrollHeight")
        checks["scrollHeight"]=isinstance(x,int) and isinstance(y,int) and abs(x-y)<=max(10,x*.1)
        checks["pixel_delta"]=isinstance(row.get("pixel_difference_percent"),(int,float)) and row["pixel_difference_percent"]<=1
        # Any blocked requests or missing content make visual equivalence unproven.
        checks["unrestricted_original"]=a.get("failed")==0 and a.get("errors")==[]
        results.append({"route":row.get("route"),"width":row.get("width"),"checks":checks,"pass":all(checks.values())})
    complete={(r["route"],r["width"]) for r in results}==expected and len(results)==len(expected)
    return {"coverage_complete":complete,"pairs":len(results),"passed":sum(r["pass"] for r in results),"parity":"PASS" if complete and all(r["pass"] for r in results) else "FAIL_OR_UNVERIFIED","thresholds":{"structural_relative":.1,"pixel_percent":1},"results":results}
if __name__=="__main__":
    p=Path(sys.argv[1] if len(sys.argv)>1 else "recovery-output/browser-comparison.json")
    r=evaluate(json.loads(p.read_text())["output"])
    out=p.with_name("acceptance-gate.json");out.write_text(json.dumps(r,indent=2))
    print("ACCEPTANCE_GATE",json.dumps({k:v for k,v in r.items() if k!="results"}))
    sys.exit(0 if r["parity"]=="PASS" else 2)
