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
add(rumble(2.5),Q('Pero cada vez')+.2,.12); add(buzz(1.2,320),Q('y se llena'),.08)
for k in range(7): add(crunch(),Q('Abres una')+.3+k*.45,.12)
add(splash(.8),Q('el agua no corre'),.15)
add(whoosh(.6),Q('Entonces forras')+.4,.2)
add(rumble(1.),Q('Entonces echas grava')+.3,.15); add(clunk(),Q('y encima un')+.6,.25)
add(splash(2.5),Q('El agua entra'),.18)
add(rumble(1.2),Q('Entonces cubres')+.3,.15); add(whoosh(.5),Q('doblas la'),.2); add(pop_(900),Q('y pones la grama')+.5,.25)
FIN()
