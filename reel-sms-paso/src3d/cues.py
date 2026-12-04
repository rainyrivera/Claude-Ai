for w in ['uno','dos','tres','cuatro','cinco','seis']:
    add(whoosh(.45),T(w)-.4,.25); add(chime(1046),T(w)-.1,.25)
add(pop_(900),T('datos'),.3); add(tapestop(),T('vaciarte'),.35); add(buzz(.5,80),T('vaciarte')+.3,.25)
add(pop_(1200),T('texto'),.3); add(pop_(1100),T('texto')+.12,.25); add(clickb(),T('enlace'),.3)
for k in range(8):
    add(pop_(800+k*60),T('miles')+.2+k*.12,.15)
add(boom(),T('cae'),.3); add(whoosh(.5),T('igualita'),.25); add(buzz(.5,110),T('copia'),.35)
add(boom(),T('suscríbete'),.3); add(pop_(900),T('suscríbete')+.05,.4)
add(clickb(),T('nombre'),.25); add(clickb(),T('chiquita'),.25); add(tick(),T('dólares'),.3)
add(zap(.4),T('interesan'),.3); add(buzz(.5,90),T('código',2),.3)
for k in range(6):
    add(tick(),T('compras')+k*.15,.25)
add(rise(.8,300,1200),T('rapidísimo'),.25)
for k,w in enumerate(['toques','oficial','nunca','alertas','llama','bloquea']):
    add(chime(1046+k*70),T(w),.25)
for k in range(3):
    add(pop_(600+k*80),T('comentarios')+.35+k*.22,.3)
