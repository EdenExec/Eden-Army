#!/usr/bin/env python3
"""Cloud fallback render (route 2): gTTS voices, free.
Usage: REQUESTS_CA_BUNDLE=/root/.ccr/ca-bundle.crt python3 render_gtts.py <episode dir>
GUIDE lines use tld 'com' (US), KID lines tld 'co.uk'. Stitch: 350 ms between turns,
1.5 s at '---', loudnorm. Writes <dir>/<slug>-episode-gtts.mp3."""
import pathlib, subprocess, sys, time
from concurrent.futures import ThreadPoolExecutor
from gtts import gTTS
ep = pathlib.Path(sys.argv[1]); seg = ep / "gtts_segments"; seg.mkdir(exist_ok=True)
TLD = {"GUIDE": "com", "KID": "co.uk"}
lines = []
for raw in (ep / "script.md").read_text().splitlines():
    s = raw.strip()
    if s == "---": lines.append(("BREAK", ""))
    elif s.startswith("GUIDE:"): lines.append(("GUIDE", s[6:].strip()))
    elif s.startswith("KID:"): lines.append(("KID", s[4:].strip()))
def job(i):
    role, text = lines[i]
    f = seg / f"{i:04d}.mp3"
    if role == "BREAK" or f.exists(): return
    for a in range(5):
        try:
            gTTS(text.replace("...", ", "), lang="en", tld=TLD[role]).save(str(f)); return
        except Exception:
            time.sleep(2 ** a)
    raise RuntimeError(f"line {i} failed")
with ThreadPoolExecutor(6) as ex: list(ex.map(job, range(len(lines))))
sil = {}
for d in (0.35, 1.5):
    p = seg / f"sil_{d}.mp3"
    subprocess.run(["ffmpeg","-y","-loglevel","error","-f","lavfi","-i","anullsrc=r=24000:cl=mono","-t",str(d),"-b:a","64k",str(p)], check=True)
    sil[d] = p
parts = []
for i, (role, _) in enumerate(lines):
    if role == "BREAK": parts.append(sil[1.5]); continue
    parts += [seg / f"{i:04d}.mp3", sil[0.35]]
lst = seg / "list.txt"; lst.write_text("".join(f"file '{p.resolve()}'\n" for p in parts))
out = ep / f"{ep.name}-episode-gtts.mp3"
subprocess.run(["ffmpeg","-y","-loglevel","error","-f","concat","-safe","0","-i",str(lst),"-af","loudnorm=I=-16:TP=-1.5:LRA=11","-ar","44100","-ac","1","-b:a","56k",str(out)], check=True)
d = subprocess.run(["ffprobe","-v","error","-show_entries","format=duration","-of","csv=p=0",str(out)],capture_output=True,text=True).stdout.strip()
print(f"wrote {out.name} {float(d)/60:.1f} min")
