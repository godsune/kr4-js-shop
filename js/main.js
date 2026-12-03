const products = [
  {
    id: "asus-vivobook", title: "Ноутбук ASUS VivoBook 15", category: "laptops", categoryName: "Ноутбуки",
    price: 54990, oldPrice: 59990, isAvailable: true,
    description: "15.6\" экран, 8 ГБ ОЗУ, 512 ГБ SSD. Идеален для учебы и офисной работы.",
    image: "images/laptop.webp",
    specs: { "Экран": "15.6\"", "ОЗУ": "8 ГБ", "Накопитель": "512 ГБ SSD", "Процессор": "Intel Core i5" }
  },
  {
    id: "lenovo-ideapad", title: "Ноутбук Lenovo IdeaPad 3", category: "laptops", categoryName: "Ноутбуки",
    price: 49990, oldPrice: null, isAvailable: true,
    description: "15.6\" FullHD, Ryzen 5, 16 ГБ ОЗУ. Отличная производительность.",
    image: "images/laptop.webp",
    specs: { "Экран": "15.6\" FullHD", "ОЗУ": "16 ГБ", "Накопитель": "512 ГБ SSD", "Процессор": "AMD Ryzen 5" }
  },
  {
    id: "acer-nitro", title: "Игровой ноутбук Acer Nitro 5", category: "gaming", categoryName: "Игровые ноутбуки",
    price: 79990, oldPrice: null, isAvailable: true,
    description: "15.6\" 144Гц, RTX 3050, Intel Core i5. Для игр и тяжелых программ.",
    image: "images/gaming.webp",
    specs: { "Экран": "15.6\" 144Гц", "ОЗУ": "16 ГБ", "Видеокарта": "RTX 3050", "Процессор": "Intel Core i5" }
  },
  {
    id: "logitech-m100", title: "Мышь Logitech M100", category: "accessories", categoryName: "Аксессуары",
    price: 799, oldPrice: null, isAvailable: true,
    description: "Проводная оптическая мышь для повседневной работы.",
    image: "images/mouse.webp",
    specs: { "Подключение": "USB-A", "Сенсор": "1000 dpi", "Вес": "90 г" }
  },
  {
    id: "logitech-k120", title: "Клавиатура Logitech K120", category: "accessories", categoryName: "Аксессуары",
    price: 1490, oldPrice: null, isAvailable: false,
    description: "Полноразмерная проводная клавиатура с цифровым блоком.",
    image: "images/keyboard.webp",
    specs: { "Подключение": "USB-A", "Формат": "Полноразмерная", "Вес": "550 г" }
  },
  {
    id: "hp-pavilion", title: "Ноутбук HP Pavilion 14", category: "laptops", categoryName: "Ноутбуки",
    price: 62990, oldPrice: 65990, isAvailable: true,
    description: "14\" IPS, 16 ГБ ОЗУ, 512 ГБ SSD. Компактный ноутбук.",
    image: "images/laptop.webp",
    specs: { "Экран": "14\" IPS", "ОЗУ": "16 ГБ", "Накопитель": "512 ГБ SSD", "Процессор": "Intel Core i7" }
  },
  {
    id: "macbook-air", title: "Ноутбук Apple MacBook Air M2", category: "laptops", categoryName: "Ноутбуки",
    price: 119990, oldPrice: null, isAvailable: true,
    description: "13.6\" Liquid Retina, 8 ГБ ОЗУ, 256 ГБ SSD.",
    image: "images/laptop.webp",
    specs: { "Экран": "13.6\" Retina", "ОЗУ": "8 ГБ", "Накопитель": "256 ГБ SSD", "Процессор": "Apple M2" }
  },
  {
    id: "msi-katana", title: "Игровой ноутбук MSI Katana GF66", category: "gaming", categoryName: "Игровые ноутбуки",
    price: 89990, oldPrice: 94990, isAvailable: true,
    description: "15.6\" 144Гц, RTX 3060, Intel Core i7.",
    image: "images/gaming.webp",
    specs: { "Экран": "15.6\" 144Гц", "ОЗУ": "16 ГБ", "Видеокарта": "RTX 3060", "Процессор": "Intel Core i7" }
  },
  {
    id: "lenovo-legion", title: "Игровой ноутбук Lenovo Legion 5", category: "gaming", categoryName: "Игровые ноутбуки",
    price: 104990, oldPrice: null, isAvailable: false,
    description: "16\" WQXGA 165Гц, RTX 3070, Ryzen 7.",
    image: "images/gaming.webp",
    specs: { "Экран": "16\" 165Гц", "ОЗУ": "32 ГБ", "Видеокарта": "RTX 3070", "Процессор": "AMD Ryzen 7" }
  },
  {
    id: "asus-rog", title: "Игровой ноутбук ASUS ROG Strix", category: "gaming", categoryName: "Игровые ноутбуки",
    price: 149990, oldPrice: 159990, isAvailable: true,
    description: "17.3\" 300Гц, RTX 3080, Ryzen 9.",
    image: "images/gaming.webp",
    specs: { "Экран": "17.3\" 300Гц", "ОЗУ": "32 ГБ", "Видеокарта": "RTX 3080", "Процессор": "AMD Ryzen 9" }
  },
  {
    id: "hyperx-mouse", title: "Мышь HyperX Pulsefire", category: "accessories", categoryName: "Аксессуары",
    price: 3490, oldPrice: null, isAvailable: true,
    description: "Игровая оптическая мышь с подсветкой.",
    image: "images/mouse.webp",
    specs: { "Подключение": "USB-A", "Сенсор": "16000 dpi", "Вес": "95 г" }
  },
  {
    id: "redragon-keyboard", title: "Клавиатура Redragon Kumara", category: "accessories", categoryName: "Аксессуары",
    price: 2990, oldPrice: 3490, isAvailable: true,
    description: "Механическая клавиатура с красной подсветкой.",
    image: "images/keyboard.webp",
    specs: { "Подключение": "USB-A", "Тип": "Механическая", "Вес": "800 г" }
  }
];

