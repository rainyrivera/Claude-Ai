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
add(tapestop(),Q('Pero en el cuarto'),.25); add(whoosh(.7),Q('Entonces lo subes'),.2); add(rise(1,300,900),Q('La señal sale'),.2)
add(zap(),Q('Pero ahora se corta'),.3); add(pop_(800),Q('Entonces lo alejas'),.25); add(clunk(),Q('Entonces le pones'),.3)
for k in range(3): add(pop_(600+k*80),Q('Pero el internet sigue')+.5+k*.3,.25)
add(chime(1318),Q('le cambias la contraseña'),.25)
FIN()
