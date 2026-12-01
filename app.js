'use strict';

const STORAGE_KEY = 'colleccions-studio-items-v1';
const LANGUAGE_KEY = 'colleccions-studio-language-v1';
const MAX_PHOTO_SIDE = 600;
const state = { texts: {}, allTexts: {}, language: 'es', items: [], pendingPhoto: '', view: 'gallery' };
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const dialog = $('#item-dialog');
const form = $('#item-form');

function t(key) { return state.texts[key] || key; }
function locale() { return { es: 'es-ES', ca: 'ca-ES', en: 'en-GB' }[state.language] || 'es-ES'; }
function formatNumber(value) { return new Intl.NumberFormat(locale()).format(Number(value) || 0); }
function formatDate(value) {
  if (!value) return '';
  const date = new Date(`${value}T12:00:00`);
  return Number.isNaN(date.getTime()) ? value : new Intl.DateTimeFormat(locale(), { dateStyle: 'medium' }).format(date);
}

function applyTexts() {
  document.documentElement.lang = state.language;
  $$('[data-i18n]').forEach((node) => { node.textContent = t(node.dataset.i18n); });
  $$('[data-i18n-placeholder]').forEach((node) => { node.placeholder = t(node.dataset.i18nPlaceholder); });
  $$('[data-i18n-title]').forEach((node) => { node.title = t(node.dataset.i18nTitle); });
  $$('[data-i18n-aria-label]').forEach((node) => { node.setAttribute('aria-label', t(node.dataset.i18nAriaLabel)); });
  document.title = t('app_title');
  $('#language-select').value = state.language;
}

function loadItems() {
  try {
    const value = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    state.items = Array.isArray(value) ? value.filter((item) => item && typeof item.id === 'string') : [];
  } catch (error) {
    state.items = [];
    console.error('No se pudieron leer las piezas guardadas.', error);
  }
}

function saveItems() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.items));
    return true;
  } catch (error) {
    console.error('No se pudieron guardar las piezas.', error);
    showError(t(error && error.name === 'QuotaExceededError' ? 'storage_full' : 'storage_error'));
    return false;
  }
}

function showDataMessage(message, isError = false) {
  const node = $('#data-message');
  node.textContent = message;
  node.classList.toggle('is-error', isError);
  node.hidden = false;
}