function showToast(message) {
  let toast = document.getElementById("toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "toast";
    toast.style.cssText = "position: fixed; bottom: 2rem; left: 50%; transform: translateX(-50%) translateY(20px); background: var(--green); color: white; padding: 1rem 2rem; border-radius: 8px; font-weight: 600; opacity: 0; visibility: hidden; transition: all 0.3s ease; z-index: 1000; box-shadow: 0 4px 12px rgba(0,0,0,0.15);";
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.style.opacity = "1";
  toast.style.visibility = "visible";
  toast.style.transform = "translateX(-50%) translateY(0)";

  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.visibility = "hidden";
    toast.style.transform = "translateX(-50%) translateY(20px)";
  }, 2500);
}

function formatPrice(value) {
  return value.toLocaleString("ru-RU") + " ₽";
}

// ==========================================
// ФУНКЦИИ ДЛЯ ПРАКТИЧЕСКОГО ЗАНЯТИЯ №16
// ==========================================

function searchProducts(products, query) {
  const normalizedQuery = query.trim().toLowerCase();
  if (normalizedQuery === "") return products;
  return products.filter((product) => product.title.toLowerCase().includes(normalizedQuery));
}

function filterProductsByCategory(products, category) {
  if (category === "all") return products;
  return products.filter((product) => product.category === category);
}

function filterAvailableProducts(products) {
  return products.filter((product) => product.isAvailable);
}

function sortProductsByPrice(products, direction = "asc") {
  const productsCopy = [...products];
  if (direction === "desc") {
    return productsCopy.sort((a, b) => b.price - a.price);
  }
  return productsCopy.sort((a, b) => a.price - b.price);
}

function countProducts(products) {
  return products.length;
}

function countAvailableProducts(products) {
  return products.filter((product) => product.isAvailable).length;
}

