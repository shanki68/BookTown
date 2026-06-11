/* ===== BookTown — E-commerce Logic ===== */

const BOOKS = [
  {
    id: 1,
    title: 'The Guide',
    author: 'R.K. Narayan',
    genre: 'fiction',
    price: 295,
    rating: 4.7,
    reviews: 3842,
    featured: true,
    cover: 'images/the-guide.svg',
    description: 'Raju the guide leads tourists through Malgudi until a twist of fate turns his life upside down. A warm, funny novel about identity and second chances.',
  },
  {
    id: 2,
    title: 'Five Point Someone',
    author: 'Chetan Bhagat',
    genre: 'fiction',
    price: 175,
    rating: 4.2,
    reviews: 12890,
    featured: true,
    cover: 'images/five-point-someone.svg',
    description: 'Three friends at IIT Delhi struggle with grades, hostel life, and big dreams. The book that got a whole generation reading again.',
  },
  {
    id: 3,
    title: 'Atomic Habits',
    author: 'James Clear',
    genre: 'non-fiction',
    price: 499,
    rating: 4.8,
    reviews: 24670,
    featured: true,
    cover: 'https://covers.openlibrary.org/b/isbn/9781847941831-L.jpg?default=false',
    description: 'Small habits, big results. A practical guide to building good routines and breaking the ones that hold you back.',
  },
  {
    id: 4,
    title: 'The God of Small Things',
    author: 'Arundhati Roy',
    genre: 'fiction',
    price: 450,
    rating: 4.6,
    reviews: 5621,
    featured: true,
    cover: 'https://covers.openlibrary.org/b/isbn/9780006550686-L.jpg?default=false',
    description: 'Twins Estha and Rahel grow up in Kerala amid family secrets and social rules that refuse to bend. Booker Prize winner.',
  },
  {
    id: 5,
    title: 'Immortals of Meluha',
    author: 'Amish Tripathi',
    genre: 'fiction',
    price: 350,
    rating: 4.4,
    reviews: 9340,
    featured: false,
    cover: 'images/immortals-meluha.svg',
    description: 'Shiva is called to the kingdom of Meluha, where an ancient legend is waiting to be reborn. Mythology meets adventure.',
  },
  {
    id: 6,
    title: 'The Alchemist',
    author: 'Paulo Coelho',
    genre: 'fiction',
    price: 299,
    rating: 4.3,
    reviews: 16782,
    featured: false,
    cover: 'https://covers.openlibrary.org/b/isbn/9780062315007-L.jpg?default=false',
    description: 'Santiago, a shepherd boy, follows a recurring dream across deserts and markets in search of his Personal Legend.',
  },
  {
    id: 7,
    title: 'Dune',
    author: 'Frank Herbert',
    genre: 'sci-fi',
    price: 550,
    rating: 4.8,
    reviews: 14206,
    featured: true,
    cover: 'https://covers.openlibrary.org/b/isbn/9780593099322-L.jpg?default=false',
    description: 'On the desert world of Arrakis, young Paul Atreides must survive betrayal, spice politics, and a destiny larger than himself.',
  },
  {
    id: 8,
    title: 'The Midnight Library',
    author: 'Matt Haig',
    genre: 'fiction',
    price: 399,
    rating: 4.5,
    reviews: 8761,
    featured: false,
    cover: 'https://covers.openlibrary.org/b/isbn/9780525559474-L.jpg?default=false',
    description: 'Between life and death sits a library of books — each one a different version of Nora Seed\'s life. Which would you choose?',
  },
  {
    id: 9,
    title: 'Project Hail Mary',
    author: 'Andy Weir',
    genre: 'sci-fi',
    price: 425,
    rating: 4.7,
    reviews: 7893,
    featured: false,
    cover: 'https://covers.openlibrary.org/b/isbn/9780593135204-L.jpg?default=false',
    description: 'Ryland Grace wakes up alone on a ship with no memory — and humanity\'s survival depends on what he does next.',
  },
  {
    id: 10,
    title: '1984',
    author: 'George Orwell',
    genre: 'fiction',
    price: 279,
    rating: 4.6,
    reviews: 13450,
    featured: false,
    cover: 'https://covers.openlibrary.org/b/isbn/9780451524935-L.jpg?default=false',
    description: 'Winston Smith lives under constant surveillance in a world where thought itself can be a crime. Still chilling today.',
  },
  {
    id: 11,
    title: 'The Thursday Murder Club',
    author: 'Richard Osman',
    genre: 'mystery',
    price: 399,
    rating: 4.3,
    reviews: 5672,
    featured: false,
    cover: 'https://covers.openlibrary.org/b/isbn/9781984880987-L.jpg?default=false',
    description: 'Four retirees meet every week to solve old cases — until a real murder lands on their quiet English village doorstep.',
  },
  {
    id: 12,
    title: 'Rich Dad Poor Dad',
    author: 'Robert T. Kiyosaki',
    genre: 'non-fiction',
    price: 399,
    rating: 4.1,
    reviews: 15320,
    featured: false,
    cover: 'https://covers.openlibrary.org/b/isbn/9781612680194-L.jpg?default=false',
    description: 'Two fathers, two mindsets about money. A straightforward read on assets, liabilities, and thinking differently about wealth.',
  },
];

