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
add(tapestop(),Q('Pero se va')+.3,.22)
add(pop_(700),Q('Buscas dos ollas')+.4,.25); add(pop_(820),Q('una más pequeña'),.25)
add(clunk(),Q('Pero si metes')+.6,.3)
add(rumble(.8),Q('Entonces echas arena')+.3,.15); add(clunk(),Q('en el centro')+.4,.25)
add(rumble(1.5),Q('Entonces llenas el')+.3,.15); add(splash(1.4),Q('y la mojas'),.15)
add(rise(1.5,400,1000),Q('El agua se evapora'),.12)
add(buzz(.8,180),Q('Pero el sol'),.15); add(whoosh(.6),Q('Entonces la tapas')+.2,.2); add(whoosh(1.5),Q('donde corra el'),.18)
add(splash(1.4),Q('Entonces le echas')+.3,.15); add(buzz(.5,520),Q('no para carne'),.2)
FIN()
