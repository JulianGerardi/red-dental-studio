# Portfolio · Julián Gerardi

En vivo: **https://juliangerardi.github.io/Portfolio/**

Sitio personal estático (HTML + CSS + JS). Estética tipo Vercel/Geist sin líneas de grilla: layout ancho (hasta 1680px), tipografía Geist, blanco y negro, y el color solo en las portadas de cada proyecto. Bilingüe (inglés y español).

```bash
python3 -m http.server 8090 -d portfolio   # http://localhost:8090
```

## Estructura

```
portfolio/
  index.html                  home: intro, banner, frase UX/UI, trabajos, proceso, experiencia, about, contacto
  work/confidentally.html     caso con NDA (bloqueado con contraseña)
  work/confidentally-ui.html  design system y Builder con IA
  work/grill.html             GRILL Empresas (app de empleados + panel de cocina)
  work/mercado-play.html      challenge de Mercado Play: problema y citas, solución, baja y alta fidelidad, cada estado y el UI Kit de Figma pieza por pieza (`mp-kit-*`)
  work/strike.html            challenge de Strike: el flujo guiado, con prototipo, videos y design system
  assets/site.css             tokens (claro y oscuro), layout, trabajos, intro, agente, cursor
  assets/case.css, case.js    la plantilla de los casos (solo se cargan en work/)
  assets/site.js              idioma, intro, scroll suave, reveals, escenas de scroll, trabajos, cursor, tema, lightbox, NDA, CV
  assets/hero.js              movimiento del degradé del inicio (solo en la home)
  assets/agent.js             asistente que responde con lo del CV y el contenido del sitio
  assets/favicon.svg          el ícono: el globo negro con el triángulo blanco (más favicon-32.png y apple-touch-icon.png)
  assets/Julian_Gerardi_CV.pdf  CV para descargar
  assets/img/                 capturas en WebP (cn-/cf- Confidentally, ds- design system, g- GRILL, mp- Mercado Play)
  _build/                     scripts que generan los HTML (mockups.py: Safari, iPhone y notificaciones; scenes.py: escenas de scroll; builder_ui.py: el Builder de Confidentally UI y sus íconos; cs.py: la plantilla de los casos)
```

## Marca y tamaño

- La marca es un triángulo invertido (aparece suave al cargar y baja apenas al pasar el mouse; en el pie salta y gira) con "Julián Gerardi" en Geist Mono. El favicon es el globo del asistente: negro, con el triángulo en blanco.
- Todo el diseño está a la escala de ver la página al 90%: el `html` tiene `font-size: 90%` y las medidas en px del CSS están multiplicadas por 0,9.

## Vista previa al compartir (LinkedIn, WhatsApp, Slack, X)

- Cada página lleva etiquetas Open Graph y de Twitter (`social()` en `_build/common.py`): título, descripción, URL canónica e imagen. Sin ellas, LinkedIn armaba la vista previa con el primer título y la primera imagen que encontraba.
- La imagen es `assets/og.jpg` (1200×630, JPG): el triángulo, "Julián Gerardi", "Senior Product Designer" con el degradé de la marca y el mesh verde/violeta del hero. Su fuente es `_build/og-card.html`: se abre en Chromium a 1200×630 (mejor a 2x y reducida) y se exporta a JPG. El texto va centrado porque LinkedIn y WhatsApp recortan los costados en las miniaturas.
- Estas URLs son absolutas (`SITE` en `common.py`, hoy `https://juliangerardi.github.io/Portfolio/`); si el sitio cambia de dirección, hay que actualizar esa constante.
- LinkedIn guarda la vista previa unos días. Para que tome la nueva: pegar el link en https://www.linkedin.com/post-inspector/ y pedir que la vuelva a leer. Los mensajes ya enviados no cambian.

## Publicación (GitHub Pages)

