/* ============================================
   Данные о товарах
   ============================================ */

const CATEGORIES = [
  { id: 'bikes', label: 'Велосипеды' },
  { id: 'helmets', label: 'Шлемы' },
  { id: 'protection', label: 'Защита' },
  { id: 'apparel', label: 'Одежда' },
  { id: 'accessories', label: 'Аксессуары' },
];

const PRODUCTS = [
  {
    id: 'dh-summit-pro',
    name: 'Summit Pro DH 29',
    brand: 'RIDER',
    category: 'bikes',
    price: 389000,
    oldPrice: 429000,
    image: 'images/product-bike.svg',
    rating: 4.9,
    badge: 'Хит',
    description:
      'Двухподвес для скоростного спуска. Ход подвески 200 мм, карбоновая рама, тормоза с 4 поршнями. Создан для самых агрессивных трасс.',
  },
  {
    id: 'dh-fullface-x',
    name: 'Fullface X Carbon',
    brand: 'RIDER',
    category: 'helmets',
    price: 32900,
    image: 'images/product-helmet.png',
    rating: 4.8,
    badge: 'Новинка',
    description:
      'Фулл-фейс шлем из карбона с системой MIPS. Максимальная защита и вентиляция на высокой скорости.',
  },
  {
    id: 'goggles-velocity',
    name: 'Velocity Goggles',
    brand: 'RIDER',
    category: 'accessories',
    price: 8900,
    image: 'images/product-goggles.png',
    rating: 4.7,
    description:
      'Маска с зеркальной линзой и защитой от запотевания. Широкий угол обзора для контроля трассы.',
  },
  {
    id: 'gloves-grip',
    name: 'Grip Pro Gloves',
    brand: 'RIDER',
    category: 'apparel',
    price: 4500,
    oldPrice: 5900,
    image: 'images/product-gloves.svg',
    rating: 4.6,
    description:
      'Лёгкие перчатки с усиленными вставками и силиконовым хватом на пальцах. Полный контроль руля.',
  },
  {
    id: 'kneepads-armor',
    name: 'Armor Knee Pads',
    brand: 'RIDER',
    category: 'protection',
    price: 11900,
    image: 'images/product-kneepads.svg',
    rating: 4.8,
    badge: 'Хит',
    description:
      'Наколенники с гибкой защитой D3O, которая твердеет при ударе. Не сковывают движения при педалировании.',
  },
  {
    id: 'jersey-storm',
    name: 'Storm Jersey LS',
    brand: 'RIDER',
    category: 'apparel',
    price: 6900,
    image: 'images/product-jersey.svg',
    rating: 4.5,
    description:
      'Дышащий джерси с длинным рукавом и влагоотводящей тканью. Свободный крой для свободы движений.',
  },
];

function formatPrice(value) {
  const grouped = Math.round(value)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, '\u00A0');
  return `${grouped}\u00A0₽`;
}

function getProductById(id) {
  return PRODUCTS.find((p) => p.id === id);
}
