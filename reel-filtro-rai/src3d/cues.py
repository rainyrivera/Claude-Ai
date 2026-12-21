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
add(splash(1.8),Q('Si pones un')+.2,.12)
add(whoosh(.6),Q('Cortas el fondo'),.2); add(crunch(),Q('Cortas el fondo')+.4,.2); add(pop_(700),Q('la pones boca'),.25)
add(pop_(900),Q('en el cuello'),.25); add(clunk(),Q('Entonces encima pones carbón')+.5,.25)
add(splash(1.),Q('Pero el agua arrastra'),.12)
add(rumble(.8),Q('Entonces encima pones arena')+.4,.15); add(rumble(.8),Q('después arena gruesa')+.2,.15)
for k in range(5): add(clunk(),Q('y arriba grava')+.1+k*.1,.15)
add(chime(1318),Q('Las capas van'),.2)
add(buzz(.8,220),Q('puede tener bacterias'),.18)
add(bubbles(3),Q('la hierves')+.8,.18)
FIN()
