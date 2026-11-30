# Brief · Col·leccions Studio

## El objetivo
Inventario de una colección (el ejemplo es de discos de vinilo) con fotos, estado, precio de compra y valor estimado. Al final del curso la app se instala con un instalador `.exe` y tiene su propia landing.

## Qué tiene que hacer
1. **Fichas de la colección**: Etapa 2. Crea index.html, styles.css y app.js con las fichas de Col·leccions Studio: añadir, editar y borrar piezas (título, artista, año, género, estado —como nuevo, muy bueno, bueno o regular—, precio de compra, valor estimado, fecha de adquisición y una foto que el usuario elige de su ordenador). Reduce la foto a 600 px de lado antes de guardarla para no llenar el almacenamiento. Guarda todo en localStorage. Carga los textos desde textos.json, de momento en castellano. Sirve la carpeta con python -m http.server 8000, ábrela en el navegador integrado y pasa las comprobaciones de la etapa 2 de proves.md.
2. **Galería, búsqueda y filtros**: Etapa 3. Añade una vista de galería con las fotos en cuadrícula y una vista de lista, un buscador por título o artista, filtros por género y estado, y ordenación por año, valor o fecha de adquisición. Al pulsar una pieza se abre su ficha completa. Pasa las comprobaciones de la etapa 3.
3. **El valor de la colección**: Etapa 4. Añade una vista de estadísticas: número de piezas, valor estimado total, total pagado y diferencia, valor por género, piezas por estado y un gráfico de barras en SVG (sin librerías) de piezas adquiridas por año. Formatea los importes en euros con el formato del idioma elegido. Para probarlo, crea un botón temporal que genere piezas de ejemplo y otro que las borre. Pasa las comprobaciones de la etapa 4.
4. **Idiomas**: catalán, castellano e inglés con los textos de `textos.json`; el idioma elegido se recuerda.
5. **Datos**: todo se guarda en el ordenador; exportar e importar en JSON, e importar desde `col_leccio_exemple.csv`.
6. **Escritorio**: ventana propia con Electron, icono `icona.png` e instalador para Windows.
7. **Landing**: página de presentación con su copy, una captura y el botón de descarga, con el estilo inspirado en una web de referencia y publicada en GitHub Pages.

## Aspecto
Limpio y claro, un color de acento, tipografía legible y modo oscuro. Tiene que funcionar bien en una ventana de 1000 × 700 px.

## Fuera de alcance
Cuentas de usuario, sincronización en la nube, pagos.

## Cómo sabremos que está bien
Las comprobaciones de `proves.md` pasan todas y el instalador se ejecuta en un PC con Windows 11.
