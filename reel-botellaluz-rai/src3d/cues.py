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
add(clickb() if 'clickb' in globals() else pop_(900),Q('Pero prender el')+.4,.3)
add(splash(1.),Q('Entonces llenas una')+.6,.15); add(crunch(),Q('y la metes')+.2,.2); add(clunk(),Q('y la metes')+1.,.22)
add(rise(1.2,500,1200),Q('El agua dobla'),.15); add(chime(1568),Q('por todo el cuarto'),.2)
add(bubbles(1.2),Q('se pone verde'),.15); add(splash(.6),Q('Entonces le echas')+.4,.15)
add(splash(2.),Q('Pero cuando llueve'),.12); add(clunk(),Q('Entonces le pones un collar')+.4,.22)
add(crunch(),Q('se rompe'),.2); add(pop_(800),Q('Entonces le pones una tapita')+.5,.25); add(tapestop(),Q('Y ojo'),.2)
FIN()
