#!/usr/bin/env python3
"""Emergency dedupe (2026-12-06): for each channel, group uploads by exact title.
Keep ONE copy per title (earliest already-public; else earliest scheduled). Every other copy
that is public or scheduled -> plain private (publishAt removed). Reversible; nothing deleted.
Tokens only from env (GitHub Secrets). DRY=1 prints the plan only."""
import os, json, urllib.request, urllib.parse, urllib.error
DRY = os.environ.get("DRY", "1") == "1"
def tok(rt):
    d = urllib.parse.urlencode({"refresh_token": rt, "client_id": os.environ["CID"], "client_secret": os.environ["CSEC"], "grant_type": "refresh_token"}).encode()
    return json.load(urllib.request.urlopen("https://oauth2.googleapis.com/token", d))["access_token"]
def get(url, t): return json.load(urllib.request.urlopen(urllib.request.Request(url, headers={"Authorization": "Bearer " + t})))
for ch in ("raat", "kahani"):
    rt = os.environ.get("YT_REFRESH_" + ch.upper(), "")
    if not rt: print("BLOCKED no secret", ch); continue
    t = tok(rt)
    up = get("https://www.googleapis.com/youtube/v3/channels?part=contentDetails,snippet&mine=true", t)["items"][0]
    print("CHANNEL", ch, up["snippet"]["title"])
    pl = up["contentDetails"]["relatedPlaylists"]["uploads"]; ids = []; pt = ""
    while True:
        r = get(f"https://www.googleapis.com/youtube/v3/playlistItems?part=contentDetails&maxResults=50&playlistId={pl}&pageToken={pt}", t)
        ids += [i["contentDetails"]["videoId"] for i in r["items"]]; pt = r.get("nextPageToken")
        if not pt: break
    vids = []
    for k in range(0, len(ids), 50):
        vids += get("https://www.googleapis.com/youtube/v3/videos?part=snippet,status&id=" + ",".join(ids[k:k+50]), t)["items"]
    print("TOTAL", ch, len(vids))
    by = {}
    for v in vids: by.setdefault(v["snippet"]["title"].strip(), []).append(v)
    n = 0
    for title, vs in by.items():
        if len(vs) < 2: continue
        live = [v for v in vs if v["status"]["privacyStatus"] == "public"]
        sched = [v for v in vs if v["status"]["privacyStatus"] == "private" and v["status"].get("publishAt")]
        live.sort(key=lambda v: v["snippet"]["publishedAt"]); sched.sort(key=lambda v: v["status"]["publishAt"])
        keep = (live or sched or [None])[0]
        kill = [v for v in live + sched if v is not keep]
        print(f"DUP x{len(vs)} keep={keep['id'] if keep else '-'} privatize={len(kill)} | {title[:70]}")
        for v in kill:
            st = v["status"]; body = {"id": v["id"], "status": {"privacyStatus": "private"}}
            for f in ("embeddable", "license", "publicStatsViewable", "selfDeclaredMadeForKids"):
                if f in st: body["status"][f] = st[f]
            if "selfDeclaredMadeForKids" not in body["status"] and "madeForKids" in st: body["status"]["selfDeclaredMadeForKids"] = st["madeForKids"]
            if DRY: n += 1; continue
            try:
                urllib.request.urlopen(urllib.request.Request("https://www.googleapis.com/youtube/v3/videos?part=status", json.dumps(body).encode(), method="PUT",
                    headers={"Authorization": "Bearer " + t, "Content-Type": "application/json"})); n += 1
            except urllib.error.HTTPError as e:
                print("FAIL", v["id"], e.code, e.read()[:200]); 
                if e.code == 403: print("STOP quota/forbidden"); break
    print("PRIVATIZED" if not DRY else "WOULD PRIVATIZE", ch, n)
