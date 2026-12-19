#!/usr/bin/env python3
"""Turn a ZoomInfo Sales export CSV into an Eden lead sheet CSV (references/sheet-format.md).

usage: python3 -I clean_export.py <export.csv> <out.csv> --ref BD-FL --source "ZoomInfo export 2026-12-08" [--owner "Evan"] [--clients references/client-exclusions.md]

Prints counts only. Never prints a phone number, email or name. Columns are found by meaning, not position, because
ZoomInfo renames export headers from time to time. If a required column is missing it stops and lists the headers it saw.
"""
import csv, json, re, sys, argparse

ALIASES = {
    "first": [r"^first ?name$"], "last": [r"^last ?name$"], "full": [r"^(full |contact )?name$"],
    "title": [r"^job ?title$", r"^title$"],
    "mobile": [r"^mobile( phone)?( number)?$", r"^cell"],
    "direct": [r"^direct (phone|dial)( number)?$", r"^direct$"],
    "email": [r"^(business |work )?email( address)?$"],
    "company": [r"^company( name)?$"],
    "industry": [r"^primary industry$", r"^industry$"],
    "pcity": [r"^person city$", r"^contact city$", r"^city$"], "pstate": [r"^person state$", r"^contact state$", r"^state$"],
    "ccity": [r"^company city$"], "cstate": [r"^company state$"],
    "linkedin": [r"linkedin"], "zoominfo": [r"zoominfo contact profile url", r"^zoominfo (profile|url)"],
    "dnc": [r"(mobile.*)?(dnc|do not call)"],
}
REQUIRED = ["title", "company", "mobile"]
OUT = ["Ref", "#", "Tier", "Name", "Mobile", "Mobile source", "Direct", "Phone notes", "Business email", "Title", "Company", "Company type", "Trade",
       "City", "State", "Time Zone", "LinkedIn", "ZoomInfo profile", "In Crelate", "Fit note", "Source", "Note", "Owner"]
STATES = {"alabama": "AL", "alaska": "AK", "arizona": "AZ", "arkansas": "AR", "california": "CA", "colorado": "CO", "connecticut": "CT", "delaware": "DE", "district of columbia": "DC", "florida": "FL", "georgia": "GA", "hawaii": "HI", "idaho": "ID", "illinois": "IL", "indiana": "IN", "iowa": "IA", "kansas": "KS", "kentucky": "KY", "louisiana": "LA", "maine": "ME", "maryland": "MD", "massachusetts": "MA", "michigan": "MI", "minnesota": "MN", "mississippi": "MS", "missouri": "MO", "montana": "MT", "nebraska": "NE", "nevada": "NV", "new hampshire": "NH", "new jersey": "NJ", "new mexico": "NM", "new york": "NY", "north carolina": "NC", "north dakota": "ND", "ohio": "OH", "oklahoma": "OK", "oregon": "OR", "pennsylvania": "PA", "rhode island": "RI", "south carolina": "SC", "south dakota": "SD", "tennessee": "TN", "texas": "TX", "utah": "UT", "vermont": "VT", "virginia": "VA", "washington": "WA", "west virginia": "WV", "wisconsin": "WI", "wyoming": "WY"}
TZ = {**{s: "EST" for s in "CT DE DC FL GA IN ME MD MA MI NH NJ NY NC OH PA RI SC VT VA WV KY".split()},
      **{s: "CST" for s in "AL AR IL IA KS LA MN MS MO NE ND OK SD TN TX WI".split()},
      **{s: "MST" for s in "AZ CO ID MT NM UT WY".split()}, **{s: "PST" for s in "CA NV OR WA".split()}, "AK": "AKST", "HI": "HST"}
TIER1 = r"\b(vp|vice president|svp|evp|coo|chief operating|director of (construction|operations)|president)\b"
TIER2 = r"\b(director|general superintendent|operations manager|senior project manager|project executive)\b"
SUBS = r"\b(homes|homebuilder|home builder|residential|plumbing|electric(al)?|mechanical|hvac|roofing|drywall|painting|landscap\w*|masonry|flooring)\b"

def norm(s): return re.sub(r"[^a-z0-9]", "", (s or "").lower())
def find(headers):
    m = {}
    for k, pats in ALIASES.items():
        for h in headers:
            if any(re.search(p, h.strip().lower()) for p in pats) and h not in m.values():
                m[k] = h; break
    return m
