# Tierra Media · Atlas de las dos sagas
Web estática de una sola página: HTML + CSS + JavaScript, con Bootstrap 5 (estructura, carrusel, modales, scrollspy, responsive) y Tailwind (utilidades; preflight desactivado y prefijo `tw-` (sus clases `collapse`, `container`, `block` chocan con Bootstrap)). No necesita compilar.

## Ejecutar
`python3 -m http.server 8000` dentro de la carpeta y abrir http://localhost:8000 (necesita internet para Bootstrap, Tailwind y las fuentes).

## Estructura
- `index.html` · `css/styles.css` · `js/app.js` (render y lógica) · `js/data.js` (todo el contenido)
- `assets/img/cities/<saga>/<id>.jpg` · `assets/img/characters/<saga>/<id>.jpg` · `assets/img/sections/` · `assets/img/maps/`
- `assets/video/<id>.mp4` para el botón “Descubrir personaje” (o URL embed en el campo `v`).

- `assets/img/ui/`: `anillo-menu.png` (menú y pie, gira al pasar el ratón) y `anillo-divisor.png` (separador entre secciones).
- `hobbit-logo.png`: logo de El Hobbit (sustituye al anillo y al texto en el menú y el pie cuando se elige esa saga).

## Imágenes
- `assets/img/objects/<id>.png`: objetos con fondo transparente (todos los objetos tienen ya imagen).
- `assets/img/events/`: imágenes de la cronología que no son ciudades.
- Aún sin imagen: Frodo y Arwen (Señor de los Anillos) y los fondos de sección de El Hobbit (usan degradado).
