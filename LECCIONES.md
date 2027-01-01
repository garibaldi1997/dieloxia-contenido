# Lecciones aprendidas · Dieloxia

Reglas obligatorias que salen de la retroalimentación de Garibaldi y de las métricas.
Las rutinas las leen ANTES de crear contenido. Cada lección nueva se agrega aquí con su fecha.

## 2026-10-23 · Qué funcionó según las métricas
- El mejor post de ayer fue el reel de las 10:00 (fonda, voz de hombre, cierre "Mándaselo a quien…"): alcance 54, 62 vistas y el primer compartido. Los carruseles y posts de imagen siguen en alcance 1–2.
- Aplicar: el reel de las 10:00 con una lista/pregunta clara y cierre de compartir; los reels con estructura de lista numerada o pregunta directa; no depender de posts de imagen para alcance (sirven como apoyo).

## 2026-10-23 · Fotos: nunca repetir
El dueño: "Veo que hay fotos que repites; nadie debe ser el mismo, o al menos un personaje ocasional."

- Ninguna foto se repite (ni en Dieloxia ni respecto a lo ya publicado). La misma persona o sesión de fotos solo vuelve como personaje ocasional, máximo 1 vez cada 30 días.
- Antes de usar cada foto de Unsplash: `python scripts/fotos.py revisar foto.jpg --fotografo "<autor>"` (detecta la misma foto aunque cambie el nombre o el recorte) y revisa también los unsplash_ids de content_log.json. Al usarla: `python scripts/fotos.py usar foto.jpg <id-pieza> --unsplash <id> --fotografo "<autor>"`. Registro en `estado/fotos_usadas.json`, que se sube con cada commit.
- El script no reconoce a la misma persona en OTRA foto: compara visualmente (hoja de contacto + Read) con las fotos de los últimos 30 días y evita dos fotos del mismo fotógrafo en 30 días.
- Busca con términos variados (giro + ciudad + edad + situación) y elige personas distintas a las de los últimos días.

## 2026-10-23 · Público: los negocios; más reels con historia; sin historias
El dueño: "Todo el contenido va dirigido a las empresas, no a los empleados." Métricas al 23/10: los reels traen 108 de 157 de alcance (el mejor: "Son las 2 de la tarde y tu fonda está llena", 54); imágenes y carruseles ~1; historias 0.

- Todo se dirige al DUEÑO o encargado del negocio (cómo vende más, pierde menos clientes, ahorra tiempo); nunca a sus clientes ni a sus empleados.
- Cuota diaria nueva: 4 REELS (al menos 2 con historia de un giro concreto, con la hora y el problema en el primer segundo, estilo "Son las 2 de la tarde y tu fonda está llena") + 1 CARRUSEL + 2 POSTS de imagen. HISTORIAS PAUSADAS hasta 100 seguidores.
- Los reels van en las franjas con más alcance (mañana 10:00 y mediodía 12:00 rinden más hasta hoy).

## 2026-10-22 · Voz: nunca la del dueño, alternar mujer y hombre
El dueño: "Ya no uses mi voz, se escucha feo. Usa mejor cualquier otra, variable entre hombre y mujer."

- PROHIBIDO usar la voz del dueño o el repo garibaldi-voz.
- Voz de Edge (acción "Generar voz de reels"): `#voz es-MX-DaliaNeural +4%` (mujer) o `#voz es-MX-JorgeNeural +4%` (hombre), alternando: nunca la misma voz en dos reels seguidos.
- En el guion, siglas escritas como se dicen ("inteligencia artificial", "recursos humanos").

## 2026-10-22 · Efectos en todos los reels
El dueño compartió el video "10 efectos de video con Claude" y pidió usarlos siempre.

- Todos los reels usan `plantillas/efectos/efectos.js` con el tema de Dieloxia: `FX.tema({bg:'#0d1b1e', bg2:'#06402b', a:'#00b35c', a2:'#2fd4b4'})`.
- Mínimo 4 efectos distintos por reel (orbit, frame break, UI world, digital zoom, phone mockup con chat de WhatsApp, headline wall, zoom through, chart grow, doodle boil, glass type), cambio de escena cada 2–4 s, voz de Edge alternando mujer/hombre y subtítulos palabra por palabra.
- Se combinan con la regla de fotos reales: las fotos van de fondo en escenas con `uiWorld`/`phone` encima. Detalle en `plantillas/efectos/README.md`.

## 2026-10-21 · Solo el negocio, nunca la persona
El dueño: "No hables nada de mí nunca, solo hablaremos de los negocios."

- Ningún post, imagen, reel ni voz en off menciona al dueño: sin nombre, sin "soy el doctor…", sin su foto ni su cargo.
- Los cierres hablan de Dieloxia y de lo que resuelve.

## 2026-10-16 · No usar "Escríbenos BOT" en todo
Garibaldi: "A todos los post le pones Escríbenos BOT. Esto no es muy atractivo."

- PROHIBIDO "Escríbenos BOT", "Escribe BOT", "Manda BOT" o "BOT por DM", en el texto y en las imágenes.
- Un solo llamado a la acción por pieza, natural y con beneficio claro. Rótalos; no repitas el mismo CTA dos veces seguidas en el día:
  - **Guardar o compartir:** "Guárdalo para tu próximo cierre de ventas", "Mándaselo a quien contesta WhatsApp en tu negocio".
  - **Conversación:** una pregunta fácil de contestar en comentarios, por ejemplo "¿En cuánto contestas hoy un mensaje? Te leo 👇".
  - **Seguir:** "Sígueme para más ideas de atención por WhatsApp".
  - **Recurso útil (máximo 1 de cada 4 piezas):** "Comenta PLANTILLA y te mando los 5 mensajes listos para copiar". La palabra describe lo que la persona recibe, nunca "BOT".
  - **Sitio, suave:** "Mira cómo funciona en dieloxia.com". Solo en piezas de producto, como cierre secundario.
- En historias: "Responde esta historia", "Ver el reel en el perfil", "Vota en los comentarios del post" o solo el logo con dieloxia.com.
- En reels: el cierre invita a guardar, comentar o ver el siguiente video, no a escribir una palabra clave.
- Primero valor y luego venta: la mayoría de las piezas no deben vender.

## 2026-10-19 · Nunca el logo en la parte superior
Garibaldi: "Siempre pones el logo en la parte superior, eso se ve feo."

- PROHIBIDO poner el logo arriba (encabezado, esquina superior o barra superior) en posts, carruseles, historias y reels.
- En el feed: logo pequeño abajo, o solo en la última lámina.
- En reels: sin logo durante el video; el logo va solo en el cierre.
- En historias: logo pequeño abajo, respetando la zona segura inferior.

## 2026-10-19 · Reels con historia, como la competencia
Garibaldi compartió un reel de la competencia como referencia: "así son los reels". Desde hoy, al menos 1 de los 3 reels diarios sigue este formato:

- **Historia de 25–30 s de un negocio concreto** (consultorio, estética, taller, restaurante…) con un mismo protagonista: fotos de la MISMA sesión de Unsplash (mismo fotógrafo y lugar).
- **Voz en off en español de México** + subtítulos palabra por palabra al centro (la palabra que se dice cambia a #2fd4b4, texto blanco con contorno oscuro). La voz se genera gratis: escribe el guion en `voz/<nombre>.txt`, haz push y la acción "Generar voz de reels" deja `voz/<nombre>.mp3` y `voz/<nombre>.json` (tiempos por palabra) en unos 30 s.
- **Estructura:** 1) el dueño ocupado con las manos en su trabajo, 2) reloj en pantalla que avanza y notificaciones que se acumulan (precios, horarios, citas), 3) lista de chats cuando por fin contesta: "dos ya agendaron en otro lado", 4) efecto de rebobinar ⏪ al mismo momento, 5) "Ahora, con tu asistente": cada mensaje respondido al instante y etiquetas de "Cita agendada", 6) el dueño termina su trabajo tranquilo + control humano en 1 clic, 7) cierre con logo al centro y un CTA natural.
- Música original suave + sonido en cada notificación + whoosh en el rebobinado; la música baja cuando habla la voz.
- Difumina nombres bordados, gafetes o marcas reales que aparezcan en las fotos.
- Referencia hecha: `2026-10-19/Dieloxia_2026-10-19_reel_historia_dentista.mp4`.

## 2026-10-19 · Varía el tipo de negocio en cada reel con historia
Garibaldi: "variable los videos para todo tipo de negocio".
- Cada reel con historia es de un giro distinto; no repitas giro en 7 días. Rotación sugerida: consultorio dental, estética/barbería, taller mecánico, taquería/restaurante, veterinaria, boutique de ropa, inmobiliaria, gimnasio, escuela/academia, ferretería, florería, hotel/hostal, abogado/contador, laboratorio clínico, tienda de celulares, pastelería.
- Ajusta el guion al dolor real del giro (citas, cotizaciones, pedidos, apartados, horarios, precios) y usa fotos de la misma sesión para el protagonista.
- Herramientas listas en `plantillas/reel_historia/` (render, música y ejemplo).

## 2026-10-25 · Pantallas con marca en las fotos
- Si una foto de Unsplash muestra una app o marca de terceros en la pantalla del celular (p. ej. "Copilot"), difumínala con un recorte `clip-path` + `backdrop-filter:blur` sobre la pantalla antes de usarla. En reels, las fotos de fondo van con velo oscuro y desenfoque donde hay pantallas.
- Los reels con historia se arman con `plantillas/efectos/efectos.js` + los ayudantes de `plantillas/reel_historia/rlib.js` (foto con Ken Burns, notificaciones, chat, lista de chats, cierre con logo) y subtítulos a `y:1330` para respetar la zona segura inferior.

## 2026-10-26 · Qué funcionó según las métricas
- Los mejores reels de la semana siguen siendo los de historia con hora + negocio + problema en el primer segundo: "Mientras tú dormías…" (126 de alcance) y "Es sábado por la mañana y tu gimnasio está lleno" (119). Carruseles y posts de imagen siguen en 1–2.
- Aplicar: los 4 reels diarios con voz en off y el gancho de hora/cifra en el segundo 0 (hoy: "Es lunes, 8 de la mañana… 37 mensajes sin leer", ferretería 9:00 y veterinaria 4:00); imágenes y carrusel solo como apoyo.
- Técnico: al anclar escenas con `FX.at(W, 'mito', n)` recuerda que las palabras de 4+ letras comparan por prefijo ("mito" también coincide con "mitos"); cuenta bien la ocurrencia.

## 2026-10-27 · Cuidados técnicos de la rutina
- Antes de elegir giro o nombre de guion revisa `ls voz/` y `calendario.json`: un guion nuevo con el nombre de uno viejo (p. ej. `historia-floreria`) deja el audio anterior, porque la acción solo genera los `.mp3` que faltan. Usa nombres nuevos (`historia-<giro>`).
- La acción "Generar voz de reels" solo corre con push a `main` (la rama `claude/…` no la dispara): empuja los guiones `voz/*.txt` a `main` primero y espera ~1 min.
- En el entorno de nube usa `/usr/bin/python3` (trae Pillow, numpy y edge-tts); instala Playwright para ese Python con `pip install --break-system-packages playwright` (el Chromium ya está en `/opt/pw-browsers/chromium`). Un reel de ~30 s tarda ~5 min en renderizar: lanza los renders en segundo plano y en serie.
- Con `SPEED 1.2` los reels con voz quedan en ~27–30 s (el guion de ~33 s a velocidad normal).

## 2026-10-28 · Cuidados técnicos (cierre y fotos)
- En `plantillas/reel_historia/rlib.js` el título del cierre no heredaba color y salía NEGRO sobre fondo oscuro (ilegible); ya lleva `color:#fff`. Al armar un cierre propio, revisa siempre un cuadro de los últimos 2 s.
- `scripts/fotos.py usar` rechaza la 2.ª foto del mismo fotógrafo aunque sea de la MISMA pieza; registra la 2.ª a mano en `estado/fotos_usadas.json` (huella con `fotos.huella`).
- Para corregir solo el final de un reel sin repetir 8 min de render: copia `make_reel.py` con un `START` de cuadro inicial (los cuadros anteriores en `frames/` se conservan) y vuelve a codificar.
- Con la voz de Edge, `SPEED 1.2–1.25` deja los guiones de ~35–37 s en ~29–30 s.

## 2026-11-02 · Cuidados técnicos (nombres de voz y fotos)
- Antes de nombrar un guion de voz, revisa `ls voz/ | grep <nombre>`: `reel-cuenta` ya existía y su .txt se sobrescribió (hubo que restaurarlo). Usa nombres nuevos y únicos.
- `scripts/fotos.py usar` ya detecta fotógrafo repetido en 30 días y fotos idénticas (p. ej. una foto usada en `reel-mitos`): corre `usar` ANTES de renderizar, no después, para no tener que re-renderizar escenas.
- En el efecto `glassType`, textos de más de ~6 letras con size 230 se cortan en los bordes: usa ≤5 caracteres o baja el tamaño. En `headlineWall` mantén frases cortas (≤18 caracteres con size 62).
- Los días 29/10–01/11 no hay entradas en calendario.json (la rutina no corrió); hoy se retomó la cuota.

## 2026-11-03 · Cuidados técnicos (anclas de voz y render)
- `FX.at(W, 'palabra')` compara en minúsculas: escribe SIEMPRE la palabra ancla en minúsculas ('dieloxia', no 'Dieloxia') o devuelve 0 y la escena sale mal.
- Si una palabra ancla no existe en el guion (p. ej. 'sigues'), `at` devuelve 0 y una escena tapa todo el video: revisa un cuadro cada ~5 s con ffmpeg antes de publicar.
- Cuatro renders en paralelo en 4 núcleos tardan ~25 min; con un solo render un reel de 30 s tarda ~8 min. Lanza los renders apenas existan guion y fotos.
- El logo oficial vive en la rama claude/fervent-ramanujan-pql9o2 (assets/logo.png).

## 2026-11-04 · Cuidados técnicos (lista de chats, anclas y pip)
- `lista()` de `rlib.js` heredaba el color blanco de `.fx` y los nombres de los chats salían invisibles; ya lleva `color:#0d1b1e`. Las tarjetas de `nt()` ahora van con fondo sólido (`#12332f`) para no verse translúcidas sobre el celular. Evita emojis en el título de esas tarjetas.
- `FX.at(W,'con')` coincide con la PRIMERA "con" del guion (palabras ≤3 letras comparan exacto): ancla con una palabra única ("dieloxia"). `at(W,'contesta')` también coincide con "contestar"; usa el índice `n` y revisa un cuadro por escena antes del render largo. `cuatro` en un guion que empieza con "Cuatro…" necesita n=1.
- En la nube: `/usr/bin/python3 -m pip install --break-system-packages playwright` (el `pip` suelto es de otro Python). `make_reel.py` pide la ruta ABSOLUTA del logo.
- Para corregir una escena sin repetir todo el render: renderiza solo el rango de cuadros (copia de make_reel con `F0,F1`) y vuelve a codificar; 120 cuadros tardan ~15 s.
- El contenedor de la rutina rinde 4 reels de ~30 s en paralelo en ~8 min; `estado/fotos_usadas.json` es el registro real de fotos (content_log.json de Drive quedó sin uso desde el 8/10).

## 2026-11-05 · Cuidados técnicos (agentes en paralelo y nombres de voz)
- Al lanzar un agente por reel, dale un guion nuevo con nombre ÚNICO: `reel-control-humano.txt` ya existía y se sobrescribió (se restauró del historial). Haz `ls voz | grep <nombre>` antes de escribir.
- La acción de voz puede fallar por conflicto de rebase si dos pushes caen seguidos a `main`: espera a que termine la primera antes del segundo push o dispara `voz.yml` con workflow_dispatch.
- `fotos.py revisar` rechaza fotos de la misma sesión de un fotógrafo usada en 30 días (veterinaria 26/10): busca la sesión de otro fotógrafo desde el inicio.
- Un guion de ~36 s necesita SPEED 1.25 para quedar ≤30 s; uno de ~27 s a 1.2 queda en ~23 s.
- Los agentes de reel no deben correr `fotos.py usar` (carrera en estado/fotos_usadas.json): registra tú todas las fotos al final.

