for w,n in [('uno',1),('dos',1),('tres',1),('cuatro',1),('cinco',1),('seis',2),('siete',1)]:
    add(whoosh(.45),T(w,n)-.4,.25); add(chime(1046),T(w,n)-.1,.25)
add(buzz(.5,90),T('amarillas'),.3); add(bubbles(1.5),T('salir'),.3); add(tapestop(),T('pudrir'),.3); add(splash(.8),T('huecos'),.3)
add(clunk(),T('ladrillo'),.35); add(pop_(800),T('sustrato'),.3); add(pop_(950),T('compost'),.3)
add(whoosh(.6),T('oscura'),.25); add(chime(1318),T('seis'),.3)
add(boom(),T('suscríbete'),.3); add(pop_(900),T('suscríbete')+.05,.4)
add(rise(1.2,300,1000),T('evapora'),.25); add(chime(1175),T('temprano'),.3); add(splash(.6),T('temprano')+.3,.2)
add(pop_(700),T('vasito'),.3); add(pop_(850),T('hondos'),.3); add(pop_(1000),T('anchos'),.3)
add(whoosh(.6),T('perro'),.25); add(clunk(),T('elevado'),.35); add(crunch(),T('bichitos'),.3); add(bubbles(1),T('jabón'),.3)
for k in range(3):
    add(pop_(800+k*120),T('semanas')+k*.3,.3)
for k in range(5):
    add(pop_(700+k*120),T('felicidades')+k*.12,.3)
for k in range(3):
    add(pop_(600+k*80),T('comentarios')+.35+k*.22,.3)
