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
add(splash(.6),Q('Entonces haces la prueba')+1.5,.2)
for k in range(4): add(pop_(900+k*120),Q('Si salen burbujas')+k*.2,.25)
add(buzz(.6,90),Q('Nunca lo pruebes'),.3); add(crunch(),Q('Pero la fuga era'),.3); add(clunk(),Q('Entonces la cambias'),.3)
add(rise(1,300,800),Q('Pero ahora la llama'),.2); add(chime(1318),Q('La llama buena'),.25); add(clunk(),Q('Pero pusiste el cilindro'),.25)
add(whoosh(.8),Q('Entonces lo pones'),.25); add(boom(),Q('Y si un día'),.25); add(whoosh(1),Q('abres puertas'),.25)
FIN()