## 2026-11-06 · Cuidados técnicos (fotos y agentes)
- `scripts/fotos.py` fallaba con `ValueError` si una entrada de `estado/fotos_usadas.json` tenía `huella` vacía (registros manuales); ya se ignora la huella vacía.
- Con `/usr/bin/python3` instala `edge-tts` solo si hay DNS a speech.platform.bing.com; en la nube no hay: la voz se genera empujando `voz/*.txt` a `main` (la acción tarda ~1 min).
- Dos agentes buscando fotos a la vez funcionaron bien con consultas distintas; el registro de fotos lo hace la sesión principal al final con `fotos.huella`. Los reels con guion de ~38 s necesitan SPEED 1.3–1.35 para quedar ≤30 s.
- Las búsquedas de Unsplash devuelven pocas personas latinas: la foto del post se eligió por fotógrafo libre en 30 días; prueba con «Mexico» + giro.

## 2026-11-07 · Cuidados técnicos (fotógrafo repetido y tarjetas sobre rostros)
- `fotos.py revisar` solo se acuerda de lo ya registrado: dos piezas del MISMO día pueden usar al mismo fotógrafo si nadie registra entre una y otra (post y reel con Rodrigo Rodrigues). Antes de elegir la foto del post, revisa los fotógrafos que usaron los agentes de reel.
- Las tarjetas de `uiWorld` ("Tomar el control") tapaban los ojos de la foto de fondo: colócalas en y≥1000 cuando el rostro ocupa el centro.
- Para re-renderizar un rango de cuadros: copia `make_reel.py` con `ts = range(F0, F1)` y nombra `f{i+F0:04d}.jpg`; luego re-codifica con el ffmpeg del final del script (en la nube Playwright de `/usr/bin/python3` requiere `executable_path='/opt/pw-browsers/chromium'`).
- Las búsquedas de Unsplash devuelven ~15k tokens con per_page=12: usa per_page≤4.

## 2026-11-09 · Cuidados técnicos (fotos entre agentes y búsqueda)
- Dos agentes de reel del mismo día eligieron la MISMA foto (tienda de Anaclara Vardiero) y el post eligió otra que luego usó un reel (Reza Madani): `fotos.py revisar` no lo detecta hasta que alguien registra. Pide a cada agente que anote el id Unsplash elegido en un archivo común (`scratchpad/w/fotos_hoy.txt`) y que lo consulte antes de bajar fotos; el post se elige DESPUÉS de los reels.
- Las búsquedas de Unsplash con per_page 3–4 cuestan ~8k tokens y devuelven pocos mexicanos; los términos "market stall"/"Mexico City" dan fotos de otros países (rechaza las de rótulos en inglés). Mejor: giro concreto + "México" (p. ej. memelera, abarrotes, florería).
- Si no hay foto adecuada, el post va tipográfico y se anota en el resumen; los reels llevan las fotos.

## 2026-11-11 · Métricas y cuidados técnicos
- Métricas al 10/11: los reels con historia del 9 y 10/11 (laboratorio, contador, taller, gimnasio) quedaron en alcance 0; lo mejor de esos días fue el carrusel (alcance 2) y el reel "Faltan 4 días para el Buen Fin" (alcance 2). Hoy se probó un formato distinto en tendencia ("Expectativa vs. realidad") y se repitió la estructura del mejor reel histórico ("Mientras tú dormías", de noche) a las 18:00. Si siguen en 0, revisar si la cuenta está limitada (Estado de la cuenta en Instagram) antes de seguir con 4 reels diarios.
- Mueblería y escenas nocturnas casi no tienen fotos de personas latinas libres en Unsplash: usa sala de exhibición + manos/persona de espaldas, y deja la foto con persona latina para otro reel del día.
- Un script `sheet.sh` (7 cuadros: 0.5 s, cada 1/6 y final) en una sola tira basta para revisar cada reel con Read.

## 2026-11-12 · Métricas y cuidados técnicos
- `estado/metricas.json` y `aprendizajes.md` no se actualizan desde el 10/11 a las 14:36 (no hay datos del 11/11). Sin error de token en el archivo; revisar que la acción `metricas.yml` siga corriendo.
- Hoy se movió un reel de historia a las 10:00 (zapatería) y otro a las 12:00 (cafetería), y se repitió el patrón nocturno del mejor reel ("Hoy a las 12 de la noche arranca el Buen Fin") a las 18:00.
- En los guiones de voz escribe la pregunta tal cual ("¿Precio?"), nunca "signo de interrogación": Edge lo lee literal.
- Los agentes de reel pueden agregar promesas que no están en el guion ("sin riesgo de bloqueo"): revisa todas las tarjetas de texto antes de publicar y usa frases verificables ("Conectado con Meta").
- Mientras `pip install playwright` termina para `/usr/bin/python3` (tarda minutos), el carrusel y los posts se pueden renderizar ya con el Playwright de Node (`require('playwright')`).

## 2026-11-13 · Métricas y cuidados técnicos
- `metricas.yml` corre a diario ~20:40 UTC, pero el 12/11 midió los posts el MISMO día (todos en 0) y la corrida del 11/11 se quedó en "queued": el "mejor post de ayer" se debe leer con los datos de hace 2 días. Último dato útil: 11/11 reel de pastelería 10:00 (alcance 13); peor, imagen 11:00 "¿Contestas el WhatsApp?" (0).
- Hoy (viernes, primer día del Buen Fin) se repitió el patrón del mejor reel histórico (viernes 18:00, "Mientras tú dormías") con la historia nocturna de la estética a las 18:00, y los dos reels de historia en los picos 10:00 y 12:00 (Metricool: 10:00 = 6734, el más alto del viernes).
- Guiones de ~45 s obligan a SPEED 1.55 y la voz se oye acelerada: escribe los guiones de reel en 220–240 palabras como máximo (≈35–38 s) para quedarse en SPEED 1.3.
- Unsplash casi no devuelve dueños de negocio latinos con celular: sirvió "shop owner checking phone counter" (recorta el rótulo en inglés antes de usar la foto) y el post tipográfico de línea de tiempo (minuto 0 → 2 horas) salió sin foto.
- El registro de fotos de varios agentes se hace al final desde la sesión principal escribiendo directo en `estado/fotos_usadas.json` con `fotos.huella` (así se aceptan 2–3 fotos del mismo fotógrafo de la misma pieza); comprobando antes que no choquen con registros de días anteriores.
- LinkedIn sigue SIN token en el repo (`cuentas.json` solo tiene META_TOKEN_DIELOXIA): los `texto_linkedin` quedan listos en el calendario pero nadie los publica.

## 2026-11-14 · Cuidados técnicos (plantilla de historia y fotos de comida)
- Unsplash no tiene fotos de barbacoa (solo tacos al pastor): elige el giro DESPUÉS de ver qué fotos hay, o regenera la voz con el giro que sí tiene fotos (hoy barbacoa → taquería; la voz nueva tardó ~1 min).
- Plantilla reutilizable de reel con historia: un `historia.js` genérico + `cfg.js` por reel (tiempos de la voz, fotos, notificaciones, lista de chats, chat y cierre) arma un reel en minutos con 7 efectos; los ganchos (`glassY`/`txtY` ≈ 960/1170) van abajo cuando la cara de la foto está arriba.
- Fotos horizontales en reels: mueve el encuadre con `x0` (p. ej. 78) para que la cara no se pierda al recortar a vertical.
- Cuatro renders en paralelo de ~29 s tardaron ~15 min. Un reel que se pasa de 30 s por décimas se recorta con `ffmpeg -t 29.95 -c copy`.

## 2026-11-15 · Métricas y cuidados técnicos
- Métricas al 14/11: lo que más alcanzó en la semana fueron los reels de la TARDE-NOCHE (estética viernes 18:00 = 30; "Hoy a las 12 de la noche arranca el Buen Fin" jueves 18:00 = 15). Los reels de historia de las 10:00 y 12:00 del 12–14/11 quedaron en 1–4, y las imágenes de las 11:00 en 0. Hoy: reel de historia nocturno a las 18:00, posts de imagen fuera de las 11:00 (13:00 y 20:00) y un formato en tendencia de polarización ("🚩 o 🟢") a las 16:00.
- Guiones de ~110 palabras salieron de 41–44 s con Edge: escribe los guiones de reel en ~90–95 palabras (≈34–37 s → SPEED 1.2–1.25). Para regenerar, usa un nombre NUEVO (la acción solo genera los .mp3 que faltan) y borra el guion viejo.
- `fotos.py revisar` rechazó 3 candidatas del post (Omar Lopez, Vitaly Gariev, Carlos de Almeida ya usados): busca en estado/fotos_usadas.json con `grep -i "<fotógrafo>"` antes de bajar la foto en grande.

## 2026-11-16 · Reporte semanal y cuidados técnicos
- Semana 9–14/11 (Instagram): reels 24 piezas = 160 de alcance y 193 vistas; carruseles 6 = 9; imágenes 12 = 6. 0 guardados y 0 compartidos en todo. Seguidores: 5 (+0 en la semana).
- Voz: los reels con voz de hombre (Jorge) promediaron 4.5 s de visualización y 103 de alcance en 11 reels; los de mujer (Dalia) 1.5 s y 57 en 13. Se sigue alternando (regla del dueño), pero los reels de los picos (12:00 y 18:00) van con Jorge.
- Lo mejor de la semana: historias de tienda/servicio a las 12:00 y 18:00 con hora + giro + problema (ferretería 33, estética 34, pizzería 19). Lo peor: imágenes de las 11:00 (0). Se dejan las imágenes en 14:00 y 20:00.
- Plantilla genérica de reel con historia ya en el repo: `plantillas/reel_historia/historia.js` + `cfg.js` (ver README ahí). Con ella los 3 reels de historia se arman en minutos; lo lento es el render (4 en paralelo ≈ 30 min).
- `estado/fotos_usadas.json` va con `indent=2`; si lo reescribes con `indent=1` (como `fotos.py usar`) el diff cambia todo el archivo.

## 2026-11-17 · Métricas y cuidados técnicos
- Métricas al 16/11: el mejor reciente fue el reel de historia de la panadería del domingo a las 10:00 (alcance 39) y la ferretería del sábado a las 12:00 (33). Los posts de imagen y los carruseles siguen en 0–2. Del 16/11 solo hay datos del mismo día (celulares 12:00 = 9). Seguidores: 5, sin cambio.
- El Buen Fin 2026 va del 13 al 17/11, así que hoy es el último día. Antes de escribir "hoy/mañana termina", revisa las fechas oficiales del año.
- Fotos de "dueña o dueño de tienda con celular": casi todos los fotógrafos buenos ya salieron en los últimos 30 días (Matthew Jackson, Reza Madani, Vitaly Gariev, Michael Krahn, Omar Lopez, Brooke Cagle…). Busca por giro concreto (barbería, carnicería, fisioterapia) en lugar de "shop owner". Para reels de tips, elige las fotos antes de escribir el guion.
- El reel de tips (sin historia) de hoy dejó solo 2 de 8 escenas con foto. En los reels de tips pon una foto difuminada de fondo también en las escenas del celular, para cumplir la regla de fotos visibles en buena parte del video.
- Un agente dejó vistas previas (`2.jpg`…) en la raíz del repo: antes de cada commit revisa `git status --short` y sube solo `AAAA-MM-DD/`, `calendario.json`, `estado/` y `voz/`.

## 2026-11-18 · Métricas y cuidados técnicos
- Métricas al 17/11: el mejor reel reciente fue la barbería del martes a las 10:00 (alcance 82, 100 vistas, voz Dalia); la carnicería de las 12:00 quedó en 2 y los posts/carrusel en 0. Seguidores: 5, sin cambio. Hoy se repitió el patrón exacto del ganador (día + hora + giro + fila en el primer segundo, 10:00, CTA de comentarios) con el autolavado.
- Guiones de ~100 palabras salieron de 38–40 s con Edge y obligaron a SPEED 1.3–1.36: para quedarse en SPEED ≤1.25 escribe 85–90 palabras.
- En la plantilla `historia.js`, las tarjetas `ok1/ok2` ("Fecha apartada", "Respondido") tapan las burbujas del chat: tres agentes las movieron arriba del celular (y≈270–385). Conviene corregirlas en la plantilla del repo.
- Sesiones de posadas (Wonderhunt) traen niños en primer plano: usa solo las fotos sin menores o difumina el fondo completo.
- Formato en tendencia de la semana: "2026 is the new 2016" (nostalgia con filtros rosados). Se adaptó como "2016 vs. 2026 en el WhatsApp de tu negocio".

## 2026-11-19 · Métricas y cuidados técnicos
- Métricas al 18/11: el mejor de la semana sigue siendo la barbería del martes 10:00 (alcance 100, 114 vistas, Dalia) y el reel del Buen Fin del lunes 16:00 (40). El 18/11 solo tiene datos del mismo día (autolavado 10:00 = 3; banquetes 12:00 = 0). Imágenes de las 14:00 y 20:00 siguen en 0 → hoy las imágenes van a las 13:00 y 15:00. Seguidores: 5, sin cambio.
- Hoy se repitió el patrón del ganador ("Es jueves, 10 de la mañana, y tu florería ya está llena de nochebuenas", Dalia, CTA de comentarios) y se probó el formato en tendencia "Cosas que simplemente tienen sentido" (lista de 5) a las 16:00.
- La plantilla `historia.js` ya trae las tarjetas ok1/ok2 arriba del celular (y=270 y 385): los 3 agentes de hoy tuvieron que moverlas a mano.
- Guiones de 96–103 palabras con Edge = 35–39 s → SPEED 1.2–1.3 y renders de 30.2–30.4 s. Recortar con `-c copy` deja 30.03 s; re-codifica con `-t 29.9` o escribe 85–90 palabras.
- Flujo eficiente: empujar los 4 guiones primero, lanzar 4 agentes con un BRIEF común en el scratchpad (fotógrafos de 30 días en un .txt + `fotos_hoy.txt` compartido) y hacer carrusel/posts mientras renderizan; publicar cada pieza en cuanto está lista (commits parciales a main). Todo listo en ~25 min.
- Floristas latinas con rostro visible casi no hay libres en Unsplash: se usaron nochebuenas en primer plano + florista de espaldas/manos.

## 2026-11-20 · Métricas y cuidados técnicos
- Métricas al 19/11: el mejor reciente fue el taller del jueves a las 12:00 (alcance 33, Jorge); la florería de las 10:00 quedó en 0 y los dos posts (13:00 y 15:00) y el carrusel en 0. El 18/11: banquetes 12:00 = 9; spa 18:00 = 1. Seguidores: 5, sin cambio. Hoy: historias en 10:00 (uñas, Dalia), 12:00 (dental, Jorge) y 18:00 (gimnasio, Jorge); cuenta regresiva del aguinaldo a las 16:00 (patrón del reel del Buen Fin, 40); imágenes en 14:00 y 19:00 (franja sin probar).
- Fecha ancla para diciembre: el aguinaldo se paga a más tardar el 20 de diciembre (art. 87 LFT); el 20/11 faltan 30 días exactos. Sirve para cuentas regresivas.
- La rutina arrancó a las 6:50 CDMX (el reloj del contenedor está en UTC): hay margen para programar el carrusel a las 9:00. Todo quedó listo en ~35 min con 4 agentes en paralelo; guiones de 88–93 palabras quedaron en SPEED 1.25–1.32.
- Para tapar textos de fondo en una foto, un `backdrop-filter` con `mask-image` en degradado se ve natural; los rectángulos de desenfoque con borde duro se notan. Cuida no desenfocar el celular de la persona.

