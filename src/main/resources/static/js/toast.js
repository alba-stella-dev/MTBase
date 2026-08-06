/* ============================================
   Toast-уведомления
   ============================================ */

const Toast = (() => {
  let stack = null;

  function ensureStack() {
    if (stack) return stack;
    stack = document.createElement('div');
    stack.className = 'toast-stack';
    stack.setAttribute('aria-live', 'polite');
    document.body.appendChild(stack);
    return stack;
  }

  const ICONS = {
    success:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',
    error:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16h.01"/></svg>',
  };

  function show({ title, description, type = 'success', duration = 3200 }) {
    const root = ensureStack();
    const el = document.createElement('div');
    el.className = `toast${type === 'error' ? ' toast--error' : ''}`;
    el.innerHTML = `
      <span class="toast__icon">${ICONS[type] || ICONS.success}</span>
      <span class="toast__text">
        <span class="toast__title"></span>
        ${description ? '<span class="toast__desc"></span>' : ''}
      </span>
    `;
    el.querySelector('.toast__title').textContent = title;
    if (description) el.querySelector('.toast__desc').textContent = description;

    root.appendChild(el);
    requestAnimationFrame(() => el.classList.add('is-visible'));

    setTimeout(() => {
      el.classList.remove('is-visible');
      setTimeout(() => el.remove(), 200);
    }, duration);
  }

  return {
    success: (title, description) => show({ title, description, type: 'success' }),
    error: (title, description) => show({ title, description, type: 'error' }),
  };
})();
