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
add(rumble(2.5),.2,.12); add(splash(1.),Q('sale una gotera'),.25)
for k in range(6): add(pop_(1200),Q('sale una gotera')+.5+k*.5,.12)
add(splash(1.2),Q('se quedó empozada'),.2)
add(rise(1.2,300,700),Q('Entonces le das')+.3,.2); add(bubbles(1.5),Q('para que el'),.2)
add(clunk(),Q('Los desagües están'),.25); add(whoosh(.6),Q('Entonces los limpias')+.3,.25); add(splash(1.2),Q('Entonces los limpias')+.8,.2)
add(buzz(.4,100),Q('Pero la gotera'),.22); add(crunch(),Q('Hay grietas'),.25)
add(zap(.4),Q('Entonces limpias y')+.4,.2); add(whoosh(.8),Q('y después le pones'),.22)
add(clunk(),Q('que la revise'),.22)
FIN()