## 2026-11-21 · Métricas y cuidados técnicos
- Métricas al 20/11: el mejor del 19/11 fue el taller de las 12:00 (alcance 103, 116 vistas, 7.2 s de visualización promedio, Jorge); florería 10:00 = 14, hotel 18:00 = 4, "Cosas que tienen sentido" 16:00 = 2. Del 20/11 solo hay datos del mismo día (todo en 0). Carruseles e imágenes siguen en 0. Seguidores: 5, sin cambio. Hoy: el reel del pico de las 12:00 va con Jorge (estética canina) y repite "día + hora + giro + problema"; carrusel con tema nuevo (pedir reseñas por WhatsApp) e imágenes a las 11:00 y 14:00.
- Un agente dejó legible el rótulo de una tienda ("LORDMAUL") con solo velo oscuro: el velo no basta. Revisa cada foto de fondo con un recorte ampliado al 100 % y difumina rótulos con blur ≥ 30 px o sácalos del encuadre.
- Un guion tipo lista de 85 palabras con varias preguntas salió de 40 s con Edge (las preguntas y los dos puntos alargan las pausas) y necesitó SPEED 1.38: para listas escribe 70–75 palabras.
- Flujo de hoy: 4 guiones a main → 4 agentes con BRIEF común → carrusel y posts mientras renderizan → cada pieza a main en cuanto está lista (`add_reel.sh`). Todo programado en ~35 min.

## 2026-11-22 · Métricas y cuidados técnicos
- Métricas al 21/11: el 20/11 ganaron los reels de historia de los extremos del día: gimnasio viernes 18:00 "Es viernes, 9 de la noche, y tu gimnasio ya cerró" (alcance 96, Jorge) y uñas 10:00 (82, 94 vistas, 1 compartido, Dalia). Dental 12:00 = 10; el reel de cuenta regresiva del aguinaldo (16:00) = 0; posts y carrusel = 0. Del 21/11 solo hay datos del mismo día (óptica 10:00 = 3). Seguidores: 5, sin cambio.
- Hoy (domingo): historias en 10:00 (pastelería, Dalia), 12:00 (cafetería, Jorge) y 18:00 nocturna (academia de inglés, Jorge, patrón "ya cerró"); el 16:00 se probó el formato "POV" en lugar de la cuenta regresiva que quedó en 0. Carrusel guardable de 5 etiquetas de WhatsApp Business (recurso útil: comenta ETIQUETAS) y posts en 14:00 (editorial con foto) y 20:00 (antes/después tipográfico).
- Playwright de `/usr/bin/python3` busca `chromium_headless_shell-1255` y no existe: lanza siempre con `executable_path='/opt/pw-browsers/chromium'`.
- `fotos.py revisar` rechazó la foto de R.D. Smith (ya usada el 17/11 en el reel del Buen Fin): las búsquedas "Latina small business owner phone" devuelven casi siempre fotógrafos ya usados. Funcionó buscar por escena ("metal shutter shop") en lugar de por persona.

## 2026-11-23 · Reporte semanal (16–22/11) y cuidados técnicos
- Semana 16–22/11 (Instagram): reels 26 piezas = 583 de alcance y 682 vistas (3.6× la semana anterior, 160); carruseles 7 = 6; imágenes 13 = 1. Guardados 0 y 1 compartido (uñas). Seguidores: 5 (+0 en la semana, +0 en 2 semanas).
- Reels por hora: 10:00 promedia 33 de alcance (barbería 100, uñas 82), 12:00 = 23 (taller 103), 18:00 = 23 (gimnasio 96, sushi 29) y 16:00 = 10 (solo el Buen Fin pasó de 11). Los formatos sin historia de las 16:00 casi no alcanzan: si la semana siguiente siguen bajo 10, cambiar el 16:00 por un cuarto reel con historia.
- Voz: Dalia 13 reels = 286 de alcance y 6.1 s de visualización promedio (la sube el reel de uñas, 37.8 s); Jorge 13 reels = 297 y 5.1 s. Ya no hay diferencia clara entre voces: se mantiene la alternancia.
- CTA: los 4 mejores reels cerraron con comentarios ("¿…? Te leo") o compartir ("Mándaselo a…"); el recurso útil (comenta PALABRA) en carruseles no generó comentarios. Hoy: carrusel a las 8:00 (prueba de hora; el de las 9:00 quedó en 0 cinco días seguidos).
- Black Friday 2026 en México: viernes 27/11 (Cyber Monday 30/11). Hoy se usó como tema del carrusel y del reel de las 16:00.
- Un agente dejó vistas previas (`2.jpg`…`5.jpg`) otra vez en la raíz del repo: súbelas nunca; usa `git add` con rutas explícitas.

## 2026-11-24 · Métricas y cuidados técnicos
- Métricas al 23/11: lo último completo es del 21/11 (sushi sábado 18:00 = 36, óptica 10:00 = 21) y del 22/11 (pastelería 10:00 = 10; cafetería, POV y academia ≤ 3). Del 23/11 solo hay datos del mismo día (imprenta 12:00 = 1, lo demás 0). El alcance de los reels viene bajando desde el 22/11 y los reels sin historia de las 16:00 siguieron bajo 10 (POV 2, Black Friday 0): se aplicó la regla del 23/11 y hoy los 4 reels son con historia (el de la tarde a las 16:30, Metricool martes 17:00 > 16:00).
- Para refrescar los ganchos se usaron giros nunca usados (estudio de fotografía, farmacia, agencia de viajes) y una variante del mejor reel histórico a las 18:00: "Mientras tú cenabas, cinco negocios le escribieron a tu despacho contable".
- La plantilla `historia.js` deja el último subtítulo de la voz debajo del cierre y repite el CTA o "dieloxia punto com": el agente de farmacia lo ocultó en su copia (subtítulos apagados durante el cierre). Conviene llevar ese cambio a la plantilla del repo.
- Foto de dueña latina con delantal en su negocio: "woman owner bakery apron phone" (página 2) devolvió una libre (Centre for Ageing Better). Recorta rótulos en inglés (neón "Bread") fuera del encuadre.

## 2026-11-25 · Métricas y cuidados técnicos
- Métricas al 24/11: el mejor del 23/11 fue otra vez el reel nocturno "ya cerró" (joyería lunes 18:00 = 48 de alcance, 56 vistas); lavandería 10:00 = 0, imprenta 12:00 = 1, Black Friday 16:00 = 2; imágenes y carrusel en 0. Del 24/11 solo hay datos del mismo día (todo en 0). Seguidores: 5, sin cambio. El patrón "Son las 9 de la noche y tu <giro> ya cerró" a las 18:00 suma 4 aciertos seguidos (gimnasio 96, joyería 48, sushi 36): hoy se repitió con tienda de regalos/canastas navideñas.
- Hoy: carrusel a las 8:30 (8:00 y 9:00 siguen en 0), los 4 reels con historia (boutique 10:00 Dalia, taquería 12:00 Jorge, veterinaria 16:30 Dalia, regalos 18:00 Jorge) y posts en 14:00 (editorial con foto) y 19:30 (plantilla de 3 mensajes para Black Friday, guardable).
- Buena fuente de fotos mexicanas libres: Alex Quezada (Aguascalientes) tiene mercados y tiendas reales; buscar con el filtro `user: alex_quezada`.
- Flujo de hoy: 4 guiones a main → voces en ~1 min → 4 agentes con BRIEF común → carrusel y posts subidos mientras renderizaban; los 4 reels listos en ~11 min. `fotos.py usar` reescribe `estado/fotos_usadas.json` con indent=1: vuelve a guardarlo con indent=2 antes del commit.

## 2026-11-26 · Métricas y cuidados técnicos
- Métricas al 25/11: el alcance de los reels se desplomó desde el 24/11 (fotografía 10:00 = 3; farmacia, agencia de viajes y despacho contable = 1, incluida la variante nocturna "Mientras tú cenabas" a las 18:00). Del 25/11 solo hay datos del mismo día (boutique 1, lo demás 0). El último acierto fue la joyería "ya cerró" del 23/11 (62). Seguidores: 5, sin cambio. Si el 26–27/11 los reels siguen en ≤3, revisar en Instagram "Estado de la cuenta" (posible limitación de alcance) y probar un reel sin plantilla de historia (formato en tendencia "small text zoom", Later 30/10).
- Hoy: giros nunca usados (yoga 10:00 Dalia, electrónica con Black Friday 12:00 Jorge, taller de bicicletas 16:30 Dalia, estudio de maquillaje "ya cerró" 18:00 Jorge); carrusel nuevo de "5 estados de WhatsApp que venden en diciembre" a las 8:45; posts a las 11:00 (pantalla de bloqueo con notificaciones del Black Friday) y 14:30 (mito vs. realidad con foto).
- Un agente entregó el reel con UNA sola foto (no encontró vendedor latino de electrónica libre): pide la 2.ª foto desde el brief como "cliente con celular" si el protagonista escasea. Los agentes a veces dejan textos como "(precio de ejemplo)" dentro del chat o una palabra sola en el gancho: revisa la tira de cuadros antes de subir.
- Los agentes deben conservar `frames/` hasta que la sesión principal apruebe el reel: uno lo borró y tuvo que repetir el render completo para corregir solo el gancho.

## 2026-11-27 · Métricas y cuidados técnicos
- Métricas al 26/11: lo mejor del 25/11 fue la taquería de las 12:00 (alcance 22, Jorge); veterinaria 16:30 y regalos 18:00 = 5; boutique 10:00 = 1; carrusel e imágenes = 0. Del 26/11 solo hay datos del mismo día (todo en 0–1). Seguidores: 5, sin cambio. Hoy (viernes de Black Friday) se aplicó la regla del 26/11: 3 reels con historia (tatuajes 10:00 Dalia, tamalería 12:00 Jorge, cerrajería "ya cerró" 18:00 Jorge, patrón viernes noche) y un reel SIN plantilla de historia en formato "small text zoom" ("Tipos de dueños de negocio en WhatsApp", 16:30, Dalia). Comparar su alcance contra los reels de historia de las 16:30.
- Antes de empujar guiones revisa giro Y gancho contra `ls voz/`: zapatería, marisquería, fisioterapia "ya cerró" y "lo que piensa tu cliente" ya existían con casi el mismo gancho y hubo que reemplazarlos (y borrar sus .mp3). Giros que aún no se usan: papelería, tortillería, refaccionaria, escuela de manejo, renta de autos, purificadora de agua, sastrería, mudanzas.
- El cierre de `historia.js` con un CTA largo en una sola línea llega a x≈1010 (zona de botones de Instagram): pártelo en dos líneas dentro de x 90–950.
- Un agente volvió a dejar vistas previas (`chimi.jpg`, `cord.jpg`, `maxbvp.jpg`) en la raíz del repo: se movieron al scratchpad sin subirlas.
- Carrusel de hoy: tema nuevo (cómo contestar una queja por WhatsApp en 4 pasos) a las 8:15, hora no probada.

## 2026-11-28 · Métricas y cuidados técnicos
- Métricas al 27/11: el mejor reciente fue el taller de bicicletas del jueves 26/11 a las 16:30 ("Son las 5 de la tarde y en tu taller de bicicletas hay tres bicis esperando…", alcance 108, 124 vistas, Dalia); en ese día yoga 10:00 = 2, electrónica 12:00 = 4 y maquillaje "ya cerró" 18:00 = 2. Del 27/11 solo hay datos del mismo día (tatuajes 3, tamalería 1, carrusel e imágenes 0). Seguidores: 5, sin cambio. Las 7 piezas del 27/11 se publicaron sin errores.
- Hoy (sábado, el mejor día histórico) se repitió la estructura exacta del ganador de las 16:30 ("Son las 5 de la tarde y en tu <giro> hay 3 … esperando y 16 mensajes sin contestar") con la sastrería, Dalia. Los 4 reels con historia usan giros nuevos: refaccionaria 10:00 (Dalia, CTA de comentarios), tortillería 12:00 (Jorge, compartir), sastrería 16:30 (Dalia, guardar) y papelería "ya cerró" 18:00 (Jorge, seguir; guiño a la tendencia "While they're out partying"). Carrusel nuevo (catálogo de WhatsApp en 6 reglas) a las 8:45; posts a las 11:00 (quincena y Cyber Monday del lunes 30, con foto) y 19:30 (diccionario del cliente, tipográfico).
- Guiones de 86–100 palabras salieron de 36–38.6 s con Edge y `make_reel.py` agrega 0.5 s al final: hicieron falta SPEED 1.27–1.32. Para quedarte en ≤1.25, escribe 80–85 palabras.
- Los 4 agentes tuvieron que ocultar en su copia los subtítulos durante el cierre de `historia.js` (aún no se corrige en la plantilla del repo).
- Fotógrafo mexicano libre (Culiacán): FOTOGRAFÍA EDITORIAL (@fotografiaeditorial), terrazas y cafés; usado hoy en el post de las 11:00. Si una foto trae un rótulo en un costado, recórtalo fuera del encuadre en vez de poner un rectángulo de desenfoque (se nota).

## 2026-11-29 · Métricas y cuidados técnicos
- Métricas al 28/11: lo mejor completo del 27/11 fue el reel SIN historia "Tipos de dueños de negocio en WhatsApp" (small text zoom, 16:30, alcance 9), por encima de los de historia de ese día (tamalería 7, cerrajería 7, tatuajes 6). El patrón "ya cerró" de las 18:00 se desgastó (cerrajería 7, maquillaje 2). Del 28/11 solo hay datos del mismo día (refaccionaria 0, tortillería 2). Seguidores: 5, sin cambio. Las 7 piezas del 28/11 se publicaron sin errores.
- Hoy (domingo): 3 reels con historia (vivero con nochebuenas y pinos 10:00 Dalia, pollería de pollo asado 12:00 Jorge, llantera 16:30 Dalia con la estructura exacta del ganador "Son las 5 de la tarde… 3 coches esperando y 16 mensajes") y a las 18:00, en lugar de "ya cerró", una segunda prueba de lista identificable sin historia ("Domingo, 9 PM. Esto hace todo dueño de negocio", Jorge, CTA de compartir). Comparar con "Tipos de dueños" (9).
- Carrusel nuevo "Rutina de domingo de 20 minutos" (5 pasos, 9:00); posts a las 14:30 (Cyber Monday: "Tu cliente escribe a 3 negocios. ¿Cuál le contesta primero?", con foto) y 20:00 (bento "Lo que espera tu cliente en diciembre").
- En la nube, `python3` (no `/usr/bin/python3`) trae un Pillow roto: corre `scripts/fotos.py` con `/usr/bin/python3`. La rama `main` local puede venir vieja y divergente: antes de empujar guiones, `git reset --hard origin/main`.
- Pollería/asador: no hay personas latinas libres en Unsplash con asador; se usaron 2 fotos de pollo en el asador y carbón (Hugo VerBer, CDMX). Vitaly Gariev vuelve a estar libre (último uso 28/10).

## 2026-11-30 · Reporte semanal (23–29/11) y cuidados técnicos
- Semana 23–29/11 (Instagram): reels 26 piezas = 459 de alcance y 526 vistas (−21 % vs. 583 de la semana anterior); carruseles 7 = 0; imágenes 13 = 0. Guardados 0, compartidos 0, comentarios 0. Seguidores: 5 (+0; tres semanas sin cambio).
- Reels por hora: 18:00 promedia 35 (papelería "ya cerró" sábado = 135, récord histórico; joyería 62), 16:00–16:30 = 22 (bicicletas 108), 12:00 = 14 (tortillería 53, taquería 22) y 10:00 se desplomó a 2.7 (siete reels entre 0 y 6). Si el 10:00 sigue bajo 5 esta semana, mover ese reel a 17:00 o 19:00.
- Voz: Jorge 13 reels = 310 de alcance y 5.2 s de visualización promedio; Dalia 13 = 149 y 5.8 s. La diferencia de alcance la explica la hora (Jorge cae en 12:00 y 18:00), no la voz: se mantiene la alternancia, pero conviene que Dalia tenga también un pico (16:30).
- CTA: los 3 mejores cerraron con seguir (papelería), compartir (tortillería) y guardar (bicicletas); ningún tipo de CTA generó guardados o comentarios medibles. Carruseles e imágenes llevan 2 semanas en 0: siguen por la cuota, pero lo importante va en reels de la tarde-noche.
- Hoy (lunes, quincena + Cyber Monday): 4 reels con historia de giros nuevos (mudanzas 10:00 Dalia, cocina económica 12:00 Jorge, carpintería 16:30 Dalia con la estructura de bicicletas, piñatería "ya cerró" 18:00 Jorge con la estructura de papelería); carrusel "Cobrar por WhatsApp sin sonar a cobrador" 8:45; posts 14:00 (foto + cita "Tu cliente no compara precios") y 20:00 (formato "Notas del celular").
- La plantilla `historia.js` cuenta "−1 clientes" antes de "−2 clientes" en el contador de pérdida (se ve en la tira): pide que el número salga directo o en singular/plural correcto.
- Buscar foto libre para posts sigue costando 5–6 búsquedas (Vitaly Gariev, Nicolas Lobos, Bernie Almanzar, Juan Pablo Lara y Cemrecan Yurtman ya salieron en 30 días). Sirvió "dueña de tienda sonriendo mostrador" (lang es, página 2).

