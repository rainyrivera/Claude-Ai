# Personaje "Rai" (presentador de "Así funciona con Rai")
- `personaje.js`: `makeRai(THREE, { traje: 'ingeniero' | 'cientifico' })` → grupo 3D (≈3,2 de alto, pies en y=0).
  Controles: `userData.setPose({ brazoD, brazoI, cabeza })`, `setCara('feliz'|'sorpresa'|'explica')`, `parpadeo(t)`.
- Opciones: `rai_opcion1_ingeniero.png` (casco amarillo, chaleco reflectivo, plano) y `rai_opcion2_cientifico.png` (bata, lentes de seguridad, matraz).
- Regla (2026-12-05): sale en todos los videos: al inicio (presenta el problema), cuando ayude a explicar y al final (cierre).
- Imágenes: `ver.html?t=ingeniero|cientifico` + `shot.js` (python3 -m http.server 8830).
