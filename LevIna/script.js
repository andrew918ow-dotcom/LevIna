/* =========================================================
   LevIna — script.js
========================================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Preloader ---------- */
  const preloader = document.getElementById('preloader');
  window.addEventListener('load', () => {
    setTimeout(() => preloader && preloader.classList.add('hide'), 350);
  });
  // fallback in case 'load' already fired
  setTimeout(() => preloader && preloader.classList.add('hide'), 1800);

  /* ---------- Sticky header ---------- */
  const header = document.getElementById('siteHeader');
  const toTopBtn = document.getElementById('toTopBtn');
  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY > 40;
    header && header.classList.toggle('scrolled', scrolled);
    toTopBtn && toTopBtn.classList.toggle('show', window.scrollY > 500);
  });
  toTopBtn && toTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  /* ---------- Burger / mobile nav ---------- */
  const burgerBtn = document.getElementById('burgerBtn');
  const mobileNav = document.getElementById('mobileNav');
  burgerBtn && burgerBtn.addEventListener('click', () => {
    burgerBtn.classList.toggle('active');
    mobileNav.classList.toggle('active');
  });

  /* ---------- Search panel ---------- */
  const searchToggle = document.getElementById('searchToggle');
  const searchPanel = document.getElementById('searchPanel');
  const searchClose = document.getElementById('searchClose');
  const searchInput = document.getElementById('searchInput');
  searchToggle && searchToggle.addEventListener('click', () => {
    searchPanel.classList.add('active');
    setTimeout(() => searchInput && searchInput.focus(), 300);
  });
  searchClose && searchClose.addEventListener('click', () => searchPanel.classList.remove('active'));

  /* ---------- Scroll reveal (IntersectionObserver) ---------- */
  const revealEls = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  revealEls.forEach(el => io.observe(el));

  /* ---------- FAQ accordion ---------- */
  document.querySelectorAll('.faq-item').forEach(item => {
    const q = item.querySelector('.faq-q');
    q && q.addEventListener('click', () => {
      const wasActive = item.classList.contains('active');
      document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('active'));
      if (!wasActive) item.classList.add('active');
    });
  });

  /* ---------- Newsletter ---------- */
  const newsletterForm = document.getElementById('newsletterForm');
  newsletterForm && newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    showToast('Дякуємо! Ви підписані на новини LevIna 🌙');
    newsletterForm.reset();
  });

  /* ---------- Toast ---------- */
  const toastEl = document.getElementById('toast');
  let toastTimer;
  window.showToast = function (msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2400);
  };

  /* ---------- Ripple effect on buttons ---------- */
  document.querySelectorAll('.btn, .product-add').forEach(btn => {
    btn.addEventListener('click', function (e) {
      const rect = this.getBoundingClientRect();
      const ripple = document.createElement('span');
      ripple.className = 'ripple';
      ripple.style.left = (e.clientX - rect.left) + 'px';
      ripple.style.top = (e.clientY - rect.top) + 'px';
      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 650);
    });
  });

  /* =========================================================
     PRODUCT DATA + RENDERING
  ========================================================= */
  const PRODUCTS = [
    { id: 1, name: 'Комплект «Персик» сатин', cat: 'Постільна білизна', price: 1450, oldPrice: 1750, icon: 'fa-bed', tone: 1, tags: ['bestseller'] },
    { id: 2, name: 'Комплект «Малина» бязь', cat: 'Постільна білизна', price: 990, oldPrice: null, icon: 'fa-bed', tone: 2, tags: ['new'] },
    { id: 3, name: 'Рушник кухонний вафельний', cat: 'Кухня', price: 145, oldPrice: null, icon: 'fa-kitchen-set', tone: 3, tags: ['bestseller'] },
    { id: 4, name: 'Дитячий комплект «Хмаринка»', cat: 'Дитяча', price: 890, oldPrice: 1090, icon: 'fa-cloud', tone: 4, tags: ['sale'] },
    { id: 5, name: 'Торбинка з лавандою', cat: 'Аксесуари', price: 95, oldPrice: null, icon: 'fa-spa', tone: 2, tags: ['new'] },
    { id: 6, name: 'Комплект «Льон» двоспальний', cat: 'Постільна білизна', price: 1690, oldPrice: null, icon: 'fa-bed', tone: 3, tags: ['bestseller'] },
    { id: 7, name: 'Скатертина святкова', cat: 'Кухня', price: 520, oldPrice: 640, icon: 'fa-kitchen-set', tone: 4, tags: ['sale'] },
    { id: 8, name: 'Комплект «Фланель» сімейний', cat: 'Постільна білизна', price: 1590, oldPrice: null, icon: 'fa-bed', tone: 1, tags: ['new'] },
  ];

  const grid = document.getElementById('productGrid');
  const cart = JSON.parse(localStorage.getItem('levina_cart') || '{}');
  const favs = JSON.parse(localStorage.getItem('levina_favs') || '[]');

  function renderProducts(filter = 'all') {
    if (!grid) return;
    const items = PRODUCTS.filter(p => filter === 'all' || p.tags.includes(filter));
    grid.innerHTML = items.map(p => `
      <div class="product-card product-tone-${p.tone}" data-id="${p.id}">
        <div class="product-media">
          ${p.tags.includes('sale') ? '<span class="product-tag">Акція</span>' : (p.tags.includes('new') ? '<span class="product-tag">Новинка</span>' : '')}
          <button class="product-fav ${favs.includes(p.id) ? 'active' : ''}" data-id="${p.id}" aria-label="Обране">
            <i class="fa-${favs.includes(p.id) ? 'solid' : 'regular'} fa-heart"></i>
          </button>
          <i class="fa-solid ${p.icon}"></i>
        </div>
        <div class="product-info">
          <span class="cat">${p.cat}</span>
          <h4>${p.name}</h4>
          <div class="product-price">
            <span class="price-now">${p.price} ₴</span>
            ${p.oldPrice ? `<span class="price-old">${p.oldPrice} ₴</span>` : ''}
          </div>
          <button class="product-add" data-id="${p.id}">Додати в кошик</button>
        </div>
      </div>
    `).join('');
  }
  renderProducts();

  /* Tabs filter */
  document.querySelectorAll('.tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      renderProducts(tab.dataset.filter);
    });
  });

  /* Cart / favorites counters */
  function updateCounters() {
    const cartCount = Object.values(cart).reduce((a, b) => a + b, 0);
    const cartBadge = document.getElementById('cartCount');
    const favBadge = document.getElementById('favCount');
    if (cartBadge) { cartBadge.textContent = cartCount; cartBadge.classList.add('bump'); setTimeout(() => cartBadge.classList.remove('bump'), 350); }
    if (favBadge) { favBadge.textContent = favs.length; favBadge.classList.add('bump'); setTimeout(() => favBadge.classList.remove('bump'), 350); }
  }
  updateCounters();

  /* Delegated clicks: add to cart / toggle favorite */
  grid && grid.addEventListener('click', (e) => {
    const addBtn = e.target.closest('.product-add');
    const favBtn = e.target.closest('.product-fav');

    if (addBtn) {
      const id = addBtn.dataset.id;
      cart[id] = (cart[id] || 0) + 1;
      localStorage.setItem('levina_cart', JSON.stringify(cart));
      updateCounters();
      const product = PRODUCTS.find(p => p.id == id);
      showToast(`«${product.name}» додано в кошик`);
    }

    if (favBtn) {
      const id = Number(favBtn.dataset.id);
      const idx = favs.indexOf(id);
      if (idx > -1) { favs.splice(idx, 1); favBtn.classList.remove('active'); favBtn.querySelector('i').className = 'fa-regular fa-heart'; }
      else { favs.push(id); favBtn.classList.add('active'); favBtn.querySelector('i').className = 'fa-solid fa-heart'; }
      favBtn.classList.add('pop');
      setTimeout(() => favBtn.classList.remove('pop'), 400);
      localStorage.setItem('levina_favs', JSON.stringify(favs));
      updateCounters();
    }
  });

});