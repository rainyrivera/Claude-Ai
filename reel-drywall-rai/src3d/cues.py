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
for k in range(5): add(clunk(),Q('Pero hacer una pared')+.3+k*.2,.12)
add(clunk(),Q('Primero atornillas')+.4,.22); add(clunk(),Q('y otro en el techo'),.22)
add(clunk(),Q('Pero el riel solo')+1.2,.3)
for k in range(11): add(clunk(),Q('Entonces metes postes')+.2+k*.12,.1)
add(rumble(1.5),Q('Entonces lo rellenas')+.2,.1)
for k in range(8): add(pop_(900),Q('Ahora atornillas')+.3+k*.3,.18)
add(whoosh(.6),Q('Entonces les pones cinta')+.3,.15); add(crunch(),Q('la lijas'),.15); add(whoosh(.8),Q('y la pintas'),.15)
add(crunch(),Q('no la aguanta'),.25); add(clunk(),Q('Entonces antes de cerrar')+.5,.25)
FIN()