def clients(path):
    """Bullets under '## Clients' in references/client-exclusions.md, parentheses dropped."""
    if not path: return []
    names, on = [], False
    for line in open(path, encoding="utf-8"):
        if line.startswith("## "): on = line.strip().lower() == "## clients"; continue
        if on and line.lstrip().startswith("- "): names.append(re.sub(r"\(.*?\)", "", line.strip()[2:]).strip())
    if not names: sys.exit(f"No client bullets found under '## Clients' in {path}")
    return [norm(n) for n in names if norm(n)]
def state2(s):
    s = (s or "").strip()
    return s.upper() if len(s) == 2 else STATES.get(s.lower(), s)

def main():
    a = argparse.ArgumentParser(); a.add_argument("src"); a.add_argument("out"); a.add_argument("--ref", required=True); a.add_argument("--source", required=True)
    a.add_argument("--owner", default=""); a.add_argument("--clients", default=""); o = a.parse_args()
    with open(o.src, encoding="utf-8-sig", newline="") as f: rows = list(csv.DictReader(f))
    if not rows: sys.exit("The export is empty.")
    m = find(rows[0].keys())
    missing = [k for k in REQUIRED if k not in m] + ([] if ("first" in m and "last" in m) or "full" in m else ["name"])
    if missing: sys.exit(f"Missing columns: {missing}. Headers seen: {list(rows[0].keys())}")
    cl = clients(o.clients); g = lambda r, k: (r.get(m[k]) or "").strip() if k in m else ""
    out, seen, c = [], set(), {"exportRows": len(rows), "clientStaffRemoved": 0, "duplicatesRemoved": 0, "noMobile": 0, "dnc": 0, "subOrHomebuilderFlagged": 0, "officeLocationUsed": 0, "tier": {1: 0, 2: 0, 3: 0}}
    for r in rows:
        name = g(r, "full") or f"{g(r, 'first')} {g(r, 'last')}".strip(); co = g(r, "company"); title = g(r, "title")
        if any(x and x in norm(co) for x in cl): c["clientStaffRemoved"] += 1; continue
        li = g(r, "linkedin"); key = norm(li) if "linkedin.com/in/" in li.lower() else norm(name) + "|" + norm(co)
        if key in seen: c["duplicatesRemoved"] += 1; continue
        seen.add(key)
        city, st, note = g(r, "pcity"), state2(g(r, "pstate")), []
        if not city and not st: city, st = g(r, "ccity"), state2(g(r, "cstate")); note.append("office location"); c["officeLocationUsed"] += 1
        tier = 1 if re.search(TIER1, title, re.I) else 2 if re.search(TIER2, title, re.I) else 3
        c["tier"][tier] += 1
        dnc = bool(re.search(r"^(y|yes|true|1|dnc)", g(r, "dnc"), re.I)) if "dnc" in m else False
        if dnc: c["dnc"] += 1
        mobile = g(r, "mobile")
        if not mobile: c["noMobile"] += 1
        if re.search(SUBS, f"{co} {g(r, 'industry')}", re.I): note.append("check: sub or homebuilder?"); c["subOrHomebuilderFlagged"] += 1
        if not li: li = "https://www.linkedin.com/search/results/people/?keywords=" + re.sub(r"\s+", "%20", f"{name} {co}".strip())
        out.append({"Tier": tier, "Name": name, "Mobile": mobile, "Mobile source": "ZoomInfo export" if mobile else "", "Direct": g(r, "direct"),
                    "Phone notes": "DNC" if dnc else "", "Business email": g(r, "email"), "Title": title, "Company": co, "Company type": "", "Trade": "",
                    "City": city, "State": st, "Time Zone": TZ.get(st, ""), "LinkedIn": li, "ZoomInfo profile": g(r, "zoominfo"), "In Crelate": "",
                    "Fit note": "", "Source": o.source, "Note": "; ".join(note), "Owner": o.owner})
    out.sort(key=lambda x: (x["Tier"], x["Company"].lower(), x["Name"].lower()))
    for i, x in enumerate(out, 1): x["Ref"] = f"{o.ref}-{i:03d}"; x["#"] = i
    with open(o.out, "w", encoding="utf-8", newline="") as f:
        w = csv.DictWriter(f, fieldnames=OUT); w.writeheader(); w.writerows(out)
    c["sheetRows"] = len(out)
    print(json.dumps(c))

if __name__ == "__main__": main()
