// Global variables filter aur search ke liye
let currentCategory = 'all';
let searchQuery = '';

// 🛒 CART CONTAINER LIST
let cart = [];

// Page load hote hi products dikhane ke liye
document.addEventListener('DOMContentLoaded', () => {
    displayProducts();
    setupSearch();
});

// FUNCTION: Products ko screen par render karna aur buttons lagana
function displayProducts() {
    const grid = document.getElementById('productsGrid');
    if (!grid) return;

    grid.innerHTML = ''; // Clear content

    const filteredProducts = products.filter(product => {
        const matchesCategory = currentCategory === 'all' || product.category === currentCategory;
        const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    if (filteredProducts.length === 0) {
        grid.innerHTML = `<p class="no-products" style="grid-column: 1/-1; text-align: center; font-size: 1.2rem; color: #666; margin-top: 2rem;">No items found.</p>`;
        return;
    }

    filteredProducts.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';

        // Yahan Instant Download ke upar "Add to Bag" button lagaya hai
        card.innerHTML = `
            <div class="image-container">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
            </div>
            <div class="product-info">
                <h3>${product.name}</h3>
                <p class="product-category">${product.category.toUpperCase()} WALLPAPER</p>
                <div class="price-row">
                    <span class="price">₹${product.price}</span>
                </div>
                
                <button class="add-to-bag-btn" onclick="addToCart(${product.id})">
                    🛍️ Add to Bag
                </button>

                <a href="${product.image}" download="${product.name}.jpeg" class="download-btn" style="text-decoration: none; display: inline-block;">
                    📥 Instant Download
                </a>
            </div>
        `;

        grid.appendChild(card);
    });
}

// ==========================================
// 🛒 CART SIDEBAR LOGIC (OPEN / CLOSE / ADD)
// ==========================================

// Cart Sidebar kholne aur band karne ke liye
function toggleCart() {
    const sidebar = document.getElementById('cartSidebar');
    const overlay = document.getElementById('cartOverlay');
    if (sidebar && overlay) {
        sidebar.classList.toggle('open');
        overlay.classList.toggle('open');
    }
}

// Cart mein item jodne ke liye
function addToCart(productId) {
    // Check karo agar wallpaper pehle se cart mein hai
    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        alert("This wallpaper is already in your bag! ✨");
        return;
    }

    // Database se product dhoondho aur cart mein dalo
    const productToAdd = products.find(p => p.id === productId);
    if (productToAdd) {
        cart.push(productToAdd);
        updateCartUI();
        
        // Cart ko automatic open karo jab koi product add kare
        toggleCart();
    }
}

// Cart se item hatane ke liye
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartUI();
}

// Cart ke andar ke items aur total counter ko screen par update karna
function updateCartUI() {
    const cartCountElement = document.getElementById('cartCount');
    const cartItemsContainer = document.getElementById('cartItemsContainer');
    const cartTotalElement = document.getElementById('cartTotal');

    // 1. Counter update karo Navbar ka
    if (cartCountElement) cartCountElement.innerText = cart.length;

    // 2. Items list ko render karo
    if (cartItemsContainer) {
        cartItemsContainer.innerHTML = '';
        
        if (cart.length === 0) {
            cartItemsContainer.innerHTML = `<p style="text-align:center; color:#999; margin-top:2rem;">Your bag is empty 🌸</p>`;
        } else {
            cart.forEach(item => {
                const itemRow = document.createElement('div');
                itemRow.className = 'cart-item';
                itemRow.innerHTML = `
                    <img src="${item.image}" class="cart-item-img">
                    <div class="cart-item-info">
                        <h4>${item.name}</h4>
                        <div class="cart-item-price">₹${item.price}</div>
                    </div>
                    <button class="remove-item-btn" onclick="removeFromCart(${item.id})">
                        <i class="fas fa-trash-alt"></i>
                    </button>
                `;
                cartItemsContainer.appendChild(itemRow);
            });
        }
    }

    // 3. Total Amount calculate karo
    const total = cart.reduce((sum, item) => sum + item.price, 0);
    if (cartTotalElement) cartTotalElement.innerText = `₹${total}`;
}

// Search handling
function setupSearch() {
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            searchQuery = e.target.value;
            displayProducts();
        });
    }
}

// Filter handling
function filterCategory(category, buttonElement) {
    currentCategory = category;
    const buttons = document.querySelectorAll('.filter-btn');
    buttons.forEach(btn => btn.classList.remove('active'));
    if (buttonElement) buttonElement.classList.add('active');
    displayProducts();
}

// Scope window global banana HTML ke liye
window.filterCategory = filterCategory;
window.toggleCart = toggleCart;
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
// ==========================================
// 🔒 CHECKOUT SYSTEM ACTIONS
// ==========================================

// Checkout modal ko kholna (Purane alert ki jagah chalega)
function openCheckout() {
    if (cart.length === 0) {
        alert("Your bag is empty! Add some wallpapers first 🌸");
        return;
    }
    
    // Cart sidebar ko band karo aur checkout popup kholo
    toggleCart(); 
    
    document.getElementById('checkoutModal').classList.add('open');
    document.getElementById('modalOverlay').classList.add('open');
    document.getElementById('modalStep1').style.display = 'block';
    document.getElementById('modalStep2').style.display = 'none';
}

// Modal band karne ke liye
function closeCheckoutModal() {
    document.getElementById('checkoutModal').classList.remove('open');
    document.getElementById('modalOverlay').classList.remove('open');
}

// Payment process simululate karna aur downloads dikhana
function processCheckout(event) {
    event.preventDefault(); // Form reload hone se rokne ke liye
    
    const email = document.getElementById('checkoutEmail').value;
    if(!email) return;

    // Step 1 chhupao aur Step 2 (Success) dikhao
    document.getElementById('modalStep1').style.display = 'none';
    document.getElementById('modalStep2').style.display = 'block';

    // Downloads list generate karna
    const listContainer = document.getElementById('checkoutDownloadsList');
    listContainer.innerHTML = '';

    cart.forEach(item => {
        const row = document.createElement('div');
        row.className = 'checkout-download-item';
        row.innerHTML = `
            <span>🌸 ${item.name}</span>
            <a href="${item.image}" download="${item.name}.jpeg" class="modal-download-link">
                📥 Download
            </a>
        `;
        listContainer.appendChild(row);
    });

    // Checkout hone ke baad cart ko khali kar do
    cart = [];
    updateCartUI();
}

// Purani HTML button click ko naye function se connect karne ke liye window global banana
window.openCheckout = openCheckout;
window.closeCheckoutModal = closeCheckoutModal;
window.processCheckout = processCheckout;