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
add(splash(1.4),.3,.15); add(bubbles(1.6),Q('Pero el agua empieza')+.5,.18)
add(rumble(1.),Q('Ahí adentro se'),.15); add(splash(.8),Q('El aceite de'),.18)
add(crunch(),Q('se pone duro'),.2)
add(splash(.8),Q('Entonces el aceite usado')+.4,.18); add(clunk(),Q('y lo botas'),.25)
add(clickb(),Q('Entonces le pones')+.5,.25); add(clunk(),Q('y los restos van')+.6,.2)
add(clunk(),Q('Entonces pones una cubeta')+.5,.22); add(clickb(),Q('lo desenroscas'),.25); add(splash(.6),Q('lo limpias'),.2); add(clickb(),Q('y lo vuelves'),.25)
add(splash(2.),Q('Entonces una vez')+.6,.15); add(whoosh(1.2),Q('y la dejas bajar'),.25); add(bubbles(1.5),Q('y la dejas bajar')+.3,.2)
FIN()
