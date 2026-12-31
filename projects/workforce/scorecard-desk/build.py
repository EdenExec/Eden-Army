import sys
PEOPLE=[("evan","Evan","EM"),("noah","Noah","NF"),("andrew","Juice","AJ"),("bridger","Bridger","BS"),("nick","Nick","NL"),("kev","Kev","KW"),("evanm","Evan M","EMI"),("riley","Riley","RH"),("sadie","Sadie","SK"),("harrison","Harrison","HA")]
# riley, sadie, harrison added 31 Dec 2026 (Dean, per Kev's ask to duplicate the Vancouver desk).
# CAUTION: running this script regenerates every file in PEOPLE from the template, which would
# overwrite the hand-patched live desks (bridger, nick, kev, evanm carry edits not in the template
# per scorecard-desk/README.md). Generate new slugs with a standalone replace instead of a full rerun
# until the template catches up to the live patches.
t=open(sys.argv[1]).read()
for slug,name,init in PEOPLE:
    open(f"{sys.argv[2]}/{slug}.html","w").write(t.replace("__SLUG__",slug).replace("__NAME__",name).replace("__INIT__",init))
