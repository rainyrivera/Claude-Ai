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
add(whoosh(.5),Q('Pero al abrirla choca')+.2,.15); add(clunk(),Q('Pero al abrirla choca')+.9,.3)
add(clunk(),Q('Primero atornillas')+.4,.2)
add(rumble(1.2),Q('la puerta se va'),.1); add(chime(1318),Q('bien derechito'),.18)
add(clunk(),Q('Después le pones')+.8,.22); add(clunk(),Q('y la cuelgas'),.25)
add(whoosh(.4),Q('Pero abajo')+.3,.12); add(whoosh(.4),Q('Pero abajo')+.9,.12); add(clunk(),Q('Entonces pones una guía')+.4,.22)
add(whoosh(.7),Q('Pero al abrirla rápido')+.3,.2); add(clunk(),Q('se sale del riel'),.3)
add(clunk(),Q('Entonces le pones topes')+.5,.22); add(pop_(900),Q('Entonces le pones una manija')+.5,.25)
FIN()
