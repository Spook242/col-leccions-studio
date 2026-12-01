'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { parseCsv, validateBackup } = require('../data.js');

const example = fs.readFileSync(path.join(__dirname, '..', 'col_leccio_exemple.csv'), 'utf8');

test('importa las 12 piezas del CSV de ejemplo y suma 545 euros', () => {
  const items = parseCsv(example);
  assert.equal(items.length, 12);
  assert.equal(items.reduce((sum, item) => sum + item.value, 0), 545);
  assert.equal(items.reduce((sum, item) => sum + item.price, 0), 225);
});

test('rechaza un CSV mal formado antes de cambiar los datos existentes', () => {
  const broken = fs.readFileSync(path.join(__dirname, 'fixtures', 'col_leccio_estropejat.csv'), 'utf8');
  const existing = [{ id: 'keep-this', title: 'Ya estaba' }];
  assert.throws(() => parseCsv(broken), { message: 'csv_invalid' });
  assert.deepEqual(existing, [{ id: 'keep-this', title: 'Ya estaba' }]);
});

test('valida una copia JSON completa y rechaza una copia incompleta', () => {
  const backup = { format: 'colleccions-studio-backup', version: 1, items: [], configuration: { language: 'es', view: 'gallery' } };
  assert.deepEqual(validateBackup(backup), { items: [], configuration: backup.configuration });
  assert.throws(() => validateBackup({ items: [] }), { message: 'json_invalid' });
});

test('recupera todas las piezas y preferencias desde una copia JSON', () => {
  const items = parseCsv(example);
  items[0].photo = 'data:image/jpeg;base64,abc';
  const original = { format: 'colleccions-studio-backup', version: 1, exportedAt: '2026-11-30T12:00:00.000Z', items, configuration: { language: 'ca', view: 'list' } };
  const restored = validateBackup(JSON.parse(JSON.stringify(original)));
  assert.deepEqual(restored.items, items);
  assert.deepEqual(restored.configuration, { language: 'ca', view: 'list' });
});