const GENRE_LABELS = {
  fiction: 'Fiction',
  'non-fiction': 'Non-Fiction',
  'sci-fi': 'Sci-Fi',
  mystery: 'Mystery',
};

const FREE_SHIPPING_THRESHOLD = 499;
const SHIPPING_CHARGE = 49;
const FALLBACK_COVER =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="600" viewBox="0 0 400 600"><rect fill="#f4e8df" width="400" height="600" rx="8"/><text x="200" y="290" text-anchor="middle" font-family="Georgia,serif" font-size="22" fill="#c45c26">BookTown</text><text x="200" y="330" text-anchor="middle" font-size="64">📚</text></svg>'
  );

function handleCoverError(img) {
  img.onerror = null;
  img.src = FALLBACK_COVER;
}

/* ===== State ===== */
let cart = loadCart();
let activeFilter = 'all';
let searchQuery = '';
let sortBy = 'featured';

/* ===== DOM Elements ===== */
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

const bookGrid = $('#book-grid');
const emptyState = $('#empty-state');
const resultsInfo = $('#results-info');
const catalogTitle = $('#catalog-title');
const bookCountEl = $('#book-count');
const searchInput = $('#search-input');
const searchClear = $('#search-clear');
const sortSelect = $('#sort-select');
const cartToggle = $('#cart-toggle');
const cartEl = $('#cart');
const cartOverlay = $('#cart-overlay');
const cartClose = $('#cart-close');
const cartItems = $('#cart-items');
const cartEmpty = $('#cart-empty');
const cartFooter = $('#cart-footer');
const cartCount = $('#cart-count');
const cartSubtotal = $('#cart-subtotal');
const cartShipping = $('#cart-shipping');
const cartTotal = $('#cart-total');
const toast = $('#toast');
const bookModal = $('#book-modal');
const modalContent = $('#modal-content');
const menuToggle = $('#menu-toggle');
const nav = $('.nav');

/* ===== Cart Persistence ===== */
function loadCart() {
  try {
    const saved = localStorage.getItem('booktown-cart');
    const items = saved ? JSON.parse(saved) : [];
    const validIds = new Set(BOOKS.map((b) => b.id));
    return items.filter((item) => validIds.has(item.id));
  } catch {
    return [];
  }
}

function saveCart() {
  localStorage.setItem('booktown-cart', JSON.stringify(cart));
}

/* ===== Utilities ===== */
function formatPrice(amount) {
  return `₹${Math.round(amount).toLocaleString('en-IN')}`;
}

