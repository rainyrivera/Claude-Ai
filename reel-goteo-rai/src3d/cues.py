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
add(splash(3.),.4,.08)
add(clunk(),Q('Subes un tanque')+.3,.22); add(splash(1.),Q('el agua baje'),.12)
add(crunch(),Q('tapa los huequitos'),.18); add(clunk(),Q('Entonces le pones un filtro')+.4,.22)
for k in range(3): add(whoosh(.4),Q('Luego sacas')+1+k*.3,.15)
add(splash(1.2),Q('se ahogan'),.15)
for k in range(8): add(pop_(900+k*40),Q('Entonces le pones un gotero')+.3+k*.12,.15)
add(rise(1.2,400,900),Q('Pero al sol'),.1); add(rumble(1.),Q('Entonces tapas la tierra')+.3,.12)
add(splash(1.8),Q('se inunda'),.15); add(tick() if 'tick' in globals() else pop_(1200),Q('le pones un temporizador'),.25)
FIN()
