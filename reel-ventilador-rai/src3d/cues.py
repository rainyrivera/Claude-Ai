for w in ['uno','dos','tres','cuatro','cinco','seis','siete']:
    add(whoosh(.45),T(w)-.4,.25); add(chime(1046),T(w)-.1,.25)
add(hum(4,80),T('cara'),.15); add(buzz(.4,100),T('cree'),.25)
add(whoosh(.6),T('mueve'),.25); add(hum(2,60),T('motor'),.25)
add(rise(1.2,300,900),T('techo'),.2); add(rise(1,300,1000),T('sube'),.25); add(tapestop(),T('atrapado'),.3)
add(whoosh(.8),T('volteas'),.35); add(whoosh(1),T('calle'),.3)
add(boom(),T('suscríbete'),.3); add(pop_(900),T('suscríbete')+.05,.4)
add(whoosh(1.2),T('cruzada'),.3); add(pop_(800),T('dos',2),.3)
add(chime(1175),T('metro'),.3); add(buzz(.5,90),T('mediodía'),.3); add(chime(1318),T('tarde',2),.3)
add(clickb(),T('bombillos'),.4); add(whoosh(.8),T('brisa'),.3)
for k in range(5):
    add(pop_(700+k*120),T('felicidades')+k*.12,.3)
for k in range(3):
    add(pop_(600+k*80),T('comentarios')+.35+k*.22,.3)