function renderStars(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5 ? 1 : 0;
  const empty = 5 - full - half;
  return '★'.repeat(full) + (half ? '½' : '') + '☆'.repeat(empty);
}

let toastTimeout;
function showToast(message) {
  clearTimeout(toastTimeout);
  toast.textContent = message;
  toast.classList.add('toast--visible');
  toastTimeout = setTimeout(() => toast.classList.remove('toast--visible'), 2800);
}

/* ===== Filtering & Sorting ===== */
function getFilteredBooks() {
  let books = [...BOOKS];

  if (activeFilter !== 'all') {
    books = books.filter((b) => b.genre === activeFilter);
  }

  if (searchQuery.trim()) {
    const q = searchQuery.toLowerCase().trim();
    books = books.filter(
      (b) =>
        b.title.toLowerCase().includes(q) ||
        b.author.toLowerCase().includes(q) ||
        b.genre.toLowerCase().includes(q) ||
        GENRE_LABELS[b.genre].toLowerCase().includes(q)
    );
  }

  switch (sortBy) {
    case 'price-asc':
      books.sort((a, b) => a.price - b.price);
      break;
    case 'price-desc':
      books.sort((a, b) => b.price - a.price);
      break;
    case 'rating':
      books.sort((a, b) => b.rating - a.rating);
      break;
    case 'title':
      books.sort((a, b) => a.title.localeCompare(b.title));
      break;
    case 'featured':
    default:
      books.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
      break;
  }

  return books;
}

function updateCatalogTitle() {
  if (searchQuery.trim()) {
    catalogTitle.textContent = 'Search Results';
  } else if (activeFilter === 'all') {
    catalogTitle.textContent = 'All Books';
  } else {
    catalogTitle.textContent = GENRE_LABELS[activeFilter] || 'Books';
  }
}

/* ===== Render Books ===== */
function renderBooks() {
  const books = getFilteredBooks();
  updateCatalogTitle();

  bookCountEl.textContent = BOOKS.length;

  if (books.length === 0) {
    bookGrid.innerHTML = '';
    emptyState.hidden = false;
    resultsInfo.textContent = '';
    return;
  }

  emptyState.hidden = true;
  resultsInfo.textContent = `Showing ${books.length} of ${BOOKS.length} books`;

  bookGrid.innerHTML = books
    .map((book) => {
      const inCart = cart.some((item) => item.id === book.id);
      return `
        <article class="book-card" role="listitem" data-id="${book.id}">
          <div class="book-card__cover" data-action="view" data-id="${book.id}">
            <img src="${book.cover}" alt="${book.title} cover" loading="lazy" onerror="handleCoverError(this)">
            ${book.featured ? '<span class="book-card__badge">Bestseller</span>' : ''}
          </div>
          <div class="book-card__body">
            <span class="book-card__genre">${GENRE_LABELS[book.genre]}</span>
            <h3 class="book-card__title" data-action="view" data-id="${book.id}">${book.title}</h3>
            <p class="book-card__author">by ${book.author}</p>
            <div class="book-card__rating">
              <span class="book-card__stars">${renderStars(book.rating)}</span>
              <span>${book.rating} (${book.reviews.toLocaleString()})</span>
            </div>
            <div class="book-card__footer">
              <span class="book-card__price">${formatPrice(book.price)}</span>
              <div class="book-card__actions">
                <button
                  type="button"
                  class="book-card__btn book-card__btn--cart ${inCart ? 'in-cart' : ''}"
                  data-action="cart"
                  data-id="${book.id}"
                >
                  ${inCart ? '✓ In Cart' : 'Add to Cart'}
                </button>
              </div>
            </div>
          </div>
        </article>
      `;
    })
    .join('');
}

/* ===== Cart Logic ===== */
function getCartItemCount() {
  return cart.reduce((sum, item) => sum + item.quantity, 0);
}

function getCartSubtotal() {
  return cart.reduce((sum, item) => {
    const book = BOOKS.find((b) => b.id === item.id);
    return sum + (book ? book.price * item.quantity : 0);
  }, 0);
}

