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
add(splash(3.),.2,.12)
add(crunch(),Q('Es el sarro'),.22)
add(splash(1.),Q('Entonces llenas')+.6,.18); add(bubbles(2.),Q('y la dejas'),.2)
for k in range(8): add(clickb(),Q('Entonces los frotas')+.6+k*.18,.12)
add(splash(2.),Q('y abres el'),.18)
add(clickb(),Q('Entonces desenroscas')+.5,.25); add(splash(.8),Q('y lo limpias'),.18)
add(clunk(),Q('Revisa que')+.5,.25); add(splash(2.5),Q('Revisa que')+1.6,.12)
FIN()
