document.addEventListener('DOMContentLoaded', () => {
    updateCartBadge();
    initCatalog();
    initProductPage();
});

function formatPrice(price) {
    return price.toLocaleString('ru-RU') + ' ₽';
}

function updateCartBadge() {
    const badges = document.querySelectorAll('.js-cart-count');
    if (!badges.length) return;
    let cart = [];
    try { cart = JSON.parse(localStorage.getItem('cart')) || []; } catch { cart = []; }
    const total = cart.reduce((sum, item) => sum + item.qty, 0);
    badges.forEach(badge => badge.textContent = total);
}

function addToCart(id) {
    let cart = [];
    try { cart = JSON.parse(localStorage.getItem('cart')) || []; } catch { cart = []; }
    const existing = cart.find(item => item.id === id);
    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({ id, qty: 1 });
    }
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartBadge();
}

function createProductCard(product) {
    const card = document.createElement('article');
    card.className = 'product-card';
    const oldPriceHtml = product.oldPrice ? `<span style="text-decoration: line-through; color: #999; font-size: 0.9rem; margin-left: 8px;">${formatPrice(product.oldPrice)}</span>` : '';
    
    card.innerHTML = `
        <img src="${product.image}" alt="${product.title}" class="product-card__image" loading="lazy">
        <div class="product-card__body">
            <h3 class="product-card__title">${product.title}</h3>
            <p class="product-card__desc">${product.description}</p>
            <p class="product-card__price">${formatPrice(product.price)} ${oldPriceHtml}</p>
            <div style="display: flex; gap: 8px;">
                <a href="product.html?id=${product.id}" class="btn btn-primary" style="flex: 1;">Подробнее</a>
                <button class="btn btn-outline js-add-to-cart" data-id="${product.id}">В корзину</button>
            </div>
        </div>
    `;
    
    card.querySelector('.js-add-to-cart').addEventListener('click', (e) => {
        addToCart(product.id);
        e.target.textContent = 'Добавлено';
        setTimeout(() => { e.target.textContent = 'В корзину'; }, 1200);
    });
    
    return card;
}

function initCatalog() {
    const grid = document.getElementById('productsGrid');
    if (!grid) return;
    products.forEach(product => grid.appendChild(createProductCard(product)));
}

function initProductPage() {
    const container = document.getElementById('productContainer');
    if (!container) return;

    const urlParams = new URLSearchParams(window.location.search);
    const productId = parseInt(urlParams.get('id'), 10);
    const product = products.find(p => p.id === productId) || products[0];

    document.title = `${product.title} — Магазин`;
    
    let specsHtml = '';
    for (const [key, value] of Object.entries(product.specs)) {
        specsHtml += `<tr><th>${key}</th><td>${value}</td></tr>`;
    }

    container.innerHTML = `
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 40px; align-items: start;" class="product-layout">
            <img src="${product.image}" alt="${product.title}" style="width: 100%; border-radius: 12px; box-shadow: 0 4px 12px rgba(0,0,0,0.1);">
            <div>
                <h1 style="font-size: 2rem; margin-bottom: 16px;">${product.title}</h1>
                <p style="font-size: 1.1rem; color: var(--text-muted); margin-bottom: 24px;">${product.description}</p>
                <p style="font-size: 2rem; font-weight: 800; margin-bottom: 24px;">${formatPrice(product.price)}</p>
                <button class="btn btn-primary js-add-to-cart" data-id="${product.id}" style="width: 100%; padding: 16px; font-size: 1.1rem; margin-bottom: 24px;">Добавить в корзину</button>
                <h3 style="margin-bottom: 12px;">Характеристики</h3>
                <table style="width: 100%; border-collapse: collapse;">
                    ${specsHtml}
                </table>
            </div>
        </div>
    `;
    
    container.querySelector('.js-add-to-cart').addEventListener('click', (e) => {
        addToCart(product.id);
        e.target.textContent = 'Добавлено';
        setTimeout(() => { e.target.textContent = 'Добавить в корзину'; }, 1200);
    });
}

function initComparisonTable() {
    const table = document.querySelector('#comparisonTable tbody');
    if (!table) return;
    
    products.forEach(product => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td><strong>${product.title}</strong></td>
            <td>${formatPrice(product.price)}</td>
            <td>${product.specs['Экран'] || '-'}</td>
            <td>${product.specs['ОЗУ'] || '-'}</td>
            <td>${product.specs['Процессор'] || '-'}</td>
        `;
        table.appendChild(tr);
    });
}
document.addEventListener('DOMContentLoaded', initComparisonTable);