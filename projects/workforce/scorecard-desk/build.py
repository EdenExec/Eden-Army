import sys
PEOPLE=[("evan","Evan","EM"),("noah","Noah","NF"),("andrew","Juice","AJ"),("bridger","Bridger","BS"),("nick","Nick","NL"),("kev","Kev","KW"),("evanm","Evan M","EMI")]
t=open(sys.argv[1]).read()
for slug,name,init in PEOPLE:
    open(f"{sys.argv[2]}/{slug}.html","w").write(t.replace("__SLUG__",slug).replace("__NAME__",name).replace("__INIT__",init))