function addToCart(bookId) {
  const book = BOOKS.find((b) => b.id === bookId);
  if (!book) return;

  const existing = cart.find((item) => item.id === bookId);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ id: bookId, quantity: 1 });
  }

  saveCart();
  updateCartUI();
  renderBooks();
  showToast(`"${book.title}" added to cart`);
}

function removeFromCart(bookId) {
  cart = cart.filter((item) => item.id !== bookId);
  saveCart();
  updateCartUI();
  renderBooks();
}

function updateQuantity(bookId, delta) {
  const item = cart.find((i) => i.id === bookId);
  if (!item) return;

  item.quantity += delta;
  if (item.quantity <= 0) {
    removeFromCart(bookId);
  } else {
    saveCart();
    updateCartUI();
    renderBooks();
  }
}

function clearCart() {
  cart = [];
  saveCart();
  updateCartUI();
  renderBooks();
  showToast('Cart cleared');
}

function updateCartUI() {
  const count = getCartItemCount();
  const subtotal = getCartSubtotal();
  const shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : subtotal > 0 ? SHIPPING_CHARGE : 0;
  const total = subtotal + shipping;

  cartCount.textContent = count;
  cartCount.style.display = count > 0 ? 'flex' : 'none';

  if (cart.length === 0) {
    cartItems.innerHTML = '';
    cartEmpty.style.display = 'flex';
    cartFooter.hidden = true;
    return;
  }

  cartEmpty.style.display = 'none';
  cartFooter.hidden = false;

  cartItems.innerHTML = cart
    .map((item) => {
      const book = BOOKS.find((b) => b.id === item.id);
      if (!book) return '';
      return `
        <div class="cart-item" data-id="${book.id}">
          <div class="cart-item__cover">
            <img src="${book.cover}" alt="${book.title}" onerror="handleCoverError(this)">
          </div>
          <div class="cart-item__info">
            <p class="cart-item__title">${book.title}</p>
            <p class="cart-item__author">${book.author}</p>
            <div class="cart-item__controls">
              <div class="qty-control">
                <button type="button" data-action="decrease" data-id="${book.id}" aria-label="Decrease quantity">−</button>
                <span>${item.quantity}</span>
                <button type="button" data-action="increase" data-id="${book.id}" aria-label="Increase quantity">+</button>
              </div>
              <span class="cart-item__price">${formatPrice(book.price * item.quantity)}</span>
            </div>
            <button type="button" class="cart-item__remove" data-action="remove" data-id="${book.id}">Remove</button>
          </div>
        </div>
      `;
    })
    .join('');

  cartSubtotal.textContent = formatPrice(subtotal);
  cartShipping.textContent =
    subtotal === 0
      ? 'Calculated at checkout'
      : shipping === 0
        ? 'FREE'
        : formatPrice(shipping);
  cartTotal.textContent = formatPrice(total);
}

