/* ============================================
   Layout: хедер, футер, корзина
   ============================================ */

const NAV = [
    { href: "/index", label: "Главная" },
    { href: "/shop", label: "Магазин" },
    { href: "/index#trails", label: "Трассы" },
    { href: "/index#community", label: "Комьюнити" },
];

function resolveHref(href) {
    return href;
}

function renderHeader(basePath = "") {
    const headerRoot = document.getElementById("site-header");
    if (!headerRoot) return;

    const navHtml = NAV.map(
        (item) =>
            `<a href="${resolveHref(item.href, basePath)}">${item.label}</a>`,
    ).join("");

    headerRoot.innerHTML = `
    <div class="container site-header__inner">
      <a href="${basePath}index" class="logo">
        <span class="logo__mark">${icon("mountain")}</span>
        <span class="logo__text">MTBase</span>
      </a>

      <nav class="main-nav">${navHtml}</nav>

      <div class="header-actions">
        <a href="/login" class="btn btn-ghost btn-icon" aria-label="Войти в аккаунт">
          ${icon("user")}
        </a>
        <button type="button" class="btn btn-ghost btn-icon" id="cart-trigger" aria-label="Открыть корзину">
          ${icon("cart")}
          <span class="cart-count" id="cart-count" hidden>0</span>
        </button>
        <button type="button" class="btn btn-ghost btn-icon mobile-menu-toggle" id="mobile-menu-toggle" aria-label="Меню">
          ${icon("menu")}
        </button>
      </div>
    </div>
    <nav class="mobile-nav" id="mobile-nav">
      ${navHtml}
      <a href="/login" class="mobile-nav__login">Войти</a>
    </nav>
  `;

    const toggle = document.getElementById("mobile-menu-toggle");
    const mobileNav = document.getElementById("mobile-nav");
    toggle.addEventListener("click", () => {
        const isOpen = mobileNav.classList.toggle("is-open");
        toggle.innerHTML = isOpen ? icon("x") : icon("menu");
    });
    mobileNav.querySelectorAll("a").forEach((a) =>
        a.addEventListener("click", () => {
            mobileNav.classList.remove("is-open");
            toggle.innerHTML = icon("menu");
        }),
    );

    document.getElementById("cart-trigger").addEventListener("click", () => {
        CartDrawer.open();
    });

    updateCartCount();
    Cart.subscribe(updateCartCount);
}

function updateCartCount() {
    const { count } = Cart.getState();
    const badge = document.getElementById("cart-count");
    if (!badge) return;
    badge.textContent = String(count);
    badge.hidden = count === 0;
}

function renderFooter(basePath = "") {
    const footerRoot = document.getElementById("site-footer");
    if (!footerRoot) return;

    const columns = [
        {
            title: "Магазин",
            links: ["Велосипеды", "Шлемы", "Защита", "Одежда", "Аксессуары"],
        },
        {
            title: "Райдеру",
            links: [
                "Трассы",
                "Советы новичкам",
                "Блог",
                "Гарантия",
                "Доставка",
            ],
        },
        {
            title: "Компания",
            links: ["О нас", "Контакты", "Сервис-центр", "Вакансии"],
        },
    ];

    const colsHtml = columns
        .map(
            (col) => `
      <div class="footer-col">
        <h4>${col.title}</h4>
        ${col.links.map((l) => `<a href="#">${l}</a>`).join("")}
      </div>`,
        )
        .join("");

    footerRoot.innerHTML = `
    <div class="container footer-grid">
      <div class="footer-brand">
        <a href="${basePath}index.html" class="logo">
          <span class="logo__mark">${icon("mountain")}</span>
          <span class="logo__text">MTBase</span>
        </a>
        <p>Снаряжение и комьюнити для тех, кто живёт скоростным спуском. Покоряй трассу — мы дадим всё остальное.</p>
        <div class="footer-socials">
          <a href="#" aria-label="Instagram">${icon("camera")}</a>
          <a href="#" aria-label="YouTube">${icon("play")}</a>
          <a href="#" aria-label="Telegram">${icon("send")}</a>
        </div>
      </div>
      ${colsHtml}
    </div>
    <div class="footer-bottom">
      <div class="container footer-bottom__inner">
        <p>© ${new Date().getFullYear()} MTBase.</p>
        <p>Создано для любителей даунхилла</p>
      </div>
    </div>
  `;
}

