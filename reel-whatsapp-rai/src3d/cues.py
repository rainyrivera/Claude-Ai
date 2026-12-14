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
add(pop_(1500),Q('Pero un día')+.6,.25); add(chime(1046),Q('Es un código'),.2)
add(whoosh(1.),Q('Ese código es')+.3,.22)
for k in range(5): add(pop_(1100+k*80),Q('y le pide')+.4+k*.25,.15)
add(tapestop(),Q('Y ese mensaje'),.2)
add(buzz(.4,110),Q('Entonces ese código')+.4,.22)
add(whoosh(.8),Q('Pero y si alguien')+.5,.2)
add(clickb(),Q('Ajustes'),.3); add(clickb(),Q('Ajustes Cuenta')+.7,.3); add(clickb(),Q('Verificación en dos pasos',2),.3); add(chime(1318),Q('Verificación en dos pasos',2)+.6,.22)
add(buzz(.5,100),Q('y no pueden'),.22)
add(tapestop(),Q('Pero y si ya'),.2)
for k in range(6): add(clickb(),Q('Entonces vuelves')+.8+k*.33,.2)
add(chime(1568),Q('Entonces vuelves')+3,.2)
add(pop_(1300),Q('Y avisas')+.4,.22)
FIN()
