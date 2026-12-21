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
add(pop_(800),Q('Entonces haces un')+.5,.25); add(crunch(),Q('A cada botella')+.3,.2); add(crunch(),Q('A cada botella')+.8,.2)
add(splash(1.),Q('Pero el agua se queda')+.3,.15)
for k in range(3): add(pop_(1000),Q('Entonces le haces')+.4+k*.3,.2)
add(whoosh(.8),Q('Entonces pasas una')+.3,.2)
for k in range(4): add(clunk(),Q('y las cuelgas')+.3+k*.3,.15)
add(splash(2.5),Q('Pero cuando riegas'),.12); add(splash(3),Q('Entonces el agua que'),.12)
add(crunch(),Q('Pero la tierra del')+.6,.2); add(rumble(1.2),Q('Entonces la mezclas')+.3,.12)
for k in range(4): add(pop_(900+k*120),Q('Y siembras cosas')+.4+k*.4,.2)
FIN()