/* ---------- Корзина (drawer UI) ---------- */
const CartDrawer = (() => {
    let overlay,
        drawer,
        isOpen = false;

    function ensureDom() {
        if (overlay) return;
        overlay = document.createElement("div");
        overlay.className = "cart-overlay";
        overlay.addEventListener("click", close);

        drawer = document.createElement("div");
        drawer.className = "cart-drawer";
        drawer.setAttribute("role", "dialog");
        drawer.setAttribute("aria-label", "Корзина");

        document.body.appendChild(overlay);
        document.body.appendChild(drawer);

        Cart.subscribe(render);
        render(Cart.getState());
    }

    function render(state) {
        const { items, count, total } = state || Cart.getState();

        drawer.innerHTML = `
      <div class="cart-drawer__header">
        <div class="cart-drawer__title-row">
          <h2 class="cart-drawer__title">Корзина</h2>
          <button type="button" class="cart-drawer__close" aria-label="Закрыть корзину">${icon("x")}</button>
        </div>
        <p class="cart-drawer__desc">${
            count > 0
                ? `${count} товаров на сумму ${formatPrice(total)}`
                : "Здесь появятся выбранные товары."
        }</p>
      </div>

      ${
          items.length === 0
              ? `<div class="cart-drawer__empty">
              <span>${icon("cart")}</span>
              <p>Ваша корзина пуста</p>
            </div>`
              : `<div class="cart-drawer__body">
              <ul class="cart-items">
                ${items
                    .map(
                        ({ product, quantity }) => `
                  <li class="cart-item" data-id="${product.id}">
                    <div class="cart-item__media">
                      <img src="${resolveImagePath(product.image)}" alt="${product.name}">
                    </div>
                    <div class="cart-item__info">
                      <div class="cart-item__top">
                        <p class="cart-item__name">${product.name}</p>
                        <button type="button" class="cart-item__remove" aria-label="Удалить ${product.name}" data-action="remove">${icon("trash")}</button>
                      </div>
                      <p class="cart-item__price">${formatPrice(product.price)}</p>
                      <div class="cart-item__qty">
                        <div class="qty-stepper">
                          <button type="button" aria-label="Уменьшить количество" data-action="dec">${icon("minus")}</button>
                          <span>${quantity}</span>
                          <button type="button" aria-label="Увеличить количество" data-action="inc">${icon("plus")}</button>
                        </div>
                      </div>
                    </div>
                  </li>`,
                    )
                    .join("")}
              </ul>
            </div>
            <div class="cart-drawer__footer">
              <hr class="separator">
              <div class="cart-drawer__total">
                <span>Итого</span>
                <span>${formatPrice(total)}</span>
              </div>
              <button type="button" class="btn btn-primary btn-lg btn-block" id="checkout-btn">Оформить заказ</button>
              <button type="button" class="btn btn-ghost-muted btn-block" id="clear-cart-btn">${icon("x")} Очистить корзину</button>
            </div>`
      }
    `;

        drawer
            .querySelector(".cart-drawer__close")
            .addEventListener("click", close);

        drawer.querySelectorAll(".cart-item").forEach((li) => {
            const id = li.dataset.id;
            const item = items.find((i) => i.product.id === id);
            li.querySelector('[data-action="remove"]').addEventListener(
                "click",
                () => Cart.removeItem(id),
            );
            li.querySelector('[data-action="dec"]').addEventListener(
                "click",
                () => Cart.updateQuantity(id, item.quantity - 1),
            );
            li.querySelector('[data-action="inc"]').addEventListener(
                "click",
                () => Cart.updateQuantity(id, item.quantity + 1),
            );
        });

        const checkoutBtn = drawer.querySelector("#checkout-btn");
        if (checkoutBtn) {
            checkoutBtn.addEventListener("click", handleCheckout);
        }
        const clearBtn = drawer.querySelector("#clear-cart-btn");
        if (clearBtn) {
            clearBtn.addEventListener("click", () => Cart.clear());
        }
    }

    function handleCheckout() {
        const btn = drawer.querySelector("#checkout-btn");
        btn.disabled = true;
        btn.textContent = "Оформляем…";
        setTimeout(() => {
            close();
            Cart.clear();
            Toast.success(
                "Заказ оформлен!",
                "Это менеджер «свяжется» с вами для подтверждения.",
            );
        }, 1400);
    }

    function open() {
        ensureDom();
        isOpen = true;
        overlay.classList.add("is-open");
        drawer.classList.add("is-open");
    }

    function close() {
        isOpen = false;
        if (overlay) overlay.classList.remove("is-open");
        if (drawer) drawer.classList.remove("is-open");
    }

    return { open, close };
})();

function resolveImagePath(imgPath) {
    return `/images/${imgPath}`;
}

function initLayout(basePath = "") {
    renderHeader(basePath);
    renderFooter(basePath);
}
