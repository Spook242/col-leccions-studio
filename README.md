# Col·leccions Studio

Col·leccions Studio es una aplicación de escritorio para catalogar una colección, como una colección de discos. Permite guardar fichas con fotos, estado, precio de compra y valor estimado; buscar y filtrar piezas; consultar el valor total y exportar o importar una copia de los datos.

La aplicación está hecha con HTML, CSS y JavaScript, y se ejecuta en Windows mediante Electron. La colección y las preferencias se guardan en el dispositivo donde se usa la aplicación.

## Instalar en Windows

1. Descarga `Colleccions-Studio-Setup-1.0.0.exe` desde la sección **Releases** del repositorio.
2. Abre el instalador y sigue los pasos que aparecen en pantalla.
3. Al terminar, inicia Col·leccions Studio desde el acceso directo del escritorio o desde el menú Inicio.

El instalador crea accesos directos en el escritorio y en el menú Inicio.

## Arrancar en modo desarrollo

Necesitas Node.js instalado en Windows. Desde una terminal, abre la carpeta del proyecto y ejecuta:

```powershell
npm install
npm start
```

`npm install` descarga las dependencias de desarrollo declaradas en `package.json` (Electron y electron-builder). Después, `npm start` abre la aplicación en una ventana de escritorio. Los cambios en los archivos no se aplican automáticamente: cierra la ventana y vuelve a ejecutar `npm start` para abrir de nuevo la aplicación.

Para generar el instalador de Windows desde el código fuente, ejecuta:

```powershell
npm run dist
```

El instalador se crea en `dist/Colleccions-Studio-Setup-1.0.0.exe`.

## Datos y copias de seguridad

Los datos se guardan localmente en el almacenamiento de la aplicación. Desde **Configuración** puedes exportarlos a JSON e importar una copia más adelante. La importación de CSV admite el formato de `col_leccio_exemple.csv`.

## Comprobaciones automatizadas

Con las dependencias instaladas, ejecuta las pruebas incluidas con Node.js:

```powershell
node --test tests/*.test.js
```
