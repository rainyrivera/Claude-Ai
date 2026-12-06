for n in range(1,6):
    add(buzz(.35,90),T('pero',n),.22)
for n in range(1,6):
    add(whoosh(.45),T('entonces',n)-.3,.25); add(chime(1046),T('entonces',n),.22)
add(hum(2,90),T('aire'),.15); add(tapestop(),T('chiquito'),.3); add(pop_(800),T('tamaño'),.3)
add(chime(1318),T('btu'),.25); add(pop_(600),T('dieciséis'),.3); add(hum(1.5,70),T('compresor'),.2)
add(rise(1,300,900),T('factura'),.25); add(pop_(900),T('veinticuatro'),.3); add(whoosh(.6),T('abierta'),.3)
add(clunk(),T('cierras'),.35); add(crunch(),T('polvo'),.25); add(splash(.8),T('lavas'),.25)
add(rise(1,300,800),T('sol'),.2); add(pop_(700),T('matas'),.3); add(clunk(),T('sombra'),.3)
add(splash(.4),T('gotea'),.3); add(chime(1318),T('técnico'),.25)
for k in range(5):
    add(pop_(700+k*120),T('felicidades')+k*.12,.3)
for k in range(3):
    add(pop_(600+k*80),T('comentarios')+.35+k*.22,.3)
