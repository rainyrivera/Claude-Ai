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
add(clickb(),.6,.2); add(clickb(),1.4,.2)
add(tapestop(),Q('Pero al mes'),.25); add(crunch(),Q('Eso es moho'),.25)
add(whoosh(.8),Q('Entonces abres')+.3,.22)
add(rumble(1.2),Q('Esa humedad sube'),.2); add(bubbles(1.4),Q('y la pintura'),.18)
for k in range(10): add(clunk(),Q('Entonces le pones')+.4+k*.22,.12)
add(splash(1.2),Q('la mancha crece'),.2); add(bubbles(1.5),Q('Ahí el agua'),.2)
add(zap(.4),Q('Entonces arreglas')+.6,.2); add(whoosh(.5),Q('limpias y vuelves'),.22)
add(buzz(.4,100),Q('la mancha vuelve'),.22)
FIN()
