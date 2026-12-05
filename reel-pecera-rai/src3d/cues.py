for n in range(1,6):
    add(buzz(.35,90),T('pero',n),.22)
for n in range(1,6):
    add(whoosh(.45),T('entonces',n)-.3,.25); add(chime(1046),T('entonces',n),.22)
add(bubbles(1.5),T('bomba'),.3); add(bubbles(1),T('burbujas'),.25); add(chime(1318),T('oxigenación'),.25)
add(crunch(),T('veneno'),.3); add(clunk(),T('filtro'),.3); add(tick(),T('semanas'),.3); add(chime(1175),T('ciclar'),.3)
add(splash(1),T('llave'),.25); add(zap(.3),T('cloro'),.25); add(bubbles(.8),T('acondicionador'),.25)
add(rise(1,300,900),T('algas'),.2); add(whoosh(.6),T('sombra'),.25); add(clunk(),T('tapa'),.3); add(splash(.6),T('cambias'),.2)
for k in range(5):
    add(pop_(700+k*120),T('felicidades')+k*.12,.3)
for k in range(3):
    add(pop_(600+k*80),T('comentarios')+.35+k*.22,.3)
