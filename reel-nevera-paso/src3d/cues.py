for w in ['uno','dos','tres','cuatro','cinco','seis']:
    add(whoosh(.45),T(w)-.4,.25); add(chime(1046),T(w)-.1,.25)
add(clunk(),T('pegadita'),.3); add(buzz(.5,90),T('doble'),.3); add(tick(),T('factura'),.3)
add(hum(4,70),T('gas'),.18); add(bubbles(1.2),T('refrigerante'),.25); add(rise(.8,900,300),T('traga'),.25)
add(clunk(),T('compresor'),.3); add(hum(3,55),T('aprieta')-.2,.3)
add(boom(),T('suscríbete'),.3); add(pop_(900),T('suscríbete')+.05,.4)
add(whoosh(.6),T('condensador'),.25); add(rise(.8,300,900),T('suelta'),.2)
add(tapestop(),T('atrapado'),.35); add(buzz(.6,80),T('prendido'),.3); add(tick(),T('cara'),.3)
add(whoosh(.5),T('estufa'),.25); add(chime(1400),T('sol'),.2); add(crunch(),T('polvo'),.25); add(clunk(),T('puerta'),.3)
add(whoosh(.7),T('sepárala'),.35); add(chime(1175),T('centímetros'),.3); add(whoosh(.5),T('aléjala'),.25); add(chime(1318),T('límpiale'),.3)
for k in range(3):
    add(pop_(600+k*80),T('comentarios')+.35+k*.22,.3)
