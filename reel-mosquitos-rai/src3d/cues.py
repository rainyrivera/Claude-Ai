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
for k in range(3): add(buzz(1.,300+k*40),Q('Pero los mosquitos siguen')+k*.6,.07)
add(bubbles(1.2),Q('El mosquito del'),.18)
for k in range(4): add(splash(.6),Q('Una vez a')+.3+k*.35,.15)
add(crunch(),Q('Ahí adentro'),.2); add(clunk(),Q('Entonces lo tapas')+.8,.3)
add(splash(.8),Q('Pero cambias'),.2); add(bubbles(1.2),Q('y a la semana'),.2)
for k in range(6): add(clickb(),Q('Entonces cuando')+.6+k*.25,.15)
add(buzz(1.2,320),Q('Pero los mosquitos de'),.08); add(whoosh(.6),Q('Entonces pones')+.4,.22); add(clunk(),Q('y les reparas'),.2)
FIN()
