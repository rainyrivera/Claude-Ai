for n in range(1,6):
    add(buzz(.35,90),T('pero',n),.22)
for n in range(1,6):
    add(whoosh(.45),T('entonces',n)-.3,.25); add(chime(1046),T('entonces',n),.22)
add(whoosh(1.5),T('viento'),.35); add(crunch(),T('arranca'),.35); add(clunk(),T('concreto'),.35); add(chime(1318),T('cimiento'),.25)
add(splash(2),T('llueve'),.25); add(crunch(),T('dobla'),.35); add(splash(1),T('canaleta'),.25)
add(tapestop(),T('oxidan'),.3); add(rise(1,300,900),T('cocina'),.25); add(chime(1175),T('clara'),.25); add(clunk(),T('ingeniero'),.3)
for k in range(5):
    add(pop_(700+k*120),T('felicidades')+k*.12,.3)
for k in range(3):
    add(pop_(600+k*80),T('comentarios')+.35+k*.22,.3)
