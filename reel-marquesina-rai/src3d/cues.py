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
add(buzz(1.,200),Q('Pero el sol le')+.2,.12); add(splash(2.),Q('y la lluvia'),.15)
for k in range(4): add(clunk(),Q('Marcas cuatro esquinas')+.3+k*.25,.2)
for k in range(4): add(crunch(),Q('y abres hoyos')+k*.25,.15)
for k in range(4): add(clunk(),Q('Pero si entierras')+k*.15,.2)
add(whoosh(1.4),Q('Pero si entierras')+1.2,.25); add(boom(),Q('el viento los')+.6,.2)
add(rumble(1.),Q('Entonces echas concreto')+.3,.15)
add(clunk(),Q('Entonces los unes')+.4,.28); add(clunk(),Q('Entonces los unes')+.7,.28)
for k in range(5): add(clunk(),Q('y encima pones correas')+.2+k*.2,.18)
add(splash(1.5),Q('el agua se queda'),.15)
for k in range(6): add(pop_(900+k*60),Q('y atornillas las')+.3+k*.15,.18)
add(splash(2),Q('Pero el agua cae'),.18); add(whoosh(.6),Q('Entonces le pones')+.2,.2); add(whoosh(1.5),Q('Y por el'),.2)
FIN()