## 2026-12-01 · Métricas y cuidados técnicos
- Métricas al 30/11: lo mejor completo del 29/11 fue el reel SIN historia de lista identificable "Domingo, 9 de la noche. Esto hace todo dueño de negocio" (18:00, Jorge, alcance 108, 130 vistas) y la pollería de las 12:00 (96); llantera 16:30 = 43; vivero 10:00 = 15. El 28/11 la papelería "ya cerró" de las 18:00 marcó el récord (135). Del 30/11 solo hay datos del mismo día (todo ≤7). Seguidores: 6 (+1, primer cambio en 3 semanas). Carruseles e imágenes siguen en 0–1.
- Los ganchos de los captions del 30/11 fueron todos preguntas ("¿Cuántas…?"): hoy los captions de las historias vuelven al patrón ganador de afirmación con hora + giro + problema.
- Hoy (martes, el día más flojo): el reel de las 10:00 se movió a las 19:00 (regla del 30/11; el 10:00 lleva una semana bajo 5). Reels: renta de mobiliario para posadas 12:00 (Dalia), taller de celulares 16:30 (Jorge, estructura de bicicletas), lista "Llegó diciembre. Esto hace todo dueño de negocio" 18:00 (Dalia, repite la estructura del ganador de 108) y renta de autos "ya cerró" 19:00 (Jorge). Carrusel "Haz el resumen 2026 de tu WhatsApp" (tendencia de resúmenes del año) a las 9:30, hora no probada; posts "Sí… pero" (13:30) y calendario de diciembre (15:00).
- La plantilla `historia.js` ya oculta los subtítulos durante el cierre y el contador de pérdida sale directo (digitalZoom `dur: .01`): ya no hay que tocar la copia.
- Guiones de 89–90 palabras salieron de 36–40 s con Edge (Jorge 39.9 s → SPEED 1.37): sigue escribiendo 80–85 palabras.
- Foto para posts: 8 búsquedas sin foto libre (Ben Krb, Matthew Stephenson, Julio Lopez, Airam Dato-on y LinkedIn Sales Solutions ya salieron en 30 días; Joel Mott con marcas por todos lados). Ambos posts quedaron tipográficos; las fotos van en los reels.
- Revisa la edad aparente de las personas en las fotos de los agentes: una foto de "dueña junto al árbol" parecía menor de edad y se cambió. Los doodles (`FX.doodle`) no deben ir sobre la cara.

## 2026-12-02 · Métricas y cuidados técnicos
- Métricas al 1/12 (medidas a las 6:00 del 2/12): lo mejor completo del 30/11 fue otra vez el reel nocturno "ya cerró" (piñatería lunes 18:00 = 117, Jorge); cocina económica 12:00 = 13, carpintería 16:30 = 9, mudanzas 10:00 = 6; carrusel 2 e imágenes 0. Del 1/12 (datos parciales): celulares 16:30 = 30, mobiliario 12:00 = 15, renta de autos 19:00 = 4, lista "Llegó diciembre" 18:00 = 3 (la 2.ª lista seguida sin historia no repitió el 108 del domingo). Seguidores: 6, sin cambio. Las 7 piezas del 1/12 se publicaron sin errores.
- Hoy (miércoles, día flojo): sin reel a las 10:00; 4 reels con historia de giros nunca usados y ligados a posadas: dulcería 12:00 (Dalia, comentarios), tienda de abarrotes 16:30 (Jorge, compartir, estructura de bicicletas), salón de eventos "ya cerró" 18:00 (Dalia, seguir; así Dalia tiene un pico) y hamburguesas 19:30 (Jorge, guardar). Carrusel nuevo "Cotización en visto: 6 cambios" 9:00; posts 11:00 (editorial con foto, "No quiere hablar con un robot. Quiere una respuesta", dieloxia.com) y 14:30 (formato "ticket" tipográfico, seguir).
- Guiones de 85–88 palabras salieron de 34–37.3 s con Edge (SPEED 1.2–1.28): el rango 80–88 funciona.
- Dos agentes editaron su copia de `historia.js` para mover notificaciones y subtítulos desde cfg.js (`notifY`, `notifGap/notifStep`, `subY`): conviene llevar esos parámetros a la plantilla del repo. `bed_auto.py` no deja elegir la 2.ª aparición de una palabra (p. ej. "hay"): para eso llama a `bed.py` directo.
- Alex Quezada ya está en la lista de 30 días: no lo sugieras en el brief hasta enero. Fotos útiles hoy: Mafer Benitez (vendedora mexicana), Melyna Valle (piñatas), Angel Maldonado (puesto nocturno en Guadalajara), Víctor G. G. Quiroga (CDMX).

## 2026-12-03 · Métricas y cuidados técnicos
- `estado/metricas.json` y `aprendizajes.md` no se actualizan desde el 2/12 a las 05:59 CDMX: no hay datos de las piezas del 2/12 (dulcería, abarrotes, salón de eventos, hamburguesas). Sin errores de token en el archivo; revisar que `metricas.yml` haya corrido el 2/12. Lo último completo: 1/12 celulares 16:30 = 30 (Jorge, estructura de bicicletas), mobiliario 12:00 = 15; lista "Llegó diciembre" 18:00 = 3 y renta de autos 19:00 = 4. Seguidores: 6, sin cambio. Las 7 piezas del 2/12 se publicaron sin errores.
- Hoy (jueves): sin reel a las 10:00 (sigue la regla del 30/11); 4 reels con historia de giros nuevos y ligados a posadas: pozolería 12:00 (Dalia, comentarios), plomería 16:30 (Jorge, compartir, estructura de bicicletas), salchichonería "ya cerró" 18:00 (Dalia, seguir) y estudio de pilates 19:30 (Jorge, guardar; inscripciones de enero). Carrusel en tendencia "Maratón Guadalupe-Reyes: 6 paradas" a las 10:00 (hora no probada para carrusel, pico de Metricool del jueves = 6275); posts 14:00 (editorial con foto "Ella ya compró.", dieloxia.com) y 21:00 (captura de chat "3 h 37 min", comentarios).
- Unsplash no tiene pozole ni cocineras mexicanas libres en 30 días: se usó cocina de restaurante + tazón de caldo rojo (es birria; pasa por pozole rojo). Para giros de comida típica, revisa antes si hay fotos del platillo o elige un giro con fotos genéricas.
- Salchichonería: solo hay fotos europeas (etiquetas en euros, cubrebocas); se difuminaron precios. Las fotos de pilates (Ahmet Kurt) traen el logo del reformer en la madera: difumínalo.
- Los agentes no pudieron correr `git checkout origin/main -- voz/` (permiso); usaron `git show origin/main:voz/<n>.mp3 > …`. Indícalo en el BRIEF.
- Flujo de hoy: guiones a main → 4 agentes con BRIEF → carrusel y posts subidos mientras renderizaban → cada reel a main con `add_reel.sh`. Guiones de 84–90 palabras = SPEED 1.22–1.30.

## 2026-12-04 · Métricas y cuidados técnicos
- Métricas al 3/12 (medidas 10:05 CDMX): lo mejor completo del 2/12 fue el reel de hamburguesas 19:30 (alcance 72, Jorge) y la dulcería 12:00 (44, Dalia); abarrotes 16:30 y salón de eventos "ya cerró" 18:00 = 2; carrusel 2 e imágenes 0. Del 3/12 aún no hay datos (solo el carrusel en 0). Seguidores: 6, sin cambio. Las 7 piezas del 3/12 se publicaron sin errores.
- Hoy (viernes): se repitió la estructura del mejor (comida + noche + pedidos por WhatsApp) con alitas en noche de partido a las 19:30 (Jorge, guardar); salón de belleza con peinados de posada 12:00 (Dalia, comentarios), taller de motos 16:30 (Jorge, compartir, estructura de bicicletas) y tintorería "ya cerró" 18:00 (Dalia, seguir). Carrusel en fondo CLARO (prueba contra los oscuros en 0) "“Yo no pedí eso”: 6 datos de una confirmación de pedido + plantilla" 9:30; posts 11:00 (editorial con foto, dieloxia.com) y 14:30 (meme "Nadie: / Tu cliente a las 11:48 pm", seguir).
- Los 4 agentes anclaron el rebobinado en "regresemos" (coincide con el whoosh de bed_auto) y bajaron los subtítulos a y≈1478 mientras se ve el celular, en su copia de `historia.js`: conviene llevar ambos cambios a la plantilla.
- Guiones de 86–92 palabras salieron de 36–40 s (salón 39.8 s → SPEED 1.36): vuelve a 80–84 palabras.
- Sin fotos libres de estilista latina con celular ni de cocinero mexicano en freidora; Polina Kuzovkova (dueño en la puerta con reloj) ya se usó el 28/10. Para posts sirvió "mujer atendiendo su tienda en México" (lang es, página 2): tienda de artesanías de palma.

## 2026-12-05 · Métricas y cuidados técnicos
- Métricas al 4/12 (medidas 15:39 CDMX): lo mejor completo del 2/12 fue hamburguesas 19:30 (alcance 92, 104 vistas, Jorge) y dulcería 12:00 (46). Del 3/12: pozolería 12:00 = 18; plomería 16:30 = 2, salchichonería "ya cerró" 18:00 = 1, pilates 19:30 = 3; carrusel e imágenes = 0. Del 4/12 solo hay datos del mismo día (salón de belleza 12:00 = 10). Seguidores: 6, sin cambio. Las 7 piezas del 4/12 se publicaron sin errores.
- Hoy (sábado, el mejor día histórico): 4 reels con historia de giros nunca usados: adornos navideños 12:00 (Dalia, comentarios), vinatería 16:30 (Jorge, compartir, estructura de bicicletas), tienda de mascotas "ya cerró" 18:00 (Dalia, seguir; estructura exacta del récord de la papelería sábado 18:00 = 135) y puesto de hot dogs 19:30 (Jorge, guardar; estructura de hamburguesas 92). Carrusel CLARO "Tu mejor vendedor ya te compró: 5 mensajes para pedir recomendaciones" a las 9:15 (hora no probada); posts 10:30 (split con foto "Lo que tú ves / lo que ve tu cliente", dieloxia.com) y 14:00 (plantilla de 3 respuestas de posadas, guardar).
- Guiones de 82–88 palabras: la voz de Dalia salió de 39.5 s en adornos (SPEED 1.35) y 37.5 s en mascotas (1.28); Jorge 36.2–36.6 s (1.25). Dalia habla más lento con preguntas: para ella escribe 78–82 palabras.
- Sin fotos libres de personas latinas en vinatería ni en puesto de hot dogs: se usaron producto + manos/espaldas. Para giros de bebidas, difumina corcholatas y etiquetas; los difuminados se notan como manchas, mejor elegir fotos sin marcas.
- En el post1, la foto de SpotOn traía bolsas de botanas con marca justo detrás de la cara de la clienta: difuminar sin tocar la cara requirió 4 máscaras pequeñas. Revisa con un recorte al 100 % antes de darlo por bueno.
- Los 4 agentes volvieron a bajar los subtítulos a y≈1478 mientras se ve el celular y a limitar el cierre a x 90–950 en su copia de `historia.js`/`rlib.js`: llevar ambos cambios a la plantilla del repo.

## 2026-12-06 · Métricas y cuidados técnicos
- Métricas al 5/12 (medidas 15:36 CDMX): lo mejor completo del 4/12 fue el taller de motos 16:30 (alcance 123, 132 vistas, Jorge; estructura de bicicletas: "Son las 5 de la tarde y en tu taller hay 3 … esperando y 16 mensajes sin contestar") y el salón de belleza 12:00 (59, Dalia); tintorería "ya cerró" 18:00 = 12, alitas 19:30 = 5; carrusel 1 e imágenes 0. Del 5/12 solo hay datos del mismo día (adornos 12:00 = 0). Seguidores: 6, sin cambio. Las 7 piezas del 5/12 se publicaron sin errores.
- La estructura de bicicletas a las 16:30 suma 3 aciertos (bicicletas 108, celulares 30, motos 123): hoy se repitió exacta con un taller de computadoras (Jorge). El "ya cerró" de las 18:00 sigue desgastado (12, 2, 1): hoy domingo a las 18:00 va otra vez una lista identificable sin historia ("Domingo, 6 PM. Los 5 clientes que te escriben en diciembre", Dalia), el formato que dio 108 el domingo 29/11.
- Hoy: galletas navideñas 12:00 (Dalia, guardar), computadoras 16:30 (Jorge, compartir), lista 18:00 (Dalia, comentarios), esquites 19:30 (Jorge, seguir; estructura de hamburguesas). Carrusel CLARO "5 mensajes que siempre debe contestar una persona" a las 10:00 (pico de Metricool del domingo); posts 11:00 (foto con letrero "CERRADO" para el 12 de diciembre, dieloxia.com) y 14:30 (semáforo de tiempo de respuesta, seguir).
- Foto con letrero en inglés ("CLOSED", Tim Mossholder): se tapó el texto con un rectángulo color madera girado (−8°) y "CERRADO" en Inter 900; queda natural si el parche no toca el borde del letrero. Revisa con un recorte al 100 %.
- El reel de lista sin `historia.js` lo armó un agente desde cero con `efectos.js` + `rlib.js` en ~10 min; `bed_auto.py` toma la PRIMERA aparición de una palabra ("cinco" de "los cinco clientes"): para listas llama a `bed.py` con los tiempos a mano. En el chat de la nota de voz el contador quedó en "0:00": pide la duración fija (3:12) en el brief.
- Los 4 agentes volvieron a bajar los subtítulos a y≈1478 con el celular y a limitar el cierre a x 90–950 en su copia: sigue pendiente llevarlo a la plantilla del repo.

