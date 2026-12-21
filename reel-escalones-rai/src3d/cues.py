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
add(splash(1.5),Q('Si pones la')+.2,.1); add(whoosh(.5),Q('Pero para entrar')+.3,.2); add(clunk(),Q('Pero para entrar')+1.4,.25)
add(rise(.8,500,900),Q('Mides la altura'),.15)
for k in range(4): add(pop_(800+k*100),Q('y la divides')+.3+k*.25,.2)
add(clunk(),Q('la gente se')+.2,.3)
for k in range(3): add(chime(900+k*200),Q('Entonces todos miden')+.2+k*.15,.12)
add(splash(1.2),Q('Pero el concreto líquido')+.3,.15)
add(whoosh(.6),Q('Entonces armas formaletas')+.2,.2); add(clunk(),Q('Entonces armas formaletas')+.9,.25)
for k in range(4): add(clunk(),Q('y las amarras')+k*.18,.15)
add(crunch(),Q('Pero el concreto solo')+.5,.25)
add(clunk(),Q('Entonces adentro pones')+.7,.25); add(rumble(2),Q('y rellenas con'),.15)
for k in range(5): add(clunk(),Q('apisonando para que')+k*.3,.12)
add(splash(1.5),Q('Pero cuando llueve'),.15)
add(splash(2.5),Q('Entonces le pasas')+.3,.08)
FIN()
