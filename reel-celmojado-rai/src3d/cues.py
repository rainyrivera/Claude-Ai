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
add(splash(1.4),Q('Pero se te cae')+.8,.3); add(bubbles(1.2),Q('Pero se te cae')+1.2,.18)
add(zap(.6),Q('Con agua adentro'),.25); add(zap(.4),Q('Con agua adentro')+.9,.2)
add(clunk(),Q('Entonces lo apagas')+.3,.22); add(whoosh(.5),Q('y le quitas'),.22)
add(clickb(),Q('Pero lo pones')+.9,.25); add(crunch(),Q('Con el puerto')+.6,.15)
add(buzz(.4,110),Q('Entonces no lo cargas'),.2)
add(crunch(),Q('Pero lo metes')+.6,.2)
add(whoosh(.5),Q('Entonces lo secas')+.4,.2)
for k in range(5): add(clickb(),Q('le das golpecitos')+k*.2,.2)
add(whoosh(1.5),Q('y lo dejas')+.5,.12)
add(hum(1.6,180),Q('Pero y si le')+.6,.15)
add(buzz(.4,110),Q('Entonces no'),.2)
add(chime(1318),Q('Si no prende')+1.4,.2)
FIN()
