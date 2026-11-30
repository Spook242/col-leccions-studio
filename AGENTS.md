# AGENTS.md · Col·leccions Studio

## Què és aquest projecte
Col·leccions Studio: inventari d'una col·lecció (l'exemple és de discos de vinil) amb fotos, estat, preu de compra i valor estimat. Es fa amb HTML, CSS i JavaScript sense frameworks i s'empaqueta per a Windows amb Electron. L'encàrrec complet és a `brief_ca.md` (o `brief_es.md`).

## Com has de treballar
- Respon sempre en la llengua en què t'escrigui l'usuari, amb frases curtes i sense tecnicismes innecessaris.
- Abans de canviar fitxers, explica el pla en tres o quatre punts i espera confirmació.
- Fes una etapa cada vegada. No avancis feina d'etapes següents.
- Treballa només dins d'aquesta carpeta. No esborris fitxers sense preguntar.
- Si una ordre necessita internet (per exemple `npm install`), explica per què abans de demanar-la.
- Quan acabis una etapa, digues quins fitxers has creat o modificat i com es comprova el resultat.

## Normes del codi
- Estructura: `index.html`, `styles.css`, `app.js` i, quan arribi l'etapa d'escriptori, `main.js` i `package.json`. La landing de presentació va a `docs/`.
- Sense llibreries externes a la interfície. Els gràfics es dibuixen amb SVG o canvas.
- Les fotos es redueixen a 600 px de costat abans de desar-les.
- Tots els textos visibles surten de `textos.json` (ca, es, en). No escriguis textos dins del codi.
- Les dades es guarden al dispositiu (`localStorage`). Res no surt de l'ordinador.
- Accessibilitat: es pot fer servir tot amb el teclat, el focus es veu i el contrast és suficient.
- L'instal·lador es diu `Colleccions-Studio-Setup-<versió>.exe`.

## Com es comprova
Abans de donar una etapa per acabada, passa les comprovacions de `proves.md` que hi corresponguin i digues quines han passat i quines no.
