# Mapa de Quila Quina — reglas del proyecto

Leé este archivo entero antes de tocar nada. Después leé `index.html` y `textos.js`.

## Cómo trabajar
La dueña del proyecto es diseñadora, no programadora. Escribile en español rioplatense, claro y sin tecnicismos.
- No cambies el diseño ni el contenido sin preguntar antes.
- Primero se trabaja en mockup. Subí a GitHub solo cuando ella diga "subilo".
- Si te falta información, pedila. No inventes datos del lugar.
- Para cambios chicos no pases el código entero.
- Los textos nuevos se proponen primero y se aplican después del ok.
- Este archivo es público: no escribas acá nombres, datos personales ni quién hizo la página.

## El proyecto
Página web (mobile first) a la que se llega escaneando un QR en el muelle de Quila Quina. Muestra un mapa ilustrado del circuito a pie con una tarjeta por parada.
- Publicada con GitHub Pages: https://belenmicheli17.github.io/mapa-quilaquina/
- El QR usa https://belenmicheli17.github.io/mapa-quilaquina/?qr=muelle (con `?qr=muelle` aparece el cartel "Estás acá" en el muelle).
- HTML, CSS y JS puro, con el mapa en SVG dentro de `index.html`. Sin librerías, para que cargue rápido.
- En el muelle hay wifi, pero en el resto de Quila Quina no hay señal. `sw.js` guarda la página en el celular para que funcione sin señal. **Hay que mantener eso siempre.** Si agregás un archivo nuevo que la página necesita, sumalo a la lista de `sw.js` y subí el número de versión (`qq-v2`, `qq-v3`…).

## Archivos
- `index.html`: diseño, mapa SVG y funcionamiento.
- `textos.js`: todos los textos en español, portugués e inglés. Los textos se editan acá.
- `sw.js`: guarda la página en el celular para usarla sin señal.
- `CLAUDE.md`: este archivo.

## Diseño
- Paleta "Bosque de otoño": hueso #F3E9DC, ocre #D9953A, óxido #B5502F, salvia #8A9A6B, verde profundo #2F4A3A, agua #6FA3A8. Pasto del mapa #C9D3A8, arena #E9D6B4.
- Estilo ilustrado, plano, amable, casi infantil pero no tecnológico. Lleva árboles tipo cono y redondos, agua con olitas, muellecito con lancha, capilla, gruta, puente y caballitos. Que tenga onda sin quedar pesado.
- Letras grandes y con mucho contraste, porque se usa a pleno sol y la usan personas de todas las edades. No achicar textos.
- Celu: título "Bienvenidos a Quila Quina", aviso "Esta guía queda guardada en tu celular y funciona sin señal", selector de idioma ES/PT/EN con banderitas de Argentina, Brasil y Reino Unido, y "3,3 km · 1 h 30". Debajo va el mapa (245 px de alto), los puntitos de progreso, la tarjeta de la parada y abajo una caja del mismo ancho. Tarjeta y caja se deslizan juntas, con el dedo o con el botón "Seguir ›". El carrusel es infinito porque el circuito es circular, y la última tarjeta dice "Volver al muelle ↻".
- Mapa: el camino recorrido se pinta en óxido y el pin camina por el sendero. En el muelle se ve el mapa completo y en cada parada hace zoom suave. Tiene zoom con dos dedos, arrastre, botones + / −, "ver todo" y leyenda "Camino para autos / A pie".
- PC: mapa grande a la izquierda y tarjeta con caja a la derecha.
- Cada parada tiene un color de borde que va rotando con la paleta.
- "Baños públicos" es una etiqueta celeste con letra blanca, abajo a la izquierda en la tarjeta, a la altura del botón Seguir (muelle, Puntilla y cascada).
- Las pills (etiquetas) van solo donde suman: muelle, Puntilla, cascada y capilla.

## Geografía del mapa (ya aprobada, no cambiarla sin preguntar)
- El lago queda al norte y al este. La Puntilla es la punta norte. El muelle está sobre la costa este.
- El Arroyo Grande baja de sur a norte por el oeste y desemboca en el lago.
- El circuito va del muelle por la costa hacia la Escuela 33 y La Puntilla. De ahí cruza por adentro (no por la playa) a la desembocadura, y baja por la margen derecha del arroyo por el cipresal hasta el puente y la cascada. Vuelve por el sendero solo a pie del sur (gruta de la Virgen y agua mineral), pasa por la capilla y llega al muelle.
- La ruta 108 cruza por el medio y pasa por el puente. La calle recta va del cobro de acceso al muelle (es de autos, no es parte del circuito). La calle del medio pasa por la seccional.
- El camino de autos va del muelle a La Puntilla y desde ahí, por el medio, hasta el puente, dejando el espacio del cipresal entre el camino y el arroyo.
- Hay dos lugares de cabalgatas, cada uno con un ícono de caballito: uno al lado de la capilla y otro al final de los puestos de artesanos, entre el muelle y la ruta.
- La seccional y el cobro de acceso se marcan con rombos y no son paradas.