function downloadJson(filename, contents) {
  const url = URL.createObjectURL(new Blob([contents], { type: 'application/json' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function replaceItems(items) {
  const previous = state.items;
  state.items = items;
  if (!saveItems()) { state.items = previous; return false; }
  render();
  return true;
}

async function readSelectedFile(input, callback) {
  const [file] = input.files || [];
  input.value = '';
  if (!file) return;
  try { await callback(await file.text()); }
  catch (error) {
    console.error('No se pudo importar el archivo.', error);
    const key = error instanceof SyntaxError && input.id === 'json-file' ? 'json_invalid' : (error.message || 'data_import_error');
    showDataMessage(t(key), true);
  }
}

function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
}

function formatMoney(value) {
  return new Intl.NumberFormat(locale(), { style: 'currency', currency: 'EUR' }).format(Number(value) || 0);
}

function renderStatistics() {
  const totalValue = state.items.reduce((sum, item) => sum + (Number(item.value) || 0), 0);
  const totalPaid = state.items.reduce((sum, item) => sum + (Number(item.price) || 0), 0);
  $('#stats-count').textContent = formatNumber(state.items.length);
  $('#stats-value').textContent = formatMoney(totalValue);
  $('#stats-paid').textContent = formatMoney(totalPaid);
  $('#stats-difference').textContent = formatMoney(totalValue - totalPaid);

  const byGenre = new Map();
  const byCondition = new Map();
  const byYear = new Map();
  state.items.forEach((item) => {
    const genre = String(item.genre || '').trim() || t('unknown_genre');
    byGenre.set(genre, (byGenre.get(genre) || 0) + (Number(item.value) || 0));
    const condition = item.condition || 'unknown_condition';
    byCondition.set(condition, (byCondition.get(condition) || 0) + 1);
    const year = String(item.acquired || '').slice(0, 4);
    if (/^\d{4}$/.test(year)) byYear.set(year, (byYear.get(year) || 0) + 1);
  });
  $('#genre-stats').innerHTML = byGenre.size ? [...byGenre].sort((a, b) => a[0].localeCompare(b[0])).map(([name, value]) => `<div class="stats-row"><span>${escapeHtml(name)}</span><strong>${escapeHtml(formatMoney(value))}</strong></div>`).join('') : `<p class="stats-empty">${escapeHtml(t('stats_empty'))}</p>`;
  $('#condition-stats').innerHTML = byCondition.size ? [...byCondition].sort((a, b) => a[0].localeCompare(b[0])).map(([condition, count]) => `<div class="stats-row"><span>${escapeHtml(t(condition))}</span><strong>${escapeHtml(formatNumber(count))}</strong></div>`).join('') : `<p class="stats-empty">${escapeHtml(t('stats_empty'))}</p>`;
  const years = [...byYear].sort((a, b) => Number(a[0]) - Number(b[0]));
  const chart = $('#year-chart');
  if (!years.length) {
    chart.innerHTML = `<p class="stats-empty">${escapeHtml(t('stats_chart_empty'))}</p>`;
    chart.setAttribute('aria-label', t('stats_chart_empty'));
    return;
  }
  const max = Math.max(...years.map(([, count]) => count));
  const width = Math.max(360, years.length * 68);
  const bars = years.map(([year, count], index) => {
    const x = 36 + index * 68;
    const height = Math.max(4, (count / max) * 142);
    const y = 160 - height;
    return `<g><rect x="${x}" y="${y}" width="34" height="${height}" rx="5" fill="#a9ce86"><title>${formatNumber(year)}: ${formatNumber(count)} ${escapeHtml(t('pieces_short'))}</title></rect><text x="${x + 17}" y="184" text-anchor="middle">${formatNumber(year)}</text><text x="${x + 17}" y="${Math.max(14, y - 7)}" text-anchor="middle">${formatNumber(count)}</text></g>`;
  }).join('');
  chart.innerHTML = `<svg viewBox="0 0 ${width} 205" role="img" aria-label="${escapeHtml(t('stats_by_year'))}" xmlns="http://www.w3.org/2000/svg"><line x1="20" y1="160" x2="${width - 10}" y2="160" stroke="#414a3e"/>${bars}</svg>`;
}

function render() {
  const region = $('#items-region');
  const genreFilter = $('#genre-filter');
  const previousGenre = genreFilter.value;
  const genres = [...new Set(state.items.map((item) => String(item.genre || '').trim()).filter(Boolean))].sort((a, b) => a.localeCompare(b));
  genreFilter.innerHTML = `<option value="" data-i18n="all_genres">${escapeHtml(t('all_genres'))}</option>${genres.map((genre) => `<option value="${escapeHtml(genre)}">${escapeHtml(genre)}</option>`).join('')}`;
  genreFilter.value = genres.includes(previousGenre) ? previousGenre : '';
  $('#item-count').textContent = formatNumber(state.items.length);
  renderStatistics();
  const items = CollectionUtils.getVisibleItems(state.items, {
    query: $('#item-search').value,
    genre: genreFilter.value,
    condition: $('#condition-filter').value,
    sort: $('#item-sort').value
  });
  $('#list-count').textContent = formatNumber(items.length);
  region.classList.toggle('gallery-view', state.view === 'gallery');
  region.classList.toggle('list-view', state.view === 'list');
  if (!state.items.length) {
    region.innerHTML = `<div class="empty-state"><div><div class="empty-mark" aria-hidden="true">✳</div><h3>${escapeHtml(t('empty_title'))}</h3><p>${escapeHtml(t('empty'))}</p></div></div>`;
    return;
  }
  if (!items.length) {
    region.innerHTML = `<div class="empty-state"><div><div class="empty-mark" aria-hidden="true">⌕</div><h3>${escapeHtml(t('no_results_title'))}</h3><p>${escapeHtml(t('no_results'))}</p></div></div>`;
    return;
  }
  region.innerHTML = items.map((item) => `
    <article class="item-row ${state.view === 'gallery' ? 'gallery-card' : ''}" role="group" tabindex="0" data-open-id="${escapeHtml(item.id)}" aria-label="${escapeHtml(t('open_item'))}: ${escapeHtml(item.title)} — ${escapeHtml(item.artist)}">
      ${item.photo ? `<img class="item-photo" src="${escapeHtml(item.photo)}" alt="${escapeHtml(t('cover_of'))} ${escapeHtml(item.title)}">` : `<div class="item-photo item-photo-placeholder" aria-hidden="true">♫</div>`}
      <div class="item-main"><strong>${escapeHtml(item.title)}</strong><span>${escapeHtml(item.artist)} · ${escapeHtml(formatNumber(item.year))} · ${escapeHtml(formatDate(item.acquired))}</span></div>
      <div class="item-meta"><span>${escapeHtml(t('genre'))}</span><strong>${escapeHtml(item.genre)}</strong></div>
      <div class="item-meta"><span>${escapeHtml(t('condition'))}</span><strong class="condition-badge">${escapeHtml(t(item.condition))}</strong></div>
      <div class="item-meta item-value"><span>${escapeHtml(t('value'))}</span><strong>${escapeHtml(formatMoney(item.value))}</strong></div>
      <div class="item-actions">
        <button class="icon-button" type="button" data-action="edit" data-id="${escapeHtml(item.id)}" aria-label="${escapeHtml(t('edit_item'))}: ${escapeHtml(item.title)}" title="${escapeHtml(t('edit'))}">✎</button>
        <button class="icon-button" type="button" data-action="delete" data-id="${escapeHtml(item.id)}" aria-label="${escapeHtml(t('delete_item'))}: ${escapeHtml(item.title)}" title="${escapeHtml(t('delete'))}">⌫</button>
      </div>
    </article>`).join('');
}

function showError(message) {
  const error = $('#form-error');
  error.textContent = message;
  error.hidden = false;
}

function hideError() { $('#form-error').hidden = true; $('#form-error').textContent = ''; }

function resetForm() {
  form.reset();
  $('#item-id').value = '';
  $('#photo-data').value = '';
  $('#photo-name').textContent = t('choose_photo');
  $('#photo-preview-wrap').hidden = true;
  $('#photo-preview').removeAttribute('src');
  state.pendingPhoto = '';
  hideError();
}

function openForm(item = null) {
  resetForm();
  $('#dialog-title').textContent = item ? t('edit_piece') : t('new_piece');
  $('#item-id').value = item?.id || '';
  if (item) {
    for (const key of ['title', 'artist', 'year', 'genre', 'condition', 'acquired', 'price', 'value']) form.elements.namedItem(key).value = item[key] ?? '';
    if (item.photo) {
      $('#photo-data').value = item.photo;
      $('#photo-name').textContent = t('photo_selected');
      $('#photo-preview').src = item.photo;
      $('#photo-preview-wrap').hidden = false;
    }
  }
  dialog.showModal();
  $('[name="title"]', form).focus();
}

function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error(t('photo_read_error')));
    reader.onload = () => resolve(reader.result);
    reader.readAsDataURL(file);
  });
}