function calculateAveragePrice(products) {
  if (products.length === 0) return 0;
  const total = products.reduce((sum, product) => sum + product.price, 0);
  return total / products.length;
}

function calculateTotalPrice(products) {
  return products.reduce((sum, product) => sum + product.price, 0);
}
// ==========================================

function getCart() {
  return JSON.parse(localStorage.getItem("techshop-cart") || "[]");
}

function saveCart(cart) {
  localStorage.setItem("techshop-cart", JSON.stringify(cart));
  updateCartCount();
  if (document.getElementById("cartContainer")) {
    renderCartPage();
  }
}

function updateCartCount() {
  const cart = getCart();
  const total = cart.reduce((sum, item) => sum + item.quantity, 0);
  document.querySelectorAll(".js-cart-count").forEach(el => {
    el.textContent = total;
  });
}

function addToCart(id) {
  const cart = getCart();
  const item = cart.find(i => i.id === id);
  if (item) {
    item.quantity += 1;
  } else {
    cart.push({ id: id, quantity: 1 });
  }
  saveCart(cart);
  showToast("Товар добавлен в корзину!");
}

function changeQuantity(id, delta) {
  const cart = getCart();
  const item = cart.find(i => i.id === id);
  if (item) {
    item.quantity += delta;
    if (item.quantity <= 0) {
      const index = cart.indexOf(item);
      cart.splice(index, 1);
    }
    saveCart(cart);
  }
}

function removeFromCart(id) {
  let cart = getCart();
  cart = cart.filter(i => i.id !== id);
  saveCart(cart);
}

function renderCards(list, container) {
  if (!container) return;
  container.innerHTML = "";
  
  if (list.length === 0) {
    container.innerHTML = `<p style="grid-column: 1/-1; text-align: center; padding: 3rem; color: var(--muted);">По вашему запросу ничего не найдено.</p>`;
    return;
  }

  list.forEach(product => {
    const card = document.createElement("article");
    card.className = "product-card";
    card.setAttribute("role", "listitem");
    
    const badge = product.isAvailable 
      ? '<span class="product-card__badge">В наличии</span>' 
      : '<span class="product-card__badge">Нет в наличии</span>';
      
    const oldPrice = product.oldPrice 
      ? `<del>${formatPrice(product.oldPrice)}</del>` 
      : "";
      
    card.innerHTML = `
      <div class="product-card__media">
        ${badge}
        <a href="product.html?id=${product.id}">
          <img src="${product.image}" alt="${product.title}" width="400" height="300" loading="lazy">
        </a>
      </div>
      <div class="product-card__body">
        <h3 class="product-card__title"><a href="product.html?id=${product.id}">${product.title}</a></h3>
        <p class="product-card__description">${product.description}</p>
        <details class="product-card__specs">
          <summary>Характеристики</summary>
          <table class="specs">
            ${Object.entries(product.specs).map(([key, val]) => `<tr><th>${key}</th><td>${val}</td></tr>`).join("")}
          </table>
        </details>
        <div class="price">
          <strong>${formatPrice(product.price)}</strong>
          ${oldPrice}
        </div>
        <a href="product.html?id=${product.id}" class="button button--secondary" style="width: 100%; margin-bottom: .5rem; text-decoration: none;">Подробнее</a>
        <button class="button button--primary btn-add" data-id="${product.id}" ${product.isAvailable ? "" : "disabled"}>
          ${product.isAvailable ? "В корзину" : "Нет в наличии"}
        </button>
      </div>
    `;
    
    container.appendChild(card);
  });
}

