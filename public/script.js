// Theme Toggle Logic
window.toggleTheme = function() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
};

function updateThemeIcon(theme) {
    const themeBtn = document.getElementById('themeToggle');
    if (themeBtn) {
        themeBtn.innerText = theme === 'light' ? '🌙' : '☀️';
    }
}

// Initial Theme Setup
const savedTheme = localStorage.getItem('theme') || 'dark'; // Dark default
document.documentElement.setAttribute('data-theme', savedTheme);

document.addEventListener('DOMContentLoaded', () => {
    updateThemeIcon(savedTheme);
    
    const productGrid = document.getElementById('product-grid');
    
    // Fetch products
    if (productGrid) {
        fetchProducts();
    }

    async function fetchProducts() {
        try {
            const response = await fetch('http://localhost:3000/api/products');
            const products = await response.json();
            
            productGrid.innerHTML = ''; // clear loading text

            if (products.length === 0) {
                productGrid.innerHTML = '<div class="loading">No products available. Be the first to list!</div>';
                return;
            }

            products.forEach(product => {
                const card = document.createElement('div');
                card.className = 'product-card';
                card.innerHTML = `
                    <div class="card-image-wrapper">
                        <img src="${product.image || 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=500'}" alt="${product.name}" class="card-image">
                        <span class="category-tag">${product.category}</span>
                    </div>
                    <div class="card-content">
                        <h4 class="card-title">${product.name}</h4>
                        <p class="card-desc">${product.description}</p>
                        <div class="card-footer">
                            <div>
                                <div class="price">${product.price}</div>
                                <div class="owner">by ${product.owner}</div>
                            </div>
                            <button class="btn-buy" onclick="addToCart(event, ${product.id}, '${product.name.replace(/'/g, "\\'")}', '${product.price}')">Add to Cart</button>
                        </div>
                    </div>
                `;
                productGrid.appendChild(card);
            });
        } catch (error) {
            console.error('Error fetching products:', error);
            productGrid.innerHTML = '<div class="loading">Failed to load products. Please try again.</div>';
        }
    }
});

let cart = JSON.parse(localStorage.getItem('cart')) || [];

function updateCartBadge() {
    const countEl = document.getElementById('cart-count');
    if (countEl) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        countEl.innerText = totalItems;
    }
}

// Ensure badge is correct on page load
document.addEventListener('DOMContentLoaded', updateCartBadge);

// Expose addToCart to global scope for the onclick handler
window.addToCart = function(event, id, name, priceStr) {
    // Parse numeric price from strings like "₹50/week" -> 50
    const priceNumMatch = priceStr.match(/\d+/);
    const price = priceNumMatch ? parseInt(priceNumMatch[0], 10) : 0;

    const existingItem = cart.find(item => item.id === id);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ id, name, price, originalPriceStr: priceStr, quantity: 1 });
    }
    
    // Save state
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartBadge();
    
    // Button visual feedback
    const btn = event.target;
    const originalText = btn.innerText;
    btn.innerText = 'Added! ✓';
    btn.style.background = 'var(--secondary)';
    
    setTimeout(() => {
        btn.innerText = originalText;
        btn.style.background = ''; // revert
    }, 1000);
};

window.viewCart = function() {
    window.location.href = 'cart.html';
};