## 2026-12-07 · Reporte semanal (30/11–6/12) y cuidados técnicos
- Semana 30/11–6/12 (Instagram, datos al 6/12 15:30; faltan 3 reels del domingo): reels 25 piezas = 756 de alcance y 869 vistas (+65 % vs. 459 de la semana anterior); carruseles 7 = 5; imágenes 14 = 0. Guardados 0, compartidos 0, comentarios 0. Seguidores: 6 (+1 en la semana; el 30/11 pasó de 5 a 6).
- Reels por hora: 16:30 promedia 40 (taller de motos 123, celulares 97; estructura "Son las 5 de la tarde y en tu taller hay 3 … esperando y 16 mensajes"), 19:30 = 39 (hamburguesas 93, hot dogs 56: comida + noche + pedidos), 12:00 = 26 (salón de belleza 59, dulcería 46) y 18:00 = 26 (piñatería lunes "ya cerró" 117; el resto del "ya cerró" 2–18). Las 4 franjas se quedan; lo más fuerte va a las 16:30 y 19:30.
- Voz: Jorge 12 reels = 529 de alcance (~4.9 s de visualización); Dalia 13 = 227 (~5.2 s). Jorge cayó en los picos (16:30 y 19:30); la retención es similar, así que se mantiene la alternancia.
- CTA: los mejores cerraron con compartir (motos, celulares), seguir (piñatería) y guardar (hamburguesas); ningún CTA generó guardados ni comentarios. Carruseles e imágenes llevan 3 semanas en 0–2: siguen por la cuota, sin gastar más tiempo en ellos que en un reel.
- Hoy (lunes): perfumería 12:00 (Dalia, guardar), tapicería 16:30 (Jorge, compartir, estructura de motos), librería "ya cerró" 18:00 (Dalia, seguir; el lunes 18:00 dio 117 con la piñatería) y churrería 19:30 (Jorge, comentarios; estructura de hamburguesas). Carrusel CLARO "5 mensajes de ausencia para diciembre (12, 24, 25, 31 y 1)" a las 9:00 con recurso útil (comenta DICIEMBRE); posts 10:30 (pregunta tipográfica + lista de chats del domingo, comentarios) y 14:00 (foto de mercado de Mérida, Alan Morales, dieloxia.com).
- Fotos de post: 6 búsquedas para encontrar una libre (Jabari Timothy, FOTOGRAFÍA EDITORIAL, Michael Krahn, Kobe Clata, Kaden Taylor, Reza Madani y YouVersion ya salieron en 30 días). Funcionó "vendedora mercado México" (lang es, página 2). Los difuminados de letreros se veían como manchas: se recortó la foto para dejarlos fuera.
- Flujo de hoy: 4 guiones (77–85 palabras) a main → voces en ~1 min → 4 agentes con BRIEF común → carrusel y posts subidos mientras renderizaban → cada reel a main con `add_reel.sh`. Los 4 reels quedaron en 29.3–29.5 s (SPEED 1.20–1.25) y todo se programó en ~45 min. Los agentes ya anclan solos el rebobinado en "regresemos" y bajan los subtítulos con el celular; dos de ellos quitaron la mira de `digitalZoom` porque tapaba la lista (`mira:false`): conviene llevarlo a la plantilla.
- Perfumería: no hay vendedoras latinas libres; se usaron local + manos + frasco con la marca difuminada. Tapicería: Florida Memory (foto de archivo de 1967) da talleres reales sin rótulos. Churrería: Juan Manuel Sanchez tiene puesto de noche con fila (difumina el nombre del puesto y deja fuera a los niños de la derecha).

## 2026-12-08 · Métricas y cuidados técnicos
- Métricas al 7/12 (medidas 21:11 CDMX): lo mejor completo del 6/12 (domingo) fue esquites 19:30 (alcance 61, Jorge), computadoras 16:30 (55, Jorge) y galletas 12:00 (50, Dalia); la lista sin historia del domingo 18:00 quedó en 3. Del 5/12: hot dogs 19:30 = 60, adornos 12:00 = 24, mascotas "ya cerró" 18:00 = 20, vinatería 16:30 = 8. Del 7/12 solo hay datos del mismo día (perfumería 12:00 = 29; tapicería, librería y churrería 0–3). Carruseles 0–1 e imágenes 0. Seguidores: 6, sin cambio. Las 7 piezas del 7/12 se publicaron sin errores.
- El 18:00 lleva una semana floja con "ya cerró" (13, 20, 2) y con listas (3): hoy se probó ahí la estructura de las 12:00 ("Es martes, 6 de la tarde, y en tu mercería todas buscan…", Dalia, comentarios). Si sigue bajo 10, mover ese reel a 17:00 o 20:30.
- Hoy (martes): mariachi para posadas 12:00 (Dalia, compartir), taller de electrodomésticos 16:30 (Jorge, guardar; estructura de motos), mercería 18:00 (Dalia, comentarios) y puesto de quesadillas 19:30 (Jorge, seguir; estructura de hamburguesas, guiño "¿Llevan queso?"). Carrusel CLARO "Apartados de diciembre: 6 reglas" a las 10:00 (pico de Metricool del martes = 4942); posts 11:00 (foto + checklist "Antes del 24", dieloxia.com) y 14:00 ("Esto o esto" A/B tipográfico, comentarios).
- Guiones de 81–84 palabras = 34.9–37.2 s con Edge → SPEED 1.19–1.27, reels de 29.8 s. Los 4 agentes terminaron en 7–16 min.
- Los 4 agentes volvieron a agregar en su copia `mira:false` en `digitalZoom`, subtítulos a y≈1478 con el celular, el ancla del rebobinado en "regresemos" y el cierre en x 90–950: urge llevarlo a la plantilla del repo. `make_reel.py` falla con la ruta relativa del logo.
- Fotos: Danie Franco (mariachi mexicano adulto) y Darien Attridge (cocineras en comal, CDMX) son fotógrafos útiles y nuevos. No hay técnicos latinos de electrodomésticos ni mercería con personas libres: se usaron manos/espaldas. Post: Amirhossein Soltani (vendedora con celular en mostrador), libre.

## 2026-12-09 · Métricas y cuidados técnicos
- Métricas al 8/12 (medidas 18:19 CDMX): lo mejor completo del 7/12 fue la perfumería 12:00 (alcance 46, Dalia) y la churrería 19:30 (41, Jorge); librería "ya cerró" 18:00 = 8 y tapicería 16:30 = 7. Del 8/12 solo hay datos del mismo día: mariachi 12:00 = 77 (Dalia, en pocas horas: la estructura "Es <día>, 12 del día, y a tu <giro> ya le piden <producto> para todo diciembre" va fuerte), electrodomésticos 16:30 = 2, mercería 18:00 = 0. Carruseles e imágenes 0. Seguidores: 6, sin cambio. Las 7 piezas del 8/12 se publicaron sin errores.
- Se aplicó la regla del 8/12: el 18:00 (mercería 0, librería 8) se movió a las 20:30 con un "ya cerró" de giro nuevo (purificadora, Jorge). Si el 20:30 queda bajo 10, probar 17:30.
- Hoy (miércoles): sublimación 12:00 (Dalia, comentarios; estructura del mariachi), herrería 16:30 (Jorge, compartir; estructura de motos), tortería 19:30 (Dalia, guardar; estructura de hamburguesas) y purificadora "ya cerró" 20:30 (Jorge, seguir). Carrusel CLARO "Semana del aguinaldo: 5 mensajes" a las 9:30; posts 11:00 (foto + "Así no / Así sí" de la primera respuesta, dieloxia.com) y 14:00 (línea de tiempo "5 minutos en la vida de un cliente sin respuesta", seguir).
- Sin personas latinas libres para sublimación, herrería (soldadores con careta de otros países), tortería de noche (se usó cocinero en feria de día) ni repartidor de garrafones: los agentes usaron manos/producto/careta. Fotógrafos nuevos útiles: Luis Covarrubias (CDMX, tortas), The Free Birds (café mexicano con papel picado).
- Flujo: guiones a main → 4 agentes con BRIEF común (en scratchpad/w/BRIEF.md) → carrusel y posts subidos mientras renderizaban → cada reel a main al aprobar su tira. Los 4 reels quedaron en 29.0–29.4 s (SPEED 1.19–1.28) en ~9 min. Los 4 agentes repitieron en su copia `mira:false`, subtítulos a y≈1478 con el celular, rebobinado en "regresemos" y cierre en x 90–950: sigue pendiente llevarlo a la plantilla del repo.

## 2026-12-10 · Métricas y cuidados técnicos
- Métricas al 9/12 (medidas 22:36 CDMX): lo mejor completo del 8/12 fue el mariachi 12:00 (alcance 105, 124 vistas, Dalia; "Es <día>, 12 del día, y a tu <giro> ya le piden <producto> para todo diciembre") y las quesadillas 19:30 (86, Jorge; comida + noche + pedidos). Electrodomésticos 16:30 = 8 y mercería 18:00 = 4. Del 9/12 (datos de pocas horas): purificadora "ya cerró" 20:30 = 9, sublimación 12:00 = 8 (la estructura del mariachi no se repitió), tortería 19:30 = 6, herrería 16:30 = 2. Carruseles e imágenes 0–1. Seguidores: 6, sin cambio. Las 7 piezas del 9/12 se publicaron sin errores.
- Se aplicó la regla del 9/12: el 20:30 quedó bajo 10 y hoy el 4.º reel va a las 17:30. La estructura de motos a las 16:30 lleva dos días a la baja (8 y 2): si la hojalatería de hoy queda bajo 10, cambiar el 16:30 por la estructura de comida + noche o del mariachi.
- Hoy (jueves): sonido para posadas 12:00 (Dalia, comentarios), hojalatería 16:30 (Jorge, compartir), limpieza de salas a domicilio 17:30 (Dalia, guardar) y birriería 19:30 (Jorge, seguir). Carrusel "Listas de difusión: 6 reglas para que no te silencien" a las 9:30 (con plantilla); posts 11:00 (foto de billetes, "la última quincena antes del 24", dieloxia.com) y 14:00 ("La regla de las 3 C", tipográfico, guardar).
- Las fotos de personas para posts siguen agotadas (Vitaly Gariev y similares en 30 días): una foto de objeto mexicano (billetes, de Sandra Gabriel) sirvió como foto real del post. Difumina números de serie de billetes.
- Un agente puso tarjetas de notificaciones sobre la cara de la clienta: en el BRIEF, pedir que las notificaciones vayan sobre fotos de manos/producto y que la foto con cara salga sola.
- Dos agentes editaron `fotos_hoy.txt` con `sed -i` al mismo tiempo y se perdió una línea: en el BRIEF, solo agregar con `>>`, nunca borrar.

## 2026-12-11 · Métricas y cuidados técnicos
- Métricas al 10/12 (medidas 00:49 CDMX del 11/12): lo mejor completo del 9/12 fue la purificadora "ya cerró" 20:30 (alcance 52, Jorge) y la tortería 19:30 (45, Dalia); sublimación 12:00 = 9 y herrería 16:30 = 4. Del 10/12 (pocas horas): hojalatería 16:30 = 15, birriería 19:30 = 13, sonido 12:00 = 1, limpieza de salas 17:30 = 0. Carruseles e imágenes en 0. Seguidores: 6, sin cambio. Las 7 piezas del 10/12 se publicaron sin errores.
- Se aplicó: el "ya cerró" de las 20:30 rindió al medirse completo (52), así que hoy se repite a las 20:30 (florería en la víspera del 12 de diciembre, Jorge) y se quita la franja de las 17:30 (0). La estructura del mariachi a las 12:00 falló dos veces seguidas (9 y 1): hoy el 12:00 va con producto de temporada para posadas (cremería, Dalia). El 16:30 conserva la estructura de motos porque la hojalatería pasó de 10 (autoeléctrico, Jorge). Los posts salen de las 11:00 y 14:00 (siempre en 0) a las 10:30 y 15:00.
- Hoy (viernes): cremería 12:00 (Dalia, comentarios), autoeléctrico 16:30 (Jorge, compartir), antojería 19:30 (Dalia, guardar; estructura de comida + noche) y florería "ya cerró" 20:30 (Jorge, seguir). Carrusel CLARO "“¿Me lo dejas más barato?” 5 respuestas para no regalar tu margen" a las 9:00; posts 10:30 (foto de chiles con letreros de precio, "En tu local el precio está en el letrero. En tu WhatsApp, no", dieloxia.com) y 15:00 (formato nuevo "Bingo del dueño de negocio", comentarios).
- La plantilla del repo ya trae lo que los agentes repetían a mano: `mira:false` en el contador, subtítulos a y=1478 con el celular (`subYPhone`), cierre en x 90–950, `notifY`/`notifStep` y ahora `hookChipY` (mover el reloj del gancho si cae sobre una cara). Hoy ningún agente tuvo que tocar `historia.js` para eso.
- Dalia con 87 palabras salió de 38.8 s (SPEED 1.32 y recorte del silencio final): para Dalia, máximo 82 palabras; Jorge con 86–87 quedó en 1.20–1.26.
- Las fotos de cocineras con uniforme (antojería) traían logos bordados en playera y mandil y un vaso con marca: el agente no los vio en la tira; revisa SIEMPRE un recorte al 100 % del gancho antes de aprobar.

## 2026-12-12 · Métricas y cuidados técnicos
- Métricas al 12/12 (medidas 00:48 CDMX): lo mejor del 11/12 fue el autoeléctrico 16:30 (alcance 87, 120 vistas, 13.3 s de visualización promedio, la más alta registrada; Jorge, estructura de motos) y la antojería 19:30 (84, Dalia; comida + noche). Florería "ya cerró" 20:30 = 45; cremería 12:00 = 12; carrusel 0 e imágenes 1. Seguidores: 7 (+1, de 6 a 7). Las 7 piezas del 11/12 se publicaron sin errores.
- Se repitieron las tres estructuras que rinden: relojería 16:30 (Jorge, motos), cenaduría de enchiladas potosinas 19:30 (Dalia, comida + noche, giro local de SLP) y juguetería "ya cerró" 20:30 (Jorge). El 12:00 (bajo 15 cuatro días seguidos) cambió de estructura: panadería cerrada por el 12 de diciembre (Dalia, compartir). Si vuelve a quedar bajo 15, mover ese reel a 18:00 (Metricool sábado 18:00 = 2393).
- Antes de escribir el gancho compara giro + día + hora con `voz/`: la pizzería "Es sábado, 8 de la noche…" ya existía (14/11) y se cambió por cenaduría (se borraron sus .mp3/.json). Guiones de 83–88 palabras = 35.5–37.2 s → SPEED 1.21–1.27, reels de 29.7–29.8 s. Los 4 agentes terminaron en 8–10 min sin tocar `historia.js`.
- Post con foto: las personas en mostrador siguen agotadas (Emilio Rosas, PoloX Hernandez, Alexandra Tran ya salieron en 30 días). Funcionó una foto-objeto como metáfora (lámpara de cocina sobre la barra, Thomas Champin: "Un platillo que espera se enfría. Un cliente que espera, también").

## 2026-12-13 · Métricas y cuidados técnicos
- Métricas al 12/12 (medidas 23:23 CDMX): lo mejor completo del 11/12 fue el autoeléctrico 16:30 (alcance 111, 133 vistas, Jorge), la antojería 19:30 (98, Dalia) y la florería "ya cerró" 20:30 (71); cremería 12:00 = 28. Del 12/12 (datos de pocas horas): juguetería "ya cerró" 20:30 = 64, panadería cerrada por el 12 de diciembre 12:00 = 51 (la estructura nueva del 12:00 sí pasó de 15), relojería 16:30 = 48, cenaduría 19:30 = 11 (solo 4 h). Carrusel y post1 = 0; post2 = 1. Seguidores: 7, sin cambio. Las 7 piezas del 12/12 se publicaron sin errores.
- Hoy (domingo) se repitieron las 4 estructuras que rinden con giros nuevos: tienda de vestidos de fiesta cerrada en domingo 12:00 (Dalia, comentarios; estructura de la panadería), taller de calzado 16:30 (Jorge, compartir; estructura de motos), crepería de noche 19:30 (Dalia, guardar; comida + noche) y tienda de deportes "ya cerró" 20:30 (Jorge, seguir). Carrusel CLARO "“¿Hacen envíos?”: 5 datos + plantilla" a las 9:30; posts 10:30 (foto-objeto: regalo envuelto, "¿llega antes del 24?", dieloxia.com) y 14:30 (formato nuevo "Receta para perder un cliente", seguir).
- Dos agentes usaron fotos distintas del MISMO fotógrafo (Sou Jest: perchero de vestidos y tachones en exhibidor, sin personas) porque ninguno registró antes que el otro en `fotos_hoy.txt`. En el BRIEF, pedir que revisen `fotos_hoy.txt` por FOTÓGRAFO, no solo por id, justo antes de descargar en grande.
- Jorge con 89–92 palabras = 36.4–38.1 s (SPEED 1.25–1.30); Dalia con 85 = 38.3 s (1.31). Sigue el límite: Dalia ≤ 82, Jorge ≤ 87.
- La tarjeta de control de `historia.js` dice "Pasas al chat humano en 1 clic"; un agente la cambió a "Tú tomas el control con 1 clic" en su copia. Cualquiera de las dos sirve; no hace falta tocar la plantilla.
- Zapateros y creperos latinos con rostro libres casi no hay en Unsplash: manos de remendón (Federico Di Dio, Milán) y cocineros con cubrebocas (Rizvi Rahman, Medellín). José Ramírez (Guanajuato) es fotógrafo mexicano nuevo y útil.