function renderProductPage() {
  const container = document.getElementById("productPage");
  if (!container) return;

  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");
  const product = products.find(p => p.id === id);

  if (!product) {
    container.innerHTML = `<h2>Товар не найден</h2><a href="index.html" class="button button--primary">На главную</a>`;
    return;
  }

  const oldPrice = product.oldPrice ? `<del>${formatPrice(product.oldPrice)}</del>` : "";
  const badge = product.isAvailable 
    ? '<span class="product-card__badge" style="position: static; margin-bottom: 1rem;">В наличии</span>' 
    : '<span class="product-card__badge" style="position: static; margin-bottom: 1rem;">Нет в наличии</span>';

  container.innerHTML = `
    <a href="catalog.html" class="product-page__back">← Вернуться в каталог</a>
    <div class="product-page">
      <div class="product-page__image">
        <picture>
          <source srcset="${product.image}" type="image/webp">
          <img src="${product.image}" alt="${product.title}" width="800" height="600" loading="lazy" style="width: 100%; height: 100%; object-fit: contain;">
        </picture>
      </div>
      <div class="product-page__info">
        <p class="product-page__category">${product.categoryName}</p>
        <h1 class="product-page__title">${product.title}</h1>
        ${badge}
        <div class="product-page__price">
          <strong>${formatPrice(product.price)}</strong>
          ${oldPrice}
        </div>
        <p style="color: var(--muted); font-size: 1.1rem;">${product.description}</p>
        <div class="product-page__actions">
          <button class="button button--primary btn-add" data-id="${product.id}" ${product.isAvailable ? "" : "disabled"}>
            ${product.isAvailable ? "В корзину" : "Нет в наличии"}
          </button>
        </div>
        <div class="product-page__specs">
          <h3>Характеристики</h3>
          <table class="specs">
            ${Object.entries(product.specs).map(([key, val]) => `<tr><th>${key}</th><td>${val}</td></tr>`).join("")}
          </table>
        </div>
      </div>
    </div>
  `;
}

function renderComparisonTable() {
  const tbody = document.querySelector("#comparisonTable tbody");
  if (!tbody) return;

  const laptops = products.filter(p => p.category === "laptops" || p.category === "gaming");

  tbody.innerHTML = laptops.map(p => `
    <tr>
      <td><strong>${p.title}</strong></td>
      <td>${formatPrice(p.price)}</td>
      <td>${p.specs["Экран"] || "—"}</td>
      <td>${p.specs["ОЗУ"] || "—"}</td>
      <td>${p.specs["Процессор"] || "—"}</td>
    </tr>
  `).join("");
}

