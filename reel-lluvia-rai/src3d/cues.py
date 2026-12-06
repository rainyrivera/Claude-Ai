for n in range(1,6):
    add(buzz(.35,90),T('pero',n),.22)
for n in range(1,6):
    add(whoosh(.45),T('entonces',n)-.3,.25); add(chime(1046),T('entonces',n),.22)
add(splash(1.2),T('desagüe'),.2); add(chime(1318),T('gratis'),.25); add(crunch(),T('polvo'),.25)
add(pop_(800),T('separador'),.3); add(splash(.6),T('limpia'),.25); add(buzz(1,300),T('larvas'),.15)
add(clunk(),T('tapa'),.3); add(pop_(900),T('malla'),.3); add(splash(.8),T('desborda'),.3)
add(pop_(850),T('filtro'),.3); add(rise(1,300,900),T('algas'),.2); add(clunk(),T('sombra'),.3)
add(tapestop(),T('tomar'),.3); add(pop_(700),T('inodoro'),.3); add(chime(1318),T('desinfectarla'),.25)
add(splash(.8),T('sobrante'),.25)
for k in range(5):
    add(pop_(700+k*120),T('felicidades')+k*.12,.3)
for k in range(3):
    add(pop_(600+k*80),T('comentarios')+.35+k*.22,.3)
