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
add(hum(1.5,70),.3,.12); add(clunk(),Q('Entonces después de')+1.2,.25); add(clunk(),Q('Entonces buscas el filtro')+.6,.3)
for k in range(3): add(pop_(700+k*150),Q('Ahí se quedan')+.4+k*.4,.25)
add(splash(.8),Q('Pero ahora la ropa'),.2); add(pop_(850),Q('Entonces usas la medida'),.25)
add(rise(2,200,600),Q('Pero cuando centrifuga'),.2); add(clunk(),Q('Entonces la nivelas'),.3)
FIN()
