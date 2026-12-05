# Sistema visual de Col·leccions Studio

## Direcció visual

Una interfície clara i editorial que posa la col·lecció al centre. Pren com a referència l'ús de tipografia sans serif, jerarquies netes, espai generós i blocs de color sòlid observats en pàgines de producte contemporànies. La identitat de Col·leccions Studio és pròpia: càlida, ordenada i orientada a consultar i cuidar peces físiques. No s'han de reutilitzar textos, marques ni imatges d'altres llocs.

## Tipografia

- **Inter** per a la interfície i el text corrent: neutral, llegible i compacta. Equivalent de Google Fonts.
- **Manrope** per a títols i xifres destacades: geomètrica, amable i amb presència. Equivalent de Google Fonts.
- Si no estan disponibles localment, usar `system-ui`, `Segoe UI`, `Arial` i sans serif com a alternatives.
- No carregar fonts des de serveis externs en temps d'execució. Si s'incorporen fitxers de font en una etapa posterior, han de formar part dels recursos locals de l'aplicació.

## Paleta

| Ús | Color | Valor |
| --- | --- | --- |
| Fons principal | Marfil suau | `#F7F5F0` |
| Superfície de targeta | Blanc | `#FFFFFF` |
| Text principal | Tinta | `#202321` |
| Text secundari | Gris pissarra | `#68716C` |
| Línies i vores | Gris boira | `#DDE1DC` |
| Accent principal | Terracota | `#C65D3A` |
| Accent suau | Préssec pàl·lid | `#F4D6C8` |
| Estat positiu | Verd fulla | `#39745A` |
| Estat d'atenció | Ocre | `#A66B18` |

Reservar el terracota per a l'acció principal, seleccions i petits indicadors. Mantenir els fons neutres perquè les fotografies dels objectes tinguin protagonisme. Els colors d'estat sempre han d'anar acompanyats d'una etiqueta o icona, no només del color.

## Escala tipogràfica

Escala en píxels CSS amb interlineat còmode:

| Nivell | Mida / interlineat | Pes orientatiu | Aplicació |
| --- | --- | --- | --- |
| Micro | 12 / 16 px | 500 | Etiquetes auxiliars, metadades |
| Petit | 14 / 20 px | 400–500 | Camps, filtres, text secundari |
| Cos | 16 / 24 px | 400 | Descripcions i contingut general |
| Subtítol | 20 / 28 px | 600 | Títols de targeta i seccions petites |
| Secció | 24 / 32 px | 650 | Capçaleres de secció |
| Principal | 32 / 40 px | 700 | Títol de pàgina |

En pantalles estretes, el títol principal pot baixar a 28 / 36 px. Evitar salts arbitraris entre mides i no fer servir negreta per a paràgrafs sencers.

## Espaiat i composició

- Fer servir una graella de 4 px: 4, 8, 12, 16, 24, 32 i 48 px.
- Separació habitual entre controls relacionats: 8–12 px; entre grups: 16–24 px; entre seccions: 32–48 px.
- Mantenir 16 px de marge interior en mòbil i fins a 24 px en pantalles àmplies.
- Alinear títols, filtres i contingut a una mateixa vora. Deixar que les fotografies aportin varietat visual.
- Adaptar la graella d'elements a l'espai disponible; en mòbil, prioritzar una columna llegible.

## Botons i controls

- Botó principal terracota amb text blanc, pes 600, alçada mínima de 44 px i radi discret de 6 px.
- Botó secundari blanc o transparent, vora gris boira i text tinta.
- Accions destructives diferenciades amb text i confirmació contextual; no reutilitzar l'accent principal per error.
- En hover, enfosquir lleugerament el fons; en focus de teclat, mostrar un contorn clar i visible. Els estats desactivats han de conservar contrast suficient.
- Controls de filtre i etiquetes amb forma simple, vora fina i espai interior de 8–12 px. Evitar l'aspecte de píndola excessivament arrodonida.

## Targetes de la col·lecció

- Superfície blanca sobre el fons marfil, vora fina `#DDE1DC` i radi de 8 px.
- Fotografia en una proporció consistent, retallada sense deformar l'objecte; les imatges aportades es redueixen abans de desar-les segons les normes del projecte.
- Deixar 16 px de coixí per a títol, any, estat i valors. Mostrar primer el nom de la peça; agrupar les dades secundàries en una jerarquia més discreta.
- Ombra només lleu o nul·la en repòs. A hover, una ombra subtil pot indicar que la targeta és interactiva; el focus de teclat també ha de ser visible.
- No codificar informació important només amb color. Estat, preu i valor estimat han de continuar sent llegibles sense dependre de la fotografia.

## Criteris d'aplicació

Aquest document defineix una base de disseny per a Col·leccions Studio, no una còpia de la referència. En implementar-la, conservar l'accessibilitat, el funcionament amb teclat i els textos localitzats del projecte. La paleta i les mides es poden ajustar quan la interfície real mostri necessitats de contrast o de contingut.
