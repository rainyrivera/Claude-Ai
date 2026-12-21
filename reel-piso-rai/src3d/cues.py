import re as _re
def _n(s): return _re.sub(r'[¿?¡!.,:…;"«»]','',s.lower())
def Q(st,n=1):
    ws=[_n(w) for w in st.split()]; c=0
    for i in range(len(WORDS)-len(ws)+1):
        if all(_n(WORDS[i+j]['w'])==ws[j] for j in range(len(ws))):
            c+=1
            if c==n: return WORDS[i]['s']
    print('Q?',st); return 9999
def PE():
    for i in range(1,9):
        try: add(buzz(.35,90),T('pero',i),.22)
        except Exception: pass
    for i in range(1,9):
        try: x=T('entonces',i); add(whoosh(.45),x-.3,.25); add(chime(1046),x,.22)
        except Exception: pass
def FIN():
    for k in range(5): add(pop_(700+k*120),Q('Felicidades')+k*.12,.3)
    for k in range(3): add(pop_(600+k*80),Q('Dime en los')+.35+k*.22,.3)
PE()
add(rumble(2.5),Q('Pero cada vez')+.2,.12); add(splash(1.),Q('se vuelve un'),.2)
for k in range(6): add(crunch(),Q('Primero sacas')+.3+k*.4,.12)
add(crunch(),Q('la tierra se'),.25)
add(rumble(1.),Q('Entonces echas una')+.3,.15)
for k in range(10): add(clunk(),Q('y la compactas')+k*.25,.1)
for k in range(4): add(clunk(),Q('Entonces pones formaletas')+.4+k*.3,.18)
add(clickb(),Q('y una malla')+.4,.25)
add(rumble(2.2),Q('y echas unos')+.2,.15)
add(crunch(),Q('y se cuartea'),.2)
add(splash(2.),Q('Entonces lo mojas')+.4,.15)
FIN()
