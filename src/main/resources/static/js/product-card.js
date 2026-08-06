/* ============================================
   Карточка товара
   ============================================ */

function renderProductCard(product) {
  const discount = product.oldPrice
    ? Math.round((1 - product.price / product.oldPrice) * 100)
    : null;

  const card = document.createElement('article');
  card.className = 'product-card';
  card.innerHTML = `
    <div class="product-card__media">
      <img src="${resolveImagePath(product.image)}" alt="${product.name}" loading="lazy">
      ${product.badge ? `<span class="badge badge-primary product-card__badge">${product.badge}</span>` : ''}
      ${discount ? `<span class="badge badge-destructive product-card__discount">-${discount}%</span>` : ''}
    </div>
    <div class="product-card__body">
      <div class="product-card__meta">
        <span class="product-card__brand">${product.brand}</span>
        <span class="product-card__rating">${icon('star')} ${product.rating}</span>
      </div>
      <h3>${product.name}</h3>
      <p class="product-card__desc">${product.description}</p>
      <div class="product-card__footer">
        <div>
          ${product.oldPrice ? `<div class="product-card__old-price">${formatPrice(product.oldPrice)}</div>` : ''}
          <div class="product-card__price">${formatPrice(product.price)}</div>
        </div>
        <button type="button" class="btn btn-primary btn-sm" data-add-id="${product.id}">
          ${icon('plus')} В корзину
        </button>
      </div>
    </div>
  `;

  card.querySelector('[data-add-id]').addEventListener('click', () => {
    Cart.addItem(product);
    Toast.success('Добавлено в корзину', product.name);
  });

  return card;
}
