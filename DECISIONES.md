# Decisiones del proyecto: Mapa de Quila Quina

Registro de lo que se decidió y por qué. Es el único lugar donde se anotan las decisiones
(CLAUDE.md solo dice cómo trabajar). Antes de cambiar algo de esta lista, preguntar.
Cuando se decide algo nuevo, se anota acá y se borra o corrige lo que quedó viejo.

## Qué es
Página web a la que se llega por un QR pegado en el cartel del mapa del muelle de Quila Quina.
Muestra un mapa ilustrado del circuito a pie con la información de cada parada. Se usa casi
siempre en celular (es la prioridad; en compu también tiene que verse bien), a pleno sol y por
gente de todas las edades. Lo principal es el mapa, porque en el muelle no hay un buen mapa del
área (el del cartel muestra todo el Parque Nacional y el recorrido queda muy chico).

- En el muelle hay wifi; en el resto de Quila Quina no hay señal. La página se guarda en el celular
  (sw.js) para funcionar sin señal. Mantenerlo siempre.
- El QR apunta a `.../mapa-quilaquina/?qr=muelle`. Con `?qr=muelle` aparece "Estás acá" en el muelle.
- Todo el contenido va en español, portugués e inglés.
- HTML, CSS y JS puro, sin librerías, para que cargue rápido.

## Recorrido (aprobado)
Circuito circular, 3,3 km, 1 h 30 a paso tranquilo (no usar 50-55 min: es poco).

| # | Parada | Desde la anterior |
|---|--------|-------------------|
| 1 | Muelle (inicio y fin) | — |
| 2 | Escuela 33 | 600 m · 15 min |
| 3 | La Puntilla | 250 m · 7 min |
| 4 | Desembocadura | 550 m · 15 min |
| 5 | Cipresal | 190 m · 5 min |
| 6 | Cascada "Arroyo Grande" | 500 m · 14 min |
| 7 | Virgen y agua mineral | 730 m · 20 min |
| 8 | Capilla y cabalgatas | 320 m · 9 min |
| — | Vuelta al muelle | 150 m · 4 min |

Mediciones hechas a mano en Google Maps ("Medir distancia"), porque Maps marca mal los caminos:
manda a cruzar el arroyo en vez del puente y dice que no se puede caminar por la playa.
Para un trazado exacto, a futuro: grabar la vuelta con Wikiloc o Strava y usar el GPX.

Otros datos medidos: muelle → capilla ~150 m; muelle → Virgen y agua mineral ~470 m por el sendero;
escuela → seccional 230 m por la calle del medio; desembocadura → puente ~375 m; puente → entrada
de la cascada ~300 m; muelle → entrada de la cascada por el sendero de la Virgen 1,2 km.

## Geografía (corregida varias veces, no cambiar sin preguntar)
- El lago queda al norte y al este. La Puntilla es la punta de Quila Quina: el punto 3 va pegado
  a la punta. El muelle está sobre la costa este, donde Google Maps dice "Quila Quina" en grande.
- Sentido del circuito: muelle → por la costa a la escuela y La Puntilla → por adentro (no por la
  playa) a la desembocadura → baja por la **margen derecha** del arroyo, por el cipresal, hasta el
  puente → entrada de la cascada → vuelve por el sendero del sur → capilla → muelle.
- El cipresal empieza cerca del puente. El tramo del puente al punto 6 es corto.
- **Sendero de la Virgen:** es solo a pie y distinto de la calle recta. Va del muelle hacia el sur,
  por la Gruta de la Virgen y el agua mineral, hasta la entrada de la cascada.
- **Calle recta:** va del cobro de acceso al muelle. Es para autos y no es parte del circuito
  (quien llega en auto pasa por la entrada de la cascada).
- **Camino de autos:** del muelle a La Puntilla y, desde ahí, por el medio hasta el puente, dejando
  el espacio del cipresal entre el camino y el arroyo.
