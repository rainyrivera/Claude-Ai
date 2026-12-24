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
for k in range(4): add(pop_(1300),Q('Primero buscas')+.8+k*.5,.15)
add(crunch(),Q('se arranca'),.22); add(clunk(),Q('se arranca')+.4,.2)
add(clunk(),Q('Entonces pones un listón')+.4,.22)
for k in range(4): add(pop_(900),Q('con tornillos')+k*.2,.18)
add(clunk(),Q('Después pegas')+.8,.2); add(clunk(),Q('la tabla se cae')+.2,.3)
add(clunk(),Q('Entonces le pones dos cadenas')+.6,.22); add(whoosh(.5),Q('Pero cuando la subes')+.3,.15); add(clunk(),Q('se vuelve a caer'),.3)
add(pop_(1100),Q('Entonces le pones un pestillo')+.5,.25); add(crunch(),Q('se dobla'),.25)
FIN()
