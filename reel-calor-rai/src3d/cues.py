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
add(hum(2.5,70),Q('adentro es un'),.15); add(rise(1.4,200,500),Q('El sol calienta'),.15)
add(whoosh(.8),Q('Entonces pintas')+.3,.22); add(chime(1318),Q('El blanco rebota'),.2)
add(whoosh(.6),Q('Entonces cierras')+.4,.25)
add(whoosh(1.2),Q('Entonces haces')+.4,.25); add(whoosh(1.2),Q('para que el'),.2)
add(buzz(.4,100),Q('y entra aire'),.2)
add(rise(1.,400,900),Q('Y el abanico'),.18)
FIN()