- La ruta 108 cruza por el medio y pasa por el puente. La seccional está sobre la calle del medio.
- La seccional y el cobro de acceso se marcan como referencia (rombos), no son paradas.
- Cabalgatas: dos lugares con ícono de caballito, uno al lado de la capilla y otro al final de los
  puestos de artesanos, cerca del muelle yendo hacia La Puntilla.
- La "zona de balnearios" es toda la costa: todo es playa. De La Puntilla a la desembocadura es todo playa.
- Camping: hay varios cruzando el puente. Queda para otra etapa.

## Diseño (versión publicada en diciembre: es la que vale)
- Paleta "Bosque de otoño": hueso #F3E9DC, ocre #D9953A, óxido #B5502F, salvia #8A9A6B,
  verde profundo #2F4A3A, agua #6FA3A8. Pasto #C9D3A8, arena #E9D6B4. (La paleta "Lago y arcilla"
  quedó como alternativa para probar.)
- Estilo plano, colorido y amable, casi infantil pero no tecnológico ni formal. Árboles tipo cono y
  redondos, agua ondulada, muellecito con lancha, capilla, gruta, puente, caballitos. Con onda
  pero sin cargar. Referencias que gustaron: mapa animado de Codrops (el camino se dibuja al
  avanzar), Le OFF Paris (mapa plano interactivo), interacciones de Byooooob (pero menos color),
  paleta de New Valley Labs llevada a colores más naturales.
- Las ilustraciones no se hacen a mano: SVG plano, y como mucho alguna generada con IA en el mismo estilo.
- **No achicar textos**: se lee al sol y lo usa gente de todas las edades, también gente grande.
  Se puede agrandar el texto con dos dedos.
- **Funciona como app de mapa:** el mapa ocupa toda la pantalla y abajo hay un panel fijo con la
  parada. Sin rayita de "desplegable" arriba del panel (parecía que se podía tirar y no se podía).
  El panel ocupa un poco más que la mitad de la pantalla; si el texto es largo, se desliza adentro.
- **Mapa girado 90° a la derecha**, como si llegaras por el muelle: lago abajo, muelle entrando desde
  abajo. Árboles, capilla, gruta, caballitos y textos quedan derechos. Arranca con zoom en el muelle.
- En el mapa van solo los números de las paradas. Arriba del punto de la parada actual aparece su
  nombre (en el muelle con QR: "Estás acá · Muelle").
- El camino recorrido se pinta en óxido y el que falta queda en marrón suave (el crema se perdía).
  El pin camina por el sendero. La ida a la parada siguiente es lenta y suave; la vuelta, más rápida.
- Zoom y arrastre con los dedos. Sin botones + / −. Queda un botón "ver todo".
- Sin leyenda "Camino para autos / A pie" (es el mismo camino, no suma).
- Un solo color de acción: óxido marca la parada actual, verde profundo los botones.
- Panel: número, nombre, distancia, pills, texto y, al pie, el aviso o la publicidad que toca.
  Botones "‹" y "Seguir ›" (no muy grandes). También se pasa deslizando el panel de costado o
  tocando un número del mapa. Circuito infinito; en la última parada el botón dice "Volver al muelle ↻".
- "Baños públicos": etiqueta celeste con letra blanca, primera de las pills (muelle, Puntilla, cascada).
- Pills solo donde suman (muelle, Puntilla, cascada, capilla). Si son muchas molestan; la excepción
  es el muelle, donde van todas las cosas que se venden.
- Selector de idioma: un botón con banderita dibujada que despliega Español / Português / English
  (banderas dibujadas porque los emojis de bandera no se ven en Windows). Elige el idioma del
  celular y recuerda la elección.
- Compu: mapa grande a la izquierda y panel a la derecha.
- Fotos por parada: por ahora no (pesan y la página tiene que andar con poca señal).
- Descartado: "Parada 3 de 8", GPS de "estás acá" en vivo (el "Estás acá" es solo para el QR del muelle).