function renderCartPage() {
  const container = document.getElementById("cartContainer");
  if (!container) return;

  const cart = getCart();
  
  if (cart.length === 0) {
    container.innerHTML = `
      <div class="panel" style="text-align: center; padding: 3rem 1rem; border: 1px solid var(--line); border-radius: var(--radius); background: var(--surface);">
        <h2 style="margin-bottom: 1rem;">Ваша корзина пуста</h2>
        <p style="color: var(--muted); margin-bottom: 2rem;">Добавьте товары, чтобы оформить заказ.</p>
        <a href="catalog.html" class="button button--primary">Перейти в каталог</a>
      </div>
    `;
    const formContainer = document.getElementById("checkoutFormContainer");
    if (formContainer) formContainer.style.display = "none";
    return;
  }

  const formContainer = document.getElementById("checkoutFormContainer");
  if (formContainer) formContainer.style.display = "block";

  let appliedPromo = localStorage.getItem("techshop-promo") || "";
  let discountPercent = appliedPromo === "SHOP10" ? 10 : 0;

  let subtotal = 0;
  let html = `<div class="panel" style="padding: 1.5rem; background: var(--surface); border: 1px solid var(--line); border-radius: var(--radius);">`;
  
  cart.forEach(item => {
    const product = products.find(p => p.id === item.id);
    if (!product) return;
    
    const sum = product.price * item.quantity;
    subtotal += sum;

    html += `
      <div style="display: grid; grid-template-columns: 80px 1fr auto; gap: 1rem; align-items: center; padding: 1rem 0; border-bottom: 1px solid var(--line);">
        <img src="${product.image}" alt="${product.title}" width="80" height="80" style="object-fit: contain; border-radius: 8px; background: #f8fafc;">
        <div>
          <h3 style="font-size: 1.1rem; margin-bottom: .5rem;">${product.title}</h3>
          <div style="display: flex; gap: .5rem; align-items: center;">
            <button class="button button--secondary qty-btn" data-id="${product.id}" data-delta="-1" style="min-height: 2rem; padding: 0 .5rem;">-</button>
            <span>${item.quantity}</span>
            <button class="button button--secondary qty-btn" data-id="${product.id}" data-delta="1" style="min-height: 2rem; padding: 0 .5rem;">+</button>
            <button class="button button--secondary btn-remove" data-id="${product.id}" style="min-height: 2rem; padding: 0 .5rem; margin-left: 1rem; color: var(--danger); border-color: var(--danger);">Удалить</button>
          </div>
        </div>
        <div style="font-weight: 800; font-size: 1.2rem;">${formatPrice(sum)}</div>
      </div>
    `;
  });

  html += `
    <div style="margin-top: 1.5rem;">
      <div style="display: flex; gap: 0.5rem;">
        <input type="text" id="promoInput" value="${appliedPromo}" placeholder="Промокод (например, SHOP10)" style="flex: 1; padding: 0.75rem 1rem; border: 1px solid var(--control-border); border-radius: 8px; text-transform: uppercase;">
        <button class="button button--secondary" id="applyPromoBtn" style="min-height: 3rem;">Применить</button>
      </div>
      <p id="promoMessage" style="font-size: 0.9rem; margin-top: 0.5rem; display: ${appliedPromo ? 'block' : 'none'}; color: ${appliedPromo === 'SHOP10' ? 'var(--green)' : 'var(--danger)'};">
        ${appliedPromo === 'SHOP10' ? 'Промокод применен: скидка 10%' : (appliedPromo ? 'Неверный промокод' : '')}
      </p>
    </div>
  `;

  const discountAmount = subtotal * (discountPercent / 100);
  const finalTotal = subtotal - discountAmount;

  html += `
      <div style="display: flex; flex-direction: column; gap: 0.5rem; padding-top: 1.5rem;">
        <div style="display: flex; justify-content: space-between; color: var(--muted);">
          <span>Сумма без скидки:</span>
          <span>${formatPrice(subtotal)}</span>
        </div>
        ${discountAmount > 0 ? `
        <div style="display: flex; justify-content: space-between; color: var(--green); font-weight: 600;">
          <span>Скидка (10%):</span>
          <span>-${formatPrice(discountAmount)}</span>
        </div>
        ` : ''}
        <div style="display: flex; justify-content: space-between; align-items: baseline; margin-top: 0.5rem; font-size: 1.3rem; font-weight: 800;">
          <span>Итого:</span>
          <span>${formatPrice(finalTotal)}</span>
        </div>
      </div>
    </div>
  `;

  container.innerHTML = html;

  const applyBtn = document.getElementById("applyPromoBtn");
  if (applyBtn) {
    applyBtn.addEventListener("click", () => {
      const inputVal = document.getElementById("promoInput").value.trim().toUpperCase();
      if (inputVal === "SHOP10") {
        localStorage.setItem("techshop-promo", "SHOP10");
      } else {
        localStorage.removeItem("techshop-promo");
      }
      renderCartPage();
    });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  // --- Проверки для ПЗ №16 (Смотрите вывод в консоли F12) ---
  console.log("=== ТЕСТЫ ДЛЯ ПРАКТИЧЕСКОГО ЗАНЯТИЯ №16 ===");
  console.log("Всего товаров:", countProducts(products));
  console.log("В наличии:", countAvailableProducts(products));
  console.log("Средняя цена:", calculateAveragePrice(products).toFixed(2), "₽");
  console.log("Общая стоимость всех товаров:", calculateTotalPrice(products), "₽");
  
  console.log("Поиск по слову 'ноутбук':", searchProducts(products, "ноутбук").map(p => p.title));
  console.log("Только аксессуары:", filterProductsByCategory(products, "accessories").map(p => p.title));
  console.log("Сортировка по возрастанию (первые 3):", sortProductsByPrice(products, "asc").slice(0, 3).map(p => `${p.title} - ${p.price}₽`));
  console.log("Сортировка по убыванию (первые 3):", sortProductsByPrice(products, "desc").slice(0, 3).map(p => `${p.title} - ${p.price}₽`));
  console.log("===========================================");

  updateCartCount();
  
  let currentCategory = "all";
  let currentSort = "default";
  let currentSearch = "";

  function updateCatalog() {
    let filtered = [...products];

    if (currentCategory !== "all") {
      filtered = filtered.filter(p => p.category === currentCategory);
    }

    if (currentSearch) {
      filtered = filtered.filter(p => p.title.toLowerCase().includes(currentSearch.toLowerCase()));
    }

    if (currentSort === "price-asc") {
      filtered.sort((a, b) => a.price - b.price);
    } else if (currentSort === "price-desc") {
      filtered.sort((a, b) => b.price - a.price);
    }

    renderCards(filtered, grid);
  }

  const grid = document.getElementById("productsGrid");
  if (grid) {
    const isHomePage = window.location.pathname.endsWith("index.html") || window.location.pathname === "/" || window.location.pathname === "";
    
    if (isHomePage) {
      renderCards(products.slice(0, 6), grid);
    } else {
      updateCatalog();
      
      const statsContainer = document.getElementById("catalogStats");
      if (statsContainer) {
        statsContainer.textContent = `Всего моделей: ${countProducts(products)}. В наличии: ${countAvailableProducts(products)}. Средняя цена: ${calculateAveragePrice(products).toFixed(2)} ₽.`;
      }

      const searchInput = document.getElementById("searchInput");
      if (searchInput) {
        searchInput.addEventListener("input", (e) => {
          currentSearch = e.target.value;
          updateCatalog();
        });
      }

      document.querySelectorAll(".filter-btn").forEach(btn => {
        btn.addEventListener("click", (e) => {
          document.querySelectorAll(".filter-btn").forEach(b => {
            b.style.borderColor = "var(--control-border)";
            b.style.color = "var(--ink)";
          });
          e.target.style.borderColor = "var(--accent)";
          e.target.style.color = "var(--accent)";
          
          currentCategory = e.target.getAttribute("data-category");
          updateCatalog();
        });
      });

      const sortSelect = document.getElementById("sortSelect");
      if (sortSelect) {
        sortSelect.addEventListener("change", (e) => {
          currentSort = e.target.value;
          updateCatalog();
        });
      }
    }
  }

  renderProductPage();
  renderComparisonTable();
  renderCartPage();

  document.body.addEventListener("click", (e) => {
    if (e.target.classList.contains("btn-add")) {
      addToCart(e.target.getAttribute("data-id"));
    }
    if (e.target.classList.contains("qty-btn")) {
      changeQuantity(e.target.getAttribute("data-id"), parseInt(e.target.getAttribute("data-delta")));
    }
    if (e.target.classList.contains("btn-remove")) {
      removeFromCart(e.target.getAttribute("data-id"));
    }
  });

  // --- ВАЛИДАЦИЯ ФОРМЫ КОНТАКТОВ (ПЗ №17) ---
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      
      const oldErrors = contactForm.querySelectorAll(".field-error");
      oldErrors.forEach(el => el.remove());
      contactForm.querySelectorAll("[aria-invalid='true']").forEach(el => el.removeAttribute("aria-invalid"));

      const nameInput = document.getElementById("cName");
      const emailInput = document.getElementById("cEmail");
      const phoneInput = document.getElementById("cPhone");
      const agreeInput = document.getElementById("cAgree");
      
      let isValid = true;

      function showError(input, message) {
        isValid = false;
        input.setAttribute("aria-invalid", "true");
        const error = document.createElement("span");
        error.className = "field-error";
        error.style.color = "var(--danger)";
        error.style.fontSize = "0.85rem";
        error.style.marginTop = "4px";
        error.style.display = "block";
        error.textContent = message;
        input.parentNode.appendChild(error);
      }

      if (!nameInput.value.trim()) {
        showError(nameInput, "Пожалуйста, введите имя.");
      }

      const emailValue = emailInput.value.trim();
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailValue) {
        showError(emailInput, "Пожалуйста, введите email.");
      } else if (!emailRegex.test(emailValue)) {
        showError(emailInput, "Введите корректный email (например, name@mail.ru).");
      }

      const phoneValue = phoneInput.value.trim();
      const cleanPhone = phoneValue.replace(/\D/g, "");
      if (!phoneValue) {
        showError(phoneInput, "Пожалуйста, введите телефон.");
      } else if (cleanPhone.length < 10) {
        showError(phoneInput, "Введите корректный номер (минимум 10 цифр).");
      }

      if (!agreeInput.checked) {
        isValid = false;
        const error = document.createElement("span");
        error.className = "field-error";
        error.style.color = "var(--danger)";
        error.textContent = "Необходимо согласие на обработку данных.";
        agreeInput.parentNode.appendChild(error);
      }

      if (isValid) {
        const statusMsg = document.getElementById("contactStatus");
        if (statusMsg) {
          statusMsg.style.display = "block";
          setTimeout(() => { statusMsg.style.display = "none"; }, 5000);
        }
        contactForm.reset();
      }
    });
  }

  // --- ВАЛИДАЦИЯ ФОРМЫ ЗАКАЗА (order.html) ---
  const orderForm = document.getElementById("orderForm");
  if (orderForm) {
    orderForm.addEventListener("submit", (e) => {
      e.preventDefault();
      
      const oldErrors = orderForm.querySelectorAll(".field-error");
      oldErrors.forEach(el => el.remove());
      orderForm.querySelectorAll("[aria-invalid='true']").forEach(el => el.removeAttribute("aria-invalid"));

      const nameInput = document.getElementById("orderName");
      const emailInput = document.getElementById("orderEmail");
      const phoneInput = document.getElementById("orderPhone");
      
      let isValid = true;

      function showError(input, message) {
        isValid = false;
        input.setAttribute("aria-invalid", "true");
        const error = document.createElement("span");
        error.className = "field-error";
        error.style.color = "var(--danger)";
        error.style.fontSize = "0.85rem";
        error.style.marginTop = "4px";
        error.style.display = "block";
        error.textContent = message;
        input.parentNode.appendChild(error);
      }

      if (!nameInput.value.trim() || nameInput.value.trim().length < 2) {
        showError(nameInput, "Введите имя (минимум 2 символа).");
      }

      const emailValue = emailInput.value.trim();
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(emailValue)) {
        showError(emailInput, "Введите корректный email.");
      }

      const phoneValue = phoneInput.value.trim();
      const cleanPhone = phoneValue.replace(/\D/g, "");
      if (cleanPhone.length < 10) {
        showError(phoneInput, "Введите корректный номер телефона.");
      }

      if (isValid) {
        document.getElementById("orderStatus").style.display = "block";
        orderForm.reset();
        localStorage.removeItem("techshop-cart");
        localStorage.removeItem("techshop-promo");
        updateCartCount();
        document.getElementById("cartContainer").innerHTML = `<h2 style="color: var(--green); text-align: center; padding: 3rem 0;">Заказ оформлен!</h2>`;
        document.getElementById("checkoutFormContainer").style.display = "none";
      }
    });
  }

  const backToTopHTML = `
    <button id="backToTopBtn" aria-label="Наверх">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
        <path d="M12 19V5M5 12l7-7 7 7"/>
      </svg>
    </button>
  `;
  document.body.insertAdjacentHTML("beforeend", backToTopHTML);

  const backToTopBtn = document.getElementById("backToTopBtn");
  
  window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
      backToTopBtn.classList.add("show");
    } else {
      backToTopBtn.classList.remove("show");
    }
  });

  backToTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});