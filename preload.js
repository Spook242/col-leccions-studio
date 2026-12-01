'use strict';

const { contextBridge } = require('electron');
const { readFile } = require('node:fs/promises');
const path = require('node:path');

contextBridge.exposeInMainWorld('desktopData', {
  loadTexts: async () => JSON.parse(await readFile(path.join(__dirname, 'textos.json'), 'utf8'))
});