async function resizePhoto(file) {
  if (!file.type.startsWith('image/')) throw new Error(t('photo_invalid'));
  const source = await fileToDataUrl(file);
  const image = new Image();
  await new Promise((resolve, reject) => {
    image.onload = resolve;
    image.onerror = () => reject(new Error(t('photo_read_error')));
    image.src = source;
  });
  const scale = Math.min(1, MAX_PHOTO_SIDE / Math.max(image.naturalWidth, image.naturalHeight));
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
  canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
  const context = canvas.getContext('2d');
  if (!context) throw new Error(t('photo_process_error'));
  context.drawImage(image, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL('image/jpeg', 0.82);
}

$('#add-item').addEventListener('click', () => openForm());
$('#generate-samples').addEventListener('click', () => {
  const examples = [
    ['sample-a', t('sample_title_a'), t('sample_artist_a'), 1981, 'Rock', 'mint', '2022-04-12', 18, 32],
    ['sample-b', t('sample_title_b'), t('sample_artist_b'), 1976, 'Jazz', 'very_good', '2023-08-03', 24, 41],
    ['sample-c', t('sample_title_c'), t('sample_artist_c'), 1990, 'Pop', 'good', '2023-11-19', 12, 19],
    ['sample-d', t('sample_title_d'), t('sample_artist_d'), 1984, 'Rock', 'fair', '2024-02-26', 9, 15],
    ['sample-e', t('sample_title_e'), t('sample_artist_e'), 1979, 'Jazz', 'very_good', '2025-06-08', 21, 38]
  ].filter(([id]) => !state.items.some((item) => item.id === id)).map(([id, title, artist, year, genre, condition, acquired, price, value]) => ({ id, title, artist, year, genre, condition, acquired, price, value, photo: '' }));
  if (!examples.length) return;
  state.items = [...examples, ...state.items];
  if (saveItems()) render();
});
$('#clear-samples').addEventListener('click', () => {
  const previous = state.items;
  state.items = state.items.filter((item) => !String(item.id).startsWith('sample-'));
  if (state.items.length === previous.length) return;
  if (saveItems()) render(); else state.items = previous;
});
$('#close-dialog').addEventListener('click', () => dialog.close());
$('#cancel-dialog').addEventListener('click', () => dialog.close());
dialog.addEventListener('close', resetForm);
$('#photo-file').addEventListener('change', async (event) => {
  const [file] = event.target.files || [];
  if (!file) return;
  hideError();
  try {
    state.pendingPhoto = await resizePhoto(file);
    $('#photo-data').value = state.pendingPhoto;
    $('#photo-name').textContent = t('photo_selected');
    $('#photo-preview').src = state.pendingPhoto;
    $('#photo-preview-wrap').hidden = false;
  } catch (error) {
    event.target.value = '';
    showError(error.message || t('photo_read_error'));
  }
});

$('#items-region').addEventListener('click', (event) => {
  const button = event.target.closest('button[data-action]');
  if (!button) {
    const card = event.target.closest('[data-open-id]');
    if (card) {
      const item = state.items.find((entry) => entry.id === card.dataset.openId);
      if (item) openForm(item);
    }
    return;
  }
  const item = state.items.find((entry) => entry.id === button.dataset.id);
  if (!item) return;
  if (button.dataset.action === 'edit') openForm(item);
  if (button.dataset.action === 'delete') {
    if (!window.confirm(t('confirm_delete').replace('{title}', item.title))) return;
    state.items = state.items.filter((entry) => entry.id !== item.id);
    if (saveItems()) render();
  }
});

$('#items-region').addEventListener('keydown', (event) => {
  if ((event.key !== 'Enter' && event.key !== ' ') || event.target.closest('button[data-action]')) return;
  const card = event.target.closest('[data-open-id]');
  if (!card) return;
  event.preventDefault();
  const item = state.items.find((entry) => entry.id === card.dataset.openId);
  if (item) openForm(item);
});

['item-search', 'genre-filter', 'condition-filter', 'item-sort'].forEach((id) => {
  const control = $(`#${id}`);
  control.addEventListener(id === 'item-search' ? 'input' : 'change', render);
});

$$('.view-button').forEach((button) => button.addEventListener('click', () => {
  state.view = button.dataset.view;
  $$('.view-button').forEach((entry) => {
    const active = entry === button;
    entry.classList.toggle('active', active);
    entry.setAttribute('aria-pressed', String(active));
  });
  render();
}));

form.addEventListener('submit', (event) => {
  event.preventDefault();
  hideError();
  if (!form.reportValidity()) return;
  const data = new FormData(form);
  const id = $('#item-id').value;
  const current = state.items.find((item) => item.id === id);
  const item = {
    id: id || (crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(16).slice(2)}`),
    title: String(data.get('title')).trim(),
    artist: String(data.get('artist')).trim(),
    year: Number(data.get('year')),
    genre: String(data.get('genre')).trim(),
    condition: String(data.get('condition')),
    acquired: String(data.get('acquired')),
    price: Number(data.get('price')),
    value: Number(data.get('value')),
    photo: $('#photo-data').value || current?.photo || '',
    updatedAt: new Date().toISOString()
  };
  const previous = state.items;
  state.items = current ? state.items.map((entry) => entry.id === id ? item : entry) : [item, ...state.items];
  if (saveItems()) {
    dialog.close();
    render();
  } else {
    state.items = previous;
  }
});

async function init() {
  try {
    let allTexts;
    if (window.desktopData) {
      allTexts = await window.desktopData.loadTexts();
    } else {
      const response = await fetch('textos.json');
      if (!response.ok) throw new Error('texts');
      allTexts = await response.json();
    }
    state.allTexts = allTexts;
    const savedLanguage = localStorage.getItem(LANGUAGE_KEY);
    state.language = ['ca', 'es', 'en'].includes(savedLanguage) ? savedLanguage : 'es';
    state.texts = allTexts[state.language] || allTexts.es || {};
  } catch (error) {
    console.error('No se pudo cargar textos.json.', error);
    state.texts = {};
  }
  applyTexts();
  loadItems();
  render();
}

$('#language-select').addEventListener('change', (event) => {
  const language = event.target.value;
  if (!['ca', 'es', 'en'].includes(language)) return;
  state.language = language;
  state.texts = state.allTexts[language] || state.allTexts.es || {};
  localStorage.setItem(LANGUAGE_KEY, language);
  applyTexts();
  render();
});

$('#export-data').addEventListener('click', () => {
  const backup = {
    format: 'colleccions-studio-backup', version: 1,
    exportedAt: new Date().toISOString(), items: state.items,
    configuration: { language: state.language, view: state.view }
  };
  downloadJson('colleccions-studio-datos.json', JSON.stringify(backup, null, 2));
  showDataMessage(t('export_done'));
});

$('#import-json').addEventListener('click', () => $('#json-file').click());
$('#json-file').addEventListener('change', (event) => readSelectedFile(event.target, (text) => {
  const backup = DataUtils.validateBackup(JSON.parse(text));
  if (!window.confirm(t('confirm_import'))) return;
  const oldItems = state.items;
  const oldLanguage = state.language;
  const oldView = state.view;
  state.items = backup.items;
  state.view = backup.configuration.view;
  state.language = backup.configuration.language;
  state.texts = state.allTexts[state.language] || state.allTexts.es || {};
  if (!saveItems()) {
    state.items = oldItems; state.language = oldLanguage; state.view = oldView;
    state.texts = state.allTexts[oldLanguage] || state.allTexts.es || {};
    showDataMessage(t('data_save_error'), true);
    return;
  }
  try { localStorage.setItem(LANGUAGE_KEY, state.language); }
  catch (error) {
    state.items = oldItems; state.language = oldLanguage; state.view = oldView;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(oldItems));
    localStorage.setItem(LANGUAGE_KEY, oldLanguage);
    state.texts = state.allTexts[oldLanguage] || state.allTexts.es || {};
    throw new Error('data_save_error');
  }
  applyTexts();
  $$('.view-button').forEach((button) => {
    const active = button.dataset.view === state.view;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
  });
  render();
  showDataMessage(t('import_done'));
}));

$('#import-csv').addEventListener('click', () => $('#csv-file').click());
$('#csv-file').addEventListener('change', (event) => readSelectedFile(event.target, (text) => {
  const imported = DataUtils.parseCsv(text);
  if (!window.confirm(t('confirm_import'))) return;
  if (replaceItems(imported)) showDataMessage(t('import_done'));
  else throw new Error('data_save_error');
}));

init();
