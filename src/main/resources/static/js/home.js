/* ============================================
   Логика главной страницы
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  initLayout('');

  // Иконки в hero и других местах
  setIcon('hero-arrow', 'arrowRight');
  setIcon('hero-scroll-icon', 'chevronDown');
  setIcon('featured-arrow', 'arrowRight');
  setIcon('subscribe-arrow', 'arrowRight');

  renderCategories();
  renderFeatured();
  renderTrails();
  bindSubscribeForm();
});

function setIcon(id, name) {
  const el = document.getElementById(id);
  if (el) el.innerHTML = icon(name);
}

const CATEGORY_ITEMS = [
  { icon: 'bike', label: 'Велосипеды', cat: 'bikes', desc: 'Двухподвесы для DH' },
  { icon: 'hardHat', label: 'Шлемы', cat: 'helmets', desc: 'Фулл-фейс защита' },
  { icon: 'shield', label: 'Защита', cat: 'protection', desc: 'Наколенники и панцири' },
  { icon: 'shirt', label: 'Одежда', cat: 'apparel', desc: 'Джерси и перчатки' },
  { icon: 'glasses', label: 'Аксессуары', cat: 'accessories', desc: 'Маски и мелочи' },
];

function renderCategories() {
  const grid = document.getElementById('categories-grid');
  grid.innerHTML = CATEGORY_ITEMS.map(
    (item) => `
    <a href="pages/shop.html?category=${item.cat}" class="category-card">
      <div class="category-card__top">
        <span class="category-card__icon">${icon(item.icon)}</span>
        <span class="category-card__arrow">${icon('arrowUpRight')}</span>
      </div>
      <div>
        <h3>${item.label}</h3>
        <p>${item.desc}</p>
      </div>
    </a>`
  ).join('');
}

function renderFeatured() {
  const grid = document.getElementById('featured-grid');
  const featured = PRODUCTS.slice(0, 4);
  grid.innerHTML = '';
  featured.forEach((p) => grid.appendChild(renderProductCard(p)));
}

const TRAILS = [
  {
    name: 'Чёрный Гребень',
    region: 'Красная Поляна',
    length: '3.4 км',
    drop: '720 м',
    level: 'Эксперт',
  },
  {
    name: 'Волчья Тропа',
    region: 'Шерегеш',
    length: '2.1 км',
    drop: '410 м',
    level: 'Продвинутый',
  },
  {
    name: 'Старт Новичка',
    region: 'Подмосковье',
    length: '1.2 км',
    drop: '140 м',
    level: 'Начинающий',
  },
];

function renderTrails() {
  const grid = document.getElementById('trails-grid');
  grid.innerHTML = TRAILS.map(
    (t) => `
    <div class="trail-card">
      <div class="trail-card__top">
        <span class="trail-card__icon">${icon('mountain')}</span>
        <span class="badge badge-outline">${t.level}</span>
      </div>
      <div>
        <h3>${t.name}</h3>
        <p class="trail-card__region">${t.region}</p>
      </div>
      <div class="trail-card__stats">
        <div class="trail-card__stat">${icon('gauge')} <span>${t.length}</span></div>
        <div class="trail-card__stat">${icon('trendingDown')} <span>${t.drop} перепад</span></div>
      </div>
    </div>`
  ).join('');
}

function bindSubscribeForm() {
  const form = document.getElementById('subscribe-form');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = form.querySelector('input[type="email"]');
    Toast.success('Подписка оформлена!', `Мы будем писать вам на ${input.value}`);
    form.reset();
  });
}
