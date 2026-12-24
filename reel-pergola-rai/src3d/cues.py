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
add(buzz(1.,200),Q('Pero a las dos')+.4,.12)
for k in range(4): add(clunk(),Q('Primero marcas')+.3+k*.2,.15)
for k in range(4): add(crunch(),Q('y abres hoyos')+k*.2,.15)
add(crunch(),Q('se pudren'),.22)
for k in range(4): add(rumble(.4),Q('Entonces los paras')+.3+k*.15,.1)
for k in range(4): add(clunk(),Q('Entonces los paras')+1.4+k*.15,.2)
add(clunk(),Q('se tambalean'),.2); add(clunk(),Q('Entonces los unes')+.4,.25); add(clunk(),Q('Entonces los unes')+.7,.25)
for k in range(4): add(clunk(),Q('y en las esquinas')+.3+k*.15,.15)
for k in range(8): add(clunk(),Q('Entonces encima pones')+.3+k*.24,.12)
add(whoosh(1.),Q('Entonces le das sellador')+.2,.12); add(rise(2.5,300,700),Q('y le siembras'),.1)
FIN()
