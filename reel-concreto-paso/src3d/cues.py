for w in ['uno','dos','tres','cuatro','cinco','seis']:
    add(whoosh(.45),T(w)-.4,.25); add(chime(1046),T(w)-.1,.25)
add(splash(1),T('agua'),.3); add(crunch(),T('grietas'),.4); add(hum(3,55),T('uno'),.15)
for k,w in enumerate(['cemento','arena','piedra']):
    add(pop_(700+k*120),T(w),.3)
add(bubbles(1.5),T('reacciona'),.25); add(rise(1.2,400,1300),T('cristales'),.25); add(clunk(),T('endurecen'),.3)
add(buzz(.5,90),T('error'),.3); add(splash(.8),T('corra'),.3)
add(boom(),T('suscríbete'),.3); add(pop_(900),T('suscríbete')+.05,.4)
add(bubbles(1.2),T('suelta'),.25); add(rise(1.5,300,1200),T('evapora'),.25)
add(tapestop(),T('huecos'),.35); add(crunch(),T('esponja'),.3)
add(splash(1.5),T('lluvia'),.3); add(rumble(2),T('óxido'),.3); add(crunch(),T('raja'),.5); add(boom(),T('raja')+.2,.3)
for k,w in enumerate(['dosificación','aditivo','húmedo']):
    add(chime(1046+k*90),T(w),.25)
add(clunk(),T('ingeniero',2),.3)
for k in range(3):
    add(pop_(600+k*80),T('comentarios')+.35+k*.22,.3)
