for w in ['uno','dos','tres','cuatro','cinco','seis']:
    add(whoosh(.45),T(w)-.4,.25); add(chime(1046),T(w)-.1,.25)
add(tapestop(),T('lento'),.3); add(buzz(.4,90),T('compañía'),.25)
add(zap(.4),T('cable'),.25); add(rise(.8,400,1200),T('invisibles'),.25)
for k in range(5):
    add(pop_(900+k*80),T('antenas')+k*.3,.15)
add(splash(.6),T('piedra'),.2); add(tapestop(),T('débiles'),.25)
add(clunk(),T('paredes'),.35); add(clunk(),T('espejos'),.3); add(buzz(.5,80),T('gritando'),.3)
add(boom(),T('suscríbete'),.3); add(pop_(900),T('suscríbete')+.05,.4)
add(hum(2.5,95),T('calienta')-.5,.2); add(buzz(.6,120),T('congela'),.35); add(tapestop(),T('congela'),.3)
for k in range(3):
    add(pop_(500+k*120),T('vecinos')+k*.25,.25)
add(buzz(.6,70),T('carros'),.25)
for k in range(6):
    add(tick(),T('repetir')+k*.2,.2)
add(whoosh(.6),T('saca'),.3); add(rise(.8,300,900),T('alto'),.25); add(chime(1175),T('alto')+.6,.3)
add(chime(1318),T('reinícialo'),.3); add(clickb(),T('prueba'),.3)
for k in range(3):
    add(pop_(600+k*80),T('comentarios')+.35+k*.22,.3)
