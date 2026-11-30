'use strict';

const CollectionUtils = (() => {
  function getVisibleItems(items, filters = {}) {
    const query = String(filters.query || '').trim().toLocaleLowerCase();
    const genre = filters.genre || '';
    const condition = filters.condition || '';
    const sort = filters.sort || 'acquired';
    const visibleItems = items.filter((item) => {
      const searchableText = `${item.title || ''} ${item.artist || ''}`.toLocaleLowerCase();
      return searchableText.includes(query)
        && (!genre || item.genre === genre)
        && (!condition || item.condition === condition);
    });

    visibleItems.sort((a, b) => {
      if (sort === 'value') return (Number(b.value) || 0) - (Number(a.value) || 0);
      if (sort === 'year') return (Number(b.year) || 0) - (Number(a.year) || 0);
      return String(b.acquired || '').localeCompare(String(a.acquired || ''));
    });

    return visibleItems;
  }

  return { getVisibleItems };
})();

if (typeof module !== 'undefined' && module.exports) module.exports = CollectionUtils;
if (typeof window !== 'undefined') window.CollectionUtils = CollectionUtils;
