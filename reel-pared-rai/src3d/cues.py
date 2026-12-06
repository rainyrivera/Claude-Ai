for n in range(1,7):
    add(buzz(.35,90),T('pero',n),.22)
for n in range(1,7):
    add(whoosh(.45),T('entonces',n)-.3,.25); add(chime(1046),T('entonces',n),.22)
for k in range(6):
    add(clunk(),.5+k*.45,.18)
add(tapestop(),T('asienta'),.3); add(crunch(),T('raja'),.35); add(clunk(),T('cimiento'),.3)
add(splash(.6),T('chupa'),.2); add(crunch(),T('desmorona'),.3); add(splash(1),T('mojas'),.25)
add(boom(),T('temblor'),.35); add(crunch(),T('dominó'),.35); add(clunk(),T('huecos'),.3)
add(tapestop(),T('dobla'),.3); add(clunk(),T('columnas'),.3); add(clunk(),T('viga'),.3)
add(chime(1318),T('cinturón'),.25); add(crunch(),T('raja',2),.3); add(splash(1),T('húmedo'),.22)
add(chime(1318),T('ingeniero'),.25)
for k in range(5):
    add(pop_(700+k*120),T('felicidades')+k*.12,.3)
for k in range(3):
    add(pop_(600+k*80),T('comentarios')+.35+k*.22,.3)