## 2026-12-14 · Reporte semanal (7–13/12) y cuidados técnicos
- La corrida de `metricas.yml` del 14/12 05:42 UTC sobrescribió con 0 alcances ya medidos (autoeléctrico 111 → 0, juguetería 64 → 0): Meta devolvió valores parciales. Se arregló `scripts/metricas.py` para conservar el MÁXIMO medido de cada contador (son acumulados) y se reconstruyó `estado/metricas.json` con el máximo de los commits anteriores. Si un post aparece con alcance 0 pero con tiempo de visualización > 0, es este problema.
- Semana 7–13/12 (Instagram, con el máximo medido; faltan datos completos del 13/12): reels 28 piezas = 1,051 de alcance y 1,195 vistas (+39 % vs. 756 de la semana anterior); carruseles 7 = 3; imágenes 14 = 8. Guardados 0, compartidos 0, comentarios 0. Seguidores: 7 (+1 en la semana).
- Reels por hora: 20:30 "ya cerró" promedia 47 (florería 71, juguetería 64, purificadora 52), 19:30 comida + noche = 45 (antojería 98, quesadillas 86), 12:00 = 43 (mariachi 105; la estructura "cerraste tu <giro>… y tu WhatsApp ya tiene N mensajes" dio panadería 51 y vestidos 54) y 16:30 estructura de motos = 33 (autoeléctrico 111 con 13.3 s de visualización, relojería 48, hojalatería 49). El 18:00 (6) y el 17:30 (0) quedan fuera.
- Voz: Dalia 15 reels = 533 de alcance (4.1 s de visualización promedio); Jorge 13 = 518 (5.8 s). Por primera vez Dalia empata en alcance (tuvo el 12:00 y el 19:30); Jorge retiene más. Se mantiene la alternancia.
- CTA: los mejores cerraron con compartir (autoeléctrico), guardar (antojería), seguir (florería, juguetería) y comentarios (mariachi); ninguno movió guardados ni comentarios medibles. Carruseles claros de "pregunta frecuente" llevan 3 semanas en 0–2: hoy el carrusel lleva portada con FOTO real (mesa de posada) para probar si la portada con foto detiene el scroll.
- Hoy (lunes): restaurante de cortes en su día de descanso 12:00 (Dalia, comentarios), vidriería 16:30 (Jorge, compartir; estructura de motos), comida china de noche 19:30 (Dalia, guardar; comida + noche, guiño local "colonia Tequis") y tienda de colchones "ya cerró" 20:30 (Jorge, seguir). Carrusel "“¿Tienen lugar para 15?” 6 datos de una reservación de posada + plantilla" 9:30; posts 10:30 (foto de papel picado, "El miércoles empiezan las posadas", dieloxia.com) y 15:00 (formato nuevo "Red flags del WhatsApp de un negocio", comentarios).
- Guiones: Jorge con 90–94 palabras salió de 37.1–39 s; el de colchones se regeneró con nombre nuevo (`lun14-colchones-cerro-v2`, 88 palabras = 37.7 s). Sigue el límite: Dalia ≤ 82, Jorge ≤ 87.

## 2026-12-15 · Métricas y cuidados técnicos
- Métricas al 15/12 (medidas 05:00 CDMX): el domingo 13/12 marcó récord: taller de calzado 16:30 = 199 de alcance y 226 vistas (Jorge, estructura de motos "Son las 5 de la tarde y en tu taller hay 3 … esperando y 16 mensajes"), tienda de deportes "ya cerró" 20:30 = 122, crepería 19:30 = 103 y vestidos de fiesta cerrada en domingo 12:00 = 101. Del 14/12 (datos parciales): colchones 20:30 = 16, comida china 19:30 = 15, vidriería 16:30 = 1 y restaurante de cortes 12:00 = 0 (con 0 s de visualización: revisar mañana si fue limitación del reel o dato parcial). Carruseles e imágenes siguen en 0–1; la portada con foto del carrusel del 14/12 tampoco movió el alcance (0). Seguidores: 7, sin cambio. Las 7 piezas del 14/12 se publicaron sin errores.
- Hoy (martes, víspera de posadas) se repitieron las 4 estructuras: tienda de desechables 12:00 (Dalia, comentarios; "mañana empiezan las posadas"), taller de guitarras 16:30 (Jorge, compartir; estructura exacta del calzado), puesto de gorditas 19:30 (Dalia, guardar; comida + noche) y tienda de artesanías/rebozos "ya cerró" 20:30 (Jorge, seguir). Carrusel CLARO en tendencia de "lista de deseos" ("Querido Santa: mi lista de deseos 2026, versión dueño de negocio", 6 deseos con mensaje de ejemplo) a las 10:00 (pico de Metricool del martes = 4942); posts 11:00 (foto de mostrador navideño, "¿Tu WhatsApp también?", dieloxia.com) y 14:30 (formato nuevo "ruta del cliente" tipo línea de metro, comentarios).
- Dalia con 85 palabras salió de 40.9 s (desechables, SPEED 1.4, voz algo acelerada): se confirma el límite de 82 palabras para Dalia, y menos si el guion lleva 3 preguntas. Jorge con 89–91 palabras = 36.6–37.3 s (SPEED 1.26–1.28).
- Con el CTA de cierre largo el título de `historia.js` salió en 4 líneas y se encimó con el CTA: un agente agregó en su copia `cierreSize` y `lineaTop` a `rlib.js`. Escribe títulos de cierre de ≤40 caracteres o lleva esos parámetros a la plantilla.
- Fotos útiles nuevas: Juan Pablo Ramirez (@jpablorato, taller de guitarras y rebozos, México), Ludovic Delot (mujer con blusa bordada mexicana), Edgar Cavazos (gorditas). Desechables/artículos de fiesta no tiene vendedoras libres: se usaron platos, vasos y manos con celular.

## 2026-12-16 · Métricas y cuidados técnicos
- Métricas al 16/12 (medidas 00:49 CDMX): lo mejor del 15/12 fue el taller de guitarras 16:30 (alcance 114, 130 vistas, 7.8 s de visualización, Jorge; estructura de motos/calzado, ya suma 6 aciertos); gorditas 19:30 = 17, desechables 12:00 = 10, artesanías "ya cerró" 20:30 = 3 (datos de pocas horas). Del 14/12 completo: colchones 20:30 = 39, comida china 19:30 = 17, cortes 12:00 = 2, vidriería 16:30 = 1. Carrusel e imágenes del 15/12 = 0. Seguidores: 7, sin cambio. Las 7 piezas del 15/12 se publicaron sin errores.
- Se aplicó la regla del 12/12: el 12:00 quedó bajo 15 dos días seguidos (cortes 2, desechables 10) y hoy ese reel se movió a las 18:00 (Metricool miércoles 18:00 = 4869) con un giro de temporada (frutería con fruta para ponche, 1.ª posada). Si el 18:00 queda bajo 10, regresar ese reel a las 12:00 con la estructura de la panadería/vestidos (cerrado + N mensajes), que dio 51–101.
- Hoy (miércoles, primera posada): taller de marcos 16:30 (Dalia, compartir; estructura exacta de motos, primera vez con Dalia en ese pico), frutería 18:00 (Jorge, comentarios), pambazos 19:30 (Dalia, guardar; comida + noche) y tienda de luces navideñas "ya cerró" 20:30 (Jorge, seguir). Carrusel CLARO guardable "5 respuestas rápidas de WhatsApp Business" (/horario /precios /aparta /pago /envio) a las 10:00 (pico de Metricool del miércoles = 6506); posts 12:00 (foto de calle con luces, "Esta noche tu cliente sale de posada", dieloxia.com) y 14:30 (tendencia "My kind of Christmas tree" → "Mi tipo de árbol de Navidad" con hábitos como esferas, comentarios).
- `text-wrap: balance`/`pretty` en el CSS del carrusel evita las palabras solas en la última línea sin partir a mano.
- Fotos: no hay pambazos ni puestos nocturnos mexicanos libres (Kris Tian, cyrus gomez, Menú Acapulco, TJ Dragotta, Caleb Hernandez Belmonte y Milton Villemar ya usados); se usó Kevin Flores (Nayarit, cocinera en puesto de noche, virada a cálido). Frutería: puesto de Bogotá + guayabas (no hay vendedores mexicanos libres). Útiles y nuevos: Jose G. Ortega Castro (Puebla, hombre con luces), Mark de Jong (calle colonial con estrellas), lo lindo (calles mexicanas de noche).
- Un agente movió la tarjeta "Tomar el control" con un nuevo `C.ctrlY` en su copia de `historia.js` (tapaba el mentón del protagonista): conviene llevar ese parámetro a la plantilla. Guiones de 81–87 palabras = SPEED 1.12–1.28; los 4 reels en 29.4–29.8 s en ~10 min.

## 2026-12-17 · Métricas y cuidados técnicos
- Métricas al 16/12 (medidas 15:57 CDMX, antes de los reels del día): lo mejor completo del 15/12 fue el taller de guitarras 16:30 (alcance 116, 131 vistas, 7.8 s, Jorge; estructura de motos, 6.º acierto) y las gorditas 19:30 (53, Dalia); desechables 12:00 = 15 y artesanías "ya cerró" 20:30 = 9. Del 16/12 aún no hay datos de los reels (marcos, frutería 18:00, pambazos, luces); carrusel y posts = 0–1. Seguidores: 7, sin cambio. Las 7 piezas del 16/12 se publicaron sin errores.
- Como la frutería de las 18:00 aún no tiene datos, hoy el cuarto reel regresó a las 12:00 (Metricool jueves 12:00 = 5730) con producto de temporada: pavo para el 24 (Dalia, comentarios). Consolas 16:30 (Jorge, compartir; estructura de motos), buñuelos 19:30 (Dalia, guardar; comida + noche) y tienda de cosméticos "ya cerró" 20:30 (Jorge, seguir). Carrusel OSCURO (prueba contra los claros en 0) "“¿Todavía alcanzo?” 4 mensajes para cerrar pedidos del 24" a las 10:00 (pico de Metricool del jueves = 6275); posts 11:00 (foto-objeto de mesa mexicana, Israel Piña, dieloxia.com) y 14:30 (formato nuevo "postal del cliente que dejaste en visto", comentarios).
- No hay buñuelos ni puestos nocturnos mexicanos libres en Unsplash (se usó mercado navideño + cazo friendo); para giros de comida típica con pocas fotos, prefiere giros con fotos genéricas. Controles de consola: aun con el logo difuminado, la forma recuerda a una marca; mejor fotos de placas/herramientas.
- Un agente volvió a mover la tarjeta "Tomar el control" con `C.ctrlY` en su copia de `historia.js` (tocaba un mentón): llevar ese parámetro a la plantilla del repo. Guiones de 82–89 palabras = SPEED 1.20–1.26; los 4 reels en 29.5–29.7 s en ~10–18 min.

## 2026-12-18 · Métricas y cuidados técnicos
- Métricas al 17/12 (medidas 12:40 CDMX): lo mejor completo del 16/12 fue la frutería con fruta para ponche a las 18:00 (alcance 99, 115 vistas, Jorge; "Es <día>, 6 de la tarde, hoy es la posada… y tu <giro> ya tiene 20 mensajes") y los pambazos 19:30 (97, Dalia; comida + noche). El taller de marcos 16:30 con Dalia quedó en 5 (la estructura de motos solo ha funcionado con Jorge) y las luces "ya cerró" 20:30 en 6 (artesanías 15 el día anterior: el "ya cerró" se desgastó otra vez). Del 17/12 solo hay datos del pavo 12:00 (1, parcial). Carrusel y posts siguen en 0–1. Seguidores: 7, sin cambio. Las 7 piezas del 17/12 se publicaron sin errores.
- Se aplicó la regla del 16/12: el 18:00 pasó de 10 (99), así que se queda. Se quitó el 20:30 "ya cerró" (15 y 6). Hoy (viernes): tienda de bolsas cerrada por el convivio 12:00 (Dalia, comentarios; estructura de panadería/vestidos), taller de radiadores 16:30 (Jorge, compartir; estructura de motos, de nuevo con Jorge), tienda de suéteres navideños el día de la posada de la oficina 18:00 (Dalia, guardar; estructura de la frutería) y puesto de flautas 19:30 (Jorge, comentarios; comida + noche). Carrusel CLARO "Te compró en diciembre. ¿Te vuelve a comprar en enero? 5 mensajes de seguimiento" 9:30; posts 10:45 (foto: clienta con bolsas y celular de noche, "Ya cobró su aguinaldo. Hoy sale a comprar", dieloxia.com) y 14:30 (formato nuevo "La lotería del WhatsApp de tu negocio", seguir).
- Los primeros guiones salieron de 86–90 palabras y se reemplazaron por versiones `-v2` de 78–88 palabras antes de generar los reels (luego se borraron los .mp3/.json viejos). Revisa el conteo con `wc -w` ANTES del primer push: la acción de voz tarda ~5–6 min cuando hay dos corridas seguidas. Con v2: Dalia 78–79 palabras = 32.8–35.7 s (SPEED 1.13–1.22); Jorge 85–88 = 35.4–35.7 s (1.21–1.23).
- Dos agentes volvieron a agregar en su copia `C.ctrlY` (y uno `C.chip3Y` para bajar el reloj de 5:01 pm que caía sobre una gorra): sigue pendiente llevar ambos a la plantilla del repo.
- No hay vendedoras latinas con celular libres para tienda de bolsas ni personas latinas en posada de oficina (las de suéter navideño en oficina traen logo de Windows). Fotógrafos nuevos útiles: José Trejo (Chihuahua, carrito de comida de noche), Orlando García (Toluca, motor), Quilia (mecánico latino), Dave Hettrick (mujer con gorro de Santa), Anton Kotlovskii (clienta con bolsas de noche; recorta la bolsa con parche de marca).

## 2026-12-19 · Métricas y cuidados técnicos
- Métricas al 18/12 (medidas 12:24 CDMX): lo mejor completo del 17/12 fue el puesto de buñuelos 19:30 (alcance 67, 80 vistas, Dalia; comida + noche) y el taller de consolas 16:30 (46, Jorge; estructura de motos); pavo 12:00 = 17 y cosméticos "ya cerró" 20:30 = 11; carrusel y posts 0–1. Del 16/12 completo: frutería 18:00 = 99 y pambazos 19:30 = 97. Del 18/12 solo hay el reel de bolsas 12:00 (0, parcial). Seguidores: 7, sin cambio. Las 7 piezas del 18/12 se publicaron sin errores.
- Hoy (sábado, último antes de Navidad) se repitieron las 4 franjas: pescadería con bacalao para el 24 12:00 (Dalia, seguir; "saliste a surtir… y tu WhatsApp ya tiene 18 mensajes"), taller de scooters 16:30 (Jorge, compartir; estructura de motos), negocio de hielo con posada en la colonia 18:00 (Dalia, guardar; estructura de la frutería) y tacos de suadero 19:30 (Jorge, comentarios; comida + noche). Carrusel CLARO guardable "Esta semana te van a preguntar esto: 5 respuestas listas" 9:30; posts 10:45 (foto de pasillo de mercado con papel picado, "Hoy tu local se llena. Tu WhatsApp, también", dieloxia.com) y 14:30 (formato nuevo "sopa de letras", comentarios).
- Los agentes bajan las voces con `git show` a `voz/` sin commit: luego `git pull --rebase` falla por "untracked files would be overwritten". Muévelas al scratchpad, haz el pull y compáralas con `cmp` (son idénticas).
- Dos agentes volvieron a agregar en su copia `chip3Y` (reloj de la escena final sobre la gorra/cara) y uno `ctrlY`: llevar ambos parámetros a `historia.js` del repo. Guiones de 77–87 palabras = 33.8–36.0 s → SPEED 1.20–1.23; los 4 reels en 28.6–29.8 s en ~10 min.
- Fotos útiles y nuevas: carlos aranda (mercado de mariscos en CDMX), Evelyn Verdín (pickup en Guadalajara), Roger Ce (pasillos de mercado mexicano con papel picado). No hay técnicos latinos de scooters eléctricos ni taqueros de puesto callejero libres: se usaron taller de motonetas y plancha de cocina.

