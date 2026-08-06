/* ============================================
   Логика страницы магазина
   ============================================ */

const SORTS = [
  { id: 'popular', label: 'По популярности' },
  { id: 'price-asc', label: 'Сначала дешевле' },
  { id: 'price-desc', label: 'Сначала дороже' },
];

let activeCategory = 'all';
let activeSort = 'popular';

document.addEventListener('DOMContentLoaded', () => {
  initLayout('../');
  setIcon('sort-icon', 'slidersHorizontal');

  const params = new URLSearchParams(location.search);
  const cat = params.get('category');
  if (CATEGORIES.some((c) => c.id === cat)) {
    activeCategory = cat;
  }

  renderFilterChips();
  renderSortButtons();
  renderResults();
});

function setIcon(id, name) {
  const el = document.getElementById(id);
  if (el) el.innerHTML = icon(name);
}

function renderFilterChips() {
  const wrap = document.getElementById('filter-chips');
  const all = [{ id: 'all', label: 'Все' }, ...CATEGORIES];
  wrap.innerHTML = all
    .map(
      (c) => `
      <button type="button"
        class="btn ${c.id === activeCategory ? 'btn-primary' : 'btn-outline'} btn-sm btn-uppercase"
        data-cat="${c.id}">${c.label}</button>`
    )
    .join('');

  wrap.querySelectorAll('button').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCategory = btn.dataset.cat;
      renderFilterChips();
      renderResults();
    });
  });
}

function renderSortButtons() {
  const wrap = document.getElementById('sort-buttons');
  wrap.innerHTML = SORTS.map(
    (s) => `
    <button type="button" class="sort-btn ${s.id === activeSort ? 'is-active' : ''}" data-sort="${s.id}">
      ${s.label}
    </button>`
  ).join('');

  wrap.querySelectorAll('button').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeSort = btn.dataset.sort;
      renderSortButtons();
      renderResults();
    });
  });
}

function getFilteredProducts() {
  let list =
    activeCategory === 'all'
      ? [...PRODUCTS]
      : PRODUCTS.filter((p) => p.category === activeCategory);

  if (activeSort === 'price-asc') list.sort((a, b) => a.price - b.price);
  if (activeSort === 'price-desc') list.sort((a, b) => b.price - a.price);
  if (activeSort === 'popular') list.sort((a, b) => b.rating - a.rating);

  return list;
}

function renderResults() {
  const products = getFilteredProducts();
  document.getElementById('shop-subtitle').textContent =
    `${products.length} товаров. Подбери байк, защиту и экипировку под свой стиль катания.`;

  const root = document.getElementById('shop-results');

  if (products.length === 0) {
    root.innerHTML = `<p class="shop-empty">В этой категории пока нет товаров.</p>`;
    return;
  }

  const grid = document.createElement('div');
  grid.className = 'products-grid';
  products.forEach((p) => grid.appendChild(renderProductCard(p)));

  root.innerHTML = '';
  root.appendChild(grid);
}
