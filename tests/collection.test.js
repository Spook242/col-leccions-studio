'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { getVisibleItems } = require('../collection.js');

const items = [
  { id: 'a', title: 'Blue Train', artist: 'John Coltrane', genre: 'Jazz', condition: 'very_good', value: 80, year: 1957, acquired: '2024-02-01' },
  { id: 'b', title: 'Kind of Blue', artist: 'Miles Davis', genre: 'Jazz', condition: 'mint', value: 150, year: 1959, acquired: '2023-08-12' },
  { id: 'c', title: 'London Calling', artist: 'The Clash', genre: 'Punk', condition: 'good', value: 120, year: 1979, acquired: '2025-01-03' },
  { id: 'd', title: 'Giant Steps', artist: 'John Coltrane', genre: 'Jazz', condition: 'good', value: 45, year: 1960, acquired: '2025-05-10' }
];

test('combina género y orden por valor de mayor a menor', () => {
  const result = getVisibleItems(items, { genre: 'Jazz', sort: 'value' });
  assert.deepEqual(result.map((item) => item.id), ['b', 'a', 'd']);
  assert.equal(result[0].value, 150);
});

test('busca por título o artista sin distinguir mayúsculas', () => {
  assert.deepEqual(getVisibleItems(items, { query: 'COLTRANE' }).map((item) => item.id), ['d', 'a']);
  assert.deepEqual(getVisibleItems(items, { query: 'london' }).map((item) => item.id), ['c']);
});

test('combina búsqueda, género y estado', () => {
  const result = getVisibleItems(items, { query: 'coltrane', genre: 'Jazz', condition: 'good' });
  assert.deepEqual(result.map((item) => item.id), ['d']);
});

test('ordena por año descendente', () => {
  assert.deepEqual(getVisibleItems(items, { sort: 'year' }).map((item) => item.id), ['c', 'd', 'b', 'a']);
});

test('ordena por fecha de adquisición más reciente', () => {
  assert.deepEqual(getVisibleItems(items).map((item) => item.id), ['d', 'c', 'a', 'b']);
});

test('no cambia el orden de las piezas originales', () => {
  const originalOrder = items.map((item) => item.id);
  getVisibleItems(items, { sort: 'value' });
  assert.deepEqual(items.map((item) => item.id), originalOrder);
});
