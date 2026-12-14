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
add(rumble(1.5),.3,.2)
add(clickb(),Q('y solo suena')+.5,.35); add(clickb(),Q('y solo suena')+1.2,.35)
add(tapestop(),Q('La batería está'),.22)
add(pop_(900),Q('las luces'),.22); add(pop_(1000),Q('la luz de'),.22); add(clunk(),Q('o el baúl'),.22)
add(tapestop(),Q('Unas luces')+1.5,.2)
add(crunch(),Q('Miras los bornes')+.4,.2)
for k in range(8): add(clickb(),Q('Entonces con el carro')+1+k*.2,.12)
add(clunk(),Q('y los aprietas'),.25)
add(hum(2.,80),Q('Pero sigue fallando'),.15)
add(rise(1.2,300,700),Q('Entonces que te'),.18)
add(whoosh(.8),Q('Toca cambiarla')-.2,.22); add(clunk(),Q('Toca cambiarla')+1.6,.3)
FIN()
