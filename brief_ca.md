# Brief · Col·leccions Studio

## L'objectiu
Inventari d'una col·lecció (l'exemple és de discos de vinil) amb fotos, estat, preu de compra i valor estimat. Al final del curs l'app s'instal·la amb un instal·lador `.exe` i té la seva pròpia landing.

## Què ha de fer
1. **Fitxes de la col·lecció**: Etapa 2. Crea index.html, styles.css i app.js amb les fitxes de Col·leccions Studio: afegir, editar i esborrar peces (títol, artista, any, gènere, estat —com nou, molt bo, bo o regular—, preu de compra, valor estimat, data d'adquisició i una foto que l'usuari tria del seu ordinador). Redueix la foto a 600 px de costat abans de desar-la per no omplir l'emmagatzematge. Desa-ho tot a localStorage. Carrega els textos des de textos.json, de moment en català. Serveix la carpeta amb python -m http.server 8000, obre-la al navegador integrat i passa les comprovacions de l'etapa 2 de proves.md.
2. **Galeria, cerca i filtres**: Etapa 3. Afegeix una vista de galeria amb les fotos en quadrícula i una vista de llista, un cercador per títol o artista, filtres per gènere i estat, i ordenació per any, valor o data d'adquisició. En prémer una peça s'obre la seva fitxa completa. Passa les comprovacions de l'etapa 3.
3. **El valor de la col·lecció**: Etapa 4. Afegeix una vista d'estadístiques: nombre de peces, valor estimat total, total pagat i diferència, valor per gènere, peces per estat i un gràfic de barres en SVG (sense llibreries) de peces adquirides per any. Formata els imports en euros amb el format de la llengua triada. Per provar-ho, crea un botó temporal que generi peces d'exemple i un altre que les esborri. Passa les comprovacions de l'etapa 4.
4. **Idiomes**: català, castellà i anglès amb els textos de `textos.json`; la llengua triada es recorda.
5. **Dades**: tot es guarda a l'ordinador; exportar i importar en JSON, i importar des de `col_leccio_exemple.csv`.
6. **Escriptori**: finestra pròpia amb Electron, icona `icona.png` i instal·lador per a Windows.
7. **Landing**: pàgina de presentació amb el seu copy, una captura i el botó de descàrrega, amb l'estil inspirat en un web de referència i publicada a GitHub Pages.

## Aspecte
Net i clar, un color d'accent, tipografia llegible i mode fosc. Ha de funcionar bé en una finestra de 1000 × 700 px.

## Fora d'abast
Comptes d'usuari, sincronització al núvol, pagaments.

## Com sabrem que està bé
Les comprovacions de `proves.md` passen totes i l'instal·lador s'executa en un PC amb Windows 11.
