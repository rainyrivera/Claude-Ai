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
add(splash(2.),Q('Pero empieza a llover'),.12)
add(rumble(.8),Q('Entonces haces un tendedero')+.6,.12); add(clunk(),Q('Paras dos postes'),.22); add(clunk(),Q('Paras dos postes')+.3,.22)
add(clunk(),Q('Entonces les pones un travesaño')+.3,.22)
for k in range(5): add(whoosh(.3),Q('y amarras varias')+k*.2,.12)
add(tapestop(),Q('se caen hacia'),.18)
for k in range(5): add(pop_(900+k*60),Q('Entonces les pones un tensor')+.3+k*.1,.18)
add(splash(2.),Q('Pero sigue sin techo'),.12); add(clunk(),Q('Entonces le pones una lámina')+.6,.25)
add(whoosh(2.),Q('Entonces lo pones donde')+.2,.15)
FIN()
