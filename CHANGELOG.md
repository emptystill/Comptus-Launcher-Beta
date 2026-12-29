# Comptus — historial de cambios

## Iconos de la interfaz
Todos los botones, menús y filtros usan iconos propios (SVG, en `renderer/ui-icons.js`) en lugar de emojis. Toman el **color de acento del tema**, así cambian solos al personalizar la interfaz (sobre botones de color de acento usan el color de su texto). Para añadir uno nuevo, agrégalo a `UI_ICONS` y úsalo como `[[nombre]]` en cualquier texto de botón. Los iconos de colecciones que eliges tú (emojis o imagen) se conservan; el de por defecto es una carpeta.

## Mis temas
En *Configuración → Apariencia* ajusta los cinco colores, y si quieres elige un fondo en la pestaña *Fondo* (tu imagen o un dibujo, con su oscurecido y desenfoque). Luego, en **Mis temas**, escribe un nombre y pulsa *Guardar tema actual*. Con la casilla *Incluir el fondo actual* marcada, el tema guarda también el fondo: al aplicarlo vuelven la imagen, el oscurecido y el desenfoque. Sin marcarla, solo guarda los colores y no toca tu fondo. Aparecen junto a los temas incluidos: un clic los aplica y la ✕ (al pasar el ratón) los borra. Guardar con un nombre que ya existe lo reemplaza. Se guardan en `settings.myThemes`. Si el archivo de imagen se mueve o se borra, el tema se aplica igual pero sin ese fondo.

## Logotipos automáticos
Los juegos de Steam (y los locales emparejados con uno de Steam) muestran su **logotipo oficial** en lugar del nombre en la cabecera de su página (`library_logo.png` de la CDN de Steam, con `logo.png` como respaldo; si no existe, se muestra el nombre). No hay que descargar nada: aparece solo. El menú 🔤 del juego permite elegir uno propio (manda sobre el de Steam), moverlo/redimensionarlo, o *Quitar logotipo* (se queda el nombre y no vuelve solo; *Usar el logotipo de Steam* lo restaura).

## Juegos dentro de cada colección
Cada colección con juegos tiene una flecha ▸ a la derecha en la barra lateral: al pulsarla se despliega la lista de sus juegos (en orden alfabético, los ocultos no salen y los no instalados se ven atenuados). Un clic en un juego abre su página (queda marcado mientras la ves) y el clic derecho abre su menú. Se recuerda qué colecciones dejaste abiertas.

**Desplegar con un clic:** pulsar directamente una colección o una biblioteca con «Instalados / No instalados» la abre y muestra su contenido; pulsarla otra vez (mientras la estás viendo) la cierra. La flecha ▸ sigue funcionando por si solo quieres abrir/cerrar sin cambiar de vista.

**Una a la vez:** solo hay una lista desplegada en la barra lateral; al abrir otra colección o biblioteca, la anterior se cierra sola.

## Página de colecciones
Pulsa el nombre **Colecciones** de la barra lateral (la flecha de al lado sigue minimizando la sección) para ver todas tus colecciones como tarjetas, igual que la biblioteca: cada una muestra un collage con las portadas de sus juegos (o su icono si está vacía), su nombre y cuántos juegos tiene. Un clic abre la colección; clic derecho permite editarla o eliminarla; la tarjeta *Nueva colección* crea otra. El buscador filtra por nombre y el tamaño de las tarjetas sigue el control de tamaño de portadas.

**Tarjetas horizontales y portada propia:** las colecciones se ven en formato horizontal (16:9). Con clic derecho sobre una colección (en la página o en la barra lateral), o con el botón *Portada* de su cabecera, eliges una imagen propia; *Quitar portada* vuelve al collage automático. Al abrir una colección aparece arriba su nombre, icono y número de juegos, con los botones *Editar* y *Portada*.

## Imágenes propias grandes
Las portadas, banners e iconos que eliges tú (webp, jpg, png… de cualquier tamaño) se **reducen una vez** y se guardan en `%APPDATA%\mi-lanzador-de-juegos\imgcache`; las tarjetas, la lista lateral y las cabeceras usan esas copias ligeras (portada 480 px, icono 96 px, banner 1600 px). El archivo original no se toca. Las imágenes pequeñas (menos de 150 KB) se usan tal cual. Las imágenes **animadas** (webp, gif, png animado) se detectan y se controlan según *Configuración → Apariencia → Portadas animadas*: **solo al pasar el ratón** (por defecto: las tarjetas muestran una copia fija ligera y la que señalas se mueve), **unas pocas a la vez** (hasta 4 de las visibles, más la que tengas bajo el ratón; la ventana oculta lo deja todo quieto), o **todas siempre** (puede ir lento con muchas). Los iconos de la lista lateral nunca se animan y la página del juego siempre usa el original animado. Si quieres liberar espacio, puedes borrar esa carpeta: se regenera sola.

## Ventana de configuración
El botón **Configuración** (abajo a la izquierda) abre una ventana con las opciones separadas por secciones: **Bibliotecas** (cuáles se escanean), **Apariencia** (temas, mis temas, colores, tamaño de portadas, portadas animadas), **Fondo** (imagen, oscurecer, desenfoque), **Información** (descarga automática, tráiler, RAWG, traducción, descarga en lote), **Steam** (clave, SteamID, juegos no instalados, sincronizar), **Overlay y capturas** (atajos) y **Acerca de** (versión, datos, restablecer). Recuerda la última sección abierta.

## Barra superior con iconos
Los botones de arriba son solo iconos (el nombre sale al pasar el ratón): **▽ Filtrar y ordenar** (abre la barra de la derecha, ver abajo), **disco = Solo instalados** (resaltado cuando está activo; solo afecta a «Página principal» y se ignora en cuanto hay algún filtro activo, así «Estado: Todos» muestra también los no instalados), **☑ Seleccionar** (elegir varios juegos para añadirlos a una colección) y **↻ Actualizar** (volver a escanear las bibliotecas).

**Búsqueda desplegable:** la barra de búsqueda es ahora un icono 🔍 que se despliega con una animación al pulsarlo (o con **Ctrl + F**). Si la dejas vacía y haces clic fuera, se pliega sola; con texto escrito se queda abierta; **Esc** limpia la búsqueda y la cierra. Todos los iconos de la barra superior van centrados.

## Filtrar y ordenar
El botón del **embudo** (sustituye al de orden) abre una **barra lateral derecha** (se queda abierta mientras navegas; se cierra con el embudo, la X o Esc, y recuerda si la dejaste abierta) con opciones en lista (casillas para marcar varias, círculos para elegir una) que se combinan entre sí; el número en el botón indica cuántos filtros hay activos y **Limpiar filtros** los quita todos. Se aplican a la vista que estés mirando (Todos, una biblioteca, una colección…), también a la lista lateral, y duran lo que la sesión.
- **Ordenar por**: nombre (A–Z / Z–A), jugados recientemente, más tiempo jugado, fecha de lanzamiento (más nuevos / más antiguos), mejor puntuación Metacritic y más logros conseguidos.
- **Biblioteca** (varias a la vez), **Estado** (instalados / no instalados; si eliges uno, «Solo instalados» deja de ocultar), **Solo favoritos**, **Tiempo jugado** (sin jugar, <1 h, 1–10 h, 10–50 h, +50 h).
- **Logros** (100 % completados, en progreso, sin empezar — solo para juegos de Steam cuya página ya abriste), **Género** (cualquiera de los elegidos), **Información** (con / sin información, con tráiler), **Metacritic** (70+, 80+, 90+) y **Colección** (cualquiera de las elegidas).

## Juegos completados al 100 %
Los juegos de Steam con todos los logros conseguidos muestran en la portada el **trofeo dorado** (junto a la estrella de favoritos) un borde dorado y **estrellitas doradas que titilan** por el borde de la portada, para que destaquen. La animación es ligera; se desactiva si Windows tiene activada la reducción de animaciones. Los logros se conocen una vez abres la página del juego (ahí se cargan), así que el trofeo aparece en ese momento. El filtro *Logros → 100 % completados* los lista todos.

## Epic Games: tu biblioteca completa
En **Configuración > Epic Games** pulsa *Iniciar sesión en Epic*: se abre la página oficial de Epic en una ventana (tu contraseña no pasa por el lanzador; la ventana no guarda la sesión). Al terminar, el lanzador trae todos los juegos que tienes en tu cuenta de Epic y los muestra como **No instalados**, con portada y logo, y el botón **Instalar** (abre la instalación en Epic Games Launcher). Se actualizan solos al abrir el lanzador (cada 12 horas) o con *Sincronizar*, y funcionan con los filtros, colecciones, favoritos, etc. igual que los de Steam. *Cerrar sesión* quita el permiso y esos juegos.

- Si la ventana de inicio de sesión no funciona (por ejemplo por un captcha), usa *¿La ventana no funciona? Usar mi navegador*: abre Epic en tu navegador, copia el texto que muestra (contiene `authorizationCode`) y pégalo.
- Lo único que se guarda es un token renovable, **cifrado con Windows** (DPAPI) en `games.json`; nunca se envía a la interfaz ni a otros sitios que no sean Epic. Si caduca (tras semanas sin abrir el lanzador) te pedirá iniciar sesión otra vez.
- Epic no tiene una API pública para esto: el lanzador usa el mismo servicio de biblioteca que usa el propio Epic Games Launcher (como Legendary o Heroic). Podría dejar de funcionar si Epic lo cambia. El tiempo de juego de Epic no se puede leer.

## Información y logros ya cargados
Con **Configuración > Información > «Completar en segundo plano…»** (activado por defecto) el lanzador, al abrirse y tras cada sincronización, descarga solo en segundo plano la información, portada, banner y —en los juegos de Steam, si pusiste tu clave— los **logros** de todos los juegos que aún no los tengan, instalados o no. No hay ventanas: la lista se va refrescando sola. Así el trofeo del 100 %, el filtro de logros y la información están listos sin abrir cada juego. Lo que no se encuentra no se vuelve a buscar solo hasta pasada una semana (búscalo a mano con el botón «i» de su página). El botón *Descargar información e imágenes de todos los juegos* hace lo mismo con ventana de progreso, ahora también con los logros.

## Información de juegos de Epic que no se encuentran
Para los juegos de Epic el lanzador busca la información por nombre (Steam, y RAWG si pusiste su clave). Ahora quita antes sufijos como «Standard Edition», «Deluxe» o «Game of the Year» para acertar más. Si aun así no aparece en ninguno, usa la **descripción y el desarrollador de la propia tienda de Epic** (sin capturas ni tráiler). Si no se encuentra nada, la página del juego explica el motivo, y puedes buscarlo a mano con el botón «i». Para que los juegos de Epic ya sincronizados traigan esos datos, el lanzador vuelve a sincronizar tu cuenta de Epic la próxima vez que lo abras.

## Logros de Epic (experimental)
Los juegos de Epic de tu cuenta muestran el panel **Logros** igual que los de Steam (progreso, iconos, descripciones, fecha de desbloqueo y % global), la barra «12 / 40», el trofeo y borde dorado del 100 % y el filtro de logros. Funciona con la misma sesión de Epic de *Configuración > Epic Games* (no pide nada más) y usa la misma consulta que usan Epic y plugins como SuccessStory de Playnite. También se descargan en segundo plano junto con la información. Solo salen en juegos que Epic tiene registrados con logros.

Es una consulta interna de Epic, no documentada: si Epic la cambia puede fallar. Si en el panel aparece «Epic rechazó la consulta de logros (…)», copia ese texto completo: dice qué parte hay que ajustar.

## Temas con ilustración
En **Configuración > Apariencia > Temas con ilustración** hay 16 temas con ilustraciones reales (pixel art y arte digital) que cambian los colores **y** ponen la imagen de fondo: *Luna carmesí, Ruinas de otoño, Árbol retro* (claro), *Noche de lunas, Espiral galáctica, Prado sereno, Ciudad junto al lago, Calle azul, Bosque crepuscular, Eclipse rosado, Ramen neón, Ciudad lluviosa, Atardecer en el estudio, Verde geométrico, Pagoda sakura* y *Obsidiana roja*.
Las imágenes están en `renderer/backgrounds/` (con miniaturas en `thumb/`). Al elegir un tema reemplaza la imagen de fondo, pero **tu oscurecimiento y desenfoque se mantienen** como los tengas en **Fondo** (los temas ya no los cambian). El pixel art se muestra sin suavizar para que se vea nítido.

## Crear el .exe portable
En Windows, dentro de la carpeta del proyecto: `npm install` y luego `npm run dist`. Se genera en `dist/` un único `.exe` portable (no instala nada) con el icono de `build/icon.ico`. Para cambiar el icono, reemplaza `build/icon.ico` (256×256) y `build/icon.png`.

### Si `npm run dist` falla con «Cannot create symbolic link… privilegio requerido»
Windows no deja a electron-builder crear enlaces simbólicos al descomprimir sus herramientas. Soluciones (una basta):
1. Abrir PowerShell **como administrador** y repetir `npm run dist`.
2. O activar el **Modo de desarrollador** (Configuración > Sistema > Para programadores) y repetir.
3. Antes de reintentar, borrar la caché dañada: `Remove-Item -Recurse -Force "$env:LOCALAPPDATA\electron-builder\Cache\winCodeSign"`.
4. Si no quieres tocar nada: `npm run dist:sinicono` genera el `.exe` sin editar el icono del archivo (la ventana sí muestra el icono).

## Instalador (Setup)
Genera el instalador con `npm run dist:instalador` (o `npm run dist:instalador:sinicono` si tienes el problema de permisos descrito arriba). Sale en `dist/` como `Comptus Setup <versión>.exe`.
Está personalizado con la identidad de Comptus (`build/`):
- **Imágenes propias** (barra lateral con el mando, el nombre en tipografía Audiowide y estrellas; cabecera a juego) en `installerSidebar.bmp`, `uninstallerSidebar.bmp` e `installerHeader.bmp`.
- **Pasos:** bienvenida, aviso de uso (`licencia.txt`), carpeta de instalación, **opciones** (acceso directo en el escritorio, en el menú Inicio y abrir Comptus al iniciar Windows) y pantalla final con «Ejecutar Comptus».
- Se instala solo para tu usuario (sin administrador). Al desinstalar **no borra tus datos** (`%APPDATA%\mi-lanzador-de-juegos`), y quita los accesos directos y el arranque con Windows.
- Para cambiar los textos o las opciones: `build/installer.nsh` y `build/licencia.txt`. Las imágenes miden 164×314 (barra) y 150×57 (cabecera).

## Nombre y logo
El programa se llama **Comptus** (nombre beta). El logo de la barra lateral usa la tipografía *Audiowide* (incluida en `renderer/fonts/`, licencia abierta SIL OFL) y un degradado con los colores de acento del tema, así que cambia con cada tema. Tus datos siguen en `%APPDATA%\mi-lanzador-de-juegos`, por lo que no se pierde nada con el cambio de nombre.

## Estado del botón Jugar
Al lanzar un juego desde Comptus, el botón de su página cambia: **Iniciando…** (esperando a que abra) → **Jugando** (en verde) → al pulsarlo pide confirmación (**¿Detener? Clic otra vez**) → **Deteniendo…** → vuelve a **Jugar** cuando el juego termina. Cierra el juego con calma y, si sigue abierto pasados unos segundos, lo fuerza.
- Solo reconoce los juegos abiertos desde Comptus; uno que abras por fuera no se detecta.
- Para detectar el juego, Comptus consulta cada 5 s los procesos de la carpeta del juego mientras juegas (antes solo lo hacía con el overlay activado).

## Pantallas estrechas y en vertical
En ventanas estrechas (menos de 900 px) o en vertical, la cabecera del juego pasa a una sola columna: portada centrada y el logotipo (o el nombre) debajo, sin tapar la portada. En pantallas anchas, el logotipo de posición libre se mueve solo en el espacio a la derecha de la portada.

## Rendimiento al abrir
Comptus mantiene tus datos en memoria y los guarda en segundo plano (cada pocos segundos y al cerrar), en lugar de releer y reescribir `games.json` completo con cada cambio. Con cientos de juegos con información y logros, la descarga en segundo plano del arranque provocaba pequeños congelamientos. Si Comptus se cierra de golpe (corte de luz, cierre forzado) puedes perder, como mucho, los últimos segundos de cambios.

## Banners animados
El banner de la cabecera de un juego se muestra siempre en movimiento si es un webp, gif o png animado, sea cual sea la opción de animación elegida (esa opción solo afecta a las portadas de la biblioteca, que son muchas a la vez).

## Xbox: juegos de tu cuenta y logros
En **Configuración > Xbox** puedes iniciar sesión con tu cuenta de Microsoft para ver los **juegos de PC de tu historial de Xbox** (comprados o de Game Pass) aunque no estén instalados, con sus portadas, y los **logros de Xbox** de cada juego (los de Xbox instalados también). Los juegos sin instalar tienen el botón «Instalar», que abre la búsqueda en Microsoft Store.

**Inicio de sesión:** pulsa «Iniciar sesión en Xbox»: se abre microsoft.com/link, escribes el código que muestra Comptus y aceptas. No hay que registrar nada en Azure. Tu contraseña no pasa por Comptus; solo se guarda un permiso renovable cifrado con Windows (`%APPDATA%\mi-lanzador-de-juegos`). Se actualiza solo al abrir (cada 12 horas), y los logros se descargan en segundo plano como los de Steam y Epic.
- Usa el mismo inicio de sesión que la app de Xbox (identificadores de Live Connect), como hacen otros programas de terceros. No es una integración oficial para Comptus: Microsoft podría cambiarlo.
- Solo aparecen juegos de PC del historial de Xbox (los de consola se descartan). Un juego instalado de otra tienda no aparece aquí.
- Primera versión de esta función, no probada con una cuenta real. Si algo falla, el mensaje de Configuración > Xbox indica el motivo.

## Ubisoft Connect: instalados y toda tu biblioteca
Comptus lee lo mismo que Playnite: la **caché local de Ubisoft Connect** (`%LOCALAPPDATA%\Ubisoft Game Launcher\cache\configuration\configurations`), que tiene todos los juegos de tu cuenta. Así aparecen también los **no instalados** (con portada, banner, logotipo y el botón «Instalar», que abre la instalación en Ubisoft Connect) y los instalados salen con su nombre real y portada. Se excluyen el contenido extra (DLC), lo comprado en otras tiendas (como Steam, para no duplicarlo) y lo que no se puede abrir. Los juegos sin instalar se ocultan con la opción «Mostrar también los juegos que tengo pero no están instalados».
La caché se actualiza cuando abres Ubisoft Connect, así que un juego recién comprado puede tardar en salir hasta que lo abras una vez. El formato de ese archivo no está documentado: si Ubisoft lo cambia, Comptus sigue detectando los instalados por las demás fuentes.

Para los instalados se combinan varias fuentes:
1. Registro `Ubisoft\Launcher\Installs` (HKLM de 64 y 32 bits y HKCU): carpeta e identificador de cada juego.
2. Registro `Uninstall\Uplay Install <id>`: el nombre real del juego.
3. Las carpetas de las bibliotecas de Ubisoft (la de `settings.yml`, la de por defecto y las de los juegos conocidos): un juego instalado que el registro no recoja se añade y se abre por su `.exe`.
Los juegos cuya carpeta ya no existe (entradas huérfanas del registro) se descartan.

**Si falta algún juego:** *Configuración > Bibliotecas > Diagnóstico de Ubisoft* copia al portapapeles qué se revisó (incluida la caché: registros leídos y saltados) y qué se encontró. Pégalo en el chat para ajustarlo.

## Copias de seguridad
En **Configuración → Copias de seguridad**:
- **Exportar copia…** guarda en un `.json` tus juegos añadidos a mano, los datos de cada juego (favoritos, colecciones, imágenes elegidas, etc.), tus ajustes y temas.
- **Restaurar copia…** la vuelve a cargar. Puedes **combinar** (conserva lo que tienes y añade lo de la copia) o **reemplazar**. Antes de aplicar se guarda automáticamente una copia de lo actual.
- Comptus hace además **una copia automática al día** (las últimas 7) en `%APPDATA%\mi-lanzador-de-juegos\backups`; el botón «Abrir copias automáticas» abre esa carpeta. Para recuperar una, cópiala como `games.json` con Comptus cerrado.
- No incluye las sesiones de Epic/Xbox (están cifradas con tu cuenta de Windows y se vuelven a iniciar en el equipo nuevo) ni los archivos de imagen que elegiste: solo guarda su ruta. El archivo incluye tus claves de Steam/RAWG si las pusiste: no lo compartas.

## Ventana de Configuración
La lista de pestañas ocupa ahora todo el alto de la ventana (antes la limitaba la regla del menú lateral y, con 10 pestañas, se desplazaba y ocultaba las primeras). La pestaña «Copias de seguridad» se llama «Copias» en la lista.

## Tamaño de la ventana
La primera vez, Comptus abre al ~85 % del área útil de tu pantalla (antes era siempre 1280×800). Después recuerda el tamaño, la posición y si la dejaste maximizada. Si el monitor donde estaba ya no existe, vuelve al tamaño por defecto. Para volver a empezar, borra `windowBounds` de `games.json` o simplemente cambia el tamaño y se guardará el nuevo.

## Mi seguimiento: estados y etiquetas
En la página de cada juego, el panel **Mi seguimiento** (arriba) permite marcar el juego como **Pendiente, Jugando, Completado o Abandonado** (un clic elige, otro clic lo quita) y añadir **etiquetas propias** (escribe y pulsa Intro o coma; hasta 12 por juego, de 24 caracteres como máximo; Retroceso borra la última). Las etiquetas ya usadas se sugieren al escribir.
- Las tarjetas muestran una insignia con el estado, debajo de la de la biblioteca.
- En el panel de filtros (embudo) hay dos grupos nuevos: **Mi seguimiento** (cada estado o «Sin estado») y **Etiquetas** (los juegos con cualquiera de las elegidas).
- La búsqueda también encuentra por etiqueta.
- Se guarda junto al resto de datos del juego y entra en las copias de seguridad.

## Juegos repetidos: una sola ficha
Si el mismo juego está en varias bibliotecas (Steam + Epic, Epic + Ubisoft, un juego local que también tienes en una tienda…), Comptus lo muestra **una sola vez** en la página principal, favoritos, recientes y colecciones. Dentro de cada biblioteca (Steam, Epic…) sigues viendo lo suyo.
- **Cómo se detecta:** el nombre es el mismo ignorando mayúsculas, acentos, ™ ® ©, signos, «The» y «Tom Clancy's» iniciales, la «Edition» de la tienda («Ultimate Edition», «Game of the Year»…) y con los números romanos II–X como cifras («Assassin's Creed III» = «Assassin's Creed 3»). Se unen solo si son de **bibliotecas distintas** (dos entradas de Steam con el mismo nombre no se unen) y no están ocultos.
- **Quién es la principal:** la que elijas «por defecto»; si no, la instalada, luego la más jugada y por último el orden Steam → Epic → Ubisoft → Xbox → local.
- **La tarjeta** muestra, junto a la biblioteca, los iconos de las otras donde también está. El **tiempo jugado** es la suma, la **última sesión** la más reciente y es **favorito** si lo es en alguna. Quitar el favorito lo quita en todas.
- **En su página**, el panel **Disponible en** lista cada versión con su botón Jugar/Instalar, «Usar por defecto», «Separar» (la muestra como juego aparte; luego «Volver a unir») y «Ver ficha». El estado y las etiquetas de «Mi seguimiento» se guardan en todas las versiones.
- **Apagarlo:** Configuración → Bibliotecas → «Unir los juegos repetidos…».
- Si dos juegos distintos se unen por error, usa «Separar». Si los nombres son demasiado distintos, une a mano: clic derecho sobre el juego → **Unir con otro juego…** (o el botón del panel «Disponible en»); los parecidos salen primero. El botón **Ver juegos repetidos** (Configuración → Bibliotecas) copia un informe con lo unido y los parecidos que siguen separados.

## Ubisoft: juegos comprados en otras tiendas
Con **Configuración → Bibliotecas → «Incluir los juegos de Ubisoft Connect comprados en otras tiendas (Steam…)»** (activado por defecto), Comptus añade también los juegos de tu cuenta de Ubisoft que compraste en Steam y Ubisoft solo vincula (los de la insignia STEAM). Se unen a su ficha de Steam: la tarjeta muestra los dos iconos y en «Disponible en» la versión de Ubisoft aparece como «Vinculado a tu cuenta de Ubisoft». En la pestaña de Ubisoft Connect no se repiten: solo salen los vinculados que no se pudieron unir a ninguna ficha (para que puedas unirlos a mano), y el contador de la barra lateral los cuenta igual. Se juegan siempre desde la otra tienda (no tienen forma de abrirse desde Ubisoft), y nunca son la versión principal. En la biblioteca de Ubisoft Connect verás todos los de tu cuenta (los 43 en vez de 9). Si el nombre cambia entre tiendas y no se unen solos, usa «Unir con otro juego…».

## Bandeja, inicio con Windows y búsqueda rápida
En **Configuración → Sistema**:
- **Icono en la bandeja**: clic para abrir Comptus; clic derecho para ver los últimos juegos, buscar o salir. Con «Cerrar a la bandeja» la X oculta la ventana en vez de cerrar.
- **Iniciar con Windows** (solo en la versión instalada o portable ya compilada) y, aparte, **iniciar oculto** directamente en la bandeja.
- **Búsqueda rápida**: atajo global (por defecto `Ctrl+Alt+Espacio`, se puede cambiar) que abre una ventanita sobre cualquier programa. Escribe, ↑↓ para elegir, `Enter` para jugar, `Ctrl+Enter` para abrir su ficha, `Esc` para cerrar. Vacía, muestra los últimos que jugaste.

## Protección de tus datos
Si `games.json` no se puede leer al abrir (por ejemplo, bloqueado un instante por un antivirus), Comptus reintenta, no lo sobrescribe y deja una copia `games.ilegible-*.json` en la carpeta de datos. Además guarda `games.json.bak` al empezar cada sesión.

## Actualizaciones automáticas
Solo para la versión **instalada** (`npm run dist:instalador`); no funcionan con el portable ni con `npm start`. Comptus busca versiones nuevas en GitHub Releases al abrir y cada 6 horas (se puede desactivar en Configuración → Sistema → Actualizaciones). Si hay una, avisa; tú pulsas **Descargar** y luego **Reiniciar e instalar** (o se instala sola al cerrar).

**Configuración, una sola vez**
1. Crea un repositorio **público** en GitHub y escribe tu usuario y el nombre en `package.json` → `build.publish` (`owner` y `repo`, ya está puesto `emptystill` y `Comptus-Launcher-Beta`).
2. Ejecuta `npm install` (instala `electron-updater`).

**Publicar una versión nueva**
1. Sube el número de `version` en `package.json`.
2. `npm run dist:instalador`.
3. En GitHub: Releases → Draft a new release → etiqueta `v` + versión (por ejemplo `v1.25.0`) y sube los tres archivos de `dist/`: `Comptus-Setup-X.Y.Z.exe`, `Comptus-Setup-X.Y.Z.exe.blockmap` y `latest.yml`. Publícala (no como borrador).

Alternativa automática: con un token en la variable `GH_TOKEN`, `npm run dist:publicar` construye y sube todo.

## Estadísticas
En la barra superior, el icono de **Estadísticas** (al lado del botón de filtrar; pulsa otra vez para volver). **Ocultos** está arriba en la barra lateral, junto a Favoritos y Recientes: tiempo total jugado, juegos jugados y completados, los más jugados de siempre y del año, horas por mes (con selector de año), últimos 14 días, horas por tienda y tus estados. Con los repetidos unidos, cada juego suma el tiempo de todas sus tiendas.

El tiempo total sale de lo que informan Steam y Comptus. El desglose por **mes y por día** se calcula con un historial de sesiones que Comptus apunta desde la v1.25.0 cada vez que abres un juego desde él (solo cuentan sesiones de 1 minuto o más), así que empieza vacío y se va llenando. El historial va incluido en las copias de seguridad.

## Restaurar copias automáticas
Los archivos `games-AAAA-MM-DD.json` de la carpeta `backups` ahora también se pueden elegir en «Restaurar copia…» (antes solo servían las exportadas desde el botón).

## Transiciones suaves (prueba)
Al entrar a otro apartado (biblioteca, tienda, colección, ficha de un juego, estadísticas o una pestaña de Configuración) el contenido sube suavemente desde abajo (medio segundo) casi sin desvanecerse, para que no se vea el fondo del lanzador a través. Se puede quitar en *Configuración → Apariencia → Transiciones suaves*, y se desactivan solas si Windows tiene activada la opción de reducir animaciones. Es una prueba: si no te convence, desmárcala o dímelo y la quitamos.

