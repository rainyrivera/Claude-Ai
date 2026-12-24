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
add(rumble(2.5),.5,.08)
for k in range(7): add(clunk(),Q('Armas un tubo')+.3+k*.25,.15)
add(rise(1.5,200,500),Q('la leña entra'),.12)
add(rumble(1.2),Q('Entonces lo rodeas')+.4,.15)
add(tapestop(),Q('se ahoga'),.2); add(clunk(),Q('Entonces le pones una parrillita')+.4,.2); add(whoosh(1.),Q('para que el aire'),.15)
add(clunk(),Q('Pero la olla')+.3,.25); add(tapestop(),Q('no respira'),.18)
for k in range(3): add(clunk(),Q('Entonces la apoyas')+.4+k*.2,.18)
add(rumble(2.),Q('Así la leña'),.12)
FIN()
