for w in ['uno','dos','tres','cuatro','cinco','seis']:
    add(whoosh(.45),T(w)-.4,.25); add(chime(1046),T(w)-.1,.25)
add(pop_(700),T('plancha')-.2,.3); add(pop_(820),T('cafetera')-.2,.3); add(pop_(940),T('microondas')-.2,.3)
add(crunch(),T('derretida'),.35); add(boom(),T('peor'),.3)
add(hum(3,60),T('corriente'),.2); add(pop_(1000),T('poquita'),.25); add(rise(.8,200,800),T('muchísima'),.25)
add(splash(.6),T('manguera'),.2); add(buzz(.5,90),T('pasaste'),.35)
add(boom(),T('suscríbete'),.3); add(pop_(900),T('suscríbete')+.05,.4)
add(hum(3,110),T('calienta')-.3,.25); add(rise(1,300,900),T('cobre'),.2)
add(zap(.5),T('cortocircuito'),.45); add(zap(.3),T('chispa'),.4); add(rumble(2),T('incendio')-.3,.35)
add(clunk(),T('breaker'),.35); add(tapestop(),T('peor',2),.3); add(clunk(),T('regleta',6),.3)
add(whoosh(.6),T('directo'),.3); add(chime(1175),T('pequeñas'),.3); add(chime(1318),T('protección'),.3); add(clickb(),T('toca'),.3)
for k in range(3):
    add(pop_(600+k*80),T('comentarios')+.35+k*.22,.3)
