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
add(clickb(),Q('prendes la luz'),.3)
for k in range(8): add(clickb(),Q('y salen corriendo')+k*.12,.08)
add(clunk(),Q('y sacas la'),.22)
for k in range(5): add(pop_(1300),Q('Una gotera')+k*.45,.12)
add(clunk(),Q('Entonces arreglas')+.5,.22)
add(splash(1.4),Q('Pero con el spray')+.2,.12)
for k in range(6): add(pop_(900+k*40),Q('Entonces usas gel')+.8+k*.3,.18)
add(splash(1.2),Q('Pero le echas'),.12); add(whoosh(.6),Q('El olor las'),.2)
add(whoosh(.8),Q('Entonces el spray')+.4,.22)
add(whoosh(.5),Q('Entonces sellas')+.4,.2); add(whoosh(.5),Q('Entonces sellas')+1.2,.2)
FIN()
