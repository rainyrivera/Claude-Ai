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
add(splash(1.5),Q('Si pones una')+.2,.12); add(buzz(.8,140),Q('te sube la'),.2)
add(whoosh(.6),Q('Enrollas una'),.2)
for k in range(4): add(pop_(800+k*90),Q('Enrollas una')+.3+k*.25,.2)
add(rise(1.2),Q('Lo negro absorbe'),.15)
add(whoosh(1.5),Q('Pero el viento'),.25)
add(clunk(),Q('Entonces la metes')+.5,.25); add(whoosh(.5),Q('y la tapas'),.2); add(chime(1318),Q('y el calor se'),.2)
add(clunk(),Q('Entonces pones un')+.6,.28); add(bubbles(2.5),Q('El agua caliente es'),.15)
add(tapestop(),Q('Pero de noche'),.2); add(whoosh(.6),Q('Entonces forras')+.3,.2)
add(buzz(.6,520),Q('Y cuidado'),.18)
FIN()