## Paradas (distancia desde la anterior)
1. **Muelle**: inicio y fin, vuelta completa 1 h 30. Pills: Artesanías locales, Salidas en lancha, Dulces y regionales, Fitocosmética. Baños públicos. Texto: inicio y fin de la vuelta, bahía reparada del viento, en auto se puede ir hasta La Puntilla y el puente. Caja de abajo "Actividades en el muelle": paseos y salidas de pesca en lancha; dulces, licores y escabeches regionales; cosmética natural; piedras preciosas; plantas y hierbas secas; tortas fritas; kayak y sombrillas.
2. **Escuela 33** (600 m · 15 min): "Escuela rural de la comunidad de Quila Quina." Caja: llevate tu basura.
3. **La Puntilla** (250 m · 7 min): es de los puntos más importantes. Pills: Sombra de árboles, Salvavidas, Agua fría. Baños públicos. Recuadro destacado de venta ambulante: vecinos de la comunidad de Quila Quina recorren la playa con pan, tortas fritas, comidas caseras y ensalada de frutas (que diga "vecinos de la comunidad", porque la venta fija es de gente de afuera). Caja: publicidad "Paseos en lancha por la bahía · Salidas: consultar en el primer puesto del muelle", con botones de WhatsApp e Instagram.
4. **Desembocadura** (550 m · 15 min): playa para todos, donde el arroyo llega al lago. Se puede seguir por la playa o por el cipresal. También se practica kitesurf y windsurf (que no parezca una zona solo para eso). Caja: no hagas fuego.
5. **Cipresal** (190 m · 5 min): empieza cerca del puente. Tramo tranquilo entre cipreses junto al arroyo, ideal para caminar despacio y escuchar el agua. Caja: llevate tu basura.
6. **Cascada "Arroyo Grande"** (500 m · 14 min): es un rápido. Pills: Artesanías locales, Ingreso con aporte. Baños públicos. Texto: la comunidad cobra un pequeño aporte para el mantenimiento del lugar. Caja: no hagas fuego.
7. **Virgen y agua mineral** (730 m · 20 min): sendero solo a pie, espacio con la Virgen y vertiente de agua mineral natural, sin gas, que se puede tomar. Caja: no alimentes a la fauna (va en la caja, no en el texto).
8. **Capilla y cabalgatas** (320 m · 9 min): capilla siempre cerrada, para ver por fuera. Dos salidas de cabalgatas con "guías locales de Quila Quina", una al lado de la capilla y otra al final de los puestos de artesanos. El muelle queda a 150 m (4 min). Caja: "Salidas en lancha por el Lácar · Volvé al muelle y salí al lago", con WhatsApp e Instagram.

Avisos de cuidado (van en las cajas sin publicidad): no hagas fuego (zona muy seca, riesgo de incendio), llevate tu basura (en Quila Quina no hay recolección, llevala a San Martín de los Andes) y no alimentes a la fauna.

## Lo que NO se menciona
Restaurantes ni food trucks (tampoco La Patagua ni Nehuen Piuke), precios, el nombre del muelle, el significado del nombre Quila Quina, Mirador al Puerto, Vista a la cascada ni camping (queda para otra etapa).

## Contacto de las lanchas
WhatsApp 5492944539837 (variable `WA_NUM` en `index.html`) e Instagram pesca.lacar.

## Idiomas
Todo el contenido va en español, portugués y inglés. La página elige el idioma del celular y recuerda el que elija la persona. Cualquier texto nuevo va en los tres idiomas.

## Pendientes
1. Mejorar el diseño de las cajas de abajo.
2. A futuro: botón de flora y fauna, mapa en Figma para retocarlo, trazado exacto con GPX, contador de visitas para mostrar a anunciantes y publicidades reales en cada parada.

## Rediseño (ya publicado en la página)
El diseño nuevo ya está en `index.html` y reemplaza lo que dicen las secciones Diseño y Paradas cuando no coinciden. Lo que se pidió y está aplicado:
- Funciona como app de mapa en el celu: mapa a pantalla completa y abajo un panel fijo con la parada (sin rayita de desplegable). En compu, mapa a la izquierda y panel a la derecha.
- Lo primero que se ve es el mapa (el QR va pegado en el cartel del mapa del muelle). Arranca con zoom en el muelle y está girado 90° a la derecha, como si llegaras por el muelle (lago abajo).
- Sin botones + / − (zoom con los dedos) y sin leyenda de autos / a pie. Queda solo "ver todo".
- Arriba del punto de la parada actual aparece su nombre. La ida entre paradas es más lenta y suave.
- Botón Seguir más chico, letras de pills y avisos más grandes, se puede agrandar el texto con dos dedos.
- Muelle: "Inicio del recorrido · vuelta completa 1 h 30", sin pill de "Estás acá". Texto: en auto se puede hacer la vuelta completa, y en pills todo lo que se vende en los puestos (incluye stickers de Quila Quina).
- **Muy importante:** nunca destacar un puesto sobre otro ni que parezca publicidad de alguien.
- Textos nuevos en el mockup: bahía reparada del viento en La Puntilla; Desembocadura "desde La Puntilla hasta acá es todo playa"; Cipresal con árboles nativos y lugar importante; Cascada con acceso en auto tras 17 km de ripio; Virgen con leves subidas y bajadas; multa de Parques Nacionales en "No hagas fuego"; Cipresal lleva "No alimentes a la fauna" en vez de basura.
- Por decidir: el muelle dice que en auto se hace la vuelta completa, pero la parada 7 es solo a pie. Confirmar la frase de los 17 km de ripio.
- Pendiente: pasar la página a una dirección neutra antes de imprimir el QR definitivo.
