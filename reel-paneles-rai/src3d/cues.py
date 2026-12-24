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
for k in range(4): add(clunk(),Q('Si pones paneles')+.3+k*.25,.2)
add(zap(),Q('Pero los conectas')+.6,.25); add(tapestop(),Q('y no prende'),.2)
add(clunk(),Q('Entonces pones un inversor')+.3,.25); add(hum(1.5,120),Q('porque los paneles'),.06)
add(tapestop(),Q('Pero llega la noche'),.2); add(clunk(),Q('Entonces agregas baterías')+.4,.25)
add(buzz(1.,200),Q('se sobrecargan'),.18); add(clunk(),Q('Entonces pones un controlador')+.3,.25)
add(rise(1.2,300,700),Q('Pero al mediodía'),.12); add(whoosh(1.4),Q('para que les corra'),.18)
add(buzz(.6,180),Q('baja la producción'),.15); add(whoosh(.8),Q('Entonces los pones donde')+.2,.2)
FIN()
