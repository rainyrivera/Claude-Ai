for n in range(1,5):
    add(buzz(.35,90),T('pero',n),.22)
for n in range(1,5):
    add(whoosh(.45),T('entonces',n)-.3,.25); add(chime(1046),T('entonces',n),.22)
add(boom(),T('apagón'),.3); add(hum(1.5),T('marquesina'),.18); add(tapestop(),T('monóxido'),.3)
add(whoosh(.5),T('afuera'),.25); add(pop_(900),T('metros'),.3); add(clunk(),T('enchufe'),.3)
add(zap(),T('retroalimentación'),.3); add(zap(),T('poste'),.3); add(clunk(),T('transferencia'),.3)
add(chime(1318),T('separa'),.25); add(tapestop(),T('ahoga'),.3); add(pop_(800),T('vatios'),.3)
add(splash(.6),T('gasolina'),.25); add(rise(1,300,900),T('caliente'),.22); add(chime(1318),T('guardas'),.25)
for k in range(5):
    add(pop_(700+k*120),T('felicidades')+k*.12,.3)
for k in range(3):
    add(pop_(600+k*80),T('comentarios')+.35+k*.22,.3)
