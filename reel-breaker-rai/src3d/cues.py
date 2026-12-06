for n in range(1,5):
    add(buzz(.35,90),T('pero',n),.22)
for n in range(1,4):
    add(whoosh(.45),T('entonces',n)-.3,.25); add(chime(1046),T('entonces',n),.22)
add(clunk(),T('dispara'),.35); add(hum(2),T('corriente'),.18); add(rise(1.2,200,700),T('calienta'),.25)
add(tapestop(),T('ablanda'),.3); add(zap(),T('chispa'),.4); add(boom(),T('quema'),.35)
add(clunk(),T('aviso'),.3); add(pop_(800),T('repartes'),.3); add(pop_(950),T('diferentes'),.3)
add(chime(1318),T('grueso'),.25); add(buzz(.6,120),T('quemado'),.25); add(chime(1568),T('electricista'),.25)
for k in range(5):
    add(pop_(700+k*120),T('felicidades')+k*.12,.3)
for k in range(3):
    add(pop_(600+k*80),T('comentarios')+.35+k*.22,.3)
