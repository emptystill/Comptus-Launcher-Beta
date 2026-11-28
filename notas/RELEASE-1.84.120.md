# Comptus 1.84.120

## Rendimiento en el overlay
- El overlay muestra el uso de **CPU, GPU, RAM y VRAM** del equipo, con barras que cambian a amarillo al 70 % y a rojo al 90 %.
- Junto a la GPU aparece su **temperatura**.
- Debajo se ve lo que gasta **el juego**: CPU, GPU, RAM y VRAM de sus procesos.
- Se lee directamente de Windows, de las mismas fuentes que el Administrador de tareas, sin abrir procesos nuevos. Solo se consulta con el overlay abierto.
- Se puede quitar en Configuración > Overlay y capturas.

## Accesos directos de juegos
- Clic derecho en un juego instalado > **«Crear acceso directo…»**, en el escritorio o en el menú Inicio (carpeta «Comptus»).
- El acceso directo lleva el icono del juego y lo abre **a través de Comptus**. Así cuenta el tiempo jugado y se activan el modo juego y el overlay.
- Si Comptus está cerrado, arranca en la bandeja y abre el juego directamente.

## Tiempo jugado de Epic y Xbox
- Comptus lee el tiempo jugado que guardan Epic y Xbox en tu cuenta, igual que ya hacía con Steam. Se usa el mayor entre el de la tienda y el que mide Comptus.
- En Xbox es el tiempo de toda tu cuenta, así que puede incluir lo jugado en consola.

## Sincronizar entre PCs (nuevo)
- En Configuración > Sistema eliges una carpeta en la nube: OneDrive con un botón, o cualquier otra (Google Drive, Dropbox, red…). En el otro PC eliges la misma.
- Se comparten:
  - de cada juego: favoritos, ocultos, estados, notas y etiquetas;
  - colecciones, temas y ajustes de aspecto;
  - tiempo jugado y sesiones.
- No se comparten las rutas de cada PC, las sesiones de Epic y Xbox ni las claves de API.
- Funciona sin servidor: cada PC escribe solo su propio archivo, así que no hay conflictos en la nube.
- Viene desactivada. Es una función nueva, todavía sin probar entre dos PCs reales; si notas algo raro, avísame.
