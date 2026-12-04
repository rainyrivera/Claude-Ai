for w in ['uno','dos','tres','cuatro','cinco','seis']:
    add(whoosh(.45),T(w)-.4,.25); add(chime(1046),T(w)-.1,.25)
add(bubbles(1.2),T('detergente'),.3); add(buzz(.4,90),T('contrario'),.3); add(clunk(),T('daño'),.35)
add(hum(3,80),T('uno'),.15); add(pop_(800),T('mugre'),.25); add(bubbles(1),T('flotando'),.25)
add(tick(),T('envase'),.3); add(bubbles(2),T('espuma'),.35); add(tapestop(),T('amortigua'),.3)
add(boom(),T('suscríbete'),.3); add(pop_(900),T('suscríbete')+.05,.4)
add(splash(.8),T('enjuague'),.3); add(buzz(.4,100),T('alcanza'),.25)
for k,w in enumerate(['tiesa','pegajosa','manchitas','pica']):
    add(pop_(600+k*90),T(w),.25)
add(crunch(),T('bacterias'),.25); add(buzz(.6,70),T('olor'),.25)
add(rumble(1.5),T('bomba'),.35); add(clunk(),T('averías'),.3)
for k,w in enumerate(['medida','menos','tope','abierta','mes']):
    add(chime(1046+k*90),T(w),.25)
add(splash(.6),T('caliente'),.2)
for k in range(3):
    add(pop_(600+k*80),T('comentarios')+.35+k*.22,.3)
