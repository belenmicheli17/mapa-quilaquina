# Decisiones del proyecto: Mapa de Quila Quina

Registro de lo que se decidió y por qué. Complementa a CLAUDE.md (que dice cómo trabajar).
Antes de cambiar algo de esta lista, preguntar.

## Qué es
Página web a la que se llega por un QR en el muelle de Quila Quina. Muestra un mapa ilustrado del
circuito a pie con una tarjeta por parada. Se usa casi siempre en celular, a pleno sol y por gente de
todas las edades. Lo principal es el mapa, porque en el muelle no hay un buen mapa del área.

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

## Geografía del mapa (corregida varias veces, no cambiar sin preguntar)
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
- La seccional y el cobro de acceso se marcan como referencia, no son paradas.
- Cabalgatas: dos lugares con ícono de caballito, uno al lado de la capilla y otro al final de los
  puestos de artesanos, cerca del muelle yendo hacia La Puntilla.
- La "zona de balnearios" es toda la costa: todo es playa.
- Camping: hay varios cruzando el puente. Queda para otra etapa.
- Versión de diciembre (chat "Rediseño de página web", mockup sin subir): mapa a pantalla completa
  y girado 90° para que se vea como llegando por el muelle (lago abajo), con zoom inicial en el muelle.

## Diseño
- Paleta "Bosque de otoño": hueso #F3E9DC, ocre #D9953A, óxido #B5502F, salvia #8A9A6B,
  verde profundo #2F4A3A, agua #6FA3A8. Pasto #C9D3A8, arena #E9D6B4. (La paleta "Lago y arcilla"
  quedó como alternativa para probar.)
- Estilo plano, colorido y amable, casi infantil pero no tecnológico ni formal. Árboles tipo cono y
  redondos, agua ondulada, muellecito con lancha, capilla, gruta, puente, caballitos. Con onda
  pero sin cargar. Referencias que gustaron: mapa animado de Codrops (el camino se dibuja al
  avanzar), Le OFF Paris (mapa plano interactivo), interacciones de Byooooob (pero menos color),
  paleta de New Valley Labs llevada a colores más naturales.
- Las ilustraciones no se hacen a mano: SVG plano, y como mucho alguna generada con IA en el mismo estilo.
- **No achicar textos**: se lee al sol y lo usa gente de todas las edades. Los nombres del mapa
  llevan borde claro grueso para leerse con reflejo.
- El camino recorrido se pinta en óxido y el que falta queda en marrón suave (el color crema se
  perdía contra el pasto y las calles). El pin camina por el sendero de parada en parada.
- En el muelle se ve el mapa completo; en cada parada, zoom suave. Zoom con dos dedos, + / −,
  "ver todo". Leyenda "Camino para autos / A pie".
- Tarjetas: se pasan con el dedo o con "Seguir ›". Carrusel infinito (es un círculo); la última dice
  "Volver al muelle ↻". El borde cambia de color en cada parada.
- "Baños públicos": etiqueta celeste con letra blanca, abajo a la izquierda de la tarjeta, a la
  altura del botón (muelle, Puntilla y cascada). Reemplazó al ícono "WC" del mapa.
- Pills solo donde suman (muelle, Puntilla, cascada, capilla). Si son muchas, molestan.
- La caja de abajo es del mismo ancho que la tarjeta y se desliza con ella. Sin rojos fuertes de fondo.
- Selector de idioma con banderitas dibujadas (Argentina, Brasil, Reino Unido), porque los emojis de
  bandera no se ven en Windows. Elige el idioma del celular y recuerda la elección.
- Versión de PC: mapa grande a la izquierda y tarjeta a la derecha.
- Fotos por parada: por ahora no (pesan y la página tiene que andar con poca señal).

## Contenido: lo que NO va
- Restaurantes ni food trucks (tampoco La Patagua ni Nehuen Piuke).
- Precios (el cobro de acceso es de Parques Nacionales y lo trabajan personas de la comunidad).
- El nombre del muelle ni el significado del nombre "Quila Quina".
- Mirador al Puerto ni "Vista a la cascada".
- Camping (otra etapa). Kitesurf: poca información.
- No destacar unos puestos del muelle sobre otros. Nada con tono muy publicitario.

## Contenido: cómo se dice
- Cabalgatas: "con guías locales de Quila Quina" (solo personas de la comunidad).
- Cascada: es un rápido. "La comunidad cobra un pequeño aporte para el mantenimiento del lugar."
- Venta ambulante: "vecinos de la comunidad de Quila Quina" (pan, tortas fritas, comidas caseras,
  ensalada de frutas). La venta fija no es de gente de Quila Quina.
- Desembocadura: playa para todos; además se practica kitesurf y windsurf (no es zona solo de eso).
  Se puede seguir por la playa o por el cipresal.
- Agua mineral: natural, sin gas, se puede tomar.
- Capilla: siempre cerrada, para ver por fuera.
- La bahía reparada del viento es La Puntilla, no el muelle.
- Escuela 33: "Escuela rural de la comunidad de Quila Quina." (no hablar de la seccional ahí).
- En el muelle se alquilan sombrillas y kayaks. Actividades del muelle: paseos y salidas de pesca en
  lancha; dulces, licores y escabeches regionales; cosmética natural; piedras preciosas; plantas y
  hierbas secas; tortas fritas; kayak y sombrillas.

## Cajas de abajo de cada tarjeta
- Muelle: "Actividades en el muelle".
- La Puntilla: paseos en lancha por la bahía, "Salidas: consultar en el primer puesto del muelle",
  con WhatsApp e Instagram (pesca.lacar).
- Capilla: "Salidas en lancha por el Lácar · Volvé al muelle y salí al lago".
- Las demás, avisos de cuidado: no hacer fuego (zona muy seca, riesgo de incendio), llevarse la
  basura (no hay recolección: llevarla a San Martín de los Andes), no alimentar a la fauna
  (va en la caja de la Virgen, no en su texto).
- Los botones de WhatsApp tienen que abrir WhatsApp de verdad. Es un solo número para todo.
- A futuro, publicidad de otros comercios por parada (cada aviso abre otra página).

## Ideas para más adelante
- Botón para conocer flora y fauna del lugar.
- Versión del mapa en Figma para retocarlo a mano.
- Contador simple de visitas, para mostrar a anunciantes.
- Trazado exacto con GPX.
- Publicarla bajo otro nombre u otro dominio.
- Descartado por ahora: recorrido corto, "Parada 3 de 8", GPS de "estás acá" en vivo
  (el "Estás acá" es solo para el QR del muelle).
