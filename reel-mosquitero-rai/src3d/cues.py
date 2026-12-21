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
add(buzz(3.5,560),Q('Pero también entran')+.3,.06)
add(rise(.8,500,900),Q('Mides el hueco')+.2,.15); add(rise(.8,500,900),Q('y de arriba'),.15)
add(clunk(),Q('Pero si el marco')+.6,.3); add(buzz(2,560),Q('y si queda pequeño')+.4,.05)
for k in range(4): add(whoosh(.35),Q('Entonces cortas cuatro')+.3+k*.25,.15)
for k in range(4): add(clunk(),Q('y los unes')+k*.2,.2)
add(crunch(),Q('Pero la malla floja')+1.3,.2); add(buzz(1.5,560),Q('Pero la malla floja')+1.4,.05)
for k in range(7): add(clunk(),Q('y la grapas')+.2+k*.08,.1)
for k in range(7): add(clunk(),Q('el lado contrario')+k*.08,.1)
add(buzz(2,560),Q('Pero quedan rendijas')+.3,.05)
add(whoosh(.8),Q('Entonces le pegas')+.2,.15)
add(whoosh(.6),Q('Entonces le pones dos')+1.6,.2); add(whoosh(.6),Q('Entonces le pones dos')+2.9,.2)
FIN()
