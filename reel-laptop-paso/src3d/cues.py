for w in ['uno','dos','tres','cuatro','cinco','seis']:
    add(whoosh(.45),T(w)-.4,.25); add(chime(1046),T(w)-.1,.25)
add(clickb(),T('conectada'),.3); add(buzz(.4,100),T('sobrecarga'),.25)
add(hum(3,90),T('cargador'),.2); add(zap(.3),T('enchufe'),.25)
add(bubbles(1.2),T('partículas'),.2); add(whoosh(.5),T('regresan'),.25)
add(clickb(),T('corta'),.35); add(chime(1318),T('directo'),.25)
add(boom(),T('suscríbete'),.3); add(pop_(900),T('suscríbete')+.05,.4)
add(clunk(),T('resorte'),.35); add(tapestop(),T('desgasta'),.25)
add(rise(1,300,900),T('calor'),.25); add(buzz(.5,80),T('rejillas'),.3); add(hum(2,70),T('combinación'),.25)
add(chime(1175),T('ochenta'),.3)
for k,w in enumerate(['optimizada','conservación','umbral']):
    add(pop_(800+k*100),T(w),.25)
add(clickb(),T('actívala'),.4)
for k,w in enumerate(['mesa','sol','rato']):
    add(chime(1046+k*90),T(w),.25)
for k in range(3):
    add(pop_(600+k*80),T('comentarios')+.35+k*.22,.3)
