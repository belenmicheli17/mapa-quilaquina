# Mapa de Quila Quina — cómo trabajar

Antes de tocar nada, leé **DECISIONES.md** entero: ahí están todas las decisiones del proyecto
(recorrido, geografía, diseño, textos y lo que no va). Después leé `index.html` y `textos.js`.
Este archivo no repite decisiones, para que no se contradigan.

## Con la dueña del proyecto
Es diseñadora, no programadora. Escribile en español rioplatense, claro y sin tecnicismos.
- No cambies el diseño ni el contenido sin preguntar antes.
- Primero se trabaja en mockup. Subí a GitHub solo cuando ella diga "subilo".
- Si te falta información, pedila. No inventes datos del lugar.
- Para cambios chicos no pases el código entero.
- Los textos nuevos se proponen primero y se aplican después del ok. Siempre en los tres idiomas.
- Cuando se decide algo nuevo, anotalo en DECISIONES.md y corregí lo que quedó viejo.
- Este repositorio es público: no escribas nombres, datos personales ni quién hizo la página.

## Archivos
- `index.html`: diseño, mapa SVG y funcionamiento.
- `textos.js`: todos los textos en español, portugués e inglés. Los textos se editan acá.
- `sw.js`: guarda la página en el celular para usarla sin señal. **Mantenerlo siempre.**
  Si agregás un archivo que la página necesita, sumalo a la lista de `sw.js` y subí el número de
  versión (`qq-v3`, `qq-v4`…). Cada vez que cambies la página, subí también ese número.
- `DECISIONES.md`: las decisiones del proyecto.
- `CLAUDE.md`: este archivo.

## Datos técnicos
- Publicada con GitHub Pages: https://belenmicheli17.github.io/mapa-quilaquina/
- El QR usa `?qr=muelle` al final de la dirección.
- HTML, CSS y JS puro, sin librerías. El mapa es un SVG dentro de `index.html`, dibujado en su
  orientación original (lago al norte y al este) y girado 90° con una transformación.