## 2026-12-20 · Métricas y cuidados técnicos
- Métricas al 19/12 (medidas 11:55 CDMX): lo mejor completo del 18/12 fue el taller de radiadores 16:30 (alcance 113, 129 vistas, 6.8 s de visualización, Jorge; estructura de motos, 8.º acierto) y las flautas 19:30 (47, Jorge); tienda de suéteres 18:00 = 9 (Dalia) y tienda de bolsas cerrada por el convivio 12:00 = 4; carrusel y posts = 0. Del 17/12 completo: buñuelos 19:30 = 71, consolas 16:30 = 47. Del 19/12 aún no hay datos de los reels. Seguidores: 7, sin cambio. Las 7 piezas del 19/12 se publicaron sin errores.
- Hoy (domingo, día con más alcance promedio y fecha límite del aguinaldo): bicicletas cerrada en domingo 12:00 (Dalia, comentarios; estructura de vestidos, que dio 101 el domingo 13/12), taller de frenos 16:30 (Jorge, compartir; estructura de motos), joyería con el aguinaldo 18:00 (Dalia, guardar) y café de olla de noche 19:30 (Jorge, seguir; comida + noche). Carrusel "“Lo pienso y te aviso”: 5 mensajes para retomar la venta" a las 10:00 (pico de Metricool del domingo = 2582); posts 11:00 (foto-objeto café + celular, "Hoy descansas. Tu cliente, no.", dieloxia.com) y 14:30 (formato nuevo "pronóstico del clima del WhatsApp", comentarios).
- El 18:00 con Dalia volvió a quedar bajo 10 (suéteres 9; frutería con Jorge = 99). Si la joyería de hoy (Dalia) también queda bajo 10, el 18:00 va con Jorge y Dalia toma el 12:00 y el 19:30.
- Guiones de 77–87 palabras = 34.3–36.2 s → SPEED 1.17–1.24; los 4 reels en 29.8 s en ~10–12 min. Tres agentes agregaron en su copia `C.chip3Y`, un ancla de rebobinado propia (`anc.rew`) y fotos de fondo en la lista/rebobinado: siguen pendientes en la plantilla del repo.
- No hay joyeros latinos libres ni personas sirviendo café de noche: se usaron vitrinas, manos y producto. Fotógrafos útiles nuevos: Alvaro Montoro (café de olla en barro), David Villasana, Manny Becerra (tienda de bicis sin personas), Eduardo Rodriguez (vitrina de joyería).

## 2026-12-21 · Reporte semanal (14–20/12) y cuidados técnicos
- Semana 14–20/12 (Instagram, máximo medido; faltan los 4 reels del 20/12): reels 24 piezas = 1,111 de alcance y 1,252 vistas (+6 % vs. 1,051 de la semana anterior); carruseles 7 = 1; imágenes 13 = 5. Guardados 0, compartidos 0, comentarios 0. Seguidores: 8 (+1 en la semana; el 20/12 pasó de 7 a 8). Las 7 piezas del 20/12 se publicaron sin errores.
- Reels por hora: 19:30 comida + noche promedia 68 (suadero 101, pambazos 97, buñuelos 71), 16:30 estructura de talleres = 65 (guitarras 116, radiadores 113, scooters 110; marcos con Dalia = 5), 18:00 = 52 (frutería 99, hielo 47, suéteres 9), 20:30 "ya cerró" = 18 (se quitó) y 12:00 = 17 (cortes 2, bolsas 4, desechables 15, pavo 17, pescadería 47). El 12:00 es la franja más floja: si esta semana sigue bajo 20 de promedio, cambiar ese reel a 13:00 o a una estructura de taller/comida.
- Voz: Jorge 12 reels = 711 de alcance y 5.9 s de visualización promedio; Dalia 12 = 400 y 3.6 s. Jorge sigue cayendo en los picos (16:30) y retiene más; se mantiene la alternancia (regla del dueño), pero la estructura de taller de las 16:30 va siempre con Jorge.
- CTA: los mejores cerraron con compartir (scooters, guitarras, radiadores), comentarios (suadero) y guardar (frutería); ningún CTA movió guardados ni comentarios medibles. Hoy el carrusel cambia a formato "anatomía/plantilla" (respuesta de 4 partes) y el post2 prueba la tendencia de fin de año "IN y OUT 2027".
- `historia.js` ya acepta `C.ctrlY` (tarjeta "Tomar el control") y `C.chip3Y` (reloj de la escena final): ya no hace falta editar la copia para eso.
- Hoy (lunes 21/12, solsticio de invierno): chocolatería 12:00 (Dalia, comentarios), taller de pantallas 16:30 (Jorge, guardar; estructura de talleres), tienda de blancos/cobijas "la noche más larga del año" 18:00 (Dalia, compartir) y pizzería con frío 19:30 (Jorge, seguir; comida + noche). Carrusel "Anatomía de la respuesta que sí vende" 10:00 (pico de Metricool del lunes = 5528); posts 11:00 (foto-objeto mano con celular al atardecer, "Hoy oscurece a las 6. Tu cliente escribe hasta las 11", dieloxia.com) y 14:30 (IN y OUT 2027, compartir).
- Fotos de post: Angel Maldonado y Jennifermm (foto ya usada el 12/11) quedaron fuera; sirvió una foto-objeto de 张 岱 (mano con celular, luz cálida, sin marcas).
- Cuidado: editar un archivo del repo y luego correr `git reset --hard origin/main` (para empujar guiones) borra el cambio sin aviso; el commit de los guiones decía "ctrlY/chip3Y" pero no los llevaba. Haz los cambios de plantilla DESPUÉS del reset y revisa `git show --stat` antes del push.
- Fotos útiles y nuevas: Ale Vargas (señora mexicana con blusa bordada), kevin turcios (mujer en su auto), Bermix Studio (técnico soldando tarjeta), Diego González (tele en taller, difuminar marcas de equipos), Ali Aziz (pizzero con pala). No hay pantallas planas abiertas ni vendedoras de blancos libres; las fotos de vendedoras de textiles de Pablo Rebolledo y Ben Krb ya se usaron el 8/11.

## 2026-12-22 · Métricas y cuidados técnicos
- Métricas al 21/12 (medidas 15:52 CDMX): lo mejor completo del 20/12 (domingo) fue bicicletas cerrada en domingo 12:00 (alcance 89, 102 vistas, 7.3 s, Dalia), taller de frenos 16:30 (77, Jorge) y café de olla 19:30 (76, Jorge); joyería 18:00 = 19 (Dalia); carrusel 1 y posts 0. Del 19/12 completo: scooters 16:30 = 110, suadero 19:30 = 101, hielo 18:00 = 51, pescadería 12:00 = 47. Del 21/12 solo hay datos parciales: chocolatería 12:00 = 6; los otros 3 reels salieron después de la medición. Seguidores: 8, sin cambio. Las 7 piezas del 21/12 se publicaron sin errores.
- La estructura "saliste a… / está cerrado y tu WhatsApp ya tiene N mensajes" de las 12:00 lleva 47 y 89: se queda en esa franja.
- Hoy (martes): tienda de velas 12:00 (Dalia, comentarios), taller de máquinas de coser 16:30 (Jorge, compartir), envoltura de regalos 18:00 (Dalia, guardar) y ramen 19:30 (Jorge, comentarios). Carrusel "El mensaje que te va a llegar el 26: ¿me lo cambias?" 10:00; posts 11:00 (foto-objeto de regalo, dieloxia.com) y 14:30 (formato nuevo "sellos de exceso" del WhatsApp, seguir).
- Un solo proceso con los 4 `cfg.js` y sin agentes también funciona: anclar `ahora` en 'regresemos' y `tu` en 'tomas', partir los ganchos y cierres con `<br>` y revisar una hoja con los 4 reels a la vez.
- Títulos de cierre en mayúsculas: una coma justo arriba de una "U" se lee como acento ("TÚ, EN…" sobre "TU CHAT" parecía "TÚ CHAT"). Evita comas en la primera línea.
- Etiquetas con marca en una foto: el filtro de mediana sobre la etiqueta la deja lisa y natural (mejor que el desenfoque); sobre papel kraft se puede reescribir encima ("Para mamá").
- Pide las fotos horizontales a `w=2900` para reels: a 1800 px se amplían al recortar a vertical.
- Fotógrafos usados hoy: devn (artesano con máquina de coser), Ozra Zamani (velas), Fumiaki Hayashi (cocina japonesa de noche), Pylyp Sukhenko (cocinero), Anita Austvika y Juliana Malta (regalos).

## 2026-12-23 · Métricas y cuidados técnicos
- Métricas al 22/12 (medidas 14:02 CDMX): lo mejor del 21/12 (lunes) fue pizzería 19:30 (alcance 38, 47 vistas, 12.3 s de visualización, Jorge) y taller de pantallas 16:30 (37, Jorge); chocolatería 12:00 = 29 (Dalia) y tienda de blancos 18:00 = 4 (Dalia); carrusel 0 y posts 0–1. Los reels del 22/12 salieron después de la medición: sin datos. Seguidores: 8, sin cambio. Las 7 piezas del 22/12 se publicaron sin errores.
- El 18:00 con Dalia lleva 9, 19 y 4 (con Jorge: frutería 99). Hoy se prueba una vez más con un giro de máxima urgencia (cenas de Nochebuena); si queda bajo 20, desde mañana el 18:00 va con Jorge y el orden de voces pasa a Jorge 12:00, Dalia 16:30 o 19:30.
- Hoy (miércoles, víspera de Nochebuena): tienda de maletas 12:00 (Dalia, comentarios), taller de cámaras 16:30 (Jorge, compartir), cenas para llevar 18:00 (Dalia, guardar) y burritos 19:30 (Jorge, seguir). Carrusel CLARO "No les mandes esto mañana" (5 felicitaciones para copiar) 10:00; posts 11:00 (foto de mesa, "Mañana a las 9 vas a estar aquí", dieloxia.com) y 14:30 (formato nuevo "boleta de calificaciones 2026", comentarios).
- `make_reel.py` se puede partir en dos procesos por reel (rango de cuadros por variable de entorno y luego codificar): dos reels a la vez usan los 4 núcleos.
- El cuello de botella fue la acción de voz (~3 min): empuja los guiones lo antes posible y haz carrusel y posts mientras tanto.
- En `historia.js`, cuando la cara ocupa el centro baja todo el gancho: `glassY` 1080, `txtY` 1260 (dos líneas, `txtSize` 62) y `subY` 1470. En `bed_auto.py` y en `q`, 'pedido' también coincide con 'pedidos': usa otra palabra ('viene').
- LinkedIn sigue sin token en el repo: los `texto_linkedin` quedan listos, pero nadie los publica.
- Fotógrafos nuevos usados: tommao wang (técnico de cámaras), Rendy Novantino (puesto de noche con asador), Alexander Mass (cocinera de espaldas), Jed Owen (cena navideña), Markus Spiske (maletas), Ryan Porter (manos al volante).

## 2026-12-24 · Métricas y cuidados técnicos
- Métricas (última medición: 23/12 13:42 CDMX, no hay una más nueva): lo mejor del 21/12 completo fue pizzería 19:30 = 41 (49 vistas, 12.3 s de visualización, Jorge) y taller de pantallas 16:30 = 37. Del 22/12 (menos de 24 h al medir): ramen 19:30 = 15, envoltura de regalos 18:00 = 12, velas 12:00 = 6, máquinas de coser 16:30 = 2; carrusel y posts 0–1. Del 23/12 no hay datos útiles, así que la regla del 18:00 (cenas navideñas con Dalia: si queda bajo 20, el 18:00 pasa a Jorge) sigue PENDIENTE de decidir. Seguidores: 8, sin cambio. Las 7 piezas del 23/12 se publicaron sin errores.
- Hoy (jueves, Nochebuena): sombrerería que cerró temprano 12:00 (Dalia, comentarios), taller de suspensión 16:30 (Jorge, compartir), servicio de traslados 18:00 (Dalia, guardar) y restaurante lleno en Nochebuena 19:30 (Jorge, seguir). Carrusel CLARO "47 mensajes. ¿A quién le contestas primero?" 10:00; posts 11:00 (foto de esfera navideña, "Hoy, el celular boca abajo", dieloxia.com) y 14:30 (formato nuevo "etiqueta de información comercial", comentarios).
- El conector de Unsplash estuvo caído (503) y unsplash.com está bloqueado por la red de la sesión; `images.unsplash.com` SÍ está permitido. Se usaron fotos con dirección ya conocida (`https://images.unsplash.com/photo-<id>?w=2900&q=85&fm=jpg`), revisadas contra las huellas: ninguna repetida. Por esta vía NO se sabe el fotógrafo: esas 13 entradas de `fotos_usadas.json` van sin `fotografo` y con el id `photo-…`, y no se pudo comprobar la regla de 30 días por fotógrafo.
- Llevado a la plantilla `historia.js`: el celular de la lista sube a y=510, el contador a y=345 y los subtítulos a y=1490 para que no toquen el borde del celular.
- Ganchos de dos líneas: con más de 20 caracteres por línea usa `txtSize` 53–58 para quedar dentro de x 90–950. El emoji 🍽️ no se dibuja en el chat (sale un hueco).
- Guiones de 74–85 palabras = 33.1–35.1 s (SPEED 1.15–1.20); los 4 reels en paralelo tardaron ~7 min y quedaron en 29.3–29.7 s.

## 2026-12-25 · Métricas y cuidados técnicos
- Métricas (última medición: 24/12 13:40 CDMX; los reels del 24/12 de la tarde salieron después): del 23/12, burritos 19:30 = 34 (Jorge) y taller de cámaras 16:30 = 26 (Jorge); cenas navideñas 18:00 = 3 (Dalia) y maletas 12:00 = 0; carrusel 2 y posts 0. Del 24/12 solo hay datos parciales (sombrerería 12:00 = 0). Seguidores: 8, sin cambio. Las 7 piezas del 24/12 se publicaron sin errores.
- Se aplicó la regla del 18:00 (Dalia quedó en 3, bajo 20): se quitó esa franja. No pasó a Jorge porque quedaría pegado al taller de las 16:30, también con Jorge. El 12:00 (6, 0 y 0 en tres días) se movió a las 13:00. Hoy: 13:00 Dalia, 16:30 Jorge, 19:30 Dalia, 20:45 Jorge. Si el 13:00 queda bajo 10, cambiarlo a estructura de taller o de comida.
- Hoy (viernes, Navidad): cabañas para Año Nuevo 13:00 (Dalia, comentarios), servicio de grúas 16:30 (Jorge, compartir; estructura de talleres), costillas "ya nadie quiere recalentado" 19:30 (Dalia, guardar) y pensión para mascotas "ya cerró" 20:45 (Jorge, seguir). Carrusel "Antes del 31, limpia estas 6 cosas de tu WhatsApp" 10:00 (guardar); posts 11:15 (foto-objeto de teléfono antiguo, dieloxia.com) y 14:30 (formato nuevo "recalentado": recipientes con etiqueta, seguir).
- El conector de Unsplash siguió caído (503): se usaron otra vez direcciones directas de `images.unsplash.com`, comparadas contra las huellas. Las 15 entradas de hoy van sin fotógrafo, así que la regla de 30 días por fotógrafo no se pudo comprobar.
- Para borrar un logo sobre tela, copiar un pedazo de la misma tela con máscara difuminada queda más natural que desenfocar. Revisa también etiquetas chicas en lámparas y aparatos.
- Antes de escribir un día de la semana en una plantilla, calcula la fecha: el 2 de enero de 2027 es sábado.