## Contenido: lo que NO va
- Restaurantes ni food trucks (tampoco La Patagua ni Nehuen Piuke).
- Precios (el cobro de acceso es de Parques Nacionales y lo trabajan personas de la comunidad).
- El nombre del muelle ni el significado del nombre "Quila Quina".
- Mirador al Puerto ni "Vista a la cascada".
- Camping (otra etapa).
- **No destacar unos puestos del muelle sobre otros.** Nada con tono muy publicitario. Los puestos
  se nombran todos por igual, sin decir qué vende cada uno.

## Contenido: cómo se dice
- Muelle: "Inicio del recorrido · vuelta completa 1 h 30". El texto no repite que acá empieza y
  termina la vuelta. Dice que atrás tuyo, en los puestos del muelle, vas a encontrar (en pills):
  salidas en lancha y pesca, artesanías, dulces, licores y escabeches, cosmética natural, piedras
  preciosas, plantas y hierbas secas, tortas fritas, kayak y sombrillas, stickers de Quila Quina.
- Escuela 33: "Escuela rural de la comunidad de Quila Quina." (no hablar de la seccional ahí).
- La Puntilla: la bahía reparada del viento es La Puntilla, no el muelle.
- Venta ambulante (La Puntilla): "vecinos de la comunidad de Quila Quina" (pan, tortas fritas,
  comidas caseras, ensalada de frutas). La venta fija no es de gente de Quila Quina.
- Desembocadura: playa para todos; desde La Puntilla hasta acá es todo playa. Se puede seguir por la
  playa o por el cipresal. Se practica kitesurf y windsurf (no es zona solo de eso).
- Cipresal: cipreses, árboles nativos; uno de los lugares más importantes de Quila Quina.
- Cascada: es un rápido. "La comunidad cobra un pequeño aporte para el mantenimiento del lugar."
  Se llega también en auto, después de 17 km de camino de ripio.
- Virgen y agua mineral: tramo solo a pie; sendero simple con leves subidas y bajadas. Agua
  mineral natural, sin gas, se puede tomar.
- Capilla: siempre cerrada, para ver por fuera.
- Cabalgatas: "con guías locales de Quila Quina" (solo personas de la comunidad).

## Avisos y publicidad al pie de cada parada
- La Puntilla: paseos en lancha por la bahía, "Salidas: consultar en el primer puesto del muelle",
  con WhatsApp e Instagram (pesca.lacar).
- Capilla: "Salidas en lancha por el Lácar · Volvé al muelle y salí al lago", con WhatsApp e Instagram.
- WhatsApp de las lanchas: 5492944539837 (es un solo número para todo). Los botones tienen que
  abrir WhatsApp de verdad.
- Avisos de cuidado:
  - Escuela 33: llevate tu basura (no hay recolección: llevarla a San Martín de los Andes).
  - Desembocadura y cascada: no hagas fuego (zona muy seca, riesgo de incendio; si hacés fuego en
    un lugar no permitido, Parques Nacionales te puede multar).
  - Cipresal y Virgen: no alimentes a la fauna (en la Virgen va en el aviso, no en el texto).
- A futuro, publicidad de otros comercios por parada (cada aviso abre otra página).

## Por decidir
- El muelle dice "En auto se puede hacer la vuelta completa", pero el sendero de la Virgen es solo
  a pie. Definir qué se puede hacer en auto y corregir el texto.
- Cascada: confirmar cómo decir lo de los 17 km de ripio (¿es por donde entran los autos a Quila Quina?).
- El cartel "Esta guía queda guardada en tu celular y funciona sin señal": hoy aparece arriba del mapa
  y se va solo, y no gusta. Resolverlo en el rediseño.
- Rediseño del mapa: proponer 3 estilos bien distintos, respetando todo lo de este archivo.

## Ideas para más adelante
- Botón para conocer flora y fauna del lugar.
- Versión del mapa en Figma para retocarlo a mano.
- Contador simple de visitas, para mostrar a anunciantes.
- Trazado exacto con GPX.
- Publicarla bajo otro nombre u otro dominio, antes de imprimir el QR definitivo.
