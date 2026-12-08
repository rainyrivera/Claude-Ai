import re as _re
def _n(s): return _re.sub(r'[¿?¡!.,:…;"«»]','',s.lower())
def Q(st,n=1):
    ws=[_n(w) for w in st.split()]; c=0
    for i in range(len(WORDS)-len(ws)+1):
        if all(_n(WORDS[i+j]['w'])==ws[j] for j in range(len(ws))):
            c+=1
            if c==n: return WORDS[i]['s']
    print('Q?',st); return 9999
for s in ['Pero esa electricidad','Pero compraste','Pero llegan las siete','Pero las baterías no','Pero ahora conectas todo','Pero los cables que usaste','Pero todavía falta algo','Pero ahora a las tres','Pero los pusiste','Pero todavía falta la pregunta','Pero ahora quieres que','Pero viene un viento','Pero pasan los meses','Pues no']:
    add(buzz(.35,90),Q(s),.22)
for s in ['Entonces pones un inversor','Entonces escoges','Entonces le pones baterías','Entonces revisas','Entonces conectas en orden','Entonces usas el cable','Entonces conectas la estructura','Entonces cuidas','Entonces los inclinas','Entonces sacas tu factura','Entonces decides','Entonces los anclas','Entonces los limpias']:
    add(whoosh(.45),Q(s)-.3,.25); add(chime(1046),Q(s),.22)
add(whoosh(.8),Q('y cómo sale')-.3,.3); add(rise(1.2,300,900),Q('empuja los electrones'),.2); add(whoosh(.8),Q('Pero compraste')-.3,.25)
add(tapestop(),Q('Pero llegan las siete'),.3); add(zap(),Q('Pero ahora conectas todo')+.6,.35); add(rise(1.2,200,700),Q('el cable se calienta'),.22)
add(clunk(),Q('Y entre cada parte'),.3); add(clunk(),Q('Y entre cada parte')+1.2,.3)
for k in range(3): add(pop_(900+k*150),Q('Y si hasta aquí')+k*.25,.3)
add(clunk(),Q('Y si hasta aquí')+2.2,.35)
add(whoosh(.6),Q('Entonces sacas tu factura')-.3,.25)
for s in ['son ciento cincuenta horas','Trescientos entre ciento','Con paneles de cuatrocientos','seiscientos entre ciento','son diez paneles']: add(pop_(850),Q(s),.3)
add(chime(1318),Q('Así de simple'),.25)
for k in range(5): add(pop_(700+k*100),Q('Haz la prueba')+.4+k*.5,.25)
add(whoosh(1.2),Q('Pero viene un viento'),.35); add(clunk(),Q('Entonces los anclas'),.3); add(splash(1),Q('Entonces los limpias'),.25)
for k in range(5): add(pop_(700+k*120),Q('Felicidades')+k*.12,.3)
for k in range(3): add(pop_(600+k*80),Q('Ahora dime en los')+.35+k*.22,.3)