## Portadas sin «blanco» al cambiar de biblioteca
Comptus recuerda mientras está abierto las portadas que ya cargó (al volver a una biblioteca salen al instante, sin la carga diferida) y las que no existen (ponen la letra de color directamente, sin volver a pedirlas por internet; se vuelven a intentar a los 10 minutos). Mientras llega una portada nueva, la tarjeta muestra el color del juego en vez de un hueco en blanco.

## Diagnóstico de rendimiento
En *Configuración → Acerca de → Rendimiento*, el botón **Copiar diagnóstico de rendimiento** copia un informe con las pausas largas de la interfaz, el tiempo que tardó en dibujarse cada ficha, las imágenes lentas, lo que tardó el cálculo de colores y, para los fotogramas lentos, en qué se fue el tiempo (código, estilos o pintado). Úsalo justo después de abrir la ficha o la sección que se «frena» para poder ver qué es lo que tarda.

## Fichas más rápidas con portadas propias grandes
La ficha del juego ya no carga los archivos originales de la portada ni del logotipo (por ejemplo PNG grandes en OneDrive): usa la versión ligera guardada en la caché de Comptus. Solo se usa el original si la portada es animada.

## Carpeta «Comptus Media» (1.26.1)
La primera vez que abres Comptus pregunta si quieres crear la carpeta **Comptus Media** (por defecto en Documentos, o donde elijas). Dentro crea: `Banners`, `Collections Banners`, `Comptus Copias de seguridad`, `Iconos`, `Logos`, `My Themes`, `Portadas`, `Themes Wallpaper` y `Video - Trailers`. Si dices «Ahora no», se usa una carpeta interna (`%APPDATA%\mi-lanzador-de-juegos\media`). Se puede crear o mover después en Configuración → Sistema → **Mis imágenes**; al moverla se copia lo que ya había (la carpeta anterior no se borra).

- Cada imagen o tráiler que eliges desde Comptus se **copia** a su subcarpeta (nombrada con el juego); los datos guardan una referencia relativa (`media:Portadas/Juego.png`), así que puedes borrar los originales y mover la carpeta sin romper nada.
- Si sueltas una imagen en `Portadas`, `Banners`, `Logos` o `Iconos` con el **nombre del juego** (o su número de Steam, p. ej. `1145360.png`), se usa sola. Prioridad: lo que elegiste a mano > carpeta > imágenes de la tienda.
- **Traer mis imágenes actuales a esta carpeta**: copia lo que ya tenías elegido desde rutas sueltas (p. ej. tu carpeta ArtWork). Hazlo una vez.
- «Exportar copia…» propone guardar en `Comptus Copias de seguridad`. La copia solo apunta a las imágenes: para cambiar de equipo, copia también la carpeta Comptus Media.
- La pregunta se hace en la propia aplicación y no en el instalador, así funciona igual con instalador, portátil y `npm start`.

## Instalación en Archivos de programa (1.26.5)
El instalador instala **para todos los usuarios** y propone por defecto `C:\Archivos de programa\Comptus\Comptus Launcher` (pide permisos de administrador, también al actualizar). Tiene una pantalla propia **«Carpeta para tus imágenes»**: casilla «Crear la carpeta Comptus Media» y la ruta editable (por defecto `C:\Archivos de programa\Comptus\Comptus Media`, fuera de la carpeta del programa, con botón Examinar). Si la marcas, la crea con permiso de escritura para los usuarios y Comptus la usa desde el primer arranque sin preguntar. Si no, Comptus pregunta dentro de la aplicación en la primera apertura de esa instalación.
- Desinstalar o actualizar solo toca `Comptus Launcher`; la carpeta de media queda intacta. Las actualizaciones silenciosas no tocan esa elección.
- Si ya tenías la versión instalada solo para tu usuario, desinstálala antes; tus datos (`%APPDATA%`) se conservan.
- El aviso dentro de la aplicación sale en la primera apertura de cada instalación nueva (o si la carpeta elegida ya no existe).
- **Iconos en blanco en el Explorador:** suele ser la caché de iconos de Windows. Cierra sesión o ejecuta `ie4uinit.exe -show`, y si sigue, borra `%LocalAppData%\IconCache.db` y los `iconcache_*.db` de `%LocalAppData%\Microsoft\Windows\Explorer` y reinicia el Explorador.

## ¿Qué juego hoy? (1.27.0)
Botón con un dado en la barra superior (junto a Estadísticas). Propone un juego al azar y puedes pulsar **Otro** (no repite hasta agotar el grupo), **Ver ficha** o **Jugar**. Se elige el grupo: cualquier instalado, pendientes, sin estrenar, favoritos, los que estás jugando o toda la biblioteca; por defecto no propone completados ni abandonados (se puede desmarcar). Recuerda tu última elección. Nunca propone juegos ocultos.

## Espacio en disco (1.28.0)
Comptus mide en segundo plano la carpeta de cada juego instalado (de cualquier tienda, también locales) unos segundos después de abrir y la guarda aparte (`disk-sizes.json`), repitiéndolo como mucho una vez por semana por juego o cuando cambia su ruta.
- **Estadísticas → Espacio en disco:** total que ocupan tus juegos, reparto por tienda con porcentaje y los 15 que más ocupan (al pulsar uno abre su ficha). «Recalcular tamaños» fuerza una nueva medición.
- **Ficha del juego:** nuevo dato «En disco».
- **Ordenar:** «Más espacio en disco».
- No sigue accesos directos (enlaces) y descarta carpetas con más de 400 000 archivos (por ejemplo, la raíz de un disco). Los juegos locales cuyo `.exe` está en la raíz de un disco no se miden.

## Juegos gratis (1.29.0)
Nueva sección **Gratis** en el menú lateral (entre Recientes y Ocultos), con una insignia con las ofertas del momento que aún no tienes.
- **Epic Games:** los juegos gratis de esta semana (con cuenta atrás y precio original) y los anunciados para la próxima.
- **Steam:** ofertas temporales del 100 % que Steam destaca. No incluye juegos que son gratuitos siempre ni los fines de semana gratis.
- «Ya la tienes» aparece si el juego ya está en tu biblioteca. El botón abre la tienda en el navegador (Comptus no reclama nada por ti).
- Se consulta al abrir (con 1 hora de caché) y con el botón «Actualizar»; usa el país de tu Windows para las ofertas y los precios. Si una tienda no responde, se muestra lo último guardado.
- **País (1.29.1):** el país para las ofertas y los precios se toma de la zona horaria de Windows (más fiable que el idioma, que puede estar en «es-MX» aunque vivas en otro país); se puede cambiar con el selector de la parte superior de la sección Gratis y se recuerda.
- **Abrir en la aplicación (1.29.2):** «Reclamar en Epic» y «Ver en Steam» abren la oferta directamente en el cliente de Epic Games o de Steam (si no están instalados o no responden, se abre la tienda web). Solo se abren direcciones de tienda de esas dos plataformas.
- (1.29.3) Si los datos guardados venían de una versión anterior, la dirección de la aplicación se deduce de la de la tienda web, así que también abre Epic/Steam con ofertas ya descargadas.
- **Tarjetas y DLC (1.29.4):** las tarjetas son más grandes y apaisadas. Cada oferta lleva una etiqueta **Juego** (verde) o **DLC** (naranja); en Steam se consulta el tipo real de cada oferta y los DLC salen en su propia sección («DLC y contenido extra gratis») con «Necesita el juego…». La insignia del menú cuenta solo juegos completos que aún no tienes.
- (1.29.5) Los datos de ofertas guardados por la 1.29.3 o anteriores se descartan para que se vuelvan a pedir con el tipo (Juego/DLC) y la imagen; si Steam no responde con el tipo, la tarjeta muestra «Tipo sin confirmar».

## Avisos de juegos gratis (1.30.0)
Comptus revisa las ofertas gratis de Epic y Steam unos segundos después de abrir y luego cada 3 horas, y muestra una **notificación de Windows** cuando aparece una nueva que aún no tienes (por ejemplo «Gratis en Epic Games: …»). Al pulsarla abre la sección **Gratis**.
- La primera vez solo anota lo que ya estaba publicado (no te avisa de ofertas que ya conocías); los DLC y contenido extra solo avisan si lo activas.
- Se configura en Configuración → Sistema → **Avisos**.
- Solo funciona mientras Comptus esté abierto: para recibirlos siempre, activa «Iniciar con Windows» y «Al cerrar, dejar en la bandeja».

## Eventos y rebajas (1.31.0)
Sección **Eventos** en el menú lateral (insignia = eventos en curso): rebajas y festivales de Steam y Epic, en curso y próximos, con cuenta atrás, barra de progreso y botón para abrirlos en Steam o Epic. En Configuración → Sistema → **Avisos** se puede activar un aviso de Windows **un día antes** y **cuando empiezan**.
- Ni Steam ni Epic publican un calendario oficial que se pueda consultar, así que las fechas salen de `events.json` (incluido en la aplicación; ahora trae Next Fest, Scream Fest y la rebaja de invierno de Steam) y son **aproximadas**.
- **Actualizarlo sin sacar versión nueva:** sube un archivo `events.json` a la raíz de tu repositorio (rama `main`) de GitHub, con el mismo formato; Comptus lo descarga cada 24 h y sus eventos mandan sobre los incluidos (mismo `id`) y añaden los nuevos. Formato de cada evento: `id`, `name`, `store` (`steam`, `epic` o `all`), `kind` (`sale`, `fest`, `free`, `other`), `start` y `end` en formato `2026-12-17T18:00:00Z`, `url` (solo de las tiendas de Steam o Epic) y `desc` opcional.
- Los eventos que terminaron hace más de 3 días se quitan solos.

## Más tiendas en Gratis (1.32.0)
La sección **Gratis** (y sus avisos) ahora incluye una parte **«Otras tiendas»**: Ubisoft, EA, Battle.net, itch.io, Amazon Prime Gaming, Xbox / Microsoft Store, Rockstar y similares. Estas ofertas salen de **GamerPower** (gamerpower.com, servicio público de terceros), porque esas tiendas no ofrecen una lista consultable de forma directa. Por eso Comptus no las verifica: el botón abre la página de GamerPower, desde donde se llega a la tienda; comprueba la oferta antes de reclamarla.
- Se descartan lo que ya se consulta directamente (Steam y Epic), GOG, los objetos de juego («loot») y las betas.
- Entran en la insignia del menú y en los avisos de Windows igual que las demás; «Ya la tienes» se detecta por el nombre del juego en tu biblioteca.
- Para eventos de otras tiendas puedes añadirlos a `events.json` (ver la sección de Eventos).

## Logos por tienda y barra lateral ajustable (1.33.0)
- **Logos:** los títulos de cada tienda en Gratis (Epic, Steam y cada una de las otras tiendas, que ahora van en su propio apartado), las etiquetas de las tarjetas y las de Eventos llevan el logo o icono de su tienda.
- **Barra lateral ajustable:** arrastra con el ratón la línea del borde derecho de la barra izquierda para hacerla más ancha o más estrecha (entre 200 y 560 px). Se recuerda al cerrar; con doble clic en esa línea vuelve al tamaño original.

## Lista de deseados (1.34.0)
Nueva sección **Deseados** en el menú lateral (junto a Gratis), con una insignia con los juegos de tu lista que están en oferta y que aún no tienes.
- **Steam:** lee tu lista de deseados con tu SteamID (el de Configuración > Steam o el de la cuenta con sesión iniciada en este equipo; no hace falta clave de API). Tu perfil y los «detalles del juego» deben ser públicos. Muestra precio actual, precio anterior y porcentaje de descuento en el país elegido en la sección Gratis.
- **Epic Games:** la lee con la sesión de Epic que ya iniciaste en Configuración > Epic Games. Epic no documenta esto, así que si lo rechaza se muestra el motivo en la propia sección.
- **Otras tiendas (Ubisoft, Xbox, EA, GOG…):** no ofrecen forma de leer su lista de deseados desde fuera, por eso no aparecen.
- Ordenar (mayor descuento, añadidos recientemente, nombre), filtro «Solo en oferta», marca «Ya la tienes» y botón que abre la tienda en la aplicación de Steam o Epic.
- **Avisos:** cada 3 horas se comprueba y se muestra una notificación de Windows cuando un juego de tu lista baja de precio o se vuelve gratis (se desactiva en Sistema > Avisos).

### 1.34.1
- **Deseados de Epic:** si Epic devuelve un juego de tu lista sin su ficha (antes se descartaba en silencio y no aparecía), ahora se completa con el catálogo de Epic.

### 1.34.2
- **Deseados de Epic:** si Epic responde con la lista vacía, Comptus prueba otras variantes de la consulta (servidor del lanzador y de la web, con y sin datos de precio) y, si sigue vacía, muestra en la sección un «detalle técnico» de lo que respondió cada una.

### 1.34.3
- **Deseados de Epic:** Epic devuelve solo los identificadores de los juegos de tu lista; ahora Comptus pide el nombre, la imagen, el precio y el descuento de cada uno a la tienda de Epic (y al catálogo como respaldo).

### 1.34.4
- **Deseados:** se descarta la caché guardada por versiones anteriores (podía mostrar los datos viejos de Epic hasta una hora) y, si una tienda falla o sale vacía, se reintenta a los 5 minutos en vez de a la hora.

## Portadas: forma y nombres (1.35.0)
En **Configuración > Apariencia**:
- **Forma de las portadas:** «Vertical (póster)» como siempre, o «Horizontal», que usa el banner del juego (si no tiene, recorta la portada vertical) en tarjetas 16:9. El control de tamaño sigue funcionando.
- **Ocultar los nombres de los juegos:** solo se ven las portadas; el nombre aparece al dejar el cursor encima (descripción emergente). Los juegos sin imagen conservan su nombre para poder reconocerlos.

### 1.35.1
- **Logo en las portadas horizontales:** el logo del juego (el mismo de su ficha; se respeta «Quitar logotipo») se muestra centrado sobre el banner y reemplaza al nombre. Se puede desactivar en Apariencia.

### 1.35.2
- **Portadas horizontales:** ya no se anima la portada (webp/gif) en esa vista; si hace falta usarla porque no hay banner, se muestra su imagen fija.

### 1.35.3
- **Portadas horizontales:** usan solo el banner. Si un juego no tiene banner se muestra su letra con el nombre (ya no se recorta la portada vertical, que podía animarse).

### 1.35.4
- **Portadas horizontales:** con el logo puesto, el nombre y los datos del juego vuelven a verse abajo (solo se ocultan si activas «Ocultar los nombres»).

### 1.35.5
- La opción «Ocultar los nombres de los juegos» indica ahora que es recomendable para las portadas horizontales (el nombre se solapa con el logo del banner).

### 1.35.6
- **Portadas horizontales:** el logo ocupa la zona de arriba y el nombre queda debajo, sin pisarse. Con «Ocultar los nombres» el logo usa todo el centro.

