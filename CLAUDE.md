# Preferencias del usuario (videos y guiones)

- Responder en español, breve y claro; el usuario no quiere leer mucho.
- Ser exacto y escéptico: verificar datos con búsqueda y citar fuentes; decir con honestidad lo que no se pudo hacer.
- Para cualquier video, reel, TikTok o guion: seguir la skill `.claude/skills/reel-3d-animado/SKILL.md`
  (estilo 3D con personajes, textos y audio aprobados en `reel-eyaculacion-precoz/`). Partir de ese estilo
  y mejorarlo según lo que pida el usuario; no entregar animaciones 2D planas.
  Mismos personajes y estilo, pero escenarios y situaciones nuevos en cada video, hechos para su guion/voz.
- Guiones: gancho fuerte en el segundo 0, lenguaje cotidiano, nada genérico. Formato actual: Estilo C (escalada: "Si… ya tienes…" → "Pero…" → "Así que…", final "Enhorabuena…" + pregunta).
- Cuenta "Así funciona con Rai": formato actual (desde 2026-11-28) = **Estilo D "Paso a paso por dentro"**
  (`.claude/skills/reel-3d-animado/estilo-paso-a-paso.md`, ref. `referencias/estilo-paso-a-paso-olla.mp4`):
  guion que SIEMPRE empieza "Si pones…", explica paso a paso qué pasa por dentro, y dura SIEMPRE más de 1:10.
- Formato anterior (desde 2026-11-21) = **Estilo C "Escalada 3D"**,
  ver `.claude/skills/reel-3d-animado/estilo-escalada.md` y `referencias/estilo-escalada-balcon.mp4`.
  Estilo B (construcción en corte, `plantilla-construccion/`) solo si el usuario lo pide.
  TODOS los videos llevan marca de agua "Así funciona con Rai" arriba a la derecha y cierre.
- Desde 2026-11-28: entregar UN SOLO video por tema (cierre único ¡SÍGUEME! + botón "SEGUIR · SUSCRIBIRSE", vale para todas las redes;
  enviar solo el `_9x16.mp4`). Descripciones (redes y YouTube: título, descripción, etiquetas) SIEMPRE en bloques de código
  separados, listos para copiar con un clic.
- Desde 2026-12-05: personaje fijo = **Rai Técnico** (`personaje-rai/personaje.js`, `makeRai(THREE,{traje:'mecanico'})`, imagen `rai_opcion3_mecanico.png`):
  mono naranja reflectivo, gorra gris al revés, cinturón de herramientas, llave gigante. Sale en todos los videos (inicio, momentos clave y cierre).
  Referencia de estructura: `referencias/analisis-casa-perro.md` (escalada "Si pones… ya tienes…" → problemas y arreglos → "Felicidades, aprendiste a…").
- Desde 2026-12-05 (pedido de Rainy): los guiones NO dicen "Paso uno, paso dos…". Estructura de la referencia de la casa para perro (2 M de vistas):
  "Si pones X, ya tienes Y." → "Pero…" (falta algo, se ve el problema) → "Entonces…" (arreglo) → "Pero…" → "Entonces…" … → "Felicidades, aprendiste a…" + pregunta.
  En pantalla no usar el chip "PASO N"; cada "Pero" es un problema nuevo y cada "Entonces" un arreglo que se construye.
- Desde 2026-12-06: el dominio `elevenlabsusercontent.com` ya está permitido → generar audio en ElevenLabs y bajarlo con curl (preview_url de creative_get_generations), sin pedirle los mp3 a Rainy. Alinear con `align2.py 1.0` (por palabras), no con `align.py`.
