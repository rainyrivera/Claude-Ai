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
add(bubbles(2.2),Q('corre y corre'),.2); add(splash(1.),Q('Una fuga'),.15)
for k in range(4): add(pop_(1100+k*60),Q('echas unas gotas')+.4+k*.3,.2)
add(tapestop(),Q('tienes una fuga'),.22)
add(crunch(),Q('Con el tiempo'),.2); add(clunk(),Q('Entonces cierras')+.5,.3); add(splash(1.),Q('vacías el tanque'),.2)
add(pop_(800),Q('cambias el sapito'),.3); add(bubbles(1.6),Q('y se sale'),.2)
add(clunk(),Q('Entonces bajas')+.4,.25); add(clunk(),Q('porque la cadena'),.22)
add(clickb(),Q('Entonces le dejas')+.5,.25)
FIN()