## SteamGridDB (1.36.0)
Nueva pestaña **Configuración > SteamGridDB** para rellenar las imágenes que falten con las de la comunidad de [SteamGridDB](https://www.steamgriddb.com/).
- Necesitas una **clave gratuita**: en steamgriddb.com, tu perfil > Preferences > API. Se comprueba al pegarla.
- Eliges qué rellenar: portadas (600×900), banners (heroes ~1920×620), logos e iconos (iconos desactivado por defecto). Solo imágenes **estáticas**, sin contenido para adultos ni humor, y la mejor valorada por la comunidad.
- Botón **«Rellenar ahora lo que falte»** (con progreso y cancelar) y opción de hacerlo **solo en segundo plano** un minuto después de abrir Comptus.
- **Solo se rellena lo que falta**: nunca se cambia una imagen que elegiste ni se pisa un archivo de tu carpeta Comptus Media. Las descargas se guardan ahí con el nombre del juego (Portadas, Banners, Logos, Iconos), así que puedes sustituirlas cuando quieras.
- Juegos de Steam: se buscan por su número. Los demás: solo si el nombre coincide exactamente (para no poner la imagen de otro juego). Lo que no se encuentra se reintenta a las 2 semanas.

### 1.36.1
- **SteamGridDB:** nuevas casillas «Cambiar las portadas / banners / logos automáticos»: sustituyen las imágenes que traen Steam, Epic, etc. (las que son una dirección web) por las de SteamGridDB en todos los juegos donde las encuentre. Nunca toca las que elegiste tú ni los archivos que ya estén en tu carpeta Comptus Media.

### 1.36.2
- **Portadas horizontales:** el logo de los juegos no instalados ya no se ve atenuado (el atenuado «No instalado» solo afecta al banner).

### 1.36.3
- **Carga de imágenes al desplazarte:** las tarjetas usan versiones ligeras de logos (360 px) y banners (720 px) en lugar de las grandes, y Comptus precarga en segundo plano las imágenes de las tarjetas que aún no se ven. La primera vez tras actualizar se crean esas versiones ligeras (puede notarse algo más de trabajo al abrir); después quedan guardadas.

## Imágenes de las tiendas en disco (1.37.0)
Las portadas, banners y logos que vienen de Steam, Epic y similares (direcciones web) se guardan ahora en la carpeta de datos de Comptus (`img-remote`) y se usan desde ahí, ya reducidas para las tarjetas. Antes se pedían a internet en cada arranque, por eso tardaban en aparecer al desplazarte (los banners de Steam pesan mucho). La primera vez se descargan en segundo plano (4 a la vez) y, al terminar, Comptus se recarga una vez para usarlas; desde entonces cargan al instante y también sin conexión.

### 1.37.1
- **Arranque más rápido:** la comprobación de las versiones ligeras de las imágenes ya no se hace de 3 en 3 (solo se limita la creación de las que faltan), y las versiones extra para portadas horizontales solo se calculan si usas esa forma.
- **Logos que desaparecían hasta pasar el cursor:** el logo de las portadas horizontales ahora se carga sin esperar (no es «perezoso») y va en su propia capa de dibujo, para que no se quede sin pintar.

### 1.37.2
- **Menos tirones:** al abrir, las primeras 60 tarjetas se dibujan enseguida y el resto en tandas cuando el programa está libre; la precarga de imágenes se pausa mientras te desplazas; y los logos de las portadas horizontales ya no llevan una sombra cada uno (pesada con cientos de tarjetas): ahora se oscurece un poco el centro de la tarjeta para que se lean.

### 1.37.3
- **Logos y tirones:** se vuelve a cargar el logo sin esperar (con la carga diferida desaparecían), y la tarjeta ya no cambia de estilo cuando termina de cargar. Se quitó el desenfoque («blur») de las etiquetas de tienda y de estado de cada tarjeta, que es lo más costoso de dibujar al desplazarse con cientos de tarjetas.

## Portadas horizontales de una sola imagen (1.38.0)
En la vista horizontal, el banner y el logo de cada juego se unen en **una sola imagen ligera** (640×360, guardada en disco) y la tarjeta usa solo esa: una imagen por tarjeta en lugar de dos capas, que pesa menos al desplazarte. El banner y el logo originales no se tocan (siguen igual en la ficha del juego). Las imágenes se crean en segundo plano, de 2 en 2 y sin molestar al desplazarte; mientras una no está lista, la tarjeta se ve como antes (banner y logo por separado) y se cambia sola. Se rehacen si cambias el banner o el logo del juego, o la opción «Ocultar los nombres». Solo se usa cuando el juego tiene banner y logo; solo en la vista horizontal.

### 1.38.1
- **Logos que desaparecían (portadas horizontales):** a algunos juegos de Steam les falta el logo principal y la tarjeta no probaba el alternativo (como hace la ficha); ahora sí. Además, en la vista horizontal se desactiva «content-visibility» en las tarjetas (con él, algunas imágenes podían no pintarse hasta pasar el cursor).

### 1.38.2
- **Parpadeos al llegar a los últimos juegos:** al terminar cada imagen unida, la tarjeta se rehacía entera (parpadeaba hasta cargar); ahora solo se cambia la imagen, ya cargada de antemano.

## Más bibliotecas (1.39.0)
Comptus detecta ahora los juegos instalados de cinco launchers más. Aparecen solos en el menú lateral y en Configuración > Bibliotecas (se pueden desactivar como las demás):
- **EA app / Origin:** lee el registro («EA Games», «Electronic Arts») y las carpetas `EA Games` / `Origin Games`; el nombre sale de `__Installer\installerdata.xml`. Se abren por su .exe.
- **Battle.net:** lee «Uninstall» (editor Blizzard/Activision). Los conocidos (WoW, Diablo III/IV/Immortal/II Resurrected, Overwatch, Hearthstone, Heroes of the Storm, StarCraft, Warcraft III) se abren por el launcher (`battlenet://…`); el resto, por su .exe.
- **Rockstar:** lee `Rockstar Games` en el registro (GTA V, RDR2, Max Payne 3…) y abre el `Play*.exe`.
- **Amazon Games:** lee las entradas `AmazonGames/…` de «Uninstall» y el `fuel.json` de cada juego.
- **itch.io:** recorre `%APPDATA%\itch\apps`; título y portada salen del recibo `.itch\receipt.json.gz`. Solo se listan los que tienen .exe.
Limitaciones: solo juegos **instalados** (no la biblioteca completa de cada cuenta). Si instalaste juegos en una carpeta personalizada que el registro no recoge, ese juego no sale (puedes agregarlo a mano). Los juegos repetidos entre tiendas (p. ej. GTA V en Steam y Rockstar) se unen como siempre.

## itch.io: tu biblioteca completa (1.40.0)
Nueva pestaña **Configuración > itch.io**. Pega tu clave de la API (itch.io > Settings > API keys > «Generate new API key»; es gratuita y solo se envía a itch.io) y Comptus lista los juegos que **compraste o reclamaste** aunque no estén instalados, con su portada y el botón «Instalar», que abre la página del juego en tu navegador. Usa la API oficial de itch.io (`/profile/owned-keys`).
- Solo se muestran juegos para Windows o web (sin herramientas, bandas sonoras, libros ni recursos). Los que ya tienes instalados no se repiten (se comparan por nombre).
- Se sincroniza con el botón de la pestaña, junto con el botón de Steam, y solo al abrir cada 12 horas. Si quitas la clave, desaparecen de la biblioteca.
- También cabe mejor la lista de pestañas de Configuración en ventanas bajas.

## Modo mando (1.41.0)
Comptus se puede usar entero con un gamepad (Xbox, PlayStation, etc.). Pulsa cualquier botón del mando y aparece un anillo de color en el elemento enfocado y una barra de ayuda abajo; al mover el ratón o usar el teclado vuelve la vista normal.
- **Cruceta o palanca izquierda:** mover el foco por tarjetas, barra lateral, botones y ventanas (mantenida repite). En un deslizador, izquierda/derecha lo ajusta.
- **A:** abrir o pulsar · **B:** atrás (cierra la ficha, el menú o la ventana) · **X:** jugar o instalar · **Y:** menú del juego (favorito, colecciones, ocultar…).
- **LB / RB:** sección anterior / siguiente de la barra lateral · **LT / RT** o palanca derecha: desplazarte · **Start:** ajustes · **Select:** ¿Qué juego hoy?
- Al cerrar una ficha o un menú el foco vuelve a la tarjeta donde estabas.
- Solo responde mientras Comptus está en primer plano: al abrir un juego deja de actuar y no interfiere con él.
- Se desactiva en Configuración > Sistema > Mando. Los campos de texto se siguen escribiendo con el teclado (A enfoca el campo).

## Pantalla de inicio (1.42.0)
Al abrir Comptus aparece primero una ventanita con el nombre y el logo (con el color de tu tema, una animación suave y la versión) mientras se carga el lanzador. Cuando la biblioteca ya está dibujada, la ventana principal **se despliega desde la pantalla de inicio**: nace con su tamaño y posición, crece (unos 0,4 s) hasta el suyo y aparece con un fundido, y la pantalla de inicio se cierra por debajo. Si abres Comptus maximizado, aparece directamente (como mínimo se ve ~1,4 segundos, para que no parpadee; si la biblioteca tarda, se muestra el lanzador a los 5 segundos y se va llenando).
- No sale cuando Windows te lo abre minimizado en la bandeja («Iniciar con Windows» + «Iniciar minimizado»).
- Se desactiva en Configuración > Sistema > «Mostrar una pantalla de inicio con el nombre de Comptus al abrir».

### 1.42.1
- **Pantalla de inicio:** el lanzador ya no aparece de golpe: se despliega desde la pantalla de inicio (crece hasta su tamaño con un fundido).

## Arranque más rápido y pantalla de inicio en pantalla completa (1.43.0)
- **Biblioteca al instante:** Comptus guarda la última biblioteca en disco (`library-cache.json`). Al abrir se dibuja enseguida con lo guardado y, en segundo plano, se vuelven a escanear las tiendas; si algo cambió (un juego instalado o quitado), se actualiza sola unos segundos después.
- **Menos trabajo al abrir:** EA app, Battle.net, Rockstar y Amazon Games ya no consultan el registro de Windows (cada consulta lanza un proceso) si no tienes ese launcher instalado.
- **Pantalla completa:** si cierras Comptus maximizado, al abrir ya no se ven a la vez la pantalla de inicio y el lanzador. Se despliega como ventana normal desde la pantalla de inicio y se maximiza al terminar.
- **Menos lag al desplegarse:** mientras la ventana crece, el contenido no se dibuja (solo el nombre «Comptus»); al llegar a su tamaño aparece con un fundido, en vez de recolocar cientos de tarjetas en cada fotograma.

### 1.43.1
- **Pantalla de inicio más corta:** si la biblioteca tarda en cargar (por ejemplo la primera vez, mientras todavía no hay copia guardada), el lanzador se muestra a los 5 segundos (antes 12) y se va llenando.
- **Sin parpadeo negro al abrir maximizado:** el lanzador se despliega ya hasta el tamaño de pantalla completa y el maximizado final no cambia nada. Al restaurar la ventana vuelve a su tamaño normal guardado.

### 1.43.2
- **La causa real de la apertura lenta:** Comptus preparaba las versiones ligeras de las imágenes de **todos** los juegos antes de dibujar la primera pantalla (miles de consultas al disco), y por eso la pantalla de inicio duraba varios segundos aunque la biblioteca ya estuviera guardada. Ahora primero prepara solo lo que se ve al abrir (las primeras ~70 tarjetas), muestra el lanzador, y prepara el resto en segundo plano; las tarjetas de más abajo se dibujan cuando están listas.
- **La pantalla de inicio sale antes:** se abre lo primero al arrancar (antes esperaba a preparar copias y ajustes), así no hay un par de segundos sin nada en pantalla.

### 1.43.3
- **Adiós al «Comptus» pegado y a la fase negra:** el lanzador ya no crece desde la pantalla de inicio con el contenido oculto (eso dejaba un rectángulo negro con el nombre unos segundos). Ahora aparece directamente a su tamaño final con un fundido suave sobre la pantalla de inicio, que se cierra al terminar. Si estaba maximizado, se abre maximizado.

### 1.43.4
- **Menos lag al iniciar la pantalla de inicio:** antes, mientras se abría, Comptus hacía a la vez el resto del arranque (copia automática, bandeja, crear y cargar la ventana principal), y eso retrasaba que la pantalla de inicio se viera y la animaba a tirones. Ahora primero se muestra la pantalla de inicio y, en cuanto se ve, arranca todo lo demás.
- **Sin cuadro a medio pintar al aparecer maximizado:** el lanzador espera un instante tras maximizarse antes de empezar el fundido, para que la página ya esté redibujada.

### 1.44.0
- **F5 actualiza la biblioteca:** igual que el botón de actualizar de la barra superior (vuelve a escanear las bibliotecas), sin recargar la ventana. Mientras actualiza, el botón gira.

### 1.45.0
- **Abrir el overlay con el mando:** mientras hay un juego en marcha, pulsa **Select + Start** a la vez (configurable en Configuración > Overlay y capturas: L3 + R3, botón Guía/Home o desactivado) y se abre / cierra el overlay. Como el juego tiene el foco y el lanzador no puede leer el mando, Comptus abre mientras juegas una mini-ventana invisible (sin foco ni clics) que solo escucha el mando; se cierra al terminar el juego.
- **Overlay manejable con el mando:** cruceta o palanca arriba/abajo para elegir, **A** para pulsar y **B** para cerrar.
- En el lanzador, Select + Start juntos ya no abren «Ajustes» / «¿Qué juego hoy?».

### 1.45.1
- **Overlay con el mando, a tu gusto:** en Configuración > Overlay y capturas ahora hay más opciones: Select + Start, **Select + A**, L3 + R3, Guía, **Personalizado** (pulsa «Asignar», mantén a la vez hasta 3 botones del mando y suéltalos) o desactivado.
- **Atajos con una sola tecla:** el atajo de abrir/cerrar overlay, el de captura y el de búsqueda rápida ya aceptan una tecla sola (por ejemplo F9, Insert, Home), sin necesidad de combinación. Evita letras sueltas: dejarían de escribirse mientras juegas.

### 1.45.2
- **Overlay y captura solo dentro de un juego:** los atajos de abrir/cerrar el overlay y de tomar captura solo se activan mientras hay un juego abierto desde Comptus (antes también se disparaban estando en el lanzador). La búsqueda rápida no cambia.
- **«Asignar» botones del mando arreglado:** primero espera a que sueltes el botón con el que pulsaste «Asignar» (por eso solo guardaba la A), luego recoge todos los botones que pulses (hasta 3, no hace falta que sean exactamente a la vez) y termina cuando los sueltas. Mientras asignas, el mando no navega ni cierra nada en el lanzador.

### 1.45.3
- **El overlay ya funciona con cualquier juego (Steam, etc.):** en 1.45.2 se activaba solo si Comptus detectaba el juego en marcha, y con algunos de Steam esa detección falla. Ahora el atajo del overlay, el de captura y el del mando funcionan siempre que el lanzador **no** esté en primer plano (o haya un juego detectado), así que siguen sin dispararse mientras usas el lanzador.

### 1.45.4
- **El overlay y las capturas solo funcionan dentro de un juego:** en 1.45.3 se abrían también en el escritorio o el navegador. Ahora, al pulsar el atajo (o la combinación del mando), Comptus comprueba qué programa tiene la ventana en primer plano: si es un juego de tu biblioteca (aunque lo hayas abierto desde Steam y no desde Comptus), actúa; si no, no hace nada. Desde ese momento le sigue la pista al juego (su nombre sale en el overlay, se puede cerrar y cuenta el tiempo jugado). La comprobación tarda una fracción de segundo la primera vez.
- Limitaciones: no puede dibujar el overlay sobre juegos en **pantalla completa exclusiva**; y un juego ejecutado como administrador no se puede reconocer.

### 1.45.5
- **Los atajos ya no te quitan la tecla fuera del juego:** un atajo global bloquea esa tecla en todo Windows (si tenías la P, no podías escribirla con el lanzador abierto). Ahora el atajo del overlay y el de captura solo se registran **mientras un juego de tu biblioteca tiene la ventana en primer plano**, y se sueltan en cuanto sales (al escritorio, al navegador o al lanzador). Para saberlo, Comptus mantiene un proceso de PowerShell muy ligero que avisa cuando cambia la ventana activa (comprueba cada ~0,6 s).
- Se reconocen los juegos abiertos desde Comptus, Steam o donde sea, siempre que estén en tu biblioteca. El overlay y la combinación del mando usan esa misma comprobación.

### 1.45.6
- **Diagnóstico del overlay:** en Configuración > Overlay y capturas hay un botón «Ver diagnóstico» que muestra si el vigilante de ventana activa funciona, qué programa detecta en primer plano, si lo reconoce como juego de tu biblioteca, si los atajos se registraron y los últimos eventos. Así se puede ver exactamente dónde falla en tu equipo.
- **Modo «cualquier programa»:** casilla opcional para activar los atajos con cualquier programa en primer plano (menos el escritorio y la barra de tareas) si tu juego no se reconoce. Bloquea esas teclas fuera del juego, por eso viene desactivada.
- El vigilante ahora lee las rutas en UTF-8 (carpetas con tildes o eñes).

### 1.45.7
- **Causa encontrada del overlay que no salía:** el diagnóstico mostró que el vigilante de ventana activa fallaba al arrancar («No se encuentra el tipo [W.U]»): estaba mal escrita la definición de la función de Windows que consulta la ventana en primer plano, así que Comptus nunca sabía en qué juego estabas y no activaba los atajos. Corregido (ahora el script se envía codificado, sin problemas de comillas).
- El diagnóstico solo guarda los primeros errores de PowerShell, para no llenarse con lo mismo repetido.

### 1.45.8
- **Juegos protegidos (anti-trampas, administrador):** el diagnóstico mostró una ventana activa «desconocida»: Windows no deja leer la ruta de algunos juegos con el método anterior. Ahora el vigilante usa la consulta de bajos privilegios de Windows (la misma que usa el Administrador de tareas), que sí funciona con ellos.

### 1.45.9
- **«Cerrar el juego» desde el overlay:** daba «No se encontró el proceso del juego» con juegos protegidos (anti-trampas, como The Division 2), porque la lista de procesos no podía leer su ruta. Ahora usa WMI, que sí la da, y si algo falla vuelve al método anterior. Esto también mejora el seguimiento del tiempo jugado de esos juegos.

### 1.45.10
- **«Cerrar el juego» con juegos protegidos (The Division 2…):** cuando el juego tiene la ventana en primer plano, Comptus anota también el proceso de esa ventana, y «Cerrar el juego» lo cierra aunque Windows no deje leer su ruta (anti-trampas). Si el proceso desaparece, se da el juego por terminado.
- Los juegos en **pantalla completa exclusiva** (como Metro Last Light, que no tiene modo sin bordes) no admiten overlay: Windows no deja dibujar nada encima. Alternativas: la captura con el atajo sigue funcionando en muchos casos (la guarda sin overlay), o forzar modo ventana con Alt+Enter si el juego lo permite.

### 1.45.11
- **La X de la ventana ahora cierra Comptus de verdad:** desde que existe el oyente del mando (una mini-ventana invisible), Windows consideraba que Comptus seguía abierto al cerrar la ventana principal: el proceso y el icono de la bandeja quedaban vivos, y al volver a abrirlo aparecía de nuevo la pantalla de inicio. Ahora, al cerrar la ventana principal Comptus se cierra por completo (y quita su icono de la bandeja).
- «Seguir en segundo plano mientras juegas» ahora solo ocurre si el juego está realmente en marcha (antes bastaba con que Comptus «creyera» que había uno).

### 1.46.0
- **La biblioteca se actualiza sola:** al instalar o desinstalar un juego ya no hace falta pulsar actualizar. Comptus vigila las carpetas donde **Steam** (appmanifest) y **Epic** (manifiestos) apuntan lo instalado; cuando cambian, espera 5 segundos a que termine la instalación y actualiza la biblioteca. Para el resto de tiendas (GOG, Ubisoft, EA, Battle.net, Xbox…), que no se pueden vigilar igual, se vuelve a mirar al volver a la ventana de Comptus si pasaron más de 45 s desde la última vez (y no hay un juego en marcha). F5 y el botón de actualizar siguen funcionando.

### 1.46.1
- **Ventana de actualización dentro de Comptus:** cuando hay una versión nueva (publicada en GitHub), Comptus lo avisa con una ventana: muestra la versión nueva, las notas de la release, y botones **Actualizar ahora** (descarga con barra de progreso y luego «Reiniciar e instalar»), **Más tarde** y **Omitir esta versión** (no vuelve a avisar de esa). Ya no hace falta ir a Configuración. Comprueba al abrir y cada 6 horas; en Configuración > Sistema sigue estando el botón de buscar a mano.
- Para que se muestren las notas, escribe las novedades en el cuerpo de la release de GitHub.

### 1.46.2
- Versión de prueba del sistema de actualizaciones: no cambia nada visible; sirve para comprobar que Comptus 1.46.1 detecta y descarga una versión nueva desde GitHub.

### 1.46.3
- **«Reiniciar e instalar» más fiable:** a veces la primera vez Comptus se cerraba pero el instalador no llegaba a abrirse. Ahora, antes de instalar, Comptus cierra todo lo que podía mantenerlo vivo (ventanas ocultas del overlay y del mando, el vigilante de ventana activa, el icono de la bandeja y los atajos), y si a los 6 segundos sigue sin cerrarse vuelve a pedir la instalación.

### 1.46.4
- **Registro del actualizador:** Comptus guarda en `updater.log` (carpeta de datos: `%APPDATA%\mi-lanzador-de-juegos\`) lo que pasa al buscar, descargar e instalar una actualización, para poder ver por qué falla si el instalador no se abre.

### 1.46.5
- **«Reiniciar e instalar» abre el instalador descargado directamente:** en el video se veía una ventana azul que aparecía y desaparecía sin llegar a abrirse el instalador (el método interno del actualizador lo lanzaba con un ayudante de permisos que fallaba en tu equipo). Ahora Comptus abre el instalador ya descargado como lo haría el Explorador (Windows pide permisos con su ventana normal) y se cierra 1,5 s después. Si no encuentra el archivo, usa el método anterior.

### 1.46.6
- **Causa encontrada de que el instalador no se abriera:** gracias al registro (`updater.log`) se vio que, al pulsar «Reiniciar e instalar», el actualizador lanzaba por su cuenta una instalación **silenciosa** (`/S`, sin ventana ni relanzar) con un ayudante de permisos, y la instalación normal quedaba ignorada. Ahora, al instalar desde la ventana, esa instalación automática silenciosa se desactiva y se abre únicamente el instalador normal.

### 1.46.7
- **Instalador una sola vez:** «Reiniciar e instalar» ahora se bloquea tras la primera pulsación y el actualizador ignora pulsaciones repetidas, para que no se abra un segundo instalador.

### 1.47.0
- **Overlay con el mando que sí funciona dentro del juego:** la API de mandos del navegador solo da datos a la ventana que tiene el foco, así que con el juego en primer plano no se enteraba de que pulsabas Select + A. Ahora Comptus lee el mando directamente con **XInput** (mandos de Xbox y compatibles) mediante un PowerShell ligero (mira cada 40 ms). Funciona con cualquier combinación elegida (Select + Start, Select + A, L3 + R3, Guía o personalizada) y solo actúa si hay un juego de tu biblioteca en primer plano.
- El **diagnóstico** (Configuración > Overlay y capturas) ahora muestra si el lector del mando está en marcha, cuántos mandos XInput detecta y cada vez que se pulsa la combinación.
- Limitación: mandos que no son XInput (PlayStation directo, Switch…) necesitan Steam Input o DS4Windows para verse como mando de Xbox; con el juego en primer plano, sin eso, no hay forma de leerlos.

### 1.47.1
- **Lector del mando corregido:** en el diagnóstico se veía «el lector XInput terminó» nada más arrancar: la propia preparación de la ventana de escucha del mando lo cerraba por error. Ahora el lector XInput se queda en marcha.

### 1.47.2
- **Al cerrar el juego, el lanzador vuelve con el foco:** ya no hace falta hacer clic en Comptus para volver a usar el mando; al terminar el juego el lanzador pasa al frente y se queda activo.
- **El overlay abierto con el mando ya no se pierde al mover el ratón:** antes, si el juego recuperaba el foco (por ejemplo al mover el ratón), el overlay dejaba de responder al mando. Ahora, mientras el overlay está abierto, Comptus lee el mando por su cuenta (cruceta o palanca arriba/abajo, **A** y **B**) aunque el overlay no tenga el foco, y un overlay abierto con el mando se mantiene hasta cerrarlo con **B**, con «Cerrar overlay» o con la misma combinación.
- Limitación: Comptus no puede impedir que el juego siga recibiendo los movimientos del mando mientras el overlay está abierto (Windows se los da a ambos).


## 1.48.0 — Vídeos como fondo de la biblioteca

- En **Configuración > Fondo**, el botón ahora es **«Elegir imagen o vídeo…»**. Acepta imágenes (PNG, JPG, WEBP, GIF) y vídeos **MP4 (H.264), WebM, M4V, MOV y OGV**.
- El vídeo se reproduce en bucle, sin sonido y ajustado a la ventana (como «cover»). Siguen funcionando los controles de **oscurecer** y **desenfoque**.
- Se **pausa solo** cuando Comptus está oculto/minimizado y mientras hay un juego en marcha, y se reanuda al volver.
- Los **temas guardados** con un vídeo de fondo lo conservan.
- Recomendado: 1080p y 30 fps. MKV, AVI y HEVC (H.265) no están garantizados porque dependen del motor de Chromium.


## 1.49.0 — Los colores se adaptan al fondo

- Al elegir un fondo nuevo (imagen o vídeo), los colores del tema (fondo, paneles, texto y los dos acentos) se calculan a partir de él. Así solo tienes que ponerle nombre y guardarlo en «Mis temas».
- Opción en Configuración > Fondo: «Al elegir un fondo nuevo, adaptar los colores…» (activada por defecto) y botón **«Adaptar colores»** para hacerlo a mano con el fondo actual.
- Con un vídeo se usa un fotograma: la pantalla se queda un instante sin contenido mientras se captura.
- Si el fondo casi no tiene color (blanco y negro) se mantienen los acentos que tenías y solo se tiñen fondo y paneles.


## 1.49.1 — Temas con vídeo de fondo más claros

- En «Mis temas», un tema guardado con vídeo de fondo muestra un fotograma del vídeo y una marca ▶ en su muestra.
- Al guardar, el aviso dice «(con su fondo de vídeo)» y la casilla «Incluir el fondo actual» ahora menciona el vídeo.


## 1.49.2 — El vídeo de fondo ya se conserva al reiniciar

- Al abrir Comptus, la comprobación de que el fondo sigue existiendo lo trataba como una imagen, fallaba con los vídeos y los quitaba en silencio. Ahora los vídeos se comprueban como vídeo y el fondo vuelve solo al abrir.


## 1.50.3 — Se quita el progreso de descargas

- Se elimina el recuadro y las barras de progreso de las descargas de Steam: dependían de lo que cada launcher escribe en disco (Steam actualiza el avance con retraso y Epic/Ubisoft no lo publican), así que no era fiable. Instalar y desinstalar sigue abriendo la tienda como antes.


## 1.51.0 — Exportar e importar temas

- En Configuración > Apariencia > «Mis temas»: **Exportar mis temas…** guarda cada tema en su carpeta (`tema.json` + su fondo, sea imagen o vídeo) y **Importar tema…** carga uno o varios `tema.json`, copiando el fondo a la carpeta de Comptus.
- Sirve de copia de seguridad, para pasar tus temas a otro PC o para compartirlos (envía la carpeta entera).
- Si importas un tema con el mismo nombre que uno tuyo, lo reemplaza. Los archivos no válidos se descartan y los colores y valores se comprueban antes de usarse.


## 1.51.1 — Carpeta «My Themes»

- Comptus Media tiene una subcarpeta nueva, **My Themes**. Al exportar o importar temas, el selector se abre ahí por defecto (puedes elegir cualquier otra carpeta como antes). La carpeta se crea sola; en instalaciones ya existentes aparece la primera vez que exportas o importas.


## 1.52.0 — Fondo en la página de cada juego

- En la página de un juego, el banner del juego se ve también como fondo de toda la página (muy oscurecido y fijo mientras te desplazas), junto con los colores propios que ya tenía cada juego.
- Se activa o desactiva en Configuración > Fondo: «En la página de cada juego, usar su banner como fondo». Si el juego no tiene banner, la página queda como antes.


## 1.52.1 — Fondo de la página del juego: desenfocado y sin saltos

- El banner de fondo ahora va **desenfocado** y quieto detrás del contenido: no importa que el banner sea pequeño (ya no se nota la baja resolución) y no se desalinea con el banner de la cabecera, que era lo que hacía que la imagen «se corriera».
- Aparece con un fundido suave en lugar de de golpe.


## 1.52.2 — Fondo de la página del juego: menos desenfoque y sin hueco a la derecha

- El desenfoque baja de 26 px a 12 px.
- Se quita el hueco que quedaba a la derecha de la página: el fondo ampliado hacía la página más ancha de lo que cabía y se podía desplazar unos píxeles de lado. Ahora la página no se mueve en horizontal.


## 1.53.0 — Transparencia de los recuadros

- Nuevo control en Configuración > Fondo: **Transparencia de los recuadros** (de «opacos» hasta 70 %). Afecta a los recuadros de la página del juego (seguimiento, detalles, logros, capturas…), la barra de Jugar, y los de estadísticas, amigos y eventos.
- Con transparencia, lo que queda detrás se desenfoca un poco (8 px) para que el texto siga leyéndose bien.
- Por defecto está en «opacos», como antes.


## 1.54.0 — Fondo propio para cada colección

- Clic derecho sobre una colección (en la barra lateral o en su tarjeta) > **«Fondo propio para esta colección…»**: elige una imagen o un vídeo. Al abrir esa colección se ve ese fondo; el resto de la biblioteca sigue con el general.
- También hay **«Quitar el fondo de esta colección»** y **«Cambiar el fondo…»**. Los controles de oscurecido y desenfoque de Configuración > Fondo se aplican también a estos fondos.
- Los vídeos se pausan al abrir la página de un juego (ahí no se ven) y, como siempre, con la ventana oculta o un juego en marcha.
- El archivo se copia a la carpeta `Themes Wallpaper` de Comptus Media.


## 1.54.1 — Fondo automático para las colecciones

- Nueva casilla en Configuración > Fondo: **«Las colecciones sin fondo propio usan el banner de su juego más jugado»**. Es automático, no hay que descargar nada: usa los banners que Comptus ya tiene (los de Steam vienen de su CDN oficial) y se desenfocan un poco.
- Un fondo propio de la colección (imagen o vídeo) siempre manda sobre el automático. Si la colección no tiene juegos con banner, se usa el fondo general.
- No se usa SteamDB: no ofrece una API pública y bloquea las consultas automáticas.


## 1.54.2 — Diagnóstico del fondo de colecciones

- Botón **«Diagnóstico del fondo»** en Configuración > Fondo: copia al portapapeles lo que Comptus ve de la colección abierta (filtro, fondo propio guardado, banner automático elegido, qué fondo se aplicaría y el estado de la capa de fondo), para localizar por qué un fondo de colección no se aplica en un equipo concreto.


## 1.54.3 — El banner automático de las colecciones encaja mejor

- El banner automático (juego más jugado) ya no se recorta ni se amplía para cubrir toda la pantalla: se muestra **a todo el ancho y con su forma natural** en la parte de arriba, y se funde con el fondo hacia abajo. Se ve más nítido y se reconoce la ilustración.
- Los fondos que eliges tú (imagen o vídeo) siguen cubriendo toda la pantalla.


## 1.54.4 — Botón «Fondo» en la cabecera de la colección

- La cabecera de cada colección tiene ahora un botón **Fondo** (junto a Editar y Portada) para elegir su fondo, imagen o vídeo, o quitarlo. El botón **Portada** sigue siendo solo para imágenes: es la portada de la tarjeta, no el fondo.


## 1.54.5 — Si se borra el archivo de un fondo

- Si borras o mueves el archivo de un fondo (de una colección o el general), Comptus ya no deja la pantalla vacía y oscurecida: avisa («No se pudo cargar el fondo de “X”…») y usa el siguiente fondo disponible (el general). El ajuste no se borra solo: con el botón **Fondo** de la colección puedes cambiarlo o quitarlo, y si devuelves el archivo a su sitio se vuelve a ver al reiniciar.
- Antes, con un vídeo ausente salía un aviso de «no se pudo reproducir» y el fondo se quedaba en blanco.


## 1.54.6 — Logo de Comptus a todo el ancho de la barra lateral

- El logo (icono + «Comptus») ocupa ahora todo el ancho de su zona en la barra lateral y se escala con ella: si arrastras para ensanchar o estrechar la barra, el logo crece o se reduce.


## 1.55.0 — Ahorro de recursos con los vídeos de fondo

Nueva sección «Vídeo de fondo: ahorro de recursos» en Configuración > Fondo:
- **Pausar el vídeo cuando Comptus no es la ventana activa** (activada): al pasar a otro programa el vídeo se detiene y retoma al volver.
- **Pausar el vídeo cuando el equipo funciona con batería** (activada): se reanuda al conectar el cargador. Solo si el sistema informa del estado de la batería.
- **No desenfocar el vídeo** (desactivada): el desenfoque sobre un vídeo es lo que más gráfica gasta; con esto se mantiene el oscurecido pero se quita el desenfoque.
- Además, como antes, el vídeo se pausa con la ventana oculta, con un juego en marcha y en la página de un juego.


## 1.56.0 — Overlay con más información y control del volumen

- El overlay muestra ahora, arriba: **hora**, **tiempo de esta sesión** (cronómetro en vivo), **tiempo total jugado** al juego y **batería** (solo si el equipo la tiene).
- Tres botones nuevos: **Volumen −**, **Silenciar** y **Volumen +**. Usan las teclas multimedia de Windows (cada pulsación sube o baja ~10 %), así que funcionan igual que las del teclado y también se manejan con el mando (arriba/abajo y A).
- La ventana del overlay es un poco más alta para que quepa todo.

## 1.57.0 — Mezclador de volumen en el overlay
- El overlay ahora tiene **barras de volumen** como el mezclador de Windows: «Volumen general» y las apps que suenan (el juego primero, hasta 3).
- Se arrastran con el ratón; cada fila tiene su botón de silencio.
- Con mando: arriba/abajo elige la fila, **izquierda/derecha** ajusta ±5 %, **A** silencia.
- Si el mezclador no puede iniciarse, se muestran los botones de volumen anteriores y el motivo.
- El overlay es algo más alto para dar cabida a las barras.

## 1.57.1 — Corrección de las barras de volumen
- Las barras enviaban el volumen como fracción (0–1) y el mezclador esperaba porcentaje (0–100), así que cualquier valor quedaba casi en 0 %. Ahora se envía el porcentaje correcto.

## 1.57.2 — Overlay sin cortes
- La ventana del overlay ahora ajusta su altura al contenido (y se centra), así que ya no se corta por abajo.
- El mezclador oculta «Sonidos del sistema» y las apps repetidas, y ya no marca esa fila como si fuera el juego.

## 1.57.3 — El mezclador vuelve a listar las apps
- Corregida la detección de «Sonidos del sistema» (la llamada devolvía siempre el mismo valor y todas las apps se tomaban por sonidos del sistema, que se ocultan). Ahora salen el juego y las demás apps con sonido.

## 1.58.0 — Tema automático
- Nuevo en Configuración → Apariencia → «Tema automático»: Comptus cambia solo de tema.
  - **Según la hora**: eliges un tema de día, uno de noche y a qué hora empieza cada uno (por defecto 07:00 y 19:00).
  - **Según Windows**: usa el tema de día con el modo claro de Windows y el de noche con el modo oscuro; cambia al instante cuando cambias el modo de Windows.
- Sirve cualquier tema: los incluidos, los de ilustración y los tuyos (con su fondo si lo guardaste).
- Si eliges otro tema a mano, se respeta hasta el siguiente cambio de periodo.

## 1.59.0 — Copias de las partidas guardadas
- Cada juego tiene ahora un panel **«Partidas guardadas»** en su ficha: muestra dónde guarda su progreso, hace una copia con «Copiar ahora» y lista las copias con **Restaurar** (pide confirmar y antes copia la partida actual por si te arrepientes) y borrar.
- **Copia automática al cerrar el juego** (se puede desactivar) en Configuración → Sistema → «Partidas guardadas». No repite copias si nada cambió y conserva las últimas N por juego (5 por defecto, ajustable).
- Las rutas de guardado vienen de la base de datos comunitaria **Ludusavi** (más de 12 000 juegos). Se descarga sola unos minutos después de abrir Comptus y cada dos semanas se actualiza (botón «Actualizar la base de guardados»). Requiere `npm install` (nueva dependencia `yaml`).
- Las copias van a `Comptus Media\Partidas guardadas\<juego>\<fecha>`. Si cambias de sitio «Comptus Media» (p. ej. a OneDrive), allí viajan tus guardados.
- Límites: solo archivos (no claves del registro de Windows), solo juegos que estén en la base de datos, y la copia automática omite guardados de más de 100 MB. Es una copia local: no toca la nube de Steam, Epic ni otras tiendas.

## 1.59.1 — Guardados de juegos locales (y de los que no están en la base)
- En el panel «Partidas guardadas» ahora puedes **añadir tú la carpeta o el archivo** donde un juego guarda su progreso («Añadir carpeta» / «Añadir archivo»). Sirve para los juegos locales y para los que no están en la base de Ludusavi. Se pueden añadir varias rutas y quitarlas con la ✕.
- Esas rutas se copian igual que las de la base: copia manual, copia automática al cerrar el juego y restaurar.
- Arreglo: si hacías dos copias (o una copia y una restauración) en el mismo segundo, la copia nueva podía pisar a la anterior; ahora cada copia tiene su propio nombre.
- Los juegos locales cuyo nombre coincide con uno de la base (por nombre del juego o de su carpeta) se reconocen solos.

## 1.59.2 — «Buscar guardados» para juegos de la comunidad
- Nuevo botón **«Buscar guardados»** en el panel de partidas guardadas: busca dentro de la carpeta del juego (carpetas `saves`, `savedata`, `profiles`… y archivos `.sav`, `.save`, `.dat`…) y en Documentos, My Games, Saved Games y AppData carpetas cuyo nombre se parezca al del juego, su .exe o su carpeta.
- Muestra los candidatos (lo más reciente primero, con tamaño y fecha) y tú eliges cuáles añadir; nunca se añade nada solo. Sirve para juegos locales y de la comunidad que no están en la base de Ludusavi.
- Es una heurística: puede proponer carpetas que no son partidas o no encontrar nada; en ese caso queda «Añadir carpeta».

## 1.59.3 — Detección de guardados al jugar y base más fiable
- **Detección al cerrar el juego:** si un juego no tiene guardados conocidos (recompilaciones, mods, juegos de la comunidad…), al cerrarlo —tras jugar al menos un minuto— Comptus mira qué archivos cambiaron durante la sesión en Documentos, Saved Games, AppData y la carpeta del juego, y lo guarda como sugerencia. Sale un aviso y las sugerencias aparecen primero en «Buscar guardados», marcadas «cambió mientras jugabas». No depende del nombre del juego ni de ninguna base de datos. Para que acierte: juega, **guarda la partida dentro del juego** y ciérralo.
- **Base de guardados:** la conversión ahora se hace en un hilo interno (con el proceso aparte como respaldo) y, si falla, el panel muestra el motivo del último intento fallido.

## 1.60.0 — Modo consola
- Nueva vista a pantalla completa pensada para televisor y mando, estilo «Big Picture». Se abre con el botón de monitor de la barra superior, la tecla **F10** o el botón **Guía** del mando (Windows puede reservar Guía para la barra de juegos de Xbox; si no responde, usa F10 o el botón).
- Muestra filas de portadas grandes: **Continuar jugando**, **Favoritos**, tus **colecciones** y una fila por **biblioteca** (solo juegos instalados y no ocultos). Al enfocar un juego, su banner se pone de fondo con su título (o logotipo), tiempo jugado, última sesión y el botón **Jugar**.
- Con mando: cruceta o palanca para moverte, **A** juega, **X** favorito, **Y** menú del juego (el mismo del clic derecho), **LB/RB** salta de fila, **B** o Start salen. Con teclado: flechas, Enter, F y Esc. El ratón también funciona y el cursor se oculta solo.
- Al abrir un juego, Comptus sigue en modo consola: cuando cierras el juego vuelves a la misma fila. El juego en marcha se marca «En ejecución».
- Al salir, la ventana vuelve a su tamaño anterior. En Configuración → Sistema → «Modo consola» puedes hacer que Comptus **arranque directamente en modo consola**.
- Reloj y batería arriba; ayuda de botones abajo (mando o teclado según lo que uses).

## 1.61.0 — Modo consola rediseñado
- **Secciones arriba**: Recientes, Favoritos, Más jugados, Biblioteca, Colecciones y Tiendas (las vacías se ocultan). Se cambian con **LB/RB** y siempre hay una sola fila horizontal, sin bajar.
- **Tema propio**: el modo consola ya no usa los colores del launcher; tiene su propia capa (Medianoche, Esmeralda, Atardecer, Neón, Carbón, Hielo), fondo con banner o liso, oscurecido, tamaños de portada y letra.
- **Menú de ajustes para mando**: pestaña «Ajustes» (o **Start**): filas que se cambian con izquierda/derecha.
- **Ficha por juego**: **A** abre una página con logros, horas, estado, descripción, datos y capturas; botones Jugar, Favorito, Más opciones y Volver.
- **Arreglos visuales**: ya no aparece el banner abajo ni hay saltos verticales (el desplazamiento es manual y el contenedor no se mueve).
- Controles: A abrir, X jugar, Y menú, Select favorito, LT/RT saltar de 8 en 8, B atrás, Guía entra/sale.

## 1.62.0 — Modo consola: más personalización
- El modo consola ya no se mezcla con el launcher: se oculta su barra de ayudas del mando y las ventanas emergentes quedan por encima. Se sigue entrando desde Comptus (botón de monitor, F10 o Guía).
- Portadas más pequeñas (nuevo tamaño «Muy pequeñas») y borde de selección más fino.
- Nuevos ajustes: **Distribución** (fila horizontal o cuadrícula vertical; en cuadrícula arriba/abajo cambian de fila y LT/RT saltan 3 filas), **Desenfocar el fondo**, **Borde de selección**, **Esquinas de las portadas** y **Mostrar título e información**.
- **Biblioteca** muestra todos los juegos (también los no instalados, atenuados con la etiqueta «No instalado»), sin aplicar el filtro del launcher.
- Pequeña transición al abrir la ficha de un juego o una colección.

## 1.63.0 — Modo consola: banner, distribución y sonidos
- **Banner lateral**: la imagen del juego ocupa la parte derecha y se funde con un degradado del tema del modo consola (opción «Pantalla completa» disponible).
- **Más control de la distribución**: separación entre portadas (pegadas/normal/separadas), altura de la fila horizontal (alta/media/baja; por defecto un poco más abajo) y tamaño de portadas hasta «Muy grandes».
- **Cuadrícula vertical**: corregido el «brinco» al cambiar de juego (la cabecera tenía altura variable) y ahora la cuadrícula ocupa todo el ancho.
- **Pestaña «Instalados»** nueva; las demás secciones muestran como máximo 10 juegos no instalados. Biblioteca los muestra todos.
- **Sonidos** sintetizados (mover, abrir, volver, sección, menú, jugar, entrar/salir); se pueden desactivar y cambiar de volumen en Ajustes.

## 1.64.0 — Modo consola: ajustes con vista previa y colecciones
- **Ajustes por categorías**: menú lateral (Apariencia, Distribución, Texto y pantalla, Sonido, General). Con arriba/abajo eliges categoría, con derecha o A entras y con B vuelves. Los cambios se ven **en vivo** a la derecha (la biblioteca queda visible mientras ajustas).
- **Secciones centradas** y reordenadas: Biblioteca, Instalados, Recientes, Favoritos, Más jugados, Colecciones y Ajustes. Se quitó Tiendas.
- **Banner** de la fila horizontal limitado a la zona superior (no ocupa toda la pantalla) y con las portadas pequeñas para las miniaturas.
- **Logo cortado** en la cabecera de la cuadrícula: corregido.
- **Logo de la tienda** (Steam, Epic, Xbox…) en una esquina de cada portada.
- **Colecciones** se ven por defecto en cuadrícula vertical, con tarjetas con collage como en el launcher.

## 1.65.0 — Modo consola: pantalla vertical, ajustes y portadas
- **Portadas sin parpadeo**: al refrescarse la biblioteca ya no se repintan las portadas (se veía el color de relleno oscuro hasta recargar la imagen) ni se reinicia el fondo si nada cambió.
- **Pantalla vertical automática**: si la pantalla es más alta que ancha, el modo consola usa cuadrícula, portadas y letra más grandes, cabecera en dos filas y ajustes en panel superior. La distribución tiene ahora «Automática» (por defecto), «Fila horizontal» y «Cuadrícula vertical».
- **Ajustes guardados**: además del archivo de Comptus se guarda una copia local y se comprueba que el guardado funcionó; si falla, avisa con un mensaje.
- **Colecciones** usan la misma portada que en el launcher (o el collage si no tiene).

## 1.66.0 — Modo consola: banner, colecciones animadas y guardado manual
- **Banner sin salto de brillo**: la animación al cambiar de juego terminaba en opacidad 1 y luego volvía a la oscurecida (por eso parecía que «se oscurecía después de un rato»). Ahora la animación termina en el mismo nivel que se queda.
- **Colecciones**: usan la portada original del launcher (webp/gif animados incluidos) en lugar de la miniatura.
- **Ajustes → General**: «Guardar ajustes ahora» (guarda y comprueba) y «Ajustes cargados desde» (archivo de Comptus, copia local o valores por defecto) para diagnosticar si se pierden.

## 1.67.0 — Modo consola: ajustes que ya se conservan y colecciones más ligeras
- **Ajustes perdidos al reiniciar — causa encontrada**: al arrancar, la biblioteca podía terminar de cargar los ajustes *antes* de que cargara el archivo del modo consola, así que se ignoraban y se usaban los valores por defecto. Ahora el modo consola recoge los ajustes cuando carga, ocurra en el orden que ocurra (también «Abrir Comptus en modo consola»). Se reprodujo con una carga artificialmente lenta y queda corregido.
- **Colecciones**: las portadas animadas (webp/gif) solo se animan en la colección enfocada; las demás muestran la imagen fija, para que no lagueen.

## 1.68.0 — Modo consola: menús propios y cursor
- **Opciones del juego** con el estilo del modo consola (Y, o «Más opciones» en la ficha): ficha, jugar, favoritos, ocultar, añadir a colección… Se movieron fuera las acciones de escritorio (cambiar imágenes, desinstalar…), que siguen en el launcher.
- **Menú del modo consola**: **Select + X** (teclado: F2). Ajustes, activar/desactivar sonidos, actualizar la biblioteca, guardar ajustes y cerrar el modo consola.
- **B** ya no cierra el modo consola en las pantallas principales (sigue volviendo atrás dentro de fichas, colecciones y ajustes).
- **Cursor**: al detectar el mando se oculta y el ratón quieto deja de mover la selección; al mover el ratón vuelve a funcionar.
- Select ya no marca favorito (estorbaba al usarlo como modificador); favorito está en el menú de opciones y en la ficha.

## 1.69.0 — Modo consola: al salir de Ajustes vuelves donde estabas
- Al abrir Ajustes se recuerda la sección, la colección/tienda abierta y el juego enfocado; al salir (B) vuelves exactamente ahí en vez de a Biblioteca. La vista previa de Ajustes también conserva el juego que tenías seleccionado.

## 1.70.0 — Botón a la derecha y pantalla de inicio del modo consola
- El botón de monitor queda en el **extremo derecho** de la barra superior del launcher.
- Al entrar al modo consola aparece una **pantalla de inicio** («Comptus · Iniciando el modo consola…») con los colores del tema del modo consola. Cubre el cambio a pantalla completa y se desvanece al estar listo (mínimo ~1 s).

## 1.71.0 — Logros, completados al 100 % y «al iniciar un juego» en el modo consola

- **Pestaña «Logros»** en la barra superior (entre «Más jugados» y «Colecciones»; solo aparece si hay juegos con logros). Lista los juegos ordenados por progreso, con contador (`10/12`) y barra dorada en cada portada.
- **Ficha del juego:** nueva sección «Logros · X de Y (%)» con barra de progreso y la lista (icono, nombre, descripción, % de jugadores, 💎 si es raro, fecha de desbloqueo). Botón «🏆 Logros» para saltar a ella; se puede leer con ↑↓. Si la lista no estaba cargada se pide al abrir la ficha.
- **Completados al 100 %:** aro dorado y trofeo en la portada en todas las pestañas, y «🏆 Completado al 100 %» en la información del juego.
- **Ajustes → General → «Al iniciar un juego»:** *Mantener el modo consola* (por defecto) o *Minimizar el modo consola*. Al minimizar, Comptus se oculta cuando el juego ya está en marcha y vuelve a primer plano al cerrarlo.

## 1.71.1 — Logros en lista con el detalle al lado

La pestaña **Logros** del modo consola ahora es una lista de juegos a la izquierda (miniatura, nombre, `10/12 · 83 %`; dorado si está al 100 %) y, a la derecha, los logros del juego seleccionado (progreso, icono, descripción, rareza, fecha). **↑↓** cambia de juego, **→** pasa el foco a los logros para desplazarlos con ↑↓, **←** o **B** vuelve a la lista, **Enter** abre la ficha.

## 1.72.0 — Tráilers y capturas en la ficha del modo consola

La ficha de cada juego tiene los botones **🎬 Tráiler** y **🖼 Capturas** (solo aparecen si el juego tiene esa información; incluye tu tráiler propio si es un archivo) y una tira de miniaturas «Tráiler y capturas» al final. Se abren en un visor a pantalla completa: **← →** cambia de tráiler/captura, **A / Enter** pausa o reanuda el vídeo, **B / Esc** cierra. Los tráilers vienen de la información que ya descargó el lanzador (Steam); si un juego no la tiene, descárgala antes desde el lanzador con ℹ️.

## 1.72.1 — Tráiler y capturas en la zona derecha de la ficha

El tráiler y las capturas ya no abren un visor aparte: se ven en un **panel a la derecha de la ficha** (reproductor/imagen grande + tira de miniaturas). Los botones **🎬 Tráiler** y **🖼 Capturas** pasan el foco al panel: **← →** cambia de tráiler/captura, **A** pausa el vídeo o amplía la captura a pantalla completa, **B** devuelve el foco a los botones.

## 1.72.2 — Ajustes del modo consola en pantalla vertical

- **Ficha:** en vertical el panel de tráiler y capturas va **dentro de la columna, bajo los botones** (ya no queda a un lado cortado), con el reproductor 16:9 más contenido. En horizontal sigue a la derecha.
- **Logo del juego** arriba de la ficha: recupera su tamaño (antes heredaba el alto de las cuadrículas y se veía diminuto).
- **Proporciones:** letra base de la pantalla vertical más pequeña, portadas más pequeñas (5 por fila en tamaño mediano), más aire entre filas, pestañas y pistas ajustadas para no pisar las portadas.

## 1.72.3 — Borde inferior de la lista en vertical

Se quitó el hueco vacío entre la última fila de portadas y las pistas de abajo (y el corte en seco de las portadas): ahora la lista llega hasta las pistas y su borde inferior se desvanece suavemente.

## 1.72.4 — Logros seleccionables uno a uno

En la pestaña **Logros**, al pasar el foco a la lista de la derecha (**→**), ↑↓ ya no desplaza a saltos: **selecciona los logros de uno en uno** (borde resaltado) y la lista se centra sola en el elegido. **←** o **B** vuelve a la lista de juegos.

Además (1.72.4): el menú del modo consola (**Select + X** / F2) tiene la opción **«Salir de Comptus por completo»**, que guarda los ajustes y cierra Comptus del todo (no solo el modo consola, que sigue siendo «Cerrar el modo consola»). Un juego en marcha no se cierra.

## 1.72.5 — Logros seleccionables también en la ficha

En la ficha de cada juego, el botón **🏆 Logros** entra a la lista de logros: **↑↓** los selecciona uno por uno (borde resaltado, se centra solo) y **B / Esc** (o ←) vuelve a los botones.

## 1.73.0 — Todos los temas del lanzador en el modo consola

Ajustes → Apariencia → **Tema de colores** ahora incluye, además de los 6 de siempre, los **12 temas con ilustración**, los **16 temas con imagen** del lanzador y **«Mis temas»** (los que creaste o importaste; aparecen en cuanto existen). El **Fondo** ya no cambia solo al elegir un tema: tú decides entre «Banner del juego», «Ilustración del tema» (si el tema no tiene ilustración se usa el banner del juego) y «Color liso». Si un nombre se repite se marca «(ilustrado)» o «(mío)».

## 1.73.1 — Degradado de los banners más suave

Se redujo la intensidad del degradado que cubre el banner del juego (el desvanecido lateral e inferior en «Lateral con degradado» y el oscurecido de «Pantalla completa»): el banner se ve más y se funde con el fondo más abajo y más a la izquierda. Sigues controlando el oscurecido general con «Oscurecer el fondo».

## 1.73.2 — Menos velo a la izquierda del banner

La zona izquierda del banner (detrás del título y la información, en «Lateral con degradado») ya no se funde tan fuerte con el color del tema: el banner es más ancho, empieza más a la izquierda y su velo lateral es mucho más ligero. El título sigue legible gracias a un oscurecido suave.

## 1.73.3 — «Vista de la lista» en el menú del modo consola

El menú de **Select + X / F2** tiene la opción **«Vista de la lista»**, que alterna al instante entre **Horizontal (fila)** y **Vertical (cuadrícula)** sin entrar a Ajustes. Es lo mismo que Ajustes → Distribución (que sigue ofreciendo también «Automática») y se guarda igual.

## 1.74.0 — Iconos del mando, secciones laterales y reloj al extremo

- **Iconos de botones según el mando**: Comptus detecta si el mando es Xbox, PlayStation, Nintendo o genérico y muestra los botones con su forma y colores (Xbox: A verde, B rojo, X azul, Y amarillo; PlayStation: ✕ ○ □ △ de colores; Nintendo: B A Y X; hombros L1/R1, L/R, etc.). Se aplica en las ayudas del modo consola y en la barra de ayudas del launcher. En **Ajustes > General > «Iconos del mando»** puedes dejarlo en Automático o elegir Xbox / PlayStation / Nintendo / Genérico a mano.
- **Posición de las secciones**: en **Ajustes > Distribución > «Posición de las secciones»** elige Arriba (texto), Izquierda (iconos) o Derecha (iconos). En los laterales aparece una barra vertical con un icono por sección (con LB/RB arriba y abajo).
- **Reloj y batería** más pegados al borde derecho de la pantalla.

## 1.74.1 — Iconos originales de los botones

Los botones de Xbox, PlayStation y Nintendo usan ahora las imágenes originales (carpeta `renderer/padicons/`, recortadas de las hojas de iconos): A/B/X/Y de colores, ✕ ○ □ △ de PlayStation, L1/R1/L2/R2, Create/Options, L/R/ZL/ZR, +/−, LB/RB/LT/RT, Menú y Ver. El tipo «Genérico» sigue con fichas dibujadas. Los iconos de Nintendo venían en baja resolución, así que se ven algo más suaves.

## 1.74.2 — Iconos de Xbox nítidos

Los botones de Xbox usan la nueva hoja en alta resolución: A/B/X/Y de colores sobre fondo negro y LB/RB/LT/RT, Menú y Ver en blanco.

## 1.74.3 — Botones proporcionados

Los iconos de los botones tienen ahora tamaños relativos entre sí (los blancos de hombros, Menú y Ver ya no se ven más grandes que A/B/X/Y).

## 1.74.4 — Página del juego más proporcionada y logos estándar

En el modo consola, la página de cada juego tiene textos y botones más pequeños (horizontal y vertical). Los logos de los juegos (en la lista horizontal, la cuadrícula conserva el suyo, y en la página del juego) se ajustan a una caja de tamaño estándar, así ninguno se ve mucho mayor que otro.

## 1.74.5 — Logos más grandes en horizontal

Los logos de los juegos en el modo consola horizontal (lista y página del juego) usan una caja estándar más grande. En vertical no cambia.

## 1.74.6 — Logos un poco más grandes

Logos del modo consola horizontal un paso más grandes (lista y página del juego).

## 1.75.0 — Colores según el juego (modo consola)

Nueva opción en **Ajustes del modo consola > Apariencia > «Colores según el juego»** (apagada por defecto). Al activarla, los acentos y un ligero tinte del fondo y los paneles se adaptan a los colores de la portada y el banner del juego enfocado, igual que la página del juego en el launcher. Respeta el color propio que hayas elegido para un juego y los juegos con «color del tema».

## 1.75.1 — «Colores según el juego» funciona con imágenes oscuras

Muchas portadas y banners son oscuros o apagados y se descartaban, así que el modo consola se quedaba en el color del tema (morado). Ahora, si no hay colores vivos, se prueba con los apagados; el tinte del fondo y los paneles sale del color dominante (antes del promedio, casi siempre gris oscuro) y es algo más marcado. También mejora la página del juego del launcher.

## 1.75.2 — Colores según el juego más oscuros

El tinte del fondo y los paneles es más suave y los acentos son un poco más oscuros.

## 1.75.3 — Menos degradado a la izquierda del banner

El desvanecido de la izquierda del banner (modo consola horizontal, «Lateral con degradado») es más suave: el banner se ve antes y con menos velo.

## 1.75.4 — Sin borde visible en el banner

El desvanecido de la izquierda del banner vuelve a nacer en transparente (con una curva más suave y corta), así no se ve el borde de la imagen.

## 1.75.5 — Desvanecido del banner más largo y suave

El desvanecido de la izquierda del banner es más largo y con curva suave, para que no se note el borde en banners de fondo claro o blanco.

## 1.76.0 — Sección «Inicio» en el modo consola

Nueva primera pestaña, **Inicio**, con filas de tarjetas que se recorren con ↑ ↓ (fila) y ← → (tarjeta):

- **Continuar jugando**: tus últimos juegos (A abre la ficha, X juega).
- **Gratis ahora**: juegos gratis de Epic, Steam y otras tiendas, con los días que quedan; los que ya tienes salen atenuados con «✓ Ya la tienes». A abre la oferta en la aplicación de la tienda.
- **Eventos y rebajas**: eventos en curso y los próximos 45 días (rebajas de Steam, Epic…).
- **En oferta de tu lista de deseados**: juegos de tu lista (Steam/Epic) con descuento o gratis.
- **Casi completados**: juegos con 50 % o más de logros.
- **Para estrenar**: juegos instalados que aún no has jugado.

Las filas sin datos no aparecen. Los datos de tiendas se piden al abrir Inicio y se guardan 5 minutos. Funciona en horizontal, vertical y con las secciones a un lado. El fondo sigue al juego enfocado.

## 1.76.1 — Barra de secciones centrada y eventos con icono

La barra de secciones queda centrada en la pantalla (en horizontal) con letra algo más pequeña para que quepan las 9 secciones. Las tarjetas de «Eventos y rebajas» muestran el icono de la tienda (Steam, Epic) sobre su color en vez de un cuadro liso, porque los eventos no traen imagen.

## 1.76.2 — Logos en las tarjetas de Inicio

Las tarjetas de juegos de Inicio (Continuar jugando, Casi completados, Para estrenar) muestran el logo del juego centrado sobre el banner, como las portadas horizontales del launcher, con el nombre y el dato debajo. Se respeta «Quitar logotipo»; los juegos sin logo se ven como antes.

## 1.77.0 — Tarjetas de Inicio más grandes y fondo propio

- Las tarjetas de Inicio son más grandes (horizontal y vertical).
- **Ajustes del modo consola > Apariencia > «Fondo de Inicio»**: «Según el juego enfocado» (como hasta ahora), «Imagen propia» (una imagen tuya a pantalla completa, que se oscurece con «Oscurecer el fondo» y se desenfoca con «Desenfocar el fondo») o «Color liso». La fila **«Elegir imagen para Inicio…»** abre el selector de archivos (solo imágenes). El resto de pestañas no cambia.

## 1.77.1 — Barra de ayudas inferior más centrada

La barra de botones de abajo se desplaza unos píxeles a la derecha porque, aunque estaba centrada, se veía algo a la izquierda.

## 1.77.2 — «Modo consola» y monitor recordado
- El «modo sofá» pasa a llamarse **modo consola** en toda la aplicación (botón, ajustes, menús, avisos y documentación).
- El modo consola ahora **recuerda el monitor** en el que lo usaste: al cerrar Comptus y abrirlo de nuevo (también con «Abrir Comptus directamente en modo consola») vuelve a aparecer en ese mismo monitor. Si ese monitor ya no está conectado, se usa el actual.

## 1.78.0 — Modo consola: pestaña «Buscar»
- Nueva sección **Buscar** (junto a Inicio) con **teclado en pantalla** que se maneja con el mando (cruceta/stick para moverse, A para escribir, B para borrar) o con el teclado físico.
- Los resultados se actualizan al escribir y se pueden filtrar por **tienda** (botón Y/X o Tab); A abre la ficha del juego y X/P lo lanza.
- Funciona en pantalla horizontal y vertical, y con las secciones arriba, a la izquierda o a la derecha.
- La barra de secciones se ajustó para que quepa con la sección nueva.

## 1.78.1 — Buscar: teclado centrado en horizontal
- En pantalla horizontal el teclado queda **centrado** y los resultados aparecen debajo, también centrados. Se baja a los resultados con ↓ desde la última fila del teclado y se vuelve con ↑ desde la primera fila de resultados (en vertical funciona igual).

## 1.79.0 — Modo consola: volumen y energía del equipo
- En el menú del sistema del modo consola (Select + A, o F2) hay una entrada nueva, **«Volumen y energía del equipo…»**, con: subir/bajar volumen, silenciar, **bloquear, suspender, reiniciar y apagar**.
- Suspender, reiniciar y apagar piden confirmación (por defecto queda marcado «No, volver»). Antes de apagar o reiniciar se guardan los datos de Comptus.
- El volumen usa las teclas multimedia de Windows (cada pulsación del menú sube o baja unos 10 %).
- Para arrancar directamente en modo consola ya existe la opción «Abrir Comptus directamente en modo consola» en los ajustes.

## 1.80.0 — Modo consola: «Jugando ahora»
- Mientras hay un juego en ejecución, **Inicio** muestra arriba una fila **«Jugando ahora»** con ese juego (marcado «EN EJECUCIÓN») y cuánto lleva la sesión; al abrirlo está el botón «Cerrar el juego».
- El menú del sistema (Select + A, o F2) añade **«Cerrar «juego»»** mientras haya uno abierto, con confirmación.
- Al cerrarse el juego, la fila desaparece sola.
- Nota: Comptus todavía no descarga juegos por sí mismo (la instalación la hace cada tienda), por eso no hay una «cola de descargas» propia; llegará cuando esté la instalación integrada de Epic/GOG.

## 1.80.1 — «Jugando ahora» se ve completo
- Al abrirse un juego, el foco de Inicio salta a la fila «Jugando ahora» y se desplaza para verla entera (antes, con el foco más abajo, la tarjeta quedaba cortada bajo la barra de secciones, sobre todo en el monitor vertical).

## 1.81.0 — Tarjeta flotante del juego en ejecución
- Mientras hay un juego abierto, el modo consola muestra una **tarjeta flotante en cualquier sección** (también en la ficha y en ajustes) con la **portada**, el nombre, «EN EJECUCIÓN» y el **tiempo de juego** de la sesión.
- En pantalla horizontal queda a la derecha, a media altura; en vertical, centrada en la parte baja, sobre la barra de ayuda. Si las secciones están a la derecha se aparta para no taparlas.
- Se puede desactivar en Ajustes → «Tarjeta del juego en ejecución».
- La fila «Jugando ahora» de Inicio se mantiene.

## 1.81.1 — Tarjeta de juego en ejecución: centrada y con fondo oscurecido
- La tarjeta ahora está **centrada en la pantalla** (horizontal y vertical) y muestra la **portada completa**, sin recortes.
- Mientras el juego está en ejecución, **el fondo del modo consola se oscurece** (con un leve desenfoque) para que la tarjeta destaque; al cerrar el juego todo vuelve a la normalidad.
- Sigue pudiéndose desactivar en Ajustes → «Tarjeta del juego en ejecución» (desactiva también el oscurecido).

## 1.81.2 — Tarjeta de juego en ejecución más pequeña
- La tarjeta centrada se reduce (≈17 % del ancho en horizontal y ≈40 % en vertical).

## 1.82.0 — Avisos dentro del modo consola
- Los avisos de **juegos gratis nuevos**, **eventos y rebajas** y **ofertas de tu lista de deseados** ya no dependen de las notificaciones de Windows (que en pantalla completa no se ven): con el modo consola abierto aparecen como una **tarjeta de aviso arriba** durante unos segundos, sin quitarte el foco ni interrumpir lo que haces. Si llegan varios, salen uno tras otro.
- En el menú del sistema (Select + A, o F2) hay una entrada **«Avisos»** con los últimos recibidos en la sesión y la hora; al elegir uno te lleva a **Inicio**, donde están esas secciones.
- Fuera del modo consola (o con Comptus minimizado jugando) todo sigue como antes, con la notificación de Windows. Se siguen activando o desactivando en los ajustes de avisos de siempre.

## 1.82.1 — Avisos sobre el juego (overlay)
- Si estás **dentro de un juego** (el mismo caso en que funciona el overlay: pantalla completa con bordes, o cualquier programa si activaste «cualquier programa»), los avisos de juegos gratis, eventos y lista de deseados salen **sobre el juego** como la tarjeta del overlay (arriba, ~6 s), con título y detalle, sin quitarle el foco ni los clics al juego.
- Orden de prioridad: modo consola visible → tarjeta del modo consola; jugando con overlay → tarjeta sobre el juego; en cualquier otro caso → notificación de Windows. Si el panel del overlay está abierto, el aviso va por Windows para no taparlo.
- Requiere tener el overlay activado en ajustes (es el mismo requisito que el atajo del overlay).

## 1.83.0 — Más filas en Inicio (modo consola)
Inicio ahora también muestra filas hechas con tu propia biblioteca (solo aparecen si hay juegos que cumplan):
- **Tus favoritos** (los instalados primero).
- **Los que más has jugado**, con las horas jugadas (mínimo 3 juegos con tiempo).
- **Hace tiempo que no juegas**: instalados que llevan más de 45 días sin abrirse, empezando por los que más jugaste.
- **Los mejor valorados de tu biblioteca**: juegos con Metacritic de 85 o más (necesita tener descargada la información de los juegos).
Orden: Jugando ahora, Continuar jugando, Favoritos, Más jugados, Gratis, Eventos, Deseados, Casi completados, Hace tiempo…, Mejor valorados, Para estrenar.

## 1.83.1 — «Hace tiempo que no juegas» ahora sí aparece
- La fila solo contaba juegos con fecha de última partida registrada por Comptus; los que jugaste antes (con tiempo de juego pero sin fecha) no entraban. Ahora también salen, mostrando sus horas jugadas.

## 1.83.2 — «Hace tiempo que no juegas» incluye juegos no instalados
- La fila exigía juegos instalados; la mayoría de los que más has jugado y llevas tiempo sin abrir no lo están. Ahora entran también (con la etiqueta «No instalado»), mostrando la última partida y las horas jugadas; los instalados salen primero.

## 1.83.3 — Filas de Inicio que rotan
- «Hace tiempo que no juegas», «Los mejor valorados de tu biblioteca» y «Para estrenar» ya no muestran siempre los mismos juegos: **cada 6 horas se elige otro grupo** de entre todos los que cumplen. Dentro de esas 6 horas la fila se mantiene igual (no cambia mientras la miras ni al repintar la pantalla); el cambio se ve al volver a Inicio o al abrir de nuevo el modo consola.

## 1.84.0 — Margen de pantalla para televisores
- Nuevo ajuste del modo consola: **Margen de pantalla (televisor)**, en «Distribución»: Ninguno, 2, 4, 6, 8 o 10 %. Aleja todo el contenido (secciones, filas, reloj, ayuda de botones, ajustes) de los bordes para que nada quede cortado por el sobrebarrido de algunos televisores. **El fondo sigue ocupando toda la pantalla.**
- Funciona en horizontal y vertical y con las secciones arriba, a la izquierda o a la derecha.
- Por defecto está en «Ninguno» (como hasta ahora). En un televisor que corta los bordes, empieza por 2 o 4 %.
- Con márgenes grandes (8–10 %) la barra de secciones de arriba se desplaza para seguir visible la sección elegida, porque tiene menos espacio.

## 1.84.1 — Al cerrar un juego se vuelve siempre al modo consola (con foco)
- Antes, al cerrarse un juego, Comptus volvía al frente solo si cumplía ciertas condiciones (poco tiempo desde que el juego estuvo en primer plano, estaba oculto…) y Windows a veces no le daba el **foco**, así que había que hacer clic para volver a controlarlo (sobre todo si se había usado el overlay).
- Ahora, **con el modo consola abierto, al cerrarse el juego vuelve siempre**: se restaura, se trae al frente y se le fuerza el foco, insistiendo a los 0,5, 1,5 y 3,5 s por si Windows lo rechaza mientras el juego termina de cerrarse. Si ya tiene el foco, no hace nada más.
- Fuera del modo consola todo sigue como antes. En el diagnóstico del overlay queda anotado cuando se devuelve el foco.

## 1.84.2 — El overlay solo para juegos y sin mover lo del fondo
- **El overlay ya no se abre cuando Comptus (el lanzador o el modo consola) es la ventana activa**, ni con el atajo, ni con la combinación del mando: solo funciona dentro de un juego. (Si el overlay ya está abierto sobre un juego, se puede cerrar como siempre.)
- **Mientras el panel del overlay está abierto, Comptus ignora el mando y el teclado**: no se mueve nada del modo consola ni del lanzador por detrás mientras manejas el overlay.
- Nota: lo que haga el propio **juego** con el mando mientras el overlay está abierto no lo puede controlar Comptus (el mando lo reciben todos los programas); depende del juego.

## 1.84.3 — Barra de ayuda de botones menos plana
- La barra inferior con los botones (A Abrir, X Jugar…) ya no es una franja de lado a lado: ahora es una **cápsula flotante**, centrada y del ancho de su contenido, con efecto cristal (fondo translúcido y desenfocado), borde fino y sombra. Respeta el margen de pantalla para televisores y en vertical sigue pudiendo partirse en dos líneas.

## 1.84.4 — El nombre de los juegos ya no queda bajo la barra de ayuda
- Las filas y la cuadrícula del modo consola dejan ahora espacio suficiente por debajo para que el **nombre del juego** se vea completo por encima de la cápsula de ayuda, incluso con la posición de las filas en «Baja». La pantalla de Inicio también deja más margen al final del desplazamiento.

## 1.84.5 — Inicio sin el «recuadro» sobre la barra de ayuda
- En Inicio, las filas se cortaban en línea recta justo encima de la cápsula de ayuda (el contenedor terminaba ahí), y con la barra ya sin fondo de franja se notaba como un recuadro. Ahora el contenido llega hasta abajo y **se desvanece suavemente** por debajo y por encima (junto a las secciones), sin cortes rectos.

## 1.84.6 — Nombre de los juegos un poco más abajo
- En las filas horizontales del modo consola, el **nombre del juego enfocado baja** (≈1,5 líneas) hacia la cápsula de ayuda, aprovechando el espacio libre. Las portadas no se mueven.

## 1.84.7 · Modo consola: portadas a ras del nombre
- En las filas horizontales, ahora bajan las **portadas completas** (con su nombre pegado debajo) para que queden a ras de la zona de texto, en lugar de bajar solo el nombre. La cápsula de ayudas no se toca.

## 1.84.8 · Modo consola: barra lateral a ras del borde
- La barra de secciones lateral (izquierda o derecha) queda pegada al borde; solo respeta un cuarto del margen de pantalla.
- El contenido (filas, detalle, búsqueda, inicio) tiene margen propio calculado según el ancho de la barra, así que ya no choca con ella, ni en horizontal ni en vertical.

## 1.84.9 · Modo consola: animación al instalar y desinstalar
- Cuando un juego pasa de «No instalado» a instalado (o al revés) mientras estás en el modo consola, su portada hace un destello verde con la etiqueta «✓ Instalado» (o un destello rojizo con «Desinstalado»), suena un sonido corto y aparece un aviso en la tarjeta de avisos.
- Funciona en las filas, en Inicio y en la ficha del juego. Si cambian más de 3 juegos a la vez (cerrar sesión de una tienda, reanalizar) no se anima para no saturar.

## 1.84.10 · Modo consola: progreso mientras se instala
- Mientras un juego se instala (desde Steam o Epic) con el modo consola abierto, su portada muestra una capa con «Instalando 37 %» y una barra. En Steam el porcentaje es real (lo lee del manifiesto de la descarga); en Epic solo se sabe que está instalando, así que la barra se mueve sin porcentaje. Si la descarga está en pausa, lo indica en ámbar.
- La ficha del juego muestra la misma barra bajo el tiempo de juego. Al terminar aparece «Terminando…» hasta que la biblioteca se actualiza y salta la animación de «✓ Instalado» de la 1.84.9.
- Nuevo canal interno `installs:get` (main) / `installsGet` (preload).

## 1.84.11 · Modo consola: opción «Desinstalar…»
- El menú de opciones de un juego instalado (tecla M / botón de opciones, y «Más opciones» en la ficha) ahora incluye **Desinstalar…**, al final y separada del resto.
- Pide confirmación con un menú propio, manejable con el mando («Cancelar» queda seleccionada por defecto; «Sí, desinstalar» abre el desinstalador oficial de la tienda, donde se confirma o se cancela). No aparece en juegos locales.

## 1.84.12 · Modo consola: «Instalando…» sin porcentaje
- La capa de instalación en curso muestra solo la animación (círculo girando, brillo suave y el texto «Instalando…»), sin porcentaje ni barra. Lo mismo en la ficha del juego. Si la descarga está en pausa, dice «En pausa».

## 1.84.13 · Modo escritorio: animación al instalar y desinstalar
- Mientras un juego se instala (Steam o Epic), su tarjeta muestra una capa con un círculo girando y «Instalando…» (o «En pausa»), con un brillo verde suave; en la ficha, el botón principal pasa a «Instalando…» y queda desactivado para no lanzar la instalación dos veces.
- Al terminar de instalar, la tarjeta hace un destello verde con la etiqueta «✓ Instalado»; al desinstalar, uno rojizo con «Desinstalado». También sale un aviso abajo. Si cambian más de 3 juegos a la vez no se anima.
- Nuevo archivo `renderer/deskfx.js`. Si el modo consola está abierto, esto no hace nada (ahí manda la animación del modo consola). Sin sonido.

## 1.84.14 · Modo escritorio: Inicio, «Jugando ahora», avisos y volumen/energía
Funciones del modo consola que también tienen sentido en el escritorio (archivo nuevo `renderer/deskplus.js`):
- **Inicio:** nueva entrada «Inicio» arriba de la barra lateral con filas de tus juegos: Continuar jugando, Tus favoritos, Los que más has jugado, Casi completados, Hace tiempo que no juegas, Los mejor valorados y Para estrenar (las dos últimas y «hace tiempo» rotan cada 6 horas). «Página principal» sigue siendo la lista completa. Las filas solo se muestran si tienen contenido.
- **Jugando ahora:** al lado del buscador aparece una píldora con la portada, el nombre y el tiempo de la sesión del juego en ejecución; al pulsarla abre su ficha, y su «×» cierra el juego (pide un segundo clic para confirmar).
- **Avisos:** campana en la barra superior con un contador de avisos sin leer. Guarda el historial (juegos gratis, eventos, ofertas de tu lista de deseados, instalaciones y desinstalaciones); al elegir uno, abre su sección. Las notificaciones de Windows siguen igual. Nuevo canal `app:notice` (main → preload `onAppNotice`).
- **Volumen y energía:** botón de apagado en la barra superior con volumen (−, silenciar, +) y Bloquear, Suspender, Reiniciar y Apagar (con confirmación).
- Nota: la barra superior se oculta en la ficha de un juego y en Gratis/Eventos/Deseados, y con ella la campana, la píldora y el botón de energía.

## 1.84.15 · Modo escritorio: se quita «Inicio» y se reordena la barra superior
- Se quita la página «Inicio» de la 1.84.14 (queda «Página principal» como única lista). Siguen la píldora «Jugando ahora», los avisos y el menú de volumen y energía.
- La campana de avisos pasa al lado del botón de modo consola (esquina superior derecha); el resto de botones sigue centrado.
- La barra para agrandar o achicar las portadas pasa a la esquina inferior derecha de la ventana (semitransparente hasta que pasas el ratón; se oculta en la ficha de un juego y en el modo consola).

## 1.84.16 · Modo escritorio: «Jugando ahora» en la barra lateral
- La píldora «Jugando ahora» pasa a la barra lateral, justo encima del botón «Configuración». Así se ve en cualquier pantalla, también en la ficha de un juego. Sigue igual: pulsarla abre la ficha y su «×» cierra el juego con un segundo clic.

## 1.84.17 · Las notificaciones de Windows dicen «Comptus»
- Las notificaciones (juegos gratis, eventos, lista de deseados) mostraban el identificador interno «com.mateo.gamelauncher» en vez del nombre. Windows no sabía cómo se llama la app porque el acceso directo del menú Inicio que crea el instalador no lleva ese identificador (y la versión portable no tiene acceso directo).
- Ahora, al abrir Comptus, se registra el nombre «Comptus» (y su icono, si lo encuentra) para ese identificador en el registro del usuario (`HKCU\Software\Classes\AppUserModelId\com.mateo.gamelauncher`). No necesita permisos de administrador, no crea accesos directos y sirve para la versión instalada, la portable y la que ya tengas instalada. Se vuelve a escribir en cada arranque, así que sigue funcionando tras actualizar.
- Windows puede tardar en actualizar el nombre: si sigue saliendo el identificador, cierra Comptus del todo (también desde la bandeja) y ábrelo otra vez.

## 1.84.18 · Modo consola: la ventana se reajusta al monitor (vertical, tras abrir o cerrar un juego)
- **Síntoma:** al abrir o cerrar un juego (sobre todo el primer arranque tras encender el PC, con el monitor en vertical) el modo consola se quedaba cortado a la mitad, o parpadeaba mostrando el escritorio.
- **Causa probable:** muchos juegos a pantalla completa cambian la resolución del monitor al abrirse y la restauran al cerrarse. Comptus se quedaba con el tamaño de la ventana de antes, que ya no coincidía con el monitor.
- **Arreglo:** con el modo consola abierto, Comptus vigila los cambios de monitor y de tamaño de ventana y, tras cerrarse un juego, vuelve a ajustar la ventana al monitor entero (sale y vuelve a entrar en pantalla completa si hace falta). Lo anota en el diagnóstico del overlay («la ventana ya no coincide con el monitor…»). Como mucho hace 3 reajustes cada 30 s, para evitar bucles.

## 1.84.19 · Modo consola: el reajuste de la ventana también actúa mientras el juego se cierra
- El diagnóstico de la prueba mostró que el reajuste de la 1.84.18 solo se activaba al terminar el proceso del juego (la ventana medía 1080×1392 en un monitor de 1080×1920): mientras el juego tardaba en cerrarse, Windows no avisaba de ningún cambio y la ventana seguía cortada.
- Ahora, con el modo consola a la vista, Comptus comprueba **cada 2 segundos** que la ventana cubra el monitor entero (y también al recuperar el foco) y la reajusta en cuanto no coincida. Mantiene el límite de 3 reajustes cada 30 s.

## 1.84.29 · Comunidad: enlaces que no son de GitHub

El campo de «Comunidad» acepta ahora también:
- **itch.io** (`usuario.itch.io/juego`): usa el feed de devlog del juego. Avisa de las entradas de devlog del autor, no de cada archivo nuevo; si el autor no publica devlog, no hay feed y Comptus lo dice.
- **GitLab** (etiquetas), **Codeberg** (lanzamientos), **SourceForge** (archivos) y **cualquier dirección de feed RSS o Atom**.
- **ModDB** no se puede leer solo con el enlace de la página (no pude comprobar que ofrezca un feed público): Comptus lo explica y deja pegar la dirección RSS si la página la muestra.
En la ficha, «Última publicación» sustituye a «Última versión» cuando el origen no es un repositorio de código.

## 1.84.28 · Comunidad: tu lista de proyectos con avisos de versiones nuevas

Nuevo apartado «Comunidad» en la barra lateral (entre Eventos y Ocultos) para guardar los ports de PC y descompilaciones de la comunidad que te interesan. Sin catálogo propio: tú pegas el enlace de GitHub (o «usuario/proyecto») y Comptus lo comprueba.
- **Ficha:** última versión y fecha (del feed público de lanzamientos; si no hay lanzamientos usa la última etiqueta), «Abrir página» y «Quitar».
- **Avisos:** cada 3 h (y al arrancar) busca versiones nuevas y avisa en la campana y en el modo consola. Al añadir un proyecto se anota su versión actual para no avisar de lo que ya existía.
- **Añadir a la biblioteca:** eliges el ejecutable que ya descargaste y se registra como juego local; el proyecto sale marcado «En tu biblioteca».
- **Ideas para empezar:** ocho proyectos conocidos para añadir con un clic.
- Comptus no descarga ni incluye juegos ni ROMs. Se guarda en `community.json` dentro de la carpeta de datos de Comptus.

## 1.84.27 · Música: método correcto para leer la portada

Error mío: el método de .NET para convertir la portada de Windows en un flujo se llama `AsStream` (con `IRandomAccessStream`) o `AsStreamForRead` (con `IInputStream`), no `AsStreamForRead` con `IRandomAccessStream`. Ahora se llama directamente por reflexión (sin conversiones de tipo de PowerShell, que fallaban con «no se puede convertir System.__ComObject»).

## 1.84.26 · Música: arreglo de la lectura de portadas

El diagnóstico de 1.84.25 mostró que PowerShell no encontraba el método de lectura (`AsStreamForRead`) ni `GetInputStreamAt` porque no tenía cargados los tipos de Windows para esos flujos. Ahora se cargan (`IRandomAccessStream`, `IInputStream`, `DataReader`) y se prueban tres métodos en orden (conversión de tipo, llamada directa por reflexión y `DataReader`); el diagnóstico indica cuál falla (A, C o B).

## 1.84.25 · Música: portadas más robustas

Con Spotify la música se veía pero no cargaban las portadas. Ahora la portada se lee con dos métodos (si falla el primero se prueba el segundo), se reintenta hasta 8 veces al cambiar de canción y, si no se consigue, «Ver diagnóstico» muestra una línea «música: no se pudo leer la portada (motivo)».

## 1.84.24 · Música: lo que suena en Windows (overlay, modo consola y escritorio)

Comptus muestra lo que suena en el reproductor activo de Windows (Spotify, YouTube Music, el navegador…) y permite pausar, pasar a la siguiente y volver a la anterior. Usa los controles multimedia del sistema: no necesita cuentas, claves ni Premium.
- **Overlay:** bloque con portada, título y artista y tres botones; se maneja con el mando como el resto.
- **Modo consola:** chip «♪ título — artista» arriba y entrada «Música» en el menú del sistema (Select + X) con Pausar/Reanudar, Siguiente y Anterior.
- **Escritorio:** widget en la barra lateral, encima de «Jugando ahora».
- **Ajuste:** Configuración → Sistema → «Mostrar la música que suena» (activado por defecto). Solo se consulta mientras Comptus o el overlay están a la vista; si no hay nada que mostrar, el proceso se cierra solo a los 60 s.
- Si algo falla, «Ver diagnóstico» muestra una línea «música: no se pudo leer el reproductor de Windows (motivo)». Solo funciona en Windows 10 (1809) o superior.
- Módulo nuevo `nowplaying.js` (un PowerShell que se queda abierto, igual que el mezclador de volumen).

## 1.84.23 · Vuelve el comportamiento de 1.84.22

El reajuste inmediato (0/80/250 ms y vigilante cada 150 ms) empeoró el parpadeo: se movía la ventana mientras Windows aún cambiaba la resolución. Se restauran los tiempos de 1.84.22 (700 ms y vigilante cada 0,6 s).

## 1.84.22 · Modo consola: el vigilante explica por qué no reajusta

El diagnóstico de 1.84.21 mostró que el monitor ya informaba 1080x1920 mientras la ventana seguía en 1080x1392, y que ningún reajuste se disparó hasta cerrar el juego.
- El reajuste ya no exige estar en pantalla completa para corregir una ventana más pequeña que el tamaño recordado.
- Si la ventana es más pequeña, el diagnóstico registra cada 3 s «vigilante: ventana WxH < WxH · visible · minimizada · pantallaCompleta · reajustando» para saber qué lo impide.

## 1.84.21 · Modo consola: la ventana recuerda su tamaño bueno

El diagnóstico de 1.84.20 mostró que el reajuste solo ocurría tras cerrarse el proceso del juego: mientras el juego seguía «cerrando», Windows seguía diciendo que el monitor medía 1080x1392 (modo del juego) y la ventana, al coincidir con ese dato, parecía correcta.
- Al entrar en modo consola se guarda el tamaño real del monitor (`couchGood`). Si luego la ventana queda más pequeña que ese tamaño, se reajusta a él aunque Windows siga informando del modo del juego.
- El diagnóstico añade una línea «pantalla: WxH (escala) · ventana WxH» cada vez que cambian las pantallas.

## 1.84.20 · Modo consola: el reajuste de la ventana es más rápido y sin parpadeo
- La 1.84.19 corregía la ventana cortada pero tardaba unos 2 s en notarlo y, para arreglarla, salía y volvía a entrar en pantalla completa (se veía el escritorio un instante).
- Ahora la ventana se vigila cada 0,6 s (y al instante al cambiar de tamaño o recuperar el foco) y primero se ajusta **sin salir de pantalla completa**; solo si Windows no lo acepta se sale y se vuelve a entrar. Límite: 6 reajustes cada 30 s.

## 1.84.30 · Cambiar el ejecutable al editar un juego
- En «Editar juego» el campo Ejecutable ya no está bloqueado: puedes escribir la ruta o pulsar **Cambiar…** para elegir otro archivo. Avisa si otro juego ya usa ese ejecutable.

## 1.84.31 · Modo consola: estilo de interfaz «Xbox 360»
- Nueva opción **Estilo de interfaz** (Ajustes del modo consola → Apariencia): *Clásico de Comptus* o *Xbox 360*.
- Xbox 360: secciones como títulos finos con subrayado verde, cintas verdes animadas de fondo, portadas con marco blanco y brillo, y marco verde con etiqueta en la que está enfocada. Inspirado en el estilo, sin logos ni marcas.
- Añade los temas de color «Xbox 360 (claro)» y «Xbox 360 (oscuro)»; al elegir el estilo se pone el oscuro, y al volver al clásico se recupera tu tema anterior.
- Próximo: Steam Deck / Big Picture.

## 1.84.32 · Modo consola: cambiar de monitor con Win+Mayús+flecha
- El vigilante que mantiene la ventana cubriendo el monitor la devolvía a la fuerza al monitor anterior (el recordado). Ahora, si el centro de la ventana pasa a otro monitor, se entiende que lo moviste tú: se recuerda el nuevo monitor y la ventana se ajusta a él.
- En el diagnóstico aparece «la ventana se movió a otro monitor».

## 1.84.33 · Estilo Xbox 360: ahora con «blades»
- Rediseño del estilo Xbox 360 como el panel original: las secciones son **tiras verticales**; la activa se despliega como un panel grande y las demás quedan a los lados (las anteriores a la izquierda, las siguientes a la derecha).
- En Biblioteca, Instalados, Recientes, etc.: lista vertical de juegos con la fila enfocada en verde brillante y, a la derecha, la vista previa enmarcada del juego con su título y tiempo jugado.
- Controles: ↑↓ eligen juego, ◀▶ cambian de blade (dentro de una colección, ◀ vuelve). Inicio, Buscar y Ajustes se muestran dentro del panel activo; el detalle del juego sigue a pantalla completa.
- En monitor vertical la vista previa se oculta y la lista ocupa el panel.

## 1.84.34 · Estilo Xbox 360: arreglo de choques
- Con las secciones puestas a la izquierda/derecha (iconos) o con margen de pantalla, el estilo Xbox 360 se descuadraba y todo se montaba. Ahora este estilo siempre usa los blades (ignora la posición de secciones) y respeta el margen de pantalla.

## 1.84.35 · Xbox 360: panel moderno (el de 2011 en adelante)
- «Estilo de interfaz» ahora tiene tres opciones: *Clásico de Comptus*, **Xbox 360 (panel moderno)** y *Xbox 360 (blades clásico)* (el de la 1.84.33).
- Panel moderno: fondo casi negro, títulos de sección grandes, finos y en minúscula (la activa en blanco y las demás apagadas), mosaicos planos sin esquinas redondeadas con marco verde al enfocarlos y el nombre dentro del mosaico.
- Nuevo tema de color «Xbox 360 (moderno)». Ambos estilos ignoran la posición de las secciones.

## 1.84.36 · Xbox 360 (panel moderno) rehecho según el panel de 2011-2014
- Fondo gris en degradado (oscuro arriba, claro abajo), secciones en minúscula y fina en una sola fila (la activa en blanco), y los juegos en **mosaico de 3 filas** de losetas planas pegadas con el nombre en una franja oscura abajo; la enfocada «salta» con sombra.
- Controles: ↑↓ dentro de la columna, ◀▶ de columna en columna; en el borde pasa a la sección vecina.
- Título y datos del juego enfocado bajo el mosaico, ayudas de botones abajo a la izquierda sin caja, Ajustes en panel oscuro con fila verde.
- Tema «Xbox 360 (moderno)» ajustado (verde #119f11).

## 1.84.37 · Xbox 360 (panel moderno): cada pantalla como la original
En el estilo «Xbox 360 (panel moderno)» del modo consola, cada apartado imita ahora el panel de 2011-2014: inicio en mosaico de fichas verdes, biblioteca en tarjetas claras con cinta, página del juego con fichas verdes de acción, ajustes (lista clara a la izquierda y panel gris a la derecha), menú F2 tipo Xbox Guide (filas claras, selección verde) y lista de logros (filas blancas sobre negro, selección verde). Solo estilo inspirado; sin logos ni marcas.

## 1.84.38 · Xbox 360 (panel moderno): ajustes de diseño
- Opciones exclusivas del estilo: en Ajustes ya no aparecen las del tema clásico (tema de colores, banner, distribución, portadas…) y salen las propias: *Fondo de pantalla* (gris / banner del juego / imagen propia), *Elegir imagen de fondo…*, *Tamaño de las tarjetas* y *Sonidos del menú Xbox 360*. No tocan los ajustes del tema clásico.
- Sin logos de los juegos en el estilo (solo el nombre en texto).
- Inicio más despejado: una ficha grande, accesos a Biblioteca/Buscar/Recientes/Favoritos/Ajustes y pocas portadas.
- Tarjetas más grandes y mejor repartidas; el icono de la tienda va en la cinta naranja, en lugar de su nombre.
- Página del juego: fichas más pequeñas, descripción/logros a la izquierda y vídeo a la derecha, sin solaparse.
- Sonidos propios del estilo (sintetizados, no son los originales).

## 1.84.39 · Xbox 360 (panel moderno): logos, inicio ordenado y Guía de Xbox
- Los logos de los juegos vuelven, pero ajustados al área del título (biblioteca y página del juego), sin invadir lo demás.
- El icono de la tienda va a la derecha de la cinta naranja; el aviso «No instalado» baja debajo de la cinta.
- Inicio: rejilla que se adapta a la altura (no se corta), sin huecos aunque falte alguna sección.
- F2 / botón central del mando abre una Guía con blades verticales (Juegos y apps, Comptus, Multimedia, Ajustes): casi todo cuelga de ahí, incluidos Logros, Colecciones y Buscar; muestra batería y hora.

## 1.84.40 · Xbox 360 (panel moderno): página del juego como en el vídeo
- La página del juego tiene pestañas **resumen · detalles · logros · galería** (las dos últimas solo si el juego tiene logros o tráilers/capturas). ◀ ▶ y Av Pág / Re Pág (o LB/RB) cambian de pestaña; Esc/B vuelve a la biblioteca.
- Resumen: fichas verdes (Jugar, Favorito, Tráiler, Capturas, Más opciones), portada, datos y columna de desarrollador/editor/género.
- Detalles: tres columnas (datos, tu biblioteca, descripción). Logros: la lista blanca. Galería: tráilers y capturas.
- Biblioteca: «n de total» bajo el título. Guía más pequeña, como en el vídeo.

## 1.84.41 · Xbox 360 (panel moderno): logos en su sitio y resumen con tráiler
- Los logos del juego ya no se salen de su zona: antes el tema clásico les forzaba una altura enorme y quedaban tapados por las tarjetas. Ahora miden como mucho ~6,5 % (biblioteca) y ~8 % (página del juego) del alto de pantalla y se dibujan por encima de las tarjetas.
- Biblioteca: tarjetas algo más pequeñas y la fila más abajo, para que quepan el logo, los datos y «n de total» sin pisarse.
- Resumen del juego: vuelve el tráiler/capturas (panel con miniaturas) junto a las fichas; los datos de desarrollador/editor pasan a la pestaña «detalles», así no se montan.

## 1.84.42 · Xbox 360: resumen del juego mejor repartido
El resumen pone en una sola fila las fichas, el tráiler/capturas y, a la derecha, la portada con los datos. Antes los datos caían bajo el tráiler y se montaban con la barra de ayuda.

## 1.84.132
- **Sincronizar todas las bibliotecas con una tecla.** **F5** o el botón ↻ de la biblioteca ahora sincronizan todo de una vez: tus cuentas (Steam, Epic, Xbox, itch.io y EA si pegaste el código hace poco) y los juegos instalados de todas las tiendas. Al terminar avisa de los juegos nuevos con su nombre (por ejemplo «2 juegos nuevos: Hades, Celeste») o de que no hay ninguno. Antes F5 solo volvía a leer los instalados.
- **Al abrir Comptus se hace la misma sincronización completa** y, si encuentra juegos nuevos (comprados o instalados mientras Comptus estaba cerrado), lo avisa. Antes tus cuentas solo se actualizaban si habían pasado más de 12 horas.

## 1.84.131
- **«Disponible en» sin tiendas repetidas ni nombres equivocados.** En la ficha, los juegos vinculados desde otra tienda decían siempre «Vinculado a tu cuenta de Ubisoft», también los de Rockstar o EA. Ahora dicen la tienda correcta y con qué copia se juegan (por ejemplo «Vinculado a Rockstar · se juega con la copia de Steam»). Además, Ubisoft Connect da a veces dos números de producto al mismo juego (por ejemplo The Division 2, AC Syndicate, Watch Dogs 2 y Ghost Recon Breakpoint) y salían dos filas de Ubisoft; ahora sale una por tienda (la instalada o la que tiene tiempo jugado). «Usar por defecto» y «Separar» se aplican también a la gemela oculta de la misma tienda.

## 1.84.130
- **Arreglo: el vídeo de fondo se quedaba congelado.** A veces, sobre todo con un juego abierto que usa mucho la gráfica, el vídeo se quedaba clavado en un fotograma aunque no estaba en pausa (esperando un fotograma que no llegaba) y no se recuperaba solo. Ahora Comptus comprueba cada 2 s que el vídeo avanza y, si se atascó, le da un salto mínimo para que siga. Visto en directo con The Division 2: con ese salto el vídeo vuelve a ir a velocidad normal.

## 1.84.129
- **Los efectos ya no se paran mientras juegas si así lo eliges.** La casilla de Configuración > Fondo ahora se llama «Mantener los efectos también mientras juegas» y deja funcionando todo: animaciones, portadas animadas, movimiento de fondos y banners y el vídeo de fondo. Antes solo salvaba el movimiento de fondos: el resto se congelaba siempre con un juego abierto, y el vídeo de fondo se pausaba sin que ningún ajuste lo evitara. Con la casilla desmarcada (perfiles Bajo, Medio y Alto) todo se pausa al jugar, como hasta ahora. Con la ventana de Comptus minimizada o en la bandeja se pausa igual.

## 1.84.128
- **La lista de juegos de la barra lateral se desplaza sin tirones.** Con la barra compacta, el efecto lupa medía todas las filas de la lista (cientos de juegos) y cambiaba su tamaño en cada paso de la rueda. Ahora solo mira las filas cercanas al ratón, se aparta mientras la lista se desplaza y vuelve al parar. Además, las filas que no se ven no se dibujan y los iconos se decodifican aparte. En una prueba con 347 juegos, el tiempo por fotograma bajó de unos 25 ms (con picos de 50) a 16,6 ms, es decir, 60 imágenes por segundo estables. La lupa también responde más rápido al pasar el ratón: primero mide las filas cercanas y después les cambia el tamaño, todo de una vez (antes medía y cambiaba fila por fila, y eso obligaba a recalcular la lista en cada una).
- **Se usan los iconos .ico descargados de SteamGridDB.** Muchos iconos de SteamGridDB vienen en formato .ico; Comptus los descargaba en `Comptus Media\Iconos`, pero al buscar imágenes en esa carpeta solo miraba png, jpg, webp, gif, bmp y avif, así que el juego se quedaba sin icono (y la siguiente descarga lo daba por «no encontrado» porque el archivo ya existía). En tu biblioteca eran 390 juegos.
- **Juegos de Rockstar en Steam o Epic.** Los juegos de Rockstar para PC siempre se abren con su lanzador, aunque los compres en Steam o Epic (GTA V, GTA IV, la trilogía Definitive Edition, Red Dead Redemption 1 y 2, L.A. Noire, Max Payne 3, Bully). Ahora su ficha lleva el icono de Rockstar al lado y «Rockstar» aparece en la barra lateral con ellos, estén instalados o no. Se juegan igual que antes, desde Steam o Epic. También se reconocen los que el lanzador de Rockstar anota en el registro de Windows. Es local: no hace falta cuenta.
- **Iconos oficiales de EA, Rockstar, Battle.net e itch.io.** Eran recuadros genéricos y no se distinguían. Ahora son sus logos: EA dentro de un círculo, como el de su aplicación; la R con la estrella de Rockstar; el de Battle.net y el de itch.io (de simple-icons, como los de Steam, Epic, GOG y Ubisoft).
- **Las tiendas con juegos vinculados desde otra salen en la barra lateral.** Por ejemplo, si tus juegos de EA están comprados en Steam, ahora aparece «EA app» en la barra lateral con su número de juegos, y al pulsarla se ven esos juegos (con su ficha de Steam). Antes esa tienda no aparecía porque sus juegos no se contaban. Vale también para los de Ubisoft vinculados.
- **Juegos de EA sin instalar.** Nueva página en Configuración > EA app. EA no deja iniciar sesión dentro de otras aplicaciones, así que se hace en tu navegador: inicias sesión en ea.com, abres la página de tu código y lo pegas en Comptus. Comptus muestra entonces los juegos de tu cuenta de EA aunque no estén instalados, con el botón «Instalar», que abre la EA app. La lista se queda guardada; para actualizarla se repiten los pasos (el código dura más o menos una hora y no se guarda). Los de EA comprados en Steam o Epic se unen a la ficha de esa tienda, con el icono de EA al lado. No se incluyen los de EA Play (suscripción) ni el contenido extra. EA no tiene una forma oficial: se usa la misma que la EA app y otros lanzadores, así que podría dejar de funcionar si EA la cambia.
- **Vuelven los juegos de Ubisoft Connect.** Desde noviembre, Ubisoft Connect guarda la lista de tu cuenta cifrada (`configurations.vdat`) y ya no se puede leer (les pasa igual a otros lanzadores, como Lutris). Comptus ahora recuerda la última lista buena y la usa cuando no puede leer la de Ubisoft; esta vez la rehace con los juegos de Ubisoft que ya conocía. Los instalados se siguen detectando por el registro y la carpeta de juegos (que ahora se lee también del `settings.yaml` nuevo). Los juegos nuevos que compres en Ubisoft no aparecerán solos hasta que haya una forma de leer el formato nuevo.
- **Los juegos locales tienen su propio color (rosa).** Antes eran verdes, casi del mismo tono que Xbox, y en las etiquetas e iconos de tienda no se distinguían.

## 1.84.127
- **El movimiento de fondos y banners puede seguir mientras juegas.** Nueva casilla en Configuración > Fondo, «Mantener ese movimiento también mientras juegas» (antes se paraba siempre con un juego abierto). La activa el perfil Máximo; los demás perfiles la dejan desactivada porque gasta algo de gráfica durante la partida. Con la ventana de Comptus oculta o minimizada se para igual. Un «Mi perfil» guardado antes de esta opción sigue siendo válido (la toma como desactivada).
- **Sin salto en la ficha al cerrar un juego.** El movimiento lento del banner volvía a empezar desde un punto intermedio (ya ampliado) al terminar la partida, y la ficha se redibuja para poner el tiempo jugado: el banner daba un salto. Ahora empieza desde su tamaño normal y, al redibujar la ficha del mismo juego, sigue por donde iba.
- **«Jugando ahora» muestra el tiempo con la barra lateral compacta.** Al pasar el ratón por encima aparece un aviso a su derecha con el juego y el tiempo que llevas jugando (se actualiza mientras lo miras), sin tener que desplegar la barra. Lo mismo con lo que suena (Spotify, vídeos): el aviso muestra el título y el artista o la aplicación.
- **Miniatura de lo que suena (Spotify, vídeos) bien encuadrada.** Las miniaturas de vídeo suelen traer franjas negras (4:3 con el vídeo 16:9 dentro) y se veían descuadradas en el recuadro cuadrado. Ahora Comptus recorta las franjas y adapta el recuadro: cuadrado para la música y apaisado para los vídeos. En la barra lateral compacta el recuadro ya no se estrecha (la miniatura se salía por la derecha): queda solo la miniatura, centrada y del mismo ancho que los botones de abajo.

## 1.84.126
- **Cambiar a portadas horizontales (o volver a verticales) es mucho más rápido.** Antes, al cambiar de forma, Comptus volvía a leer todas tus tiendas (Steam, Epic, Xbox…) antes de dibujar nada, aunque los juegos eran los mismos. Ahora usa los que ya tiene cargados, prepara primero las imágenes de las tarjetas que se ven, las dibuja y prepara el resto detrás.
- **Transición al cambiar de vista (portadas verticales, horizontales, con detalles o lista).** Las portadas que se ven se desvanecen y encogen un poco mientras se preparan las nuevas, y las nuevas entran escalonadas, subiendo y creciendo. Antes cambiaban de forma de golpe, con la imagen vieja estirada, y luego saltaban a la nueva. Si desactivas «Transiciones» en Configuración (o tienes el movimiento reducido en Windows), el cambio es instantáneo, como antes.
- **Botones de minimizar, maximizar y cerrar más precisos.** Con la ventana sin maximizar, Windows reserva unos 5 px del borde superior y del derecho para cambiar el tamaño, aunque haya un botón encima: un clic en la parte de arriba de los botones (o en el lado derecho de cerrar) empezaba a cambiar el tamaño y había que volver a pulsar. Ahora los botones se apartan de esa franja; maximizada no hay borde y siguen pegados a la esquina. Además ya no se «hunden» 1 px al pulsar.
- **Modo juego: ya no se apagan las pantallas jugando.** El plan «Alto rendimiento» de Windows trae sus propios tiempos (apagar la pantalla a los 15 min), así que con el juego quieto las pantallas se apagaban aunque tu plan normal no las apague nunca. Ahora, mientras juegas, el plan de rendimiento usa los tiempos de apagar la pantalla, suspender e hibernar de tu plan normal; al cerrar el juego recupera los suyos. Si Comptus se cerrara a mitad de partida, se devuelven al abrirlo.
- **El botón «Configuración» de la barra lateral vuelve a estar centrado**, como «Agregar juego local» (desde la 1.84.121 salía alineado a la izquierda). En la barra compacta sigue mostrando solo el icono.
- **Degradados de color en la barra lateral y el menú superior.** Una luz suave con los colores de tu tema arriba de la barra lateral (junto al logo) y abajo (junto a los botones), a los lados del menú superior, y bordes con color en vez de grises. Así esas zonas no se ven tan apagadas. Se ajusta en Configuración > «Degradados de color»: Sutil, Intermedio (por defecto), Más notable o Sin degradado (como antes).
- **Movimiento de los fondos y banners: nueva opción «Intermedio»**, entre «Sutil» y «Más notable» (acercamiento del 9 % en vez del 6 % o el 12 %). Es la opción por defecto.
- **Efecto lupa en la barra lateral compacta, como el Dock de Mac.** Con la barra encogida, al pasar el ratón el icono que tienes debajo crece (hasta 1,5 veces) y los de al lado un poco menos según lo cerca que estén; las filas se separan para hacerles sitio y todo vuelve a su tamaño al sacar el ratón. Vale para los apartados, las bibliotecas, los juegos y Configuración. Solo con la barra compacta; se puede quitar en Configuración (casilla «Barra lateral compacta: los iconos se agrandan…») y no se activa con el movimiento reducido de Windows.
- **Barra compacta: el recuadro al pasar el ratón por un icono se ve más.** Fondo con el color del tema, un borde fino de color y un brillo suave por dentro; con el efecto lupa, el recuadro crece hacia arriba y abajo junto con el icono, sin pasar del ancho de la barra.
- **Overlay a pantalla completa, como el de Steam.** Al abrirlo, la pantalla se oscurece y el panel aparece en el centro. Como cubre todo el monitor, los clics y las teclas van al overlay y no al juego (antes, un clic fuera del panel llegaba al juego). Clic en el fondo oscuro o Esc: se cierra. Funciona con juegos en ventana o ventana sin bordes; con pantalla completa exclusiva, Windows sigue minimizando el juego al abrirlo. El mando lo lee Windows para todos los programas: que el juego no reaccione mientras usas el overlay depende de cada juego.
- **Al cerrar el overlay, el juego recupera el foco.** Antes había que volver a hacer clic en el juego para seguir jugando. Comptus recuerda qué ventana estaba delante al abrirlo y se la devuelve al cerrarlo (salvo si eliges «Mostrar el lanzador»).
- **Nueva opción: congelar el juego mientras el overlay está abierto** (Configuración > Overlay, desactivada de serie). Windows deja que cualquier programa lea el mando aunque no esté delante, y algunos juegos (por ejemplo Forza Horizon 2) se movían a la vez que navegabas el overlay con el stick. Con la opción activada, el juego queda en pausa total (imagen y sonido) mientras el overlay está abierto y sigue donde estaba al cerrarlo. Pensada para juegos sin conexión: en los online te puede desconectar. Nunca congela Windows, las tiendas ni Comptus; si Comptus se cerrara de golpe con un juego congelado, al abrirlo lo reanuda.
- **Overlay más fluido al abrir y cerrar, y siempre en la pantalla del juego.** Se abre en el monitor donde está el juego (antes, en el del ratón: con el ratón en otro monitor salía fuera del juego). La ventana ya no cambia de tamaño en cada apertura (redimensionar una ventana transparente a pantalla completa daba tirones), se muestra cuando ya tiene sus datos, el mezclador de volumen y la lectura de rendimiento arrancan después de la animación de entrada, y al cerrar se desvanece en vez de desaparecer de golpe. La entrada es más corta (0,16 s), sin rebote, y empieza cuando la ventana ya se ve (antes empezaba con la ventana aún oculta y al aparecer daba un salto). La ventana del overlay se prepara al empezar el juego, así la primera apertura también es rápida. Al cerrarlo, el juego recupera el foco con más insistencia (restaura la ventana si hace falta y reintenta), y Comptus recuerda la última ventana del juego por si al abrir el overlay no hay ninguna delante. Con «Congelar el juego» activado, lo congelado se apunta en un archivo pequeño propio: antes se guardaba el archivo entero de la biblioteca (17 MB) y Comptus se quedaba bloqueado al abrir y cerrar el overlay.
- **Perfiles de efectos: Bajo, Medio, Alto y Máximo** (Configuración > Letra, sonido y animación). Cambian de una vez todos los efectos que gastan gráfica o procesador: transiciones, relieve y vista previa de las portadas, lupa de la barra compacta, animación del tamaño de las portadas, portadas animadas, movimiento de fondos y banners, degradados, desenfoque y pausa del vídeo de fondo y tráiler automático. Es opcional: después puedes cambiar cualquier efecto a mano y el selector pasa a «Personalizado». Debajo explica qué hace cada perfil. Con «Guardar mis ajustes como Mi perfil» guardas tus propios ajustes de efectos como un perfil más, «Mi perfil», para volver a ellos de una vez después de probar otro (se puede volver a guardar para actualizarlo).

## 1.84.125
- **Ventana «Juego iniciado»: tu portada en todos los juegos, pese lo que pese.** Las imágenes se convertían para pasarlas a la ventana y las de más de 12 MB (p. ej. la portada de GTA V Enhanced, 13,9 MB, o la de Gears of War: E-Day, 39 MB) caían a la cabecera horizontal de Steam. Ahora la ventana se carga desde un archivo y lee las imágenes directamente del disco, como la biblioteca: cualquier tamaño y formato (WebP, animadas…). Si esa carga fallara, se abre como antes con las imágenes de la tienda.

## 1.84.124
- **Ventana «Juego iniciado»: usa tu portada vertical.** Con una portada propia en WebP (p. ej. la de The Division 2 de tu carpeta Comptus Media), la ventana no podía leerla (`nativeImage` no admite WebP) y usaba la alternativa, la cabecera horizontal de Steam, que salía recortada. Ahora, si no se puede convertir, el archivo se pasa tal cual y lo pinta la ventana, igual que la biblioteca; va en una etiqueta `<img>` y no como fondo CSS, porque Chromium descarta en CSS las direcciones de más de 2 MB y una portada WebP de varios MB salía en blanco. Además, el recuadro es siempre vertical 2:3 y la imagen se ve entera: si alguna portada no es 2:3, los huecos se rellenan con la misma imagen desenfocada y oscurecida. (Sustituye al arreglo de la 1.84.122, que cambiaba la forma del recuadro.)
- **Ventana «Juego iniciado»: más tiempo a la vista y no se cierra con el ratón encima.** Ahora se queda al menos 7 s (antes 4,5 s) y, mientras tengas el ratón sobre ella, no se cierra aunque el juego ya esté en marcha; al quitarlo, se cierra a los 2,5 s.
- **Ventana «Juego iniciado»: ya no la tapan Steam ni Ubisoft Connect.** Sus ventanas de «iniciando» también van siempre encima y centradas, y la de Comptus quedaba debajo al instante: parecía que se cerraba en un parpadeo aunque seguía abierta. Ahora va en un nivel más alto y vuelve a ponerse delante mientras está abierta, sin quitar el foco.

## 1.84.123
- **Logo nuevo de Comptus: la C con «play».** Una C gruesa y redondeada (la inicial de Comptus) con un botón de reproducir en su hueco: se reconoce como lanzador de juegos y se lee bien hasta a 16 px. Sustituye al mando en todas partes: icono de la app (barra de tareas, accesos directos, instalador; `build/icon.ico` con tamaños de 16 a 256 y `build/icon.png`), bandeja del sistema (`renderer/tray.png`), imágenes del instalador y desinstalador (lateral y cabecera, con el mismo estilo de antes), pantalla de inicio, pantalla de entrada del modo consola y la marca de la barra lateral (con el color del tema). El icono de la app (el del `.exe`, la ventana y la bandeja) es un cuadrado negro redondeado con la C en degradado rojo-coral.
- **Icono de Xbox: ahora el logotipo real** (trazado de Simple Icons, de dominio público), igual que los de Steam y Epic. La esfera con la X dibujada a mano de la 1.84.122 no se parecía lo suficiente.
- **Todas tus capturas en el perfil:** la tarjeta «Capturas recientes» tiene un botón «Ver todas (N)» que abre una galería con todas, de todos los juegos y de la más nueva a la más antigua, con filtro por juego; al pulsar una se abre el visor grande con flechas para pasar a las demás. Cada captura tiene un botón para **borrarla** (aparece al pasar el ratón; el primer clic pide «¿Borrar?» y el segundo la borra), y al cerrar la galería el perfil se actualiza. Las celdas tienen un alto fijo proporcional al ancho (con `aspect-ratio` se montaban unas sobre otras al desplazarse). La galería usa miniaturas JPEG de 480 px que Comptus crea la primera vez que se ven y guarda en `screenshots/.thumbs` (una captura PNG de varios MB queda en unos 15-60 KB); al borrar una captura se borra también su miniatura. Las capturas originales no se tocan.
- **Capturas con la máxima calidad:** ahora se guardan en **PNG sin pérdida** (exactamente lo que se ve, a la resolución nativa de tu monitor; 5-10 MB a 1440p). Antes eran JPEG al 92 %. En Configuración > Al jugar se puede elegir «Alta · JPEG al 95 %» (1-2 MB) para ocupar menos. Las capturas antiguas en JPEG se siguen viendo igual.
- **Arreglo: la VRAM del overlay podía pasar del total (p. ej. «16/12 GB»).** Se sumaba la memoria de vídeo de cada proceso, y la que comparten varios programas (el juego, el overlay, Wallpaper Engine…) se contaba varias veces. Ahora se usa el contador de la tarjeta (`GPU Adapter Memory`), el del Administrador de tareas: en la prueba, 2,60 GB frente a 2,59 GB de Windows (antes salían 12,0 GB). Lo que gasta el juego se sigue calculando por sus procesos.
- **Sonido de cámara al tomar una captura:** suena como una réflex de carrete: «clic» al subir el espejo y «clac» al cerrar la cortinilla 90 ms después (cada golpe con su resonancia metálica y algo de cuerpo grave) y el arrastre de la película (un trinquete rápido), con cuerpo suficiente para oírse como el resto de efectos (medido: la misma sonoridad que abrir una ficha). Suena aunque estés jugando y Comptus no tenga el foco. Usa el volumen de los efectos de sonido y se quita con su casilla en Configuración > Al jugar o con «Sin sonido» en los efectos.

## 1.84.122
- **Ventana «Juego iniciado» que se cerraba casi al instante** la segunda vez que abrías un juego: arrancaba más rápido y se detectaba antes de que la ventana terminara de mostrarse, así que la cuenta para cerrarla ya había empezado. Ahora empieza cuando la ventana se ve, y se queda al menos 4,5 s en pantalla (1,5 s como mínimo con el estado verde «En ejecución»).
- **Ventana «Juego iniciado»: portadas sin ampliar.** El recuadro de la portada era siempre 2:3 y las portadas de otra forma (las 3:4 de Epic o Xbox, las casi cuadradas o algunas propias) se veían recortadas y muy cerca. Ahora el recuadro toma la forma de la portada (alto fijo, ancho entre 150 y 220 px): las 2:3 se ven igual, las 3:4 enteras y las cuadradas casi enteras.
- **Arreglo: el fondo de la ficha salía liso mientras juegas.** Con «Ficha de cada juego: usar su banner como fondo», al empezar una partida la ficha se redibuja (el botón pasa a «Jugando») y la capa del banner aparece con un fundido; como mientras juegas Comptus congelaba todas las animaciones, ese fundido se quedaba en su primer fotograma, invisible, y solo se veía el color del tema. Ahora, con un juego abierto o la ventana oculta, las animaciones terminan al instante en vez de congelarse: las de entrada quedan visibles y las que se repiten se detienen (comprobado: el fondo aparecido durante una partida pasa de opacidad 0 a 1). Además, el movimiento lento del fondo se quita del todo mientras juegas y sus capas ya no se reservan aparte en la gráfica (`will-change`).
- **Icono de Xbox nuevo:** una esfera rellena con la X recortada, más reconocible que el círculo con trazos finos de antes (en la barra lateral, las portadas, filtros y modo consola).

## 1.84.121
- **Ajustar el encuadre del banner de la ficha:** clic derecho en un juego (o en el banner de su ficha) > «Ajustar encuadre del banner…». Se abre una vista previa con la forma del banner y su degradado: arrastras la imagen para elegir qué parte se ve y la amplías con el deslizador o la rueda del ratón (hasta el 300 %); «Como estaba» vuelve a centrada arriba. Se guarda por juego (`heroPos`), se sincroniza entre PCs, «Restablecer personalización» lo quita, y el movimiento lento del fondo respeta el encuadre. El punto va en variables CSS (`--hx`, `--hy`, `--hz`) porque la imagen del banner se pone al cargar con «centrada arriba» y pisaría la posición.
- **Configuración ordenada:** las pestañas se agrupan en General (Bibliotecas, Inicio y ventana, Avisos), Aspecto (Temas y colores, Fondo, Portadas, Letra, sonido y animación), Juegos (Información, Imágenes, Al jugar), Cuentas (Steam, Epic Games, Xbox, itch.io) y Datos (Sincronizar y copias, Actualizaciones y ayuda). «Apariencia» y «Sistema», que mezclaban de todo, se reparten donde corresponde; cada página tiene secciones con título y algunos textos se han aclarado. Nuevo **buscador de ajustes** arriba («Buscar ajuste…»): muestra solo lo que coincide, de todas las pestañas, sin importar tildes ni mayúsculas. Ninguna opción cambia de funcionamiento, solo de sitio.
- **Efectos de sonido en el modo escritorio (Configuración > Letra, sonido y animación):** ocho estilos con carácter propio: «Suave», «Digital», «Cristal», «Retro 8 bits», «Madera» (marimba), «Mecánico» (clics de tecla e interruptor), «Espacial» y «Burbujas», más volumen y «Sin sonido»; al elegir uno suena una muestra (pasar, clic, abrir y volver). Cada acción tiene su propio sonido, siempre el mismo: pasar el ratón por una portada (se puede quitar), clic, cambiar de apartado; marcar y desmarcar una casilla o añadir y quitar un favorito suenan diferente, abrir sube, volver baja (también con Esc, solo si cierra algo: ficha, lector, menú, visor, filtros, búsqueda…) y «Jugar» es un acorde; también hay clic, ventanas internas y avisos de la campana. Se generan al momento con Web Audio (`renderer/uisound.js`): son originales, sin archivos. Volúmenes medidos para que todos los estilos suenen parecido de fuerte, con un recorte suave que evita la distorsión. No suenan en el modo consola (tiene los suyos) ni con la ventana en segundo plano.
- **Elegir tipografía (Configuración > Letra, sonido y animación):** 23 letras de estilos bien distintos, con una muestra al lado: Segoe UI (la de siempre) y Bahnschrift, que ya trae Windows; sans serif (Inter, Montserrat, Space Grotesk), redondeadas (Nunito, Quicksand, Fredoka, Comic Neue), serif (Lora, Zilla Slab, Cinzel de fantasía épica), condensadas (Oswald, Teko, Rajdhani), futuristas (Exo 2, Chakra Petch, Oxanium, Orbitron), de terminal (JetBrains Mono, VT323), píxel (Pixelify Sans) y máquina de escribir (Special Elite). Van incluidas en Comptus (`renderer/fonts`, licencias OFL y Apache 2.0 junto a cada una; solo caracteres latinos, unos 700 KB en total), así que funcionan sin internet, y cada una lleva su ajuste de tamaño para ocupar más o menos lo mismo que Segoe UI. Al guardar un tema en «Mis temas» se guarda también la letra, y al aplicarlo se pone; los temas incluidos no la cambian. También se aplica al modo consola (salvo el estilo Xbox 360, que tiene la suya).
- **Fondos con movimiento lento (Configuración > Fondo):** las imágenes de fondo (la general, la de los temas y la de las colecciones) y el banner de la página de cada juego se acercan muy despacio con un leve desplazamiento, ida y vuelta en 48 s (efecto «Ken Burns»). Intensidad «Sutil» (6 %, la de serie), «Más notable» (12 %) o «Sin movimiento». Los fondos de vídeo no se tocan. Se pausa con la ventana oculta o un juego abierto, como el resto de animaciones, y con «reducir movimiento» de Windows. El banner usa su propia capa, así que solo se mueve la imagen, no el texto ni los botones.
- **Aro de progreso de logros en las portadas:** debajo de la estrella de favorito, un aro en el color del tema con el porcentaje de logros conseguidos (al pasar el ratón: «Logros: 12 de 40»). Sale en los juegos con logros descargados en los que ya tienes alguno y que no están al 100 % (esos ya llevan su trofeo). Se puede quitar en Configuración > Portadas; no se muestra en la vista «lista».
- **Ventana sin el marco de Windows:** Comptus ocupa toda la ventana y lleva sus propios botones de minimizar, maximizar/restaurar y cerrar al final del menú superior (con los colores del tema; cerrar se pone rojo). La ventana se arrastra desde el menú superior o el logo de la barra lateral (doble clic: maximizar) y se mantienen el borde para cambiar el tamaño, la sombra, Win+flechas y acoplar arrastrando a un lado de la pantalla. Cerrar respeta «cerrar a la bandeja». Se pierde el menú de diseños de acoplamiento de Windows 11 al pasar el ratón por maximizar (sigue con Win+Z).
- «Página principal» lleva ahora un icono de casa, para no confundirse con el logo de Comptus (el mando).
- **Barra lateral compacta:** con la pestaña que hay a media altura sobre el borde de la barra (encoge y vuelve a abrir al ancho que tenía), o arrastrando el borde de la barra hacia la izquierda, por debajo de su ancho mínimo, se queda en 68 px con solo los iconos: secciones, bibliotecas, los iconos de los juegos de la lista, «Jugando ahora», Configuración y «＋». Al pasar el ratón cada icono dice qué es. Es un solo gesto: sin soltar, al volver hacia la derecha se abre otra vez; ya encogida, arrastrar el borde a la derecha (o doble clic en él) la vuelve a abrir. Se pliega como un cajón: el ancho se anima (también a mitad del arrastre), los iconos no se mueven y los textos aparecen o desaparecen con un fundido. Se recuerda al volver a abrir Comptus y se sincroniza entre PCs.
- **Vista previa en movimiento y portadas con relieve (Configuración > Portadas):** al quedarte un momento sobre un juego (650 ms) se reproduce sin sonido su clip corto de Steam («microtrailer», 6 s, en la misma carpeta que el tráiler HLS) o tu tráiler propio, con las portadas horizontales (en las verticales el vídeo apaisado quedaba recortado); solo uno a la vez y solo se descarga al pararte en el juego. Las portadas se inclinan un poco hacia el ratón (hasta 4°) con un brillo que sigue al cursor. Las dos cosas se pueden quitar; no se aplican en la vista «lista» ni con «reducir movimiento» de Windows.

## 1.84.120
- **Sincronizar entre PCs (Configuración > Sistema):** eliges una carpeta en la nube (botón «Usar OneDrive» o cualquier carpeta: Google Drive, Dropbox, red…) y la misma en el otro PC. Se comparten favoritos, ocultos, estados, notas, etiquetas, nombres, uniones y posición del logotipo de cada juego, colecciones, temas y ajustes de aspecto, tiempo jugado (gana el mayor) y sesiones (se juntan). No se comparten las rutas de cada PC (bibliotecas, juegos locales, imágenes propias), las sesiones de Epic/Xbox ni las claves de API. Sin servidor: cada PC escribe solo su archivo en `Comptus Sync/` y lee los de los demás, así que la nube nunca ve conflictos; en cada valor gana el cambio más reciente, y al unirse un PC nuevo manda lo que ya había en la carpeta. Se sincroniza al abrir Comptus, cada 2 minutos (no durante una partida) y al salir (`sync.js`, `sync-state.json`). Los fondos de temas y colecciones se ven en el otro PC si su carpeta Comptus Media tiene los mismos archivos.
- **Tiempo jugado de Epic y Xbox:** Comptus lee el tiempo que guarda cada tienda en tu cuenta (Epic: servicio de biblioteca `playtime/account/…/all`, el que usa su lanzador; Xbox: la estadística «MinutesPlayed» de Xbox Live) y lo usa como el de Steam: el total de cada juego es el mayor entre el de la tienda y el que midió Comptus. Se pide al abrir Comptus, al sincronizar las cuentas y un minuto después de cerrar un juego de Epic o Xbox (`owned.playtime` en `games.json`). En Xbox el tiempo es el de tu cuenta, así que puede incluir lo jugado en consola. Algunos juegos de Xbox no publican esa estadística; en esos sigue contando solo Comptus.
- **Accesos directos de juegos:** clic derecho en un juego instalado > «Crear acceso directo…» > en el escritorio o en el menú Inicio (carpeta «Comptus»). El acceso directo lleva el icono del juego (su icono o la portada recortada, convertidos a `.ico` en `shortcut-icons`) y abre el juego **a través de Comptus** (`Comptus.exe --jugar="id"`), así que cuenta el tiempo jugado y activa el modo juego y el overlay. Si Comptus está abierto, solo se abre el juego; si no, Comptus arranca en la bandeja sin pantalla de inicio y lo lanza. Si el juego ya no está en la biblioteca, lo avisa.
- **Rendimiento en el overlay:** el panel muestra el uso de CPU, GPU (con su temperatura), RAM y VRAM del equipo, con barras que pasan a amarillo al 70 % y a rojo al 90 %, y debajo lo que gasta el juego (CPU, GPU, RAM y VRAM de sus procesos). Se lee directamente de Windows (los mismos contadores del Administrador de tareas y D3DKMT para la temperatura, con koffi, sin PowerShell) y solo mientras el overlay está abierto, una vez por segundo (`perf.js`). Se puede quitar en Configuración > Overlay y capturas. No muestra FPS: eso exigiría engancharse al juego.

## 1.84.119
- **Liberar espacio (Estadísticas > Espacio en disco):** ahora muestra el espacio libre de cada disco donde tienes juegos (cuánto ocupan tus juegos y cuánto el resto; en rojo si queda menos del 10 %) y una lista **«Para liberar espacio»** con los juegos instalados de más de 1 GB que llevas tiempo sin abrir: sin jugar en 3 meses, 6 meses, un año o nunca jugados, con el total que podrías recuperar. Cada uno tiene **Desinstalar** (abre el desinstalador oficial de su tienda, donde confirmas) y **Mantener** (no lo vuelve a proponer; se puede deshacer).
- **Modo juego (Configuración > Sistema):** al abrir un juego desde Comptus, Windows pasa al plan de energía «Alto rendimiento» (o «Máximo rendimiento» si tu Windows lo tiene) y al cerrarlo vuelve al que tenías. Si ya estabas en alto rendimiento no toca nada, y si Comptus se cerrara a mitad de partida repone tu plan al volver a abrirlo. Viene activado; se puede quitar.
- **Novedades de tus juegos:** nuevo apartado «Novedades» en el menú superior con los anuncios y notas de parche que publican los estudios en Steam, de tus juegos instalados y de los jugados en los últimos meses (también los de otras tiendas que tienen página en Steam). Filtros «Solo parches» y «Solo instalados». Al pulsar una noticia se abre un **lector dentro de Comptus** con el texto completo, imágenes, listas y enlaces (los vídeos de YouTube y los enlaces se abren en el navegador), botón «Traducir al español» (MyMemory gratis o tu clave de DeepL; la traducción se guarda) y «Abrir en Steam». Se cierra con Esc. La ficha de cada juego tiene su sección «Novedades» con las últimas cinco. Aviso en la campana cuando sale un parche de un juego instalado (se puede quitar). Se consulta cada 3 horas con caché (`news.js`, `news-cache.json`).
- Ficha del juego: el recuadro de **Notas** pasa a la columna derecha, debajo de «Mis capturas».
- **Menos procesos de PowerShell:** la ventana activa, el mando (combinación del overlay y navegación), la lista de procesos del seguimiento del juego y las teclas de volumen se leen ahora directamente de Windows con [koffi](https://koffi.dev/) (`winapi.js`), sin PowerShell: desaparecen dos procesos que estaban siempre abiertos (~170 MB) y el que se lanzaba cada pocos segundos mientras juegas. Los que quedan («Sonando ahora», mezclador, búsqueda de Xbox) llevan el script en texto legible en vez de `-EncodedCommand`, que a cualquiera le podía parecer sospechoso. Si koffi fallara, se vuelve a PowerShell. Explicado en el README («Qué procesos abre Comptus y por qué»).

## 1.84.118
- **Imágenes de SteamGridDB para juegos nuevos o renombrados:** antes solo se buscaban al abrir Comptus, y si un juego no se encontraba no se volvía a intentar en dos semanas aunque le cambiaras el nombre. Ahora se buscan al momento cuando aparece un juego nuevo (por ejemplo uno añadido a mano) y, si le cambias el nombre, se vuelve a buscar con el nuevo.

## 1.84.117
- **Menú superior adaptable a cualquier tamaño de ventana:** en anchos intermedios los apartados (Biblioteca, Colecciones… Estadísticas) se montaban encima de la campana y del perfil. Ahora Comptus mide el hueco que queda de verdad y ajusta la letra al momento: centrados si caben, si no ocupan el hueco a la izquierda de la campana, y con la ventana muy estrecha pasan a dos líneas. Nunca se montan ni se cortan.

## 1.84.116
- **Iconos de los logros nuevos de Steam:** los logros que un juego añade más tarde (p. ej. los recientes de The Division 2) salían con el icono roto. Steam sigue dando sus direcciones en su servidor antiguo, donde esos iconos ya no están; ahora Comptus los pide al servidor actual, que tiene todos. Los logros ya guardados se corrigen solos al abrir Comptus.

## 1.84.115
- **Colecciones con la vista «con detalles» o «lista»:** la página de Colecciones perdía el nombre y el número de juegos de cada colección, y el botón «Crear una nueva colección» se veía deformado. Las vistas de la biblioteca ya no se aplican a esa página.

## 1.84.114
- **Borde de las portadas en «con detalles»:** se dibuja por encima de la imagen, así se ve igual por los cuatro lados (antes solo asomaba a los lados), y el dorado de los juegos completados rodea solo la portada, no el texto de debajo. El borde dorado ahora «respira» suavemente en todas las vistas de portadas (se pausa con el resto de animaciones cuando Comptus no se ve).

## 1.84.113
- **Tiempo jugado de los juegos locales, corregido:** antes solo contaba mientras seguía abierto el .exe que Comptus lanzaba, así que en los juegos que arrancan con un lanzador propio (que abre el juego y se cierra) se perdía casi todo, y lo que jugabas abriéndolos fuera de Comptus no sumaba. Ahora cuenta desde que se ve el juego hasta que se cierran todos sus procesos (los de su carpeta), lo abras desde donde lo abras. El total también recupera el tiempo de las sesiones ya registradas (p. ej. Darkwatch: de 4 min a 161 min).
- **Imágenes propias que no se quitaban ni se actualizaban:** «Restablecer» (portada, banner, icono) y «Quitar logotipo» ahora sí quitan la imagen; antes Comptus volvía a coger sola la que hay con el nombre del juego en Comptus Media y parecía que no hacía nada. Y si cambias un archivo de esas carpetas por otro con el mismo nombre, Comptus enseña el nuevo en la siguiente actualización de la biblioteca, sin tener que reiniciarlo.
- **Selector de vista** (icono abajo a la derecha, a la izquierda del deslizador de tamaño): cambia la biblioteca entre **portadas verticales**, **portadas horizontales**, **portadas con detalles** (nombre y tiempo jugado bajo cada portada) y **lista** (una fila por juego con portada pequeña, nombre, tienda, tiempo jugado, última vez y si está instalado; con la ventana estrecha se queda en nombre, tienda y tiempo). En la lista, todas las filas alinean sus columnas igual (los botones de cada juego ya no desplazan los textos). Cambiar entre vertical, con detalles y lista es instantáneo: solo cambia el estilo, no se vuelven a crear las portadas (a horizontal sí, porque usa otras imágenes). La vista se guarda; en lista se oculta el deslizador de tamaño.

## 1.84.112
- **⚡ Detectar sagas** (página de Colecciones): Comptus agrupa tus juegos por el comienzo del nombre (Far Cry 3 + Far Cry Primal, Gears of War 2 + Gears 5…) y te propone, para marcar y aplicar de una vez, los juegos que les faltan a tus colecciones de saga y las sagas nuevas que aún no tienen colección (con el nombre editable). Todas quedan rellenándose solas. No cuenta como saga el mismo juego en dos tiendas o ediciones, no mete una saga en una colección de editorial y no vuelve a proponer lo que descartas con «No es una saga» o «No, gracias».
- **Colecciones que se rellenan solas (sagas):** al crear o editar una colección puedes escribir los nombres de la saga separados por comas (p. ej. «Far Cry» o «Gears of War, Gears 5, Gears Tactics»), o pulsar «Usar el nombre». Entra sola cualquier juego cuyo nombre los contenga, también los que instales o añadas más adelante, y la ventana te dice al momento cuántos coincidirían. También desde «Añadir a colección» → «Crear una nueva», con la casilla «⚡ Añadir sola el resto de la saga» (marcada por defecto). Se compara por palabras completas, sin tener en cuenta mayúsculas, tildes ni ™/®. Si quitas a mano un juego que entró solo, se queda fuera; si lo vuelves a añadir, vuelve. Las colecciones con esta regla muestran «⚡ Se rellena sola» junto al título.

## 1.84.111
- **Interruptor para la animación de tamaño** (Configuración, junto al tamaño de las portadas): al pasar la ventana a otra pantalla, las portadas pueden cambiar de tamaño con la animación (se deslizan y se asientan con un pequeño rebote) o al instante. Viene activado.

## 1.84.110
- **Ficha del juego más limpia:** arriba a la derecha solo se ve «⋯»; al pulsarlo se despliegan a su izquierda los botones de personalizar (banner, portada, icono, logotipo y color) y un engranaje con las opciones del juego. Se recogen con otro clic en «⋯» o haciendo clic en cualquier otra parte. Las opciones del juego también siguen con clic derecho en la cabecera.

## 1.84.109
- **Destello de las portadas, ahora como un reflejo:** la luz se funde con la portada (suma luz a la propia imagen) en lugar de pintar una franja blanca encima, que se veía como una línea. Franja ancha y difuminada con un núcleo brillante, otra más tenue con tu color de acento y un brillo suave arriba, como en una superficie pulida. Cruza la portada entera a ritmo uniforme, de fuera a fuera, con un núcleo de luz intenso que contrasta bien; mientras pasa, la portada entera destella un instante y vuelve a su brillo normal.
- **«Ocultos», más discreto:** sale de la barra lateral y queda solo como un icono de ojo, abajo a la derecha, a la derecha del deslizador de tamaño de las portadas (con el número de ocultos al pasar el ratón). Solo aparece si tienes juegos ocultos.
- **Tamaño de las portadas, preciso:** el deslizador (y el de Configuración, y Ctrl + rueda) va ahora por columnas: cada paso pone o quita una columna, así que siempre cambia el tamaño. Antes iba en píxeles y, como las portadas llenan la fila justa, muchas posiciones no hacían nada.
- Las portadas y las tarjetas de colección ya no muestran el recuadro con el nombre al dejar el ratón encima.
- **Eslogan: «Tus juegos, un solo lugar.»** En la pantalla de inicio y bajo la marca de la barra lateral (con «un solo lugar» en el color del tema), en el README y en el instalador.
- **Instalador con el estilo de Comptus:** imágenes nuevas (lateral de la bienvenida y del final, cabecera y lateral del desinstalador) con el fondo oscuro, el degradado rosa y cian del logo y el eslogan; una pantalla de **bienvenida** que antes no había (no sale al actualizar) y textos propios en la pantalla final («¡Todo listo!»).
- **Menú superior más ligero y centrado:** los apartados van sin negrita y centrados en la ventana (la campana y tu perfil, a la derecha). En vertical van en una sola línea, repartidos de forma uniforme y con la letra ajustada al ancho, para que siempre quepan.

## 1.84.108
- **Ventana «Iniciando juego»**: al pulsar Jugar aparece una ventana propia, por encima de todo y sin quitar el foco, centrada en la pantalla de Comptus. Es vertical, como una carta, con el estilo de Comptus y los colores de tu tema: el banner del juego desenfocado de fondo, la portada grande e inclinada con un brillo de acento, la marca «COMPTUS», el estado y un botón para abrir su launcher, con una barra de progreso en el borde. Cuando el juego pasa al frente (o se detecta en marcha) muestra «En ejecución» y se cierra, siempre después de al menos 3 s en pantalla para que dé tiempo a verla (como mucho 25 s si el juego no llega a verse); si algo falla, lo explica ahí mismo. No sale al instalar ni en el modo consola.

## 1.84.107
- **Menú superior estilo Steam** (modo escritorio): Biblioteca · Colecciones · Deseados · Gratis · Eventos · Comunidad · Estadísticas, con el apartado activo en el color de acento y subrayado. A la derecha, la campana de avisos (un segundo clic la cierra) y tu perfil de Comptus. Colecciones, Deseados, Gratis, Eventos y Comunidad salen de la barra lateral, que queda solo para tu biblioteca; el icono de Estadísticas pasa al menú.
- **Fila de iconos desplegable:** búsqueda, filtros, solo instalados, seleccionar, ¿Qué juego hoy?, escanear, energía y modo consola van en una fila bajo el menú que, escondida, deja una franja fina con una marca y baja al pasar el ratón, por encima de las portadas (que aprovechan todo el alto). Al buscar, el cuadro de texto aparece centrado debajo de la fila, sin empujar los iconos.
- **Perfil de Comptus** (tu perfil, arriba a la derecha): una página al estilo del perfil de Steam con tu **nivel de Comptus** (experiencia por horas, logros, juegos al 100 %, juegos jugados, terminados y colecciones), cifras generales, escaparate de tu juego más jugado, actividad reciente, tus **capturas recientes** de todos los juegos, **insignias** de bronce a diamante (horas, biblioteca, explorador, terminados, completista, cazador de logros, coleccionista, multitienda, maratón y noctámbulo), logros (juegos al 100 %, los más raros y los últimos), tus colecciones más grandes y tus juegos por tienda. Se personaliza con «Editar perfil»: nombre, foto y portada (por defecto, el nombre y la foto de tu cuenta de Steam y el banner de tu juego más jugado). Todo se calcula en local.
- **Colecciones al estilo Steam:** tarjetas verticales con las portadas de sus juegos en abanico (hasta 5, sin repetir), un baño de color sacado de esas portadas y, abajo, el nombre con la fuente de Comptus, una línea en tu color de acento y el número de juegos, siempre visibles aunque tengas ocultos los nombres de las portadas. Con portada propia, se usa esa con un color más suave.
- **Añadir varios juegos a una colección, más fácil:** con varios seleccionados, el clic derecho sobre cualquiera abre el menú de la selección (añadir a una colección, quitar de la actual, quitar la selección). Y se pueden **arrastrar**: aparece un panel con tus colecciones para soltarlos en la que quieras o en «Nueva colección».
- **Temas inspirados en otros launchers** (Configuración > Temas): Estilo Steam, Epic, Xbox, GOG Galaxy, Ubisoft, EA app, Battle.net y Rockstar, con su paleta y un fondo dibujado (vectorial, sin archivos); sin logotipos ni marcas. También en el tema automático de día y de noche.
- **Destello en las portadas:** al pasar el ratón, una franja de luz de cristal y otra fina con el color de acento cruzan la portada y el borde se enciende un instante (basado en el destello del estilo Steam del modo consola). Solo uno a la vez, para que al recorrer la biblioteca no se acumulen ni den tirones.
- **Deseados: precio más visible:** grande y en negrita (en verde si está en oferta), con el descuento en una pastilla y el precio anterior tachado, a la derecha del botón «Ver en Steam».
- **Icono de los juegos locales más visible:** un mando relleno en lugar del de contorno.
- **Arranque más rápido a la vista:** tu perfil y los números de Deseados, Gratis y Eventos salen al instante con lo último que se conocía y se actualizan solos cuando llegan los datos.

## 1.84.106
- **Xbox: se detectan instalados los juegos antiguos de PC** (2016-2018, por ejemplo Gears of War 4). No tienen el archivo `MicrosoftGame.config` de los juegos modernos y Comptus los mostraba como «No instalado» aunque lo estuvieran. Ahora también se reconocen si están en tu lista de juegos de Xbox (con la cuenta iniciada): el nombre y la forma de abrirlos se leen del manifiesto del paquete.
- **Xbox: instalar y desinstalar desde la app de Xbox.** Instalar un juego de Xbox abre su página en la app de Xbox (antes abría una búsqueda en la Microsoft Store), y Desinstalar también lleva ahí, en lugar de a la lista de aplicaciones de Windows. Hace falta sincronizar Xbox una vez para que Comptus conozca la página de cada juego; mientras tanto se abre la app de Xbox sin más.

## 1.84.105
- **Xbox: solo juegos de PC de verdad.** Al iniciar sesión en Xbox salían también juegos de Xbox 360 y títulos antiguos que alguna vez jugaste (el historial de Xbox los marca a veces como «PC»). Ahora solo aparecen los que tienen paquete de Windows, es decir, los que se instalan desde la app de Xbox o la Microsoft Store. Las listas ya guardadas también se filtran, sin tener que volver a iniciar sesión.

## 1.84.104
- **Logros más rápidos:** mientras juegas a un juego de Steam, Comptus vigila el archivo donde Steam guarda tus logros (`appcache\stats`) y, en cuanto cambia, comprueba si hay alguno nuevo (con dos reintentos a los 15 y 45 s por si la web de Steam va con retraso). Antes se comprobaba cada 3 minutos. En Epic y Xbox, que no tienen ese archivo, la comprobación pasa de cada 3 minutos a cada minuto. Además, el mismo logro ya no puede avisarse dos veces si dos comprobaciones coinciden.
- **Animaciones con Comptus en otro monitor:** las animaciones (por ejemplo las de los juegos completados) y las portadas animadas ya no se congelan solo porque Comptus pierda el foco. Ahora se pausan cuando no se ve (minimizado, en la bandeja o tapado del todo) y mientras hay un juego abierto. Si lo tienes a la vista en otro monitor, siguen moviéndose.
- **Tus datos, a salvo de apagones:** si Windows se apagaba o se colgaba justo mientras Comptus guardaba, `games.json` podía quedar lleno de bytes nulos y Comptus arrancaba vacío (sin temas, juegos locales ni colecciones) y sin guardar nada. Ahora: (1) los datos se fuerzan al disco antes de sustituir el archivo, así que un apagón ya no lo deja dañado; (2) si aun así no se puede leer, Comptus recupera solo la copia buena más reciente (`games.json.bak` o la copia diaria de `backups`) y avisa; (3) la copia diaria y la `.bak` ya no copian nunca un archivo dañado (antes, en una semana, las copias buenas se habrían sustituido por otras inservibles).

## 1.84.103
- Modo escritorio: el deslizador de tamaño de portadas (abajo a la derecha) solo se ve donde hay portadas. Ya no tapa el porcentaje de la barra de Locales en Estadísticas ni aparece en Gratis, Eventos, Deseados, Comunidad o la ficha de un juego.
- **Inicio con Windows:** la casilla «Abrir Comptus al iniciar Windows» podía salir desmarcada estando activada, y Comptus seguía abriéndose al encender el PC. Electron no reconoce su propia entrada de arranque cuando la ruta tiene espacios («C:\Program Files\…»), así que ahora Comptus lee el registro directamente y escribe la ruta entre comillas.

## 1.84.102
- Se quita la función **Partidas guardadas** (panel en la ficha, copia automática al cerrar el juego, base de datos Ludusavi y su apartado en Configuración): en muchos juegos no estaba claro dónde guardan y confundía más de lo que ayudaba. La **Copia de seguridad** de Comptus (ajustes, colecciones, temas) sigue igual. Ya no hace falta la dependencia `yaml`.
- Con `npm start`, las notificaciones de Windows ya salen como «Comptus» y no como «electron.app.Electron» (la versión instalada ya lo hacía bien).

## 1.84.101
- Con «Iniciar con Windows» apagado, al abrir Comptus se borran las entradas de arranque antiguas (`electron.app.Comptus`, `com.mateo.gamelauncher`) que dejaban versiones anteriores y podían seguir abriéndolo al encender el PC.
- Menos tirones en otras apps (p. ej. un fondo animado): cuando Comptus no tiene el foco o está minimizado, se congelan las animaciones CSS y, con la animación de portadas en «pocas», las portadas animadas vuelven a su imagen fija.
- Inicio con Windows: Comptus ya no puede aparecer duplicado en «Aplicaciones de arranque». Al guardar el ajuste (y al abrir, si está activado) se borran las entradas duplicadas (`electron.app.Comptus`, `com.mateo.gamelauncher`, otros nombres/argumentos) y se deja una sola, llamada «Comptus».
- Menos consumo de recursos: (1) la consulta de instalaciones en curso (Steam/Epic) ya no relee todos los `appmanifest`/`.item` cada vez, solo los que cambiaron, y se hace cada 8 s en lugar de 2,5 s cuando no hay nada instalándose (modo consola y escritorio); (2) con el modo consola abierto, la música de Windows se consulta cada 10 s en lugar de cada 2 s (ya no hay barra de música); (3) los vigilantes de mando (XInput) comprueban cada 1 s, en vez de 25 veces por segundo, cuando no hay ningún mando conectado.
- Modo escritorio: el cambio de tamaño al cambiar de pantalla ya no es brusco: cada portada viaja de su posición y tamaño anteriores a los nuevos, con un ligero rebote al asentarse y sin parpadeo (respeta «reducir movimiento» de Windows).
- Modo escritorio: el tamaño de las portadas se recuerda **por pantalla** (resolución + orientación). Si mueves la ventana a otro monitor o lo giras (horizontal/vertical), se aplica solo el tamaño que dejaste en esa pantalla; en una pantalla nueva se conserva el actual y desde ahí queda guardado.

## 1.84.100
- Steam Big Picture: el panel de Notificaciones (y los demás paneles de la derecha) empieza más abajo para no quedar pegado a los iconos de arriba.
- Steam Big Picture: el menú lateral (F1) y los paneles laterales ocupan toda la altura de la pantalla (antes quedaban cortados arriba y abajo); la entrada del perfil se llama «Mi perfil».
- Steam Big Picture: la foto de la esquina superior derecha usa tu foto de Steam (si hay clave de API y se pudo leer el perfil); si no, la de Comptus.
- Steam Big Picture: pantalla de **perfil de Steam** (clic en tu foto o F1 → Mi perfil de Steam): foto, nombre, estado, nivel, código de amigo y cuenta de Steam; accesos a Ver perfil, Añadir fondos, Privacidad, Detalles de la cuenta y Añadir amigos (abren Steam/la web) y cambio de estado (conectado/ausente/ocupado/invisible, solo con Steam abierto).
- Modos consola (todos los temas): se quita la barra superior de «lo que suena» (♪ título — artista). Los controles de música siguen en el menú del sistema.
- Steam Big Picture: vuelve la campana de notificaciones, pero solo aparece (con contador) cuando hay avisos sin leer. Avisa de logros desbloqueados, juegos gratis/ofertas/eventos y de amigos de Steam que se conectan o empiezan a jugar (se comprueba cada 2,5 min); cada aviso es funcional (abre la ficha del amigo, los logros del juego o Inicio). Al abrir el panel se marcan como leídas y siguen en el menú Avisos.
- Steam Big Picture (ficha): los iconos de logros en Actividad son mucho más grandes, y "Tus cosas" se distribuye como en Steam: logro destacado a la izquierda, desbloqueados a su derecha y, debajo, la cuadrícula de "Logros bloqueados" en varias filas.
- Steam Big Picture: la barra de pestañas de la ficha del juego (Actividad / Tus cosas / Información) usa el mismo efecto translúcido con desenfoque que la barra del inicio.
- Steam Big Picture: ficha de amigo (panel lateral al seleccionarlo: estado, nivel de Steam, amigos desde, juegos de las últimas 2 semanas, enviar mensaje y ver perfil en Steam) y sección **Amigos** en la ficha de los juegos de Steam (jugando ahora / jugado anteriormente / lo tienen), solo con perfiles públicos.
- Steam Big Picture: en las tarjetas de "Jugados recientemente" el texto "Jugado hoy" ahora añade las horas jugadas (p. ej. "JUGADO HOY · 12 H").

- Steam Big Picture: **amigos de Steam** (necesita API key y perfil/lista de amigos públicos). Pestaña Amigos con secciones Jugando / En línea / Desconectados (avatar, estado, "Visto hace…"), contador verde junto a la pestaña y, en las tarjetas de juego, insignia con el número de amigos que están jugando a ese título. Se actualiza cada ≥2 min.
- Inicio Steam: al pasar el cursor se enfoca la tarjeta con todos sus efectos; sin empuje de margen (portadas menos separadas), enfocada ×1,07, respiración más rápida (1,5 s) y borde menos blanco, barrido (1,4 s) y destello (1,1 s) más lentos, resplandor sin corte.
- Barrido y destello de la portada empiezan al instante; el resplandor de color ya no se corta arriba.
- La respiración del borde empieza tras el barrido de brillo (1,1 s) y sin salto.
- Inicio Steam: Q/E ya no abren Ajustes desde Inicio (no dan la vuelta); Ajustes solo con el globo. Q/E solo pasan entre secciones.
- Inicio Steam: la barra Novedades/Amigos/Recomendados al bajar queda pegada arriba como banda traslucida con desenfoque (ya no un bloque oscuro cortado a media pantalla); la banda llega hasta el borde de la pantalla y es más opaca. Baja con animación suave y es traslúcida: difumina las portadas que pasan por debajo (no toma el color del juego enfocado). Al volver a la fila de pestañas con ↑ la barra se queda pegada arriba (con su banda) en vez de bajar a media pantalla. La banda también desenfoca el arte de fondo (banda fija entre el fondo y la lista). Desenfoque en 3 capas de 30 px apiladas (totalmente borroso, estilo acrílico de Windows); con la banda fija, el título de la fila enfocada queda justo debajo de ella en vez de quedar tapado. Los títulos de fila que quedan bajo la banda se ocultan; la banda es un poco más clara.
- Logros (Steam): izquierda lista de juegos (portada, nombre y progreso, con la selección marcada); derecha cabecera y logros con los desbloqueados resaltados en dorado y los pendientes atenuados. En Logros ya no se abre la ficha del juego (quedaba detrás): Intro o clic pasa a la lista de logros.
- Arreglos: borde del hero deformado, pulso cortado en noticias, placa gris detrás de las portadas de la biblioteca eliminada.
- Un solo borde por tarjeta que aparece, pulsa sutil hacia afuera, vuelve y respira (portadas, noticias, Ver más y biblioteca).
- Intro Steam corregida: arranca al instante (sin pausa), sin puntos residuales de trazos, contorno cerrado, dura ~5,5 s. Borde de tarjetas: pulso que crece hacia afuera y vuelve (noticias y portadas del inicio).
- Brillo diagonal tipo cristal (mezcla soft-light, translúcido) y destello breve de la imagen que vuelve a la normalidad al enfocar.
- Arranque del modo Steam: animación de ~6 s (trazo de luz dibuja el mando, anillo con puntos, emblema Comptus), se salta con cualquier tecla. Borde de las tarjetas de noticias: marco grueso translúcido que se cierra sobre la tarjeta hasta quedar en línea blanca fina (0,5 s, como en el video de Steam).
- Tarjetas de noticias/gratis/eventos (Steam): marco blanco completo que crece un poco y vuelve a su lugar, vista previa de texto al enfocar, sin brillo ni resplandor.
- Inicio Steam: tamaños según la captura (tarjeta 12,8vw, hero 41vw); fondo animado como en Xbox 360 (paneo 26 s + cintas de luz); tarjetas que no son juegos sin brillo, solo borde blanco.
- Ajustes Steam: brillo diagonal tipo cristal (más suave), resplandor de portada más bajo, fondo con paneo lento como el tema Xbox 360 y fundido desde el arte anterior al cambiar de juego, tarjetas que no son juegos con pop + borde que respira + brillo (sin resplandor de portada).
- Efectos de la ficha enfocada (Steam): resplandor con el color dominante de la portada, barrido diagonal de brillo al seleccionar y borde blanco que "respira" (inicio y biblioteca).
- Biblioteca (tema Steam): la ficha seleccionada crece ~13% y se asienta ~9% con borde claro, como en el video. Sin destellos animados (no se ven en el video). Inicio: tarjetas 15,9vw, hero 51vw, hueco .6vw, nombre grande, fondo nítido arriba oscureciendo a azul noche, punto azul en Novedades. Tiempos alargados (~0,45 s, medidos en el video lento): deslizamiento de la cinta, pop de la ficha, cambio de pestañas y fondo.

- Deck: borde más gris y siempre pegado a la portada (empieza grande y se achica sin separarse); el recorte superior se evita ampliando el área visible del contenedor y bajando el brillo hacia arriba.

- Deck: al pasar el ratón por el inicio solo se enfoca la tarjeta (con todos sus efectos); la cinta y las filas ya no se desplazan solas, lo que antes hacía que las tarjetas se movieran bajo el cursor y cambiaran el enfoque sin parar.

- Deck: el banner de fondo del inicio solo se muestra con un juego enfocado en la fila de arriba; al bajar a pestañas/novedades/eventos se desvanece.

- Deck (video de Steam): al bajar de las pestañas, estas quedan fijas arriba con Q / E a los lados y el contenido se desvanece bajo la barra superior.

- Deck: la intro ahora suena (sonidos/deck/startup.mp3, sacado del audio de tu grabación de Steam: arranca con el mando, golpe al formarse el destello y cola que se apaga al terminar). Respeta el volumen y el interruptor de sonido; se corta suave si saltas la intro.

- Deck (video de Steam al abrir un juego): al pulsar Jugar el arte de la ficha crece, se atenúa y muestra el logo con «Iniciando…» (luego «Lanzando ejecutable»); el botón pasa a «Cancelar», y con el juego abierto queda «Reanudar» (gris→azul) + ✕ para cerrarlo y «Última sesión: Hoy». En este estilo ya no se funde a negro al jugar (eso es de Xbox 360).

- Deck (video de Steam al cerrar un juego): al cerrarse el juego aparece una pantalla negra con el logo de Comptus y un aro azul que gira (como el de Steam, pero dura ≈1,5 s en vez de quedarse esperando) y se funde de vuelta a la ficha/inicio.

- Deck: la animación de cierre ya no entra con fundido (corte directo a negro, para que no se vea la ficha antes), el aro gira solo con transformaciones (sin repintar) y la pantalla de debajo no se reconstruye hasta que acaba (evita tirones).

- Deck: al minimizar Comptus para jugar (Reanudar / «al iniciar: minimizar») se deja puesta la pantalla negra con el logo; así, cuando Windows devuelve la ventana, el primer fotograma ya es la animación de cierre y no la ficha vieja (antes se veía ≈0,5 s). Si vuelves a mano con el juego abierto, se quita sola.

- Deck: la pantalla negra de cierre se aparca en cuanto Comptus pierde el foco con un juego abierto (no solo al minimizar), para que al volver la ventana el primer fotograma ya sea la animación aunque el juego cierre más rápido de lo que Comptus se entera.

- Deck: el cursor se oculta al abrir el modo y el ratón se ignora (no enfoca tarjetas) hasta que lo mueves de verdad; y el nombre/horas del juego enfocado entra deslizándose hacia arriba con fundido (como Steam), en vez de bajar.

- Deck: el ratón solo se activa con un movimiento real (en coordenadas de pantalla, tras 1,5 s de entrar y pasar a pantalla completa), así el modo consola siempre arranca en su posición inicial; el nombre del juego sube desde abajo (2,6 vh) ~0,34 s con fundido más largo (~0,56 s).
- Deck: el texto bajo la portada no se mueve ni acompaña el "brinco" de la tarjeta (contra-escala): vuelve a subir desde abajo (1,8 vh) pero suave: sin rebote, empieza tras el salto de la tarjeta (~0,5 s).

- Deck, rendimiento: el fondo del inicio ya no usa `filter`/`mask` (repintaba cada cuadro con el paneo); el oscurecido y el degradado son una capa encima. El arte se decodifica antes de cambiar el fondo y se precargan las 5 tarjetas vecinas. `--dk-art` ya no se cambia en la raíz.

- Deck: el fondo y la ficha usan primero la copia fija (`bannerSm`) en vez del banner original: un banner webp animado enorme como fondo causaba el lag al pasar las primeras tarjetas.

- Deck: el ratón sobre una tarjeta solo hace un zoom (1,05) con la clase `.hov`: no la selecciona, no hay anillo/brillo/fondo ni sonido; el clic sigue abriendo.

- Deck: en Inicio, la cinta de tarjetas (que sube bajo la cabecera) tapaba los iconos de buscar, notificaciones y ajustes; la cabecera ahora queda por encima y reciben el clic.

- Deck: la fila de juegos baja ~2,6 vh y el degradado superior ya no apaga el título, así «Jugados recientemente» se ve completo; el texto de «Ver más en la biblioteca» es ~35 % más grande (.97em).

- Deck, búsqueda nueva (video de Steam): ya no es una sección (Q/E la saltan); al pulsar la lupa la barra crece desde el icono hacia la izquierda (gris → blanca) y se escribe de inmediato con el teclado (sin teclado en pantalla salvo con mando); sin texto muestra toda la biblioteca; filtros arriba (Todos + una por tienda, con cantidad); F4 borra; Esc cierra con un fundido y vuelve a Inicio.

- Deck, búsqueda (2.ª pasada): al pasar el ratón por la lupa aparece la barra completa (gris translúcida, lupa a la izquierda) y al hacer clic pasa a blanca para escribir; sin texto no se muestra ningún resultado y Inicio sigue a la vista (sin saltos); los resultados solo aparecen al escribir; el marcador dice «Buscar juegos o perfiles...».

- Deck, búsqueda: con la barra vacía, un clic en otra parte (que no activa nada) o moverte con las flechas/mando la quita y vuelve a Inicio; sin teclado en pantalla, ↓/→ e Intro pasan a los resultados.

- Deck, búsqueda: quitado el oscurecimiento extra al abrir/cerrar la barra (Inicio se ocultaba y reaparecía reiniciando su animación de entrada); ahora Inicio ni se repinta ni parpadea.

- Deck: quitada la campana de notificaciones; un clic en el globo estando en Ajustes (o con un menú abierto) lo cierra, igual que Esc.

- Deck: la barra de búsqueda del hover ya no se queda pegada: se quita siempre que el cursor sale de ella (también si sale muy rápido o de la ventana).

- Deck: la barra de búsqueda mide hasta el globo (medido en pantalla), así la lupa queda siempre dentro de ella a cualquier resolución; antes, en 2560×1440 la lupa quedaba fuera, la barra parpadeaba y el clic no abría la búsqueda.

## 1.84.99 · Big Picture: fondo del Inicio más oscuro

- El banner del fondo del Inicio se ve oscurecido y ligeramente desenfocado, como en Steam.

## 1.84.98 · Big Picture: tiempos del original y arreglo del salto al cambiar de pestaña

- Corregido: al cambiar de pestaña en la ficha la página subía y bajaba (se redibujaba desde arriba y luego volvía a desplazarse); ahora conserva la posición.
- Animaciones con la duración del original (medida cuadro a cuadro: ≈ 0,2 s, arranque brusco y frenado fuerte): deslizamiento de la fila, rebote de la tarjeta, entrada del contenido, fundidos de fondo y de la ficha, menús.

## 1.84.97 · Big Picture: animaciones tipo cinta

- Pestañas de la ficha: el contenido sale con fundido y el nuevo entra deslizándose desde el lado del movimiento (efecto cinta); la píldora de la pestaña hace un pequeño rebote; el banner ya no parpadea al cambiar de pestaña.
- Inicio: la tarjeta seleccionada empuja a sus vecinas, rebota, muestra insignia de mando y el nombre en negrita con subtítulo verde; la fila se desliza con frenado suave.

## 1.84.96 · Big Picture: ficha con cronología, búsqueda, pestañas del Inicio y animaciones

- Arreglado el audio doble al bajar de fila (el sonido tenía dos golpes) y el fondo azul de las fichas (el Inicio dejaba su estilo activo).
- Ficha: pestaña Actividad como cronología por fecha (sesión de juego y logros), línea de origen bajo la barra y colores oscuros del original.
- Búsqueda: barra blanca arriba con lupa, resultados en cuadrícula ancha y teclado en pantalla como panel inferior.
- Inicio: Novedades solo muestra noticias y eventos; las filas de juegos pasaron a Recomendados.
- Animaciones: selección con rebote, nombre que sube, filas que entran al cambiar de pestaña, contenido de la ficha que sube, menús escalonados.
- Se evita el resaltado azul de texto al arrastrar.

## 1.84.95 · Big Picture: menú sin parpadeo, pestañas del Inicio funcionales y fondos

- Corregido el parpadeo del menú lateral y del de Iniciar/Apagar: ya no se vuelven a animar al mover la selección.
- Inicio: Novedades / Amigos / Recomendados se pueden seleccionar (←/→ en la fila de pestañas) y cambian el contenido; primera tarjeta ancha (42 % del ancho); el carrusel se desplaza como en el original.
- Fondos: Inicio con el arte solo arriba y reflejo de color; ficha con gris oscuro tintado.
- Transiciones: oscurecimiento breve y fundido al abrir la ficha y al volver al Inicio.

## 1.84.94 · Big Picture: Inicio estilo Steam y arreglos de la ficha

- Inicio: primera tarjeta ancha del último juego, pestañas centradas Novedades / Amigos / Recomendados bajo la primera fila y fondo del juego enfocado a pantalla completa.
- Ficha: el panel de capturas/tráilers ya no se monta sobre las pestañas; las pestañas de la biblioteca no se cuelan en la ficha.
- Barra superior: iconos más grandes con animación (campana, globo, pulsación).
- Sonido propio al cambiar de fila.

## 1.84.93 · Big Picture: revisión completa según el video

- Sonidos propios del estilo, extraídos del video (mover, cuadrícula, pestaña, abrir, atrás, menú, ajustes).
- Inicio: banner del juego enfocado arriba y tarjeta "Ver más en la biblioteca" al final de la primera fila.
- Páginas de juego rediseñadas: cabecera con logo, barra Jugar/estadísticas, pestañas fijas (Actividad, Tus cosas, Información) y logros con medalla, progreso y tira de iconos.
- Pestañas centradas (se ignora el margen de pantalla en este estilo), colecciones en mosaico de color.
- Campana abre el panel lateral de Notificaciones, el globo abre Ajustes y los chips de la barra inferior son clicables.
- Animaciones de entrada, paneles laterales y fundido de fondos.

## 1.84.92 · Big Picture: volver atrás, logros propios y ajustes

- **Volver:** Esc / B ya regresa a Inicio desde Biblioteca, Buscar, Logros, Colecciones y Ajustes; en la ficha vuelve a la lista. Las pistas de la barra inferior (Menú, Seleccionar, Atrás) también se pueden pulsar con el ratón.
- **Logros** de la ficha rediseñados y sin código del estilo Xbox: resumen con barra de progreso, logro destacado con su rareza y fecha, y cuadrícula de iconos redondos. En la sección Logros, Intro abre directamente la pestaña de logros del juego.
- **Pestañas de la ficha** propias del estilo (Actividad, Logros, Multimedia, Información), fijas arriba al desplazarse.
- **Ajustes** con categorías a la izquierda, filas a la derecha e interruptores azules.
- **Cuadrícula de la Biblioteca** fluida: ocupa todo el ancho en cualquier proporción de pantalla (16:9, 16:10, panorámica).

## 1.84.91 · Big Picture (segunda parte): menú lateral y ficha del juego

- **F1** abre el menú lateral de Big Picture (Inicio, Biblioteca, Buscar, Logros, Colecciones, Parámetros, Iniciar/Apagar) con el submenú de energía y salida.
- **Ficha del juego** rediseñada: banner con el logo, barra Jugar / Última sesión / Tiempo de juego / Logros, botones de favorito y opciones, y pestañas ACTIVIDAD, LOGROS, GALERÍA e INFORMACIÓN SOBRE EL JUEGO (LB/RB cambian de pestaña).
- Los menús contextuales usan el estilo Big Picture.
- Pendiente: Ajustes, Colecciones y extras de Inicio.

## 1.84.90 · Nuevo estilo «Steam Big Picture (oscuro)» (primera parte)

- Nuevo estilo en Ajustes → Estilo de interfaz. Se hizo midiendo el video de referencia de Big Picture (a 1600×900).
- **Barra superior:** búsqueda, campana, red, batería, hora (9:38 a.m.) y foto de perfil con su marca azul. En la biblioteca, campo «Buscar juegos o perfiles…» a la izquierda.
- **Pestañas de la biblioteca:** Todos los juegos, Instalados, Colecciones, Favoritos, Recientes y Más jugados, con contador y las teclas Q / E a los lados. La activa se ve blanca un momento y luego gris, como en Steam. No aparecen en Inicio ni en Ajustes.
- **Barra inferior:** «Menú» a la izquierda, el resto a la derecha, con teclas blancas y los nombres de Steam (Seleccionar, Atrás…).
- **Inicio:** «Jugados recientemente» con portadas de 2:3, marco crema en la marcada y nombre + dato debajo. Gratis, eventos y ofertas como tarjetas con fecha arriba y pie gris, bajo una píldora de título.
- **Biblioteca:** cuadrícula de 6 columnas con panel gris detrás de la portada marcada, sin nombres encima.
- Pendiente: menú lateral (F1), ficha del juego, Ajustes con panel a la izquierda, menú de opciones y Colecciones como mosaicos.

## 1.84.89 · Menos carga mientras juegas

- El seguimiento del juego consultaba todos los procesos de Windows (PowerShell + WMI) cada 5 s, lo que causaba pequeños tirones de FPS. Ahora, con el juego ya detectado y sus procesos vivos, lo repite solo cada 30 s (al cerrarse el juego se detecta igual de rápido).
- Los PowerShell de segundo plano (vigilante de ventana, lectura del mando) corren con prioridad baja.

## 1.84.88 · Arranque: sin destello blanco y sin paso extra en `npm start`

- Al abrir, la ventana esperaba muy poco tras maximizarse y se veía un destello blanco antes de pintar. Ahora espera a que se redibuje.
- `npm start` ya no ejecuta el generador de `couch.js` (el archivo ya viene generado). Si editas `renderer/couch/*.js`, corre `npm run couch`.

## 1.84.87 · Inicio (Xbox 360): la tarjeta marcada es la que se abre
- En Inicio, al abrir una tarjeta (Enter, clic, y también Jugar/Menú/Favorito) a veces se abría otro juego distinto del marcado. Ocurría porque las tarjetas se rotan en cada entrada al modo consola pero el índice interno de cada una no se actualizaba. Ahora cada tarjeta guarda su posición real y al abrir se usa exactamente la tarjeta marcada.

## 1.84.86 · Buscar vuelve a ir primero en Xbox 360
- Si el estilo Xbox 360 se aplicaba con el modo consola ya abierto (cambiando de estilo en Ajustes, o al cargarse los ajustes después de entrar), las secciones se quedaban en el orden del estilo clásico (Inicio, Buscar…). Ahora se reordenan al instante al cambiar de estilo: en Xbox 360 Buscar va primero y después Inicio.

## 1.84.85 · `couch.js` dividido en partes (sin cambios visibles)
- El código del modo consola, que vivía en un solo archivo de unas 1.750 líneas, ahora está repartido por tema en `renderer/couch/` (base, estructura, sonidos, cabecera, lista, inicio, buscar, acciones, menús, guía, perfil, sistema, ficha, ficha Xbox 360, ajustes, entrada y entrar/salir).
- `renderer/couch.js` sigue existiendo y es el que carga la app: se **genera** uniendo las partes (`npm run couch`; `npm start` y los `npm run dist…` lo hacen solos antes de arrancar). No se edita a mano. El resultado es idéntico byte a byte al archivo anterior, así que el programa se comporta igual.
- `node tools/build-couch.js --check` comprueba que `couch.js` esté al día.
- Los archivos de `renderer/couch/` y `tools/` no se incluyen en el instalador.

## 1.84.84 · La Guía no se corta
- La Guía (Xbox 360) es más ancha en ventanas estrechas o cuadradas (mínimo 1060 px, hasta el 94 % de la ventana) y las pestañas laterales son más finas, así que los textos de «Mi perfil» y «Logros» ya no salen cortados con «…» ni la vista previa queda aplastada.

## 1.84.83 · Mi perfil y vibración al cambiar de sección
- Xbox 360: la Guía (F2 / botón Guía) tiene un nuevo bloque «Mi perfil» entre «Juegos y apps» y «Logros»: foto grande, nombre, gamerscore (logros), juegos al 100 %, tiempo jugado, tamaño de la biblioteca y última partida. Desde él se puede cambiar la foto y el nombre, o saltar a cada sección.
- Nueva opción «Vibración al cambiar de sección (Xbox 360)» (Ajustes › Sonido, activada): un toque muy corto del mando al pasar de una sección a otra.

## 1.84.82 · Q/E en Buscar
- En la sección Buscar, con el campo vacío, Q y E vuelven a cambiar de sección (ya no se escriben). En cuanto hay texto, todas las letras se escriben con normalidad. Av Pág / Re Pág siempre cambian de sección.

## 1.84.81 · Teclado físico en el cuadro del nombre
- Al escribir el nombre del perfil con el teclado del PC, la tecla correspondiente del teclado en pantalla se marca al pulsarla (también ⌫ y Espacio). Después de teclear, Enter guarda el nombre; si te mueves con las flechas, Enter vuelve a pulsar la tecla marcada como antes.

## 1.84.80 · Vibración del mando
- Xbox 360: el mando vibra al desbloquear un logro (dos pulsos cortos; tres y más fuertes si el logro es raro). Opción «Vibración del mando (Xbox 360)» en Ajustes › Sonido, activada por defecto; al activarla da un pulso de prueba. Solo funciona con mandos que Windows/Chromium exponen con vibración (Xbox y la mayoría de los compatibles).

## 1.84.79 · Destello al cambiar de sección
- Con «Fondo en movimiento» activado, la copia temporal de la pantalla que se usa en la transición entre secciones dibujaba también las cintas de luz y producía un destello blanco. Ahora no las dibuja. Además, el fundido del fondo al cambiar de imagen vuelve a funcionar junto con el movimiento.

## 1.84.78 · Fondo en movimiento más visible
- El fondo en movimiento ahora usa dos cintas de luz que cruzan la pantalla en direcciones opuestas (ciclos de 24 y 31 s) y la imagen de fondo se desplaza y hace zoom suave (26 s). Funciona sobre fondos oscuros de juego, donde antes apenas se notaba.

## 1.84.77 · Fondo en movimiento
- Xbox 360: nueva opción «Fondo en movimiento (Xbox 360)» (Ajustes › Apariencia, desactivada por defecto). Unos destellos suaves se desplazan muy despacio sobre el fondo y, si usas una imagen de fondo, esta se desliza ligeramente. Respeta la opción de «reducir movimiento» de Windows.

## 1.84.76 · Perfil en la esquina
- Xbox 360: tu foto de perfil y tu nombre aparecen arriba a la derecha, junto al reloj, en todas las pantallas (igual que el gamertag del dashboard real). Se actualizan al cambiar la foto o el nombre. No se muestran en modo vertical.

## 1.84.75 · Corrección del selector de foto
- La cuadrícula del selector ya no se sale de la tarjeta cuando la ventana es pequeña: las casillas se ajustan al ancho disponible.

## 1.84.74 · Selector de foto de perfil
- Xbox 360: «Foto de perfil» (Ajustes › General) abre una cuadrícula como la de logros con las 15 imágenes predeterminadas, la inicial de tu nombre y un «＋» para elegir una imagen propia. Navegas con las flechas/cruceta, A/Enter elige, B/Esc vuelve; también funciona con el ratón. La imagen en uso lleva una marca ✓. «Elegir una imagen propia…» sigue como fila aparte.

## 1.84.73 · Fotos de perfil del usuario
- Xbox 360: las fotos de perfil predeterminadas ahora son las 15 imágenes que aportó el usuario (`renderer/perfiles/*.png`), en lugar de las ilustraciones propias. Se eligen en Ajustes › General › «Foto de perfil predeterminada»; sigue disponible «Foto de perfil (Xbox 360)…» para usar una imagen propia.

## 1.84.72 · Fotos de perfil predeterminadas
- Ajustes > General > «Foto de perfil predeterminada»: 12 imágenes propias (mando, trofeo, estrella, cohete, planeta, rayo, corona, diana, llama, escudo, fantasma, robot) con estilo de gamerpic. Se cambian con ←/→. Siguen disponibles «Foto de perfil (Xbox 360)…» (tu propia imagen) y «Quitar la foto de perfil».
- Están en `renderer/perfiles/` (SVG); puedes añadir o cambiar archivos allí.

## 1.84.71 · Foto de perfil
- Ajustes > General > «Foto de perfil (Xbox 360)…» elige una imagen de tu PC; sale en la Guía en lugar de la inicial, más grande y con borde blanco. «Quitar la foto de perfil» (aparece cuando hay una) vuelve a la inicial.

## 1.84.70 · Nombre del perfil sin parpadeo al escribir
- El cuadro ya no se redibuja con cada letra (repetía su animación y parpadeaba); ahora solo se actualiza el texto y la tecla marcada.

## 1.84.69 · Nombre del perfil editable
- Ajustes > General > «Nombre del perfil (Xbox 360)»: abre un cuadro con teclado en pantalla (mando: ←↑↓→ mover, A escribir, X borrar, Y espacio, B cancelar) y también acepta el teclado físico. Máx. 20 caracteres.
- El nombre aparece en la Guía junto al avatar. Si lo dejas vacío se usa el de tu usuario de Windows.

## 1.84.68 · Perfil en la Guía
- La Guía muestra tu perfil: un avatar con la inicial y tu nombre de usuario de Windows, junto al puntaje de logros («G … logros · N juegos al 100 %»).
- Para cambiar el nombre mostrado hará falta una opción de ajustes (pendiente).

## 1.84.67 · Arranque con el mando de Comptus
- En la pantalla de arranque del estilo Xbox 360, la esfera se sustituyó por el mando del logo de Comptus: se dibuja el contorno en verde, se encienden la cruceta y los botones, se rellena con degradado verde con el destello y aparece el nombre.

## 1.84.66 · Pantalla de arranque estilo Xbox 360
- Al entrar al modo consola con el estilo Xbox 360: fondo negro, la esfera de cuatro cuadrantes verdes se enciende uno a uno, destello verde y aparece «COMPTUS · modo consola». Dura unos 3 s.
- Suena `startup.mp3` durante el arranque (se apaga suave al terminar) y después `welcome.mp3` al abrirse el panel.
- El estilo clásico mantiene su pantalla de arranque de siempre.

## 1.84.65 · Guía: sección de Logros más visual
- Solo la sección «Logros» de la Guía lleva iconos reales de cada logro y el panel de vista previa a la derecha (icono grande, juego, fecha, % de jugadores y descripción). Las demás secciones quedan como antes.

## 1.84.64 · Guía (F2): puntaje de logros y logros recientes
- La Guía muestra arriba tu puntaje total («G 1.234 logros · N juegos al 100 %», suma de los logros de toda la biblioteca).
- Nueva sección «Logros» en la Guía con los últimos 8 logros desbloqueados (solo de juegos cuya lista ya se cargó) y un acceso a «Ver todos los logros».

## 1.84.63 · Sonido de entrada al modo consola
- Al entrar al modo consola suena `welcome.mp3` (el que enviaste, normalizado al volumen de los demás). Para cambiarlo: sustituye ese mp3 por otro con el mismo nombre.

## 1.84.62 · Cambio de sección rápido sin capas apiladas
- Si pasas varias secciones muy seguido, ya no se apilan copias de las secciones intermedias: mientras la cinta se mueve, las pulsaciones se suman y al terminar va directo a la sección final (nunca hay más de una copia saliente).
- Movimiento un poco más ágil (0,36 s).

## 1.84.61 · Corregido: los mosaicos se «recargaban» 0,7 s después de cambiar de sección
- Al terminar el cambio de sección se quitaba demasiado pronto la marca interna y la animación de entrada de cada mosaico arrancaba de golpe (pantalla vacía y mosaicos apareciendo uno a uno). Ahora la marca se mantiene hasta que termina la entrada.

## 1.84.60 · Portadas listas antes de cambiar de sección
- Antes de deslizar a otra sección, el launcher decodifica en segundo plano las primeras 16 portadas de la sección de destino (máx. 0,2 s) y las mantiene en memoria, para que entren ya pintadas y no «se vuelvan a cargar».
- Pulsaciones seguidas de Q/E se siguen sumando.

## 1.84.59 · Cinta de secciones continua, sin recargar
- Al cambiar de sección las dos (la que sale y la que entra) se mueven a la vez y pegadas, como una sola cinta, sin hueco vacío en medio.
- Los mosaicos ya no se «cargan de nuevo» uno a uno al cambiar de sección.
- La sección que sale conserva su estilo hasta desaparecer (antes cambiaba de aspecto a mitad de camino).

## 1.84.58 · Cinta de secciones sin copias (corrige el fallo visual en Logros)
- El cambio de sección ya no usa una copia de la sección anterior (se re-estilaba a mitad de animación y salían filas grises en Logros). Ahora la sección sale deslizando (0,16 s) y la nueva entra desde el lado contrario, siempre en la dirección del cambio.
- Pulsaciones seguidas de Q/E o LB/RB se suman y se llega directo a la sección final.

## 1.84.57 · Cambio de sección tipo cinta (Xbox 360)
- Al cambiar de sección (LB/RB, Q/E, clic), la sección que sale se desliza y se desvanece hacia un lado mientras la nueva entra desde el otro, con un frenado suave. Va en la dirección del cambio.

## 1.84.56 · Globo de «Logro desbloqueado» (Xbox 360)
- En el estilo Xbox 360, al desbloquear un logro sale un globo verde con el icono y el nombre del logro, que sube desde abajo, se queda unos segundos y se esconde. Si hay varios, salen uno tras otro (máx. 3). Suena el sonido de logro como antes.
- En el estilo clásico se mantiene el aviso de siempre.

## 1.84.55 · Logros sin doble animación y letra más fina en Xbox 360
- Al abrir los logros desde la sección «Logros», el panel se pintaba primero como «resumen» y luego otra vez como «logros», por eso se veía repetido. Ahora abre directo en logros.
- Estilo Xbox 360: letra Segoe UI Light/Semilight (más fina, como la del 360).

## 1.84.54 · Corrección: el difuminado a negro cubre toda la pantalla
- La capa de difuminado quedaba por debajo de la lista y del título del juego, así que al jugar se veía el fondo negro con las tarjetas encima. Ahora tapa todo.
- Si el juego no se puede abrir, la pantalla negra se quita al momento.

## 1.84.53 · Vuelta rápida al cerrar un juego, difuminado a negro también en el clásico y fuera «blades clásico»
- Al cerrar un juego Comptus lo detecta en cuanto el proceso desaparece (antes esperaba dos vueltas de 5 s, hasta unos 10–15 s).
- Al volver, el Inicio ya no repite la animación de entrada ni parpadea los colores de relleno de las imágenes.
- El efecto de difuminado a negro al pulsar Jugar (sin tarjeta de «en ejecución») ahora vale también para el estilo clásico de Comptus.
- Se elimina el estilo «Xbox 360 (blades clásico)»; quien lo tuviera puesto pasa al clásico de Comptus.

## 1.84.52 · Xbox 360: al jugar, la pantalla se difumina a negro
- Con este estilo ya no sale la tarjeta de «en ejecución». Al pulsar Jugar la pantalla se difumina y se oscurece hasta quedar en negro, y al cerrar el juego vuelve con el mismo fundido. Los demás estilos no cambian.

## 1.84.51 · Xbox 360: Buscar de primera, fondo sin saltos y sonido al desbloquear logros
- Con el estilo Xbox 360 la primera sección es Buscar y después Inicio (como «bing | home» de la consola); al entrar sigue abriendo Inicio.
- El fondo de los juegos solo hace un fundido al cambiar (antes tenía un pequeño zoom que se notaba al cargar).
- Logros nuevos: mientras juegas (cada 3 min) y unos segundos después de cerrar el juego, Comptus comprueba si se desbloqueó alguno (Steam, Epic y Xbox con sesión). Si es así suena el sonido de logro (el de logro raro si lo tiene menos del 10 % de jugadores) y sale un aviso con su nombre.
- Requiere haber abierto antes los logros de ese juego al menos una vez (para saber cuáles ya tenías).

## 1.84.50 · Xbox 360: imagen de fondo solo para Inicio
- Nuevos ajustes «Imagen solo para Inicio» y «Elegir imagen para Inicio (Xbox 360)…»: esa imagen se ve únicamente en Inicio; en el resto de secciones sigue el fondo normal. Se pueden combinar con oscurecer y desenfocar.

## 1.84.49 · Xbox 360: siempre arranca en Inicio y fondo oscurecible/desenfocable
- Al entrar al modo consola con este estilo siempre aparece Inicio (Buscar sigue siendo la segunda sección).
- Nuevos ajustes en Fondo: «Oscurecer el fondo (Xbox 360)» (0–90 %) y «Desenfocar el fondo (Xbox 360)» (0–30 px). Solo afectan a este estilo.

## 1.84.48 · Xbox 360: Inicio más ligero que rota y secciones solo con LB/RB, Q/E o clic
- Inicio: dos páginas como máximo (la segunda sin columna derecha) y el contenido rota cada vez que entras al modo consola; «Continuar» siempre muestra lo último que jugaste.
- Las flechas ya no cambian de sección al llegar al borde del Inicio o de Colecciones. Se cambia con LB/RB, con Q y E (o Av Pág/Re Pág) o haciendo clic. En Buscar, Q y E escriben letras.

## 1.84.47 · Xbox 360: Inicio con la distribución de la consola y sonidos en mejor calidad
- Inicio: columna estrecha | tarjeta destacada 2×2 con dos anchas debajo | columna estrecha, y la página siguiente continúa el patrón (la columna verde de accesos queda asomando a la derecha). El contenido sigue siendo variado.
- Sonidos de mayor calidad (mp3) en `renderer/sonidos/x360/`: mover, seleccionar, jugar, volver, página izquierda/derecha según hacia dónde cambias de sección, Guía y entrada al modo consola.

## 1.84.46 · Xbox 360: sonidos reales de la interfaz
- Los sonidos del estilo Xbox 360 (mover, cambiar de sección, aceptar, volver, menú…) se recortaron del vídeo de recorrido y están en `renderer/sonidos/x360/`. Si falta un archivo suena el sintetizado.
- Son sonidos de Microsoft: uso personal, no subirlos a un repositorio público.

## 1.84.45 · Xbox 360: sin cortes, sin «brinco», Inicio más variado y sin colores por juego
- La loseta seleccionada ya no se corta por la izquierda ni tapa a las vecinas (margen del mosaico y menos aumento en las grandes).
- Al cambiar de sección, la primera loseta ya no da un salto al terminar la animación.
- Inicio: las losetas se reparten por turnos entre «Continuar», «Gratis», «Más jugado», «Casi completado», «Eventos», «Favorito», «Ofertas», «Vuelve a jugar», «Mejor valorado» y «Para estrenar», con una etiqueta verde de categoría.
- Con este estilo se desactiva el cambio de color del tema según el juego.

## 1.84.44 · Xbox 360: logros centrados, colecciones como el Inicio y animaciones de la consola
- Logros: el panel queda centrado, con el fondo oscuro como en la consola, y ya no se ve la lista de juegos detrás.
- Logros secretos de Steam: el texto explica que Steam no publica la descripción hasta desbloquearlos.
- Colecciones: mosaico de 3 filas con losetas grandes, igual que el Inicio; se navega por posición.
- Animaciones: las losetas entran en cascada desde el lado del que vienes, las fichas del juego se despliegan, el contenido de cada pestaña del juego se desliza y los iconos de logros aparecen en secuencia.

## 1.84.43 · Xbox 360: solo la hora, logros como en la consola y Guía animada
- Arriba solo se ve la hora (sin batería ni el reproductor de música).
- Logros: la pestaña «Logros» es una lista de juegos de ancho completo (filas blancas, selección verde) y, al abrir uno, la pestaña «logros» de su página muestra la cabecera gris con el logro elegido (nombre, descripción, porcentaje y fecha) y una rejilla de iconos de 8 columnas con el seleccionado en verde, como en la Xbox 360. Arreglado el panel que se salía por abajo.
- Guía (F2 / botón central): se despliega con animación desde el centro, las filas entran en cascada y al cambiar de blade el contenido se desliza; el cambio de fila es suave.
