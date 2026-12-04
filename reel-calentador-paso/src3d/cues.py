for w in ['uno','dos','tres','cuatro','cinco','seis']:
    add(whoosh(.45),T(w)-.4,.25); add(chime(1046),T(w)-.1,.25)
add(clickb(),T('máximo'),.3); add(hum(3,60),T('prendido'),.2); add(tick(),T('factura'),.3)
add(clunk(),T('tanque'),.25); add(zap(.4),T('electricidad'),.3); add(hum(2,90),T('resistencia'),.25)
add(clickb(),T('prende'),.35); add(clickb(),T('apaga'),.35)
add(boom(),T('suscríbete'),.3); add(pop_(900),T('suscríbete')+.05,.4)
add(rise(1,800,300),T('enfriando'),.2); add(clickb(),T('prender'),.3)
for k in range(8):
    add(tick(),T('día',2)+k*.25,.2)
add(splash(1.2),T('ducha'),.3); add(buzz(.4,100),T('tibia'),.25)
add(rise(.8,300,1000),T('rápido'),.2); add(buzz(.5,80),T('quema'),.3)
for k,w in enumerate(['cincuenta','aíslalo','cortas','sarro']):
    add(chime(1046+k*90),T(w),.25)
add(zap(.3),T('juntas'),.3)
for k in range(3):
    add(pop_(600+k*80),T('comentarios')+.35+k*.22,.3)
