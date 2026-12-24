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
add(splash(.8),Q('Pero sale sin')+.3,.1)
add(rise(1.4,300,700),Q('Entonces subes el')+.2,.15); add(splash(2.),Q('Cada metro')+.8,.12)
add(crunch(),Q('se dobla'),.25); add(clunk(),Q('se dobla')+.3,.25)
for k in range(4): add(clunk(),Q('Entonces haces cuatro')+.3+k*.15,.18)
add(rumble(1.5),Q('Entonces haces cuatro')+1.4,.12); add(clunk(),Q('y arriba una losa')+.3,.25)
add(tapestop(),Q('no llega hasta'),.18); add(hum(2.,140),Q('Entonces pones una bomba')+.4,.08)
add(splash(2.),Q('el tanque se desborda'),.15); add(pop_(700),Q('Entonces le pones un flotador')+.5,.25); add(clickb() if 'clickb' in globals() else pop_(900),Q('apaga la bomba'),.3)
add(buzz(1.5,560),Q('Pero el tanque destapado')+.4,.06); add(clunk(),Q('Entonces lo tapas')+.3,.25)
FIN()
