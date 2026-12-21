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
for k in range(8): add(clunk(),Q('Pero se amontonan')+.2+k*.15,.1)
add(clunk(),Q('Entonces haces una')+.5,.25); add(chime(1318),Q('el sello'),.2)
add(buzz(.6,300),Q('tiene astillas'),.2)
add(hum(2.4,180) if 'hum' in globals() else buzz(2.4,180),Q('Entonces la lijas')+.1,.1)
add(buzz(1.3,240),Q('Entonces lo cortas')+.1,.12); add(whoosh(.8),Q('y cada mitad'),.2); add(clunk(),Q('y cada mitad')+1.3,.25)
for k in range(4): add(clunk(),Q('Pero los zapatos')+.5+k*.15,.15)
for k in range(4): add(clunk(),Q('Entonces le clavas')+.3+k*.3,.2)
add(whoosh(1.),Q('Entonces le das')+.3,.12)
add(clunk(),Q('Pero si la pones')+.5,.2); add(clunk(),Q('Pero si la pones')+1.,.2)
for k in range(4): add(pop_(800),Q('Entonces la fijas')+.5+k*.2,.2)
FIN()