La carpeta `portfolio/` es el sitio completo, sin build de servidor: se sube tal cual a la raíz del repositorio `JulianGerardi/portfolio` y GitHub Pages lo sirve en **https://juliangerardi.github.io/portfolio/**.

1. Crear el repositorio público `portfolio` (vacío) en GitHub y darle acceso a la app de Claude.
2. Subir el contenido de `portfolio/` a la rama `main` (el `.nojekyll` evita que Jekyll ignore `_build/`).
3. En el repositorio: *Settings → Pages → Build and deployment → Deploy from a branch → `main` / `(root)`*.

Todos los links son relativos, así que funciona igual en `/portfolio/`, en local y en cualquier otra ruta.

## Idioma

Cada texto se escribe dos veces con `T(en, es)` en `_build/`, que genera `<span lang="en">…</span><span lang="es">…</span>`. El CSS muestra solo el idioma de `<html data-lang>`. El switch EN/ES del menú lo cambia y lo recuerda (`localStorage`, clave `jg-lang`); la primera vez sigue el idioma del navegador. También traduce el título de la pestaña, la descripción, los placeholders y los textos alternativos de las imágenes (`data-alt-es`).

## Movimiento

- **Intro**: cada vez que se entra a la home desde afuera del sitio, una pantalla negra cuenta de 0 a 100 con palabras que pasan (Research, Systems, Interfaces, Prototypes) y se levanta. Navegando entre páginas del sitio no se repite.
- **Scroll suave** con [Lenis](https://github.com/darkroomengineering/lenis) (CDN). Cada paso de la rueda tiene un tope y el destino del scroll nunca se adelanta más de una pantalla, así un scroll rápido no salta hasta el final. Los bloques con `data-reveal` suben al entrar, los títulos `.lines` aparecen palabra por palabra detrás de una máscara, y los números con `data-count` cuentan.
- **Transición entre páginas**: una cortina cubre la pantalla al salir y se levanta al entrar.
- **Inicio**: una tarjeta clara con el mismo brillo verde y violeta del final de la página, que se mueve solo y sigue el puntero. Las palabras clave de la frase (sin subrayado hasta pasar el mouse) muestran el proyecto al que apuntan en su escena de marca: una ventana de Safari sobre un degradé suave con una notificación (Confidentally, GRILL, Strike), el monitor con el diagrama Figma → Claude Code → Storybook (Confidentally UI) o la ventana inclinada sobre el amarillo de Mercado Play (design systems → Confidentally UI, IA → Strike, prototipos → Confidentally, productos de punta a punta → GRILL, que la gente usa → Mercado Play). En el celular el primer toque muestra la tarjeta y tocarla (o tocar la palabra otra vez) abre el caso. Se configuran en `HOT` de `_build/index_page.py` y `brand_scene()` de `_build/mockups.py`.
- **UX/UI**: debajo del banner, una frase corta cuyas palabras se encienden a medida que se scrollea, con los años, los cuatro países con sus banderas y las áreas de práctica.
- **Proceso**: las cinco etapas son cards; al pasar el mouse se eleva un poco y se enciende al estilo IA: el degradé verde y violeta del orbe del asistente (botón "Preguntame") corre por el borde con un haz de luz que lo recorre, y detrás respira un halo suave de los mismos colores.
- **Casos**: usan la plantilla de `_build/cs.py` (ver *Casos, la plantilla*). De las escenas de `site.js` (`data-scene`) queda en uso `builder` en Confidentally UI: se reproduce sola cuando aparece (`data-play`, en ms), con un botón "Ver de nuevo".
- Con "reducir movimiento" activado en el sistema, todo queda quieto.

## Pantallas en detalle y UI Kit

El UI Kit de Mercado Play va en la sección negra del caso, con cada componente y sus estados (`comp()` y `state()` en `_build/mercado_page.py`, estilos `.kd` de `site.css`).

- **Confidentally**: ya no muestra la ficha del paciente de Figma ni su UI Kit, ni enlaza al prototipo en vivo (tampoco en el pie): el producto es confidencial. Sólo enlaza al design system, que tiene su propio caso.
- **Confidentally, la app de hoy**: el producto es confidencial, así que el caso muestra sólo el Dashboard, Scheduling, la ficha del paciente (patient dashboard), las animaciones de los botones y la entrada a Clinical Mode; nada de claims, facturación, exámenes ni otras pantallas. Las capturas salen de la app publicada (`juliangerardi.github.io/red-dental-studio`, la rama `main` de este repo) con Playwright a 2x: escritorio a 1440 px (`cn-dashboard`, `cn-patient`, `cn-scheduling`, reducidas a 2000 × 1250), tablet a 1180 px con toque (`cn-t-patient`, `cn-t-scheduling`) y celular a 390 px (`cn-m-dashboard`, `cn-m-patient`, `cn-m-scheduling`, 780 × 1688). Las mismas pantallas van en el hero, la tarjeta de la home y la tira del índice.
- **Confidentally, videos** (H.264 sin audio, con póster `cf-*-poster.webp`): `cf-clinical.mp4` es la cuarta pestaña de las pantallas clave (de la ficha a Clinical Mode, con su pantalla de carga). *En movimiento* tiene `cf-tour.mp4` (escritorio: check-in, la semana, la ficha y la entrada a Clinical Mode) junto a `cf-tour-m.mp4` (celular). *Microinteracciones* tiene cuatro clips de cerca, grabados a 2x y recortados a 720 × 450 px de pantalla: `cf-b-checkin`, `cf-b-encounter`, `cf-b-tabs` y `cf-b-schedule`, cada uno con la duración y la curva reales del CSS de la app. Se graban con el mismo método que Strike (screencast de Chrome con `--force-device-scale-factor=2`, cursor dibujado en escritorio y un punto de toque en el celular); los recorridos se arman en tramos unidos con un fundido de 0,4 s.

## Casos, la plantilla

Los cinco casos usan la misma plantilla, hecha desde cero: `_build/cs.py`, estilos en `assets/case.css` y movimiento en `assets/case.js` (solo se cargan en los casos). La idea: el producto primero, textos cortos y un movimiento que acompaña el scroll, con la identidad del sitio (blanco/negro, Geist, el verde y el violeta de la marca) y el color de cada proyecto (`tint`: el azul de Confidentally, el lima de GRILL, el cian de Strike, el amarillo de Mercado Play).

- **Nitidez, como regla:** ninguna imagen se muestra más ancha que la mitad de sus píxeles (`--nw`; las capturas son a 2x). Las de Mercado Play son exportaciones de Figma a 1x (frames de 1440 px): se muestran a 720 px como máximo y las piezas del kit a su tamaño, sin agrandar; para verlas nítidas en pantallas retina hay que volver a exportarlas a 2x. Los videos de Strike vienen en dos tamaños (`-hd.mp4` a 2880 px desde 900 px de pantalla y el normal a 1440 px, con póster `-hd-poster.webp`). El movimiento solo desplaza, recorta o inclina en 3D: nunca agranda una captura ni le deja un filtro puesto.
- **Videos del tamaño justo:** cada video con un título arriba se achica según el alto de la pantalla, para leer el título y ver el video a la vez (`show`, `duo`).
- **Mockups ilustrativos, dibujados en CSS:** celular con marco de titanio, Dynamic Island, botones y barra de estado (9:41, señal, wifi, batería; clara u oscura) (`phone`, también con un video adentro); notebook con cámara y base (`laptop`); tablet (`tablet`); ventana de navegador (`win`); piezas de UI con sombra (`piece`); una notificación (`notif`). Van sobre paneles con el degradé de la marca y del proyecto (`panel`, tonos `tint`, `violet`, `mint`), y con `cs-live` un brillo que se mueve despacio. Las notas a mano (Caveat, en violeta) con una flecha que se dibuja sola señalan lo importante (`note`, la flecha apunta abajo por defecto; `--up` y `--right` la dan vuelta).
- **Hero:** un bento de tres paneles con el producto, que se abren desde abajo y enfocan al cargar; después el título palabra por palabra, la bajada con botones, métricas en tarjetas (los números cuentan) y la ficha.
- **Secciones** (`head_` + `section`): número y etiqueta, un título y una línea con la idea clave en negrita. Cada sección es un capítulo de la píldora de abajo (número, nombre y progreso; se esconde en el celular).
- **Piezas:**
  - `journey`: el problema, la solución (o el objetivo) y cada paso en una fila que avanza de costado con el scroll, unidas por una línea con el degradé de la marca que se dibuja. Cada paso puede ser una pantalla, un texto, una pieza de UI o HTML. En el celular se desliza a mano.
  - `say`: una frase en tres pasos sobre un degradé a todo el ancho, con cinco píldoras de vidrio alrededor (pocas, muchas, ordenadas); el segundo paso tacha una palabra y la corrige a mano.
  - `tabs`: un dispositivo (notebook, navegador o celular) con varias pantallas y una lista al costado. La sección queda fija y el scroll pasa de una pantalla a la otra (cada paso ocupa la mitad de una pantalla de scroll), con una barra que marca el avance dentro del paso; un clic en la lista lleva el scroll a ese paso. Los videos adentro se reproducen solo en su paso. En el celular se ve el dispositivo arriba y sólo el paso actual con puntos de progreso.
  - `flow`: un diagrama que se arma con el scroll, una pieza por paso, sobre el mismo mecanismo (`data-at` en cada pieza; `is-set` cuando ya llegó, `is-cur` la actual). En Confidentally UI muestra cómo se hizo: el archivo de Figma (variables, componentes, estilos), Claude Code comparando el diseño con el código, el código real del botón (`src/components/ui/button.tsx`), la página de botones en Storybook y quién lo usa (devs, la app, el Builder). En el celular se ve una pieza por vez.
  - `fan`: tres celulares que se abren en abanico en 3D al entrar (Strike tiene el flujo grabado en el celular en el del medio, `st-phone.mp4`).
  - `duo`: un video de escritorio y un celular juntos; `clips`: videos chicos en grilla con su spec; `cards`: una pieza de UI arriba y una idea abajo; `split`: texto y producto lado a lado; `versions`: boceto → baja → alta; `scrub`: páginas largas que se desplazan dentro de su ventana mientras la sección queda fija; `quotes`; el design system sobre negro; el resultado que se enciende palabra por palabra y el próximo proyecto en grande.
- **NDA** (`gate`): Confidentally muestra el hero y la puerta; el resto está en `#nda-content` y `case.js` vuelve a medir cuando se desbloquea.
- **Movimiento reducido:** todo queda quieto y visible, las filas se deslizan a mano, la frase muestra sus tres líneas, las pestañas no avanzan solas y los videos muestran controles.

## Strike

`_build/strike_page.py` arma el caso del challenge de Strike (ciberseguridad): un flujo guiado para crear un ejercicio de seguridad sobre varios assets, con la plantilla de casos: el desafío y sus etapas, la frase, el flujo, las decisiones, la edición masiva, el prototipo con Strike Bot, el proceso, el celular (con el flujo grabado en el teléfono, `st-phone.mp4`), el design system y el resultado.

- **Videos** (`assets/video/st-*.mp4`, H.264, sin audio): grabados del prototipo con Playwright (screencast de Chrome con `--force-device-scale-factor=2` y un cursor dibujado) y codificados con ffmpeg (CRF 20). `st-flow` es el happy path completo, `st-m-bulk` la edición masiva y `st-m-bot` Strike Bot con su tour. Cada uno en `-hd.mp4` (2880 px) y normal (1440 px). `site.js` los reproduce solo mientras se ven.
- Pantallas del prototipo (`s-*.webp`): capturadas a 2x del prototipo en React (`JulianGerardi/Strike-Challenge`, publicado en `juliangerardi.github.io/Strike-Challenge/`), recorriendo el happy path completo con Playwright; las de celular (`s-m-*.webp`) a 390 px.
- Del Figma (`s-sketch.webp`, `s-lofi.webp`): exportadas por el MCP de Figma.
- Piezas de UI (`st-kit-p-*.webp`): capturadas a 2x del prototipo (que usa los mismos tokens que el Figma) y mostradas a la mitad de su ancho, así se ven nítidas. Para que el header fijo del prototipo no tape nada, la captura esconde los elementos fijos que quedan encima.

## Selected work

Sigue el tema: blanca en modo claro y negra en modo oscuro, con líneas finas entre filas y el número en verde. Cada fila tiene número, título y etiquetas; al pasar el mouse se invierte y se abre la vista previa del proyecto: el mismo bento del hero de su caso (la notebook o el navegador, el celular y una pieza, sobre el degradé del proyecto), armado con `cs.preview()` en `_build/index_page.py` (`PREVIEW`). Los paneles se abren desde abajo uno tras otro y los dispositivos siguen un poco al puntero (la pantalla grande hacia atrás, las piezas chicas hacia adelante). En el celular las filas están siempre abiertas y el bento se arma en dos filas cuando el proyecto aparece. La home carga `case.css` para estos mockups.

El cursor es un cuadrado blanco con `mix-blend-mode: difference`: invierte lo que tiene debajo, crece sobre links y, sobre el título de un proyecto, se agranda y muestra el año (`data-cursor`).

## Casos

Cada caso tiene una barra con breadcrumbs (Inicio / Trabajos / Proyecto), el número de proyecto, flechas a anterior y siguiente, y una línea de progreso de lectura. Al final, el próximo proyecto en grande y los demás.

## CV y asistente

- El CV se descarga desde el menú, About, Contacto y el pie. Dentro del visor de Artifacts de Claude pasa por la ventana de descarga del visor.
- El asistente ("Preguntame", el globo negro con el triángulo, con sombra) no usa ninguna IA externa. Las preguntas generales (quién es, cómo trabaja con devs, stakeholders y CEOs, research y tests de usabilidad, Claude Code y el design system llevado de Figma a Storybook, disponibilidad, contacto, CV, idiomas, formación) tienen respuestas escritas en `assets/agent.js` (`INTENTS`), basadas en el CV; el resto lo busca en el texto de las páginas y responde con el párrafo que corresponde, con un link a esa sección. El contenido del caso con NDA no se usa. Dentro del panel vuelve el cursor del sistema.

## Editar

```bash
python3 portfolio/_build/build.py
```

- `_build/common.py`: head, menú, breadcrumbs, agente, pie, mockups, portadas y tiras de trabajos.
- `_build/index_page.py`: la home (intro, banner, about).
- `_build/experience.py`: la experiencia tal cual el CV; cada rol se despliega con sus logros, el lugar y la modalidad.
- `_build/cs.py`: la plantilla de los casos.
- `_build/cases_page.py`: Confidentally, Confidentally UI y GRILL.
- `_build/mercado_page.py`: Mercado Play.
- `_build/strike_page.py`: Strike.

Los colores de marca de cada portada están en `assets/site.css` (`--dental-*`, `--ds-*`, `--grill-*`, `--mp-*`).

## Pie

Como el de vercel.com: columnas de links (trabajos, sitio, proyectos en vivo, contacto) y un selector de tema (sistema, claro, oscuro).

## Contraseña del caso con NDA

La contraseña actual es `dental2026`. Se guarda como hash SHA-256 en `data-hash` (en `_build/cases_page.py`). Para cambiarla:

```bash
printf 'nueva-clave' | sha256sum
```

Es un candado suave: el contenido está en el HTML, así que sirve para pedir permiso a quien lo lee, no para proteger información sensible.
