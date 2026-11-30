'use strict';

const DataUtils = (() => {
  const headers = ['titol', 'artista', 'any', 'genere', 'estat', 'preu_compra', 'valor_estimat', 'data_adquisicio'];
  const conditions = { 'com nou': 'mint', 'molt bo': 'very_good', bo: 'good', regular: 'fair' };

  function parseCsv(text) {
    const rows = [];
    let row = [];
    let field = '';
    let quoted = false;
    const source = String(text).replace(/^\uFEFF/, '');
    for (let index = 0; index < source.length; index += 1) {
      const char = source[index];
      if (quoted) {
        if (char === '"' && source[index + 1] === '"') { field += '"'; index += 1; }
        else if (char === '"') quoted = false;
        else field += char;
      } else if (char === '"') {
        if (field) throw new Error('csv_invalid');
        quoted = true;
      } else if (char === ',') { row.push(field); field = ''; }
      else if (char === '\n' || char === '\r') {
        if (char === '\r' && source[index + 1] === '\n') index += 1;
        row.push(field); field = '';
        if (row.some((cell) => cell.trim())) rows.push(row);
        row = [];
      } else field += char;
    }
    if (quoted) throw new Error('csv_invalid');
    row.push(field);
    if (row.some((cell) => cell.trim())) rows.push(row);
    if (!rows.length || rows[0].map((cell) => cell.trim()).join(',') !== headers.join(',')) throw new Error('csv_header_invalid');
    return rows.slice(1).map((cells, index) => {
      if (cells.length !== headers.length) throw new Error('csv_row_invalid');
      const [title, artist, yearText, genre, conditionText, priceText, valueText, acquired] = cells.map((cell) => cell.trim());
      const parseAmount = (value) => Number(value.replace(/\s/g, '').replace(',', '.'));
      const item = {
        id: `csv-${index + 1}-${Math.random().toString(16).slice(2)}`,
        title, artist, year: Number(yearText), genre,
        condition: conditions[conditionText.toLocaleLowerCase()],
        price: parseAmount(priceText), value: parseAmount(valueText), acquired,
        photo: ''
      };
      if (!title || !artist || !genre || !item.condition || !/^\d{4}$/.test(yearText)
        || !Number.isInteger(item.year) || !Number.isFinite(item.price) || item.price < 0
        || !Number.isFinite(item.value) || item.value < 0 || !/^\d{4}-\d{2}-\d{2}$/.test(acquired)
        || Number.isNaN(Date.parse(`${acquired}T12:00:00`))) throw new Error('csv_row_invalid');
      return item;
    });
  }

  function validateBackup(value) {
    if (!value || value.format !== 'colleccions-studio-backup' || value.version !== 1
      || !Array.isArray(value.items) || !value.configuration
      || !['ca', 'es', 'en'].includes(value.configuration.language)
      || !['gallery', 'list'].includes(value.configuration.view)) throw new Error('json_invalid');
    const ids = new Set();
    value.items.forEach((item) => {
      if (!item || typeof item.id !== 'string' || !item.id || ids.has(item.id)
        || typeof item.title !== 'string' || typeof item.artist !== 'string'
        || typeof item.genre !== 'string' || !['mint', 'very_good', 'good', 'fair'].includes(item.condition)
        || !Number.isInteger(Number(item.year)) || !Number.isFinite(Number(item.price))
        || !Number.isFinite(Number(item.value)) || typeof item.acquired !== 'string'
        || (item.photo != null && typeof item.photo !== 'string')) throw new Error('json_invalid');
      ids.add(item.id);
    });
    return { items: value.items, configuration: value.configuration };
  }

  return { parseCsv, validateBackup };
})();

if (typeof module !== 'undefined' && module.exports) module.exports = DataUtils;
if (typeof window !== 'undefined') window.DataUtils = DataUtils;