function openCart() {
  cartEl.classList.add('cart--open');
  cartEl.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeCart() {
  cartEl.classList.remove('cart--open');
  cartEl.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

/* ===== Book Detail Modal ===== */
function openBookModal(bookId) {
  const book = BOOKS.find((b) => b.id === bookId);
  if (!book) return;

  const inCart = cart.some((item) => item.id === book.id);

  modalContent.innerHTML = `
    <div class="modal-book">
      <div class="modal-book__cover">
        <img src="${book.cover}" alt="${book.title} cover" onerror="handleCoverError(this)">
      </div>
      <div class="modal-book__details">
        <span class="modal-book__genre">${GENRE_LABELS[book.genre]}</span>
        <h2 id="modal-title">${book.title}</h2>
        <p class="modal-book__author">by ${book.author}</p>
        <div class="modal-book__rating">
          <span class="book-card__stars">${renderStars(book.rating)}</span>
          <span>${book.rating} · ${book.reviews.toLocaleString()} reviews</span>
        </div>
        <p class="modal-book__description">${book.description}</p>
        <div class="modal-book__footer">
          <span class="modal-book__price">${formatPrice(book.price)}</span>
          <button
            type="button"
            class="btn btn--primary"
            data-action="modal-cart"
            data-id="${book.id}"
          >
            ${inCart ? '✓ Already in Cart' : 'Add to Cart'}
          </button>
        </div>
      </div>
    </div>
  `;

  bookModal.showModal();
}

/* ===== Event Handlers ===== */
function handleBookGridClick(e) {
  const target = e.target.closest('[data-action]');
  if (!target) return;

  const action = target.dataset.action;
  const id = Number(target.dataset.id);

  if (action === 'view') {
    openBookModal(id);
  } else if (action === 'cart') {
    addToCart(id);
  }
}

function handleCartClick(e) {
  const target = e.target.closest('[data-action]');
  if (!target) return;

  const action = target.dataset.action;
  const id = Number(target.dataset.id);

  if (action === 'increase') updateQuantity(id, 1);
  else if (action === 'decrease') updateQuantity(id, -1);
  else if (action === 'remove') removeFromCart(id);
}

function handleModalClick(e) {
  const target = e.target.closest('[data-action="modal-cart"]');
  if (!target) return;

  const id = Number(target.dataset.id);
  addToCart(id);
  openBookModal(id);
}

function handleSearch() {
  searchQuery = searchInput.value;
  searchClear.hidden = !searchQuery;
  renderBooks();
}

function setFilter(filter) {
  activeFilter = filter;
  $$('.nav__link').forEach((link) => {
    link.classList.toggle('nav__link--active', link.dataset.filter === filter);
  });
  renderBooks();
}

function resetFilters() {
  searchInput.value = '';
  searchQuery = '';
  searchClear.hidden = true;
  sortSelect.value = 'featured';
  sortBy = 'featured';
  setFilter('all');
}

function toggleMobileMenu() {
  const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!expanded));
  nav.classList.toggle('nav--open');
}

/* ===== Init ===== */
function init() {
  bookCountEl.textContent = BOOKS.length;
  renderBooks();
  updateCartUI();

  bookGrid.addEventListener('click', handleBookGridClick);
  cartItems.addEventListener('click', handleCartClick);
  modalContent.addEventListener('click', handleModalClick);

  searchInput.addEventListener('input', handleSearch);
  searchClear.addEventListener('click', () => {
    searchInput.value = '';
    handleSearch();
    searchInput.focus();
  });

  sortSelect.addEventListener('change', (e) => {
    sortBy = e.target.value;
    renderBooks();
  });

  $$('.nav__link').forEach((link) => {
    link.addEventListener('click', () => {
      setFilter(link.dataset.filter);
      nav.classList.remove('nav--open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });

  cartToggle.addEventListener('click', openCart);
  cartClose.addEventListener('click', closeCart);
  cartOverlay.addEventListener('click', closeCart);
  $('#continue-shopping').addEventListener('click', closeCart);
  $('#clear-cart').addEventListener('click', clearCart);

  $('#checkout-btn').addEventListener('click', () => {
    if (cart.length === 0) return;
    showToast('Checkout is a demo — thank you for shopping at BookTown!');
    closeCart();
  });

  $('#reset-filters').addEventListener('click', resetFilters);

  $('#hero-cta').addEventListener('click', () => {
    setFilter('all');
    sortSelect.value = 'featured';
    sortBy = 'featured';
    renderBooks();
    document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
  });

  $('#modal-close').addEventListener('click', () => bookModal.close());
  bookModal.addEventListener('click', (e) => {
    if (e.target === bookModal) bookModal.close();
  });

  menuToggle.addEventListener('click', toggleMobileMenu);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeCart();
      if (bookModal.open) bookModal.close();
    }
  });
}

document.addEventListener('DOMContentLoaded', init);