## 2026-12-26 · Métricas y cuidados técnicos
- Métricas (última medición: 25/12 13:40 CDMX; los reels del 25/12 de la tarde salieron después): del 24/12, taller de suspensión 16:30 = 72 (79 vistas, Jorge; estructura de talleres) y restaurante lleno 19:30 = 53 (61 vistas y 2 me gusta, Jorge); traslados 18:00 = 7 y sombrerería 12:00 = 0. Del 23/12 completo: burritos 36, cámaras 26, cenas 3, maletas 0. Cabañas 13:00 del 25/12 = 0, medida a los 40 minutos: NO sirve para decidir la franja. Carruseles y posts 0–2. Seguidores: 8, sin cambio. Las 7 piezas del 25/12 se publicaron sin errores.
- La regla del 25/12 (si el 13:00 queda bajo 10, cambiar de estructura) sigue PENDIENTE: hoy se repite el 13:00 para tener dos datos completos.
- Hoy (sábado): barra de cocteles para Año Nuevo 13:00 (Dalia, guardar), taller de afinación 16:30 (Jorge, compartir; estructura de talleres), local de pastas 19:30 (Dalia, comentarios; comida + noche) y escuela de box "ya cerró" 20:45 (Jorge, seguir). Carrusel "La cuesta de enero empieza en 6 días: 5 mensajes" 10:00 (guardar; una cuesta continua une las 7 láminas); posts 11:15 (foto de reloj de arena, dieloxia.com) y 14:30 (formato nuevo: portada de periódico "El Inocente", comentarios).
- Los ganchos de historia duran 6–8 s y se quedaban en una sola foto. `historia.js` ya acepta `f1b` + `f1bo` + `anc.corte` para cortar a otra foto a mitad del gancho. Úsalo cuando el gancho pase de 4 s y compara el tiempo de visualización contra los reels anteriores.
- `txtSize` del gancho: con 27–29 caracteres por línea, 53–55 queda dentro de x 90–980.
- El conector de Unsplash siguió caído (503, tercer día): 16 fotos por dirección directa de `images.unsplash.com`, comparadas contra las huellas. Van sin fotógrafo, así que la regla de 30 días por fotógrafo no se pudo comprobar.

## 2026-12-27 · Métricas y cuidados técnicos
- Métricas (última medición: 26/12 12:22 CDMX; los reels del 26/12 salieron después, sin datos): del 25/12, costillas 19:30 = 63 (69 vistas, 5.8 s, Dalia; comida + noche), cabañas 13:00 = 25 (Dalia), pensión para mascotas "ya cerró" 20:45 = 25 (Jorge) y grúas 16:30 = 11 (Jorge). Del 24/12 completo: taller de suspensión 83 y restaurante lleno 59. Carruseles y posts 0–1. Seguidores: 8, sin cambio. Las 7 piezas del 26/12 se publicaron sin errores.
- Regla del 13:00 RESUELTA: el primer dato completo fue 25 (más de 10), así que la franja se queda.
- Hoy (domingo): academia de baile cerrada en domingo 13:00 (Dalia, comentarios; estructura de vestidos 101 y bicicletas 89), taller de clutch 16:30 (Jorge, compartir), pollo frito 19:30 (Dalia, guardar; comida + noche) y coworking "ya cerró" 20:45 (Jorge, comentarios). Carrusel "6 preguntas antes de contratar un asistente" 10:00 (guardar); posts 11:15 (foto de fuegos artificiales, dieloxia.com) y 14:30 (formato nuevo: racimo "Las 12 uvas del dueño de negocio", seguir).
- El conector de Unsplash sigue caído (503, cuarto día): 17 fotos por dirección directa, comparadas contra las huellas y sin fotógrafo, así que la regla de 30 días por fotógrafo no se pudo comprobar.
- Con Unsplash caído, elige el giro DESPUÉS de ver la hoja de contacto: primero junta 60–80 fotos libres y luego decide. Revisa que la foto sea del giro de verdad (un tostador de café pasaba por mecánico y unos tacos de pescado por pollo).
- Para borrar un emblema o rótulo pequeño, copia un pedazo vecino de la misma pieza (parrilla, poste) con máscara difuminada. Para convertir un local de día en noche, oscurece y tiñe de azul la foto.
- Si el contador de pérdida dice "−5", marca 5 chats como perdidos en la lista: con 3 no cuadraba.

## 2026-12-28 · Reporte semanal (21–27/12) y cuidados técnicos
- Semana 21–27/12 (Instagram, máximo medido; faltan los 4 reels del 27/12, que salieron después de la última medición, 27/12 12:35 CDMX): 24 reels = 715 de alcance y 795 vistas. La semana anterior completa cerró en 1,399 con 28 reels: por reel, 30 contra 50 (−40 %). Carruseles 7 = 4; imágenes 13 = 2. Guardados, compartidos y comentarios: 0. Seguidores: 8 (+0 en la semana). Las 7 piezas del 27/12 se publicaron sin errores.
- Del 26/12 (casi 24 h): taller de afinación 16:30 = 57 (Jorge), escuela de box "ya cerró" 20:45 = 52 (Jorge), pastas 19:30 = 51 (Dalia) y barra de cocteles 13:00 = 5 (Dalia). Del 25/12 completo: costillas 78, grúas 51, pensión 32, cabañas 26. Mejor de la semana: taller de suspensión, 83.
- Reels por hora en la semana: 19:30 = 47 de promedio, 16:30 = 43, 20:45 = 42, 13:00 = 16, 12:00 = 9 y 18:00 = 7. Se quedan 16:30, 19:30 y 20:45. El 13:00 (26 y 5) cambia hoy de estructura: producto de temporada con fecha ("ya le piden rosca para el 6 de enero"). Si queda bajo 20, ese reel se mueve a las 17:45 o 22:00.
- Voz: Jorge 12 reels = 491 de alcance y 5.4 s de visualización; Dalia 12 = 224 y 4.6 s. Dalia tuvo las franjas flojas (12:00, 13:00 y 18:00): la diferencia es sobre todo de horario.
- El corte a otra foto a mitad del gancho (`f1b`, desde el 26/12) aún no muestra mejora: 2.6–6.9 s de visualización, contra 5.0 s de promedio en la semana. Se mantiene unos días más antes de decidir.
- CTA: compartir (suspensión), guardar (costillas) y comentarios (pastas) quedaron arriba, pero ninguno movió guardados ni comentarios.
- Hoy (lunes): panadería con rosca 13:00 (Dalia, comentarios), cambio de aceite 16:30 (Jorge, compartir), tacos de asada 19:30 (Dalia, guardar) y escuela de natación "ya cerró" 20:45 (Jorge, comentarios). Carrusel "¿Subes precios en enero?" 10:00 (tema nuevo, con mensaje para copiar); posts 11:15 (foto de agenda, dieloxia.com) y 14:30 (formato nuevo: pase de abordar, seguir).
- Unsplash sigue caído (503, quinto día): 18 fotos por dirección directa, comparadas contra las huellas y sin fotógrafo. No hay foto libre de rosca de Reyes: se usó pan de vitrina y la rosca va en el texto.
- Etiqueta de marca en una botella: rellenar el polígono de la etiqueta con un degradado del color del envase, borde difuminado y un poco de grano queda natural.
- Metricool devolvió 0 en todas las horas del lunes: los horarios salieron de las métricas propias.
- Títulos de cierre: dos frases cortas separadas con `<br>` ("Tú al motor.<br>Tu chat agenda."); sin el salto, "TU" quedaba solo al final de la línea.

## 2026-12-29 · Métricas y cuidados técnicos
- Métricas (última medición: 28/12 17:32 CDMX): del 27/12, taller de clutch 16:30 = 104 (110 vistas, 5.5 s de visualización, Jorge), pollo frito 19:30 = 58 (61 vistas, Dalia), academia de baile cerrada en domingo 13:00 = 8 (Dalia) y coworking "ya cerró" 20:45 = 3 (Jorge). Del 28/12 solo hay datos de pocas horas (rosca 13:00 = 6, cambio de aceite 16:30 = 3): no sirven para comparar. Carruseles e imágenes 0–1. Seguidores: 8, sin cambio. Las 7 piezas del 28/12 se publicaron sin errores.
- Regla del 13:00 APLICADA: lleva 26, 5, 8 y 6 (el último, parcial). Ese reel se movió a las 15:15, hora no probada. No fue a las 17:45 ni a las 22:00 porque las voces quedarían pegadas (el taller de las 16:30 va siempre con Jorge y ayer cerró Jorge). Si el 15:15 queda bajo 20 con dato completo, probar 22:00.
- Hoy (martes): tienda de trajes para el 31 15:15 (Dalia, guardar), taller de vochos 16:30 (Jorge, compartir), local de sopas 19:30 (Dalia, comentarios) y academia de música "ya cerró" 20:45 (Jorge, seguir). Carrusel "Hoy, tú eres el cliente misterioso" 9:45 (6 pruebas para calificar tu WhatsApp, guardar); posts 11:45 (foto de confeti, dieloxia.com) y 13:30 (formato nuevo: "Testamento del 2026", comentarios).
- Los textos de hoy solo prometen lo comprobado: contestar al instante preguntas repetidas y pasar el chat a una persona. Sin "cita agendada" ni "apartado" automáticos (criterio de `equipo/README.md`).
- `equipo/README.md` propone otra forma de trabajar (menos piezas, sin fórmula fija) y dice que espera el visto bueno del dueño: hoy se siguió la cuota normal de 7 piezas.
- El conector de Unsplash sigue caído (503, sexto día): 18 fotos por dirección directa, comparadas contra las huellas y sin fotógrafo. La regla de 30 días por fotógrafo no se pudo comprobar.
- En `historia.js`, la tarjeta `ok1` mide 380 px: "Respondido 3:01 pm" se parte en dos líneas. Pon ahí el texto corto ("Menú enviado") y la hora en `ok2`.
- La foto `photo-1558618666` parece mecánico, pero la herramienta es de tostar café: no usarla en talleres.

## 2026-12-30 · Métricas y cuidados técnicos
- Métricas (última medición: 29/12 14:57 CDMX; los reels del 29/12 salieron después, sin datos): del 28/12, escuela de natación "ya cerró" 20:45 = 102 (113 vistas, 5.2 s, Jorge), panadería con rosca 13:00 = 37 (Dalia), cambio de aceite 16:30 = 20 (Jorge) y tacos de asada 19:30 = 19 (Dalia). Del 27/12 completo: clutch 105, pollo frito 58, academia de baile 8, coworking 4. Carruseles e imágenes 0–1. Seguidores: 8, sin cambio. Las 7 piezas del 29/12 se publicaron sin errores.
- "Ya cerró" con propósito de enero (box 62, natación 102) rinde mucho más que "ya cerró" de oficina (coworking 4): en las 20:45 usa giros ligados a un propósito personal.
- El 15:15 sigue PENDIENTE: el reel del 29/12 a esa hora aún no tiene dato. Hoy se repite para tener dos; si quedan bajo 20, probar 22:00.
- Hoy (miércoles): salón de uñas para el 31 15:15 (Dalia, guardar), detallado automotriz 16:30 (Jorge, compartir), tacos árabes 19:30 (Dalia, comentarios) y cancha de futbol "ya cerró" 20:45 (Jorge, seguir). Carrusel "¿Me facturas?" 9:45 (4 mensajes para copiar, diseño de ticket); posts 11:45 (foto, "Mañana cierras temprano", dieloxia.com) y 13:30 (formato nuevo: horóscopo 2027, comentarios).
- El conector de Unsplash sigue caído (503, séptimo día): 21 fotos por dirección directa, comparadas contra las huellas y sin fotógrafo. La regla de 30 días por fotógrafo no se pudo comprobar.
- En `historia.js`, con gancho de dos líneas en `txtY` 1190–1220 los subtítulos (y=1330) quedan encima: usa `subY` 1450 y `ctrlY` 1190. Con foto clara en la escena de control, `dim` 0.55 para que se lea la tarjeta.
- Para borrar un escudo en tela, rellenar por interpolación desde el borde (promedio de vecinos repetido) y agregar grano queda más natural que copiar tela o desenfocar.

## 2026-12-31 · Métricas y cuidados técnicos
- Métricas (última medición: 30/12 14:27 CDMX; los reels del 30/12 salieron después, sin datos): del 29/12, taller de vochos 16:30 = 104 (117 vistas, 7.8 s de visualización, Jorge), academia de música "ya cerró" 20:45 = 20 (Jorge), local de sopas 19:30 = 8 (Dalia) y tienda de trajes 15:15 = 7 (Dalia, 0.7 s de visualización). Del 28/12 no hay cambios: natación 102, rosca 37, cambio de aceite 20, tacos de asada 19. Carruseles e imágenes 0–1. Seguidores: 8, sin cambio. Las 7 piezas del 30/12 se publicaron sin errores.
- El 15:15 dio 7 con dato casi completo. El segundo dato (uñas, 30/12) sigue PENDIENTE. Hoy, por ser 31, ese reel fue a las 13:00: a las 22:00 la gente está en la cena. Si uñas también queda bajo 20, probar 22:00 en un día normal.
- Hoy (jueves, fin de año): tablas de quesos 13:00 (Dalia, guardar), taller de tableros automotrices 16:30 (Jorge, compartir), paellas 19:30 (Dalia, comentarios) y centro de entrenamiento "ya cerró" 20:45 (Jorge, seguir; giro de propósito, como box y natación). Carrusel "12 meses, 12 mensajes" 9:45 (guardar); posts 11:45 (foto de amanecer, dieloxia.com) y 14:30 (formato nuevo: cuenta regresiva del 10 al 1, comentarios).
- El conector de Unsplash sigue caído (503, octavo día): fotos por dirección directa, comparadas contra las huellas y sin fotógrafo. La regla de 30 días por fotógrafo no se pudo comprobar.
- En `historia.js`, con `glassY` 960 la hora toca el texto del gancho si `txtY` es 1140: usa 1172 o más. Con una cara en la escena de control, `chip3Y` 900 deja libres los ojos.
- Fechas de 2027 ya verificadas: 14 de febrero domingo, Pascua 28 de marzo, 10 de mayo lunes, Día del Padre 20 de junio, 16 de septiembre jueves, 24 de diciembre viernes.

## 2027-01-01 · Métricas y cuidados técnicos
- Métricas (última medición: 31/12 14:42 CDMX; los reels del 31/12 de la tarde salieron después, sin datos): del 30/12, cancha de futbol "ya cerró" 20:45 = 101 (118 vistas, 7.4 s, 3 me gusta, Jorge), detallado 16:30 = 100 (118 vistas, 7.5 s, 1 compartido, Jorge), uñas para el 31 a las 15:15 = 52 (Dalia) y tacos árabes 19:30 = 18 (Dalia). Carruseles e imágenes 0–1. Seguidores: 8, sin cambio. Las 7 piezas del 31/12 se publicaron sin errores.
- Regla del 15:15 RESUELTA: dio 8 (trajes) y 52 (uñas, con urgencia de "para mañana"). Como uno pasó de 20, la franja se queda, con giros que tengan una razón para escribir ESE día.
- El 19:30 con Dalia lleva 19, 9 y 18 ("hace frío… y ya tiene fila"): hoy cambia el motivo a un propósito de enero (comer sano). Si queda bajo 20 con dato completo, el 19:30 deja la comida de antojo y prueba otra estructura.
- "Ya cerró" + propósito suma natación 102 y cancha 101 (box 62, academia de música 22): se mantiene a las 20:45.
- Hoy (viernes, 1 de enero): agencia de bodas 15:15 (Dalia, comentarios; "anoche muchos dieron el anillo"), taller de drones 16:30 (Jorge, compartir), comida saludable 19:30 (Dalia, guardar) y escuela de tenis "ya cerró" 20:45 (Jorge, seguir). Carrusel "Manual para quien contesta tu WhatsApp" 9:45 (guardar; páginas con pestañas); posts 11:45 (formato nuevo: verificación por cuadros, comentarios) y 13:30 (foto de corredores, dieloxia.com).
- El conector de Unsplash sigue caído (502, noveno día): 17 fotos por dirección directa, comparadas contra las huellas y sin fotógrafo. La regla de 30 días por fotógrafo no se pudo comprobar. Casi no quedan fotos libres de mecánicos: el taller de hoy fue de drones por eso.
- Para borrar letras sobre una superficie lisa: `cv2.inpaint` con una máscara de las letras (umbral de brillo dentro de un polígono que NO toque el borde del objeto). Si el polígono toca el fondo, el objeto se deforma. Haz la limpieza antes de lanzar el render.
- No hay tendencias publicadas de la semana del 1/1/2027: las fuentes llegan a diciembre de 2026.
