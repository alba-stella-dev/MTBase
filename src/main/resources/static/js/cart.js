/* ============================================
   Корзина (localStorage + события)
   ============================================ */

const Cart = (() => {
  const STORAGE_KEY = 'rider-cart';
  const listeners = new Set();

  function load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function save(items) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      /* ignore */
    }
  }

  let items = load();

  function notify() {
    save(items);
    listeners.forEach((fn) => fn(getState()));
  }

  function getState() {
    const count = items.reduce((sum, i) => sum + i.quantity, 0);
    const total = items.reduce((sum, i) => sum + i.quantity * i.product.price, 0);
    return { items, count, total };
  }

  function addItem(product) {
    const existing = items.find((i) => i.product.id === product.id);
    if (existing) {
      existing.quantity += 1;
      items = [...items];
    } else {
      items = [...items, { product, quantity: 1 }];
    }
    notify();
  }

  function removeItem(id) {
    items = items.filter((i) => i.product.id !== id);
    notify();
  }

  function updateQuantity(id, quantity) {
    if (quantity <= 0) {
      items = items.filter((i) => i.product.id !== id);
    } else {
      items = items.map((i) => (i.product.id === id ? { ...i, quantity } : i));
    }
    notify();
  }

  function clear() {
    items = [];
    notify();
  }

  function subscribe(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
  }

  return {
    getState,
    addItem,
    removeItem,
    updateQuantity,
    clear,
    subscribe,
  };
})();
