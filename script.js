// Product Data
const products = [
    {
        id: 1,
        name: "Classic Navy Suit",
        category: "suit",
        price: 599.99,
        originalPrice: 799.99,
        images: ["https://via.placeholder.com/600/667eea/ffffff?text=Classic+Navy+Suit"],
        description: "A timeless navy suit crafted from premium wool blend. Perfect for business meetings and formal occasions. Features a modern slim fit with notch lapels.",
        details: "This classic navy suit is made from high-quality wool blend fabric that offers comfort and durability. The jacket features a single-breasted design with notch lapels, while the trousers have a modern slim fit. Perfect for the modern gentleman who values both style and sophistication.",
        material: "Premium Wool Blend",
        care: "Dry Clean Only",
        origin: "Imported",
        color: "Navy Blue",
        sizes: ["S", "M", "L", "XL", "XXL"],
        featured: true
    },
    {
        id: 2,
        name: "Elegant Black Tuxedo",
        category: "tuxedo",
        price: 899.99,
        originalPrice: 1199.99,
        images: ["https://via.placeholder.com/600/764ba2/ffffff?text=Elegant+Black+Tuxedo"],
        description: "Premium black tuxedo for the most elegant occasions. Features satin lapels and classic black tie styling.",
        details: "This elegant black tuxedo is designed for special occasions and black-tie events. Made from luxurious satin-trimmed fabric, it features peak lapels and a matching pair of trousers with satin side stripes.",
        material: "Premium Satin Blend",
        care: "Dry Clean Only",
        origin: "Imported",
        color: "Black",
        sizes: ["S", "M", "L", "XL"],
        featured: true
    },
    {
        id: 3,
        name: "White Dress Shirt",
        category: "shirt",
        price: 89.99,
        originalPrice: 129.99,
        images: ["https://via.placeholder.com/600/f5576c/ffffff?text=White+Dress+Shirt"],
        description: "Classic white dress shirt in premium cotton. Perfect for business and formal wear.",
        details: "A timeless white dress shirt made from premium cotton fabric. Features a classic collar, button-down design, and French cuffs. Versatile enough for business meetings or formal events.",
        material: "Premium Cotton",
        care: "Machine Washable",
        origin: "Imported",
        color: "White",
        sizes: ["S", "M", "L", "XL", "XXL"],
        featured: true
    },
    {
        id: 4,
        name: "Charcoal Gray Suit",
        category: "suit",
        price: 649.99,
        originalPrice: 849.99,
        images: ["https://via.placeholder.com/600/4facfe/ffffff?text=Charcoal+Gray+Suit"],
        description: "Sophisticated charcoal gray suit with a modern slim fit. Ideal for professional settings.",
        details: "This charcoal gray suit offers a perfect balance between classic elegance and modern style. The slim-fit design flatters the silhouette while maintaining professional sophistication.",
        material: "Premium Wool Blend",
        care: "Dry Clean Only",
        origin: "Imported",
        color: "Charcoal Gray",
        sizes: ["M", "L", "XL", "XXL"],
        featured: false
    },
    {
        id: 5,
        name: "Navy Blazer",
        category: "blazer",
        price: 349.99,
        originalPrice: 449.99,
        images: ["https://via.placeholder.com/600/43e97b/ffffff?text=Navy+Blazer"],
        description: "Versatile navy blazer that pairs perfectly with dress pants or chinos. A wardrobe essential.",
        details: "This classic navy blazer is a versatile piece that can be dressed up or down. Made from premium fabric with brass buttons, it's perfect for both business casual and semi-formal occasions.",
        material: "Premium Wool Blend",
        care: "Dry Clean Only",
        origin: "Imported",
        color: "Navy Blue",
        sizes: ["S", "M", "L", "XL"],
        featured: true
    },
    {
        id: 6,
        name: "Midnight Blue Tuxedo",
        category: "tuxedo",
        price: 949.99,
        originalPrice: 1299.99,
        images: ["https://via.placeholder.com/600/00f2fe/ffffff?text=Midnight+Blue+Tuxedo"],
        description: "Stunning midnight blue tuxedo with peak lapels. A modern twist on classic formal wear.",
        details: "This midnight blue tuxedo offers a contemporary alternative to traditional black. Features satin peak lapels and matching trousers for a sophisticated look.",
        material: "Premium Satin Blend",
        care: "Dry Clean Only",
        origin: "Imported",
        color: "Midnight Blue",
        sizes: ["S", "M", "L", "XL", "XXL"],
        featured: false
    },
    {
        id: 7,
        name: "Blue Dress Shirt",
        category: "shirt",
        price: 79.99,
        originalPrice: 109.99,
        images: ["https://via.placeholder.com/600/38f9d7/ffffff?text=Blue+Dress+Shirt"],
        description: "Professional blue dress shirt in a modern fit. Great for everyday business wear.",
        details: "A versatile blue dress shirt that works well for both business and casual occasions. Made from comfortable cotton blend fabric.",
        material: "Cotton Blend",
        care: "Machine Washable",
        origin: "Imported",
        color: "Light Blue",
        sizes: ["S", "M", "L", "XL"],
        featured: false
    },
    {
        id: 8,
        name: "Black Blazer",
        category: "blazer",
        price: 379.99,
        originalPrice: 499.99,
        images: ["https://via.placeholder.com/600/f093fb/ffffff?text=Black+Blazer"],
        description: "Sleek black blazer for a polished, professional look. Perfect for business meetings.",
        details: "This black blazer is a wardrobe staple that offers versatility and sophistication. Made from premium fabric with a modern fit.",
        material: "Premium Wool Blend",
        care: "Dry Clean Only",
        origin: "Imported",
        color: "Black",
        sizes: ["M", "L", "XL", "XXL"],
        featured: false
    }
];

// Cart Management
class CartManager {
    constructor() {
        this.cart = this.loadCart();
        this.updateCartCount();
    }

    loadCart() {
        const savedCart = localStorage.getItem('cart');
        return savedCart ? JSON.parse(savedCart) : [];
    }

    saveCart() {
        localStorage.setItem('cart', JSON.stringify(this.cart));
        this.updateCartCount();
    }

    addToCart(productId, size, quantity = 1) {
        const product = products.find(p => p.id === productId);
        if (!product) return;

        const existingItem = this.cart.find(item => 
            item.id === productId && item.size === size
        );

        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            this.cart.push({
                id: productId,
                name: product.name,
                price: product.price,
                image: product.images[0],
                size: size,
                quantity: quantity
            });
        }

        this.saveCart();
        this.showNotification('Product added to cart!');
    }

    removeFromCart(productId, size) {
        this.cart = this.cart.filter(item => 
            !(item.id === productId && item.size === size)
        );
        this.saveCart();
        this.renderCart();
    }

    updateQuantity(productId, size, quantity) {
        const item = this.cart.find(item => 
            item.id === productId && item.size === size
        );
        if (item) {
            item.quantity = Math.max(1, quantity);
            this.saveCart();
            this.renderCart();
        }
    }

    getTotal() {
        return this.cart.reduce((total, item) => 
            total + (item.price * item.quantity), 0
        );
    }

    getCartCount() {
        return this.cart.reduce((count, item) => count + item.quantity, 0);
    }

    updateCartCount() {
        const cartCountEl = document.getElementById('cartCount');
        if (cartCountEl) {
            const count = this.getCartCount();
            cartCountEl.textContent = count;
            cartCountEl.style.display = count > 0 ? 'flex' : 'none';
        }
    }

    showNotification(message) {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background-color: #28a745;
            color: white;
            padding: 1rem 2rem;
            border-radius: 4px;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
            z-index: 3000;
            animation: slideIn 0.3s ease;
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }, 2000);
    }

    renderCart() {
        const cartItemsEl = document.getElementById('cartItems');
        if (!cartItemsEl) return;

        if (this.cart.length === 0) {
            cartItemsEl.innerHTML = `
                <div class="empty-cart" id="emptyCart">
                    <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <circle cx="9" cy="21" r="1"></circle>
                        <circle cx="20" cy="21" r="1"></circle>
                        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                    </svg>
                    <h2>Your cart is empty</h2>
                    <p>Looks like you haven't added anything to your cart yet.</p>
                    <a href="products.html" class="btn btn-primary">Start Shopping</a>
                </div>
            `;
            this.updateSummary();
            return;
        }

        cartItemsEl.innerHTML = this.cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-image">
                    <img src="${item.image}" alt="${item.name}">
                </div>
                <div class="cart-item-info">
                    <h3>${item.name}</h3>
                    <p>Size: ${item.size}</p>
                    <div class="cart-item-details">
                        <div class="quantity-controls">
                            <button class="quantity-btn" onclick="cartManager.updateQuantity(${item.id}, '${item.size}', ${item.quantity - 1})">-</button>
                            <input type="number" value="${item.quantity}" min="1" max="10" 
                                onchange="cartManager.updateQuantity(${item.id}, '${item.size}', parseInt(this.value))">
                            <button class="quantity-btn" onclick="cartManager.updateQuantity(${item.id}, '${item.size}', ${item.quantity + 1})">+</button>
                        </div>
                    </div>
                </div>
                <div class="cart-item-price">
                    <span class="price">$${(item.price * item.quantity).toFixed(2)}</span>
                    <button class="remove-btn" onclick="cartManager.removeFromCart(${item.id}, '${item.size}')">Remove</button>
                </div>
            </div>
        `).join('');

        this.updateSummary();
    }

    updateSummary() {
        const subtotal = this.getTotal();
        const shipping = subtotal >= 200 ? 0 : 15;
        const tax = subtotal * 0.08; // 8% tax
        const total = subtotal + shipping + tax;

        const subtotalEl = document.getElementById('subtotal');
        const shippingEl = document.getElementById('shipping');
        const taxEl = document.getElementById('tax');
        const totalEl = document.getElementById('total');

        if (subtotalEl) subtotalEl.textContent = `$${subtotal.toFixed(2)}`;
        if (shippingEl) shippingEl.textContent = shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`;
        if (taxEl) taxEl.textContent = `$${tax.toFixed(2)}`;
        if (totalEl) totalEl.textContent = `$${total.toFixed(2)}`;

        // Update checkout page summary
        const orderSubtotalEl = document.getElementById('orderSubtotal');
        const orderShippingEl = document.getElementById('orderShipping');
        const orderTaxEl = document.getElementById('orderTax');
        const orderTotalEl = document.getElementById('orderTotal');

        if (orderSubtotalEl) orderSubtotalEl.textContent = `$${subtotal.toFixed(2)}`;
        if (orderShippingEl) orderShippingEl.textContent = shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`;
        if (orderTaxEl) orderTaxEl.textContent = `$${tax.toFixed(2)}`;
        if (orderTotalEl) orderTotalEl.textContent = `$${total.toFixed(2)}`;

        this.renderOrderItems();
    }

    renderOrderItems() {
        const orderItemsEl = document.getElementById('orderItems');
        if (!orderItemsEl) return;

        orderItemsEl.innerHTML = this.cart.map(item => `
            <div class="order-item">
                <div class="order-item-info">
                    <h4>${item.name}</h4>
                    <p>Size: ${item.size} × ${item.quantity}</p>
                </div>
                <div class="order-item-price">$${(item.price * item.quantity).toFixed(2)}</div>
            </div>
        `).join('');
    }
}

// Initialize cart manager
const cartManager = new CartManager();

// Product Rendering
function renderProducts(productList, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = productList.map(product => `
        <div class="product-card" onclick="window.location.href='product-detail.html?id=${product.id}'">
            <div class="product-image">
                <img src="${product.images[0]}" alt="${product.name}" onerror="this.parentElement.innerHTML='<div class=\\'product-image-placeholder\\'>Product Image</div>'">
            </div>
            <div class="product-info">
                <h3>${product.name}</h3>
                <p>${product.description.substring(0, 100)}...</p>
                <div class="product-price">
                    <span class="price">$${product.price.toFixed(2)}</span>
                    ${product.originalPrice ? `<span class="original-price">$${product.originalPrice.toFixed(2)}</span>` : ''}
                </div>
            </div>
        </div>
    `).join('');
}

// Load featured products on home page
function loadFeaturedProducts() {
    const featured = products.filter(p => p.featured);
    renderProducts(featured, 'featuredProducts');
}

// Load all products on products page
function loadAllProducts() {
    renderProducts(products, 'productsGrid');
    updateProductsCount(products.length);
}

// Filter and sort products
function filterProducts() {
    const categoryFilters = Array.from(document.querySelectorAll('input[data-filter="category"]:checked'))
        .map(cb => cb.value);
    const priceFilters = Array.from(document.querySelectorAll('input[data-filter="price"]:checked'))
        .map(cb => cb.value);
    const selectedSize = document.querySelector('.size-btn.active')?.dataset.size;

    let filtered = products.filter(product => {
        // Category filter
        if (!categoryFilters.includes(product.category)) return false;

        // Price filter
        const price = product.price;
        const priceMatch = priceFilters.some(range => {
            if (range === '0-200') return price >= 0 && price < 200;
            if (range === '200-400') return price >= 200 && price < 400;
            if (range === '400-600') return price >= 400 && price < 600;
            if (range === '600+') return price >= 600;
            return true;
        });
        if (!priceMatch) return false;

        // Size filter
        if (selectedSize && !product.sizes.includes(selectedSize)) return false;

        return true;
    });

    // Sort products
    const sortSelect = document.getElementById('sortSelect');
    if (sortSelect) {
        const sortValue = sortSelect.value;
        if (sortValue === 'price-low') {
            filtered.sort((a, b) => a.price - b.price);
        } else if (sortValue === 'price-high') {
            filtered.sort((a, b) => b.price - a.price);
        } else if (sortValue === 'name') {
            filtered.sort((a, b) => a.name.localeCompare(b.name));
        }
    }

    renderProducts(filtered, 'productsGrid');
    updateProductsCount(filtered.length);
}

function updateProductsCount(count) {
    const countEl = document.getElementById('productsCount');
    if (countEl) {
        countEl.textContent = `Showing ${count} product${count !== 1 ? 's' : ''}`;
    }
}

// Product Detail Page
function loadProductDetail() {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = parseInt(urlParams.get('id'));
    const product = products.find(p => p.id === productId);

    if (!product) {
        window.location.href = 'products.html';
        return;
    }

    // Update page title
    document.title = `${product.name} - Style Stock`;

    // Update product info
    document.getElementById('productName').textContent = product.name;
    document.getElementById('productPrice').textContent = `$${product.price.toFixed(2)}`;
    const originalPriceEl = document.getElementById('originalPrice');
    if (product.originalPrice) {
        originalPriceEl.textContent = `$${product.originalPrice.toFixed(2)}`;
    } else {
        originalPriceEl.style.display = 'none';
    }
    document.getElementById('productDescription').textContent = product.description;
    document.getElementById('productDetailsText').textContent = product.details;
    
    // Update specifications
    document.getElementById('specMaterial').textContent = product.material;
    document.getElementById('specCare').textContent = product.care;
    document.getElementById('specOrigin').textContent = product.origin;
    document.getElementById('specColor').textContent = product.color;

    // Update images
    const mainImageEl = document.getElementById('mainProductImage');
    mainImageEl.src = product.images[0];
    mainImageEl.alt = product.name;

    const thumbnailsEl = document.getElementById('thumbnailImages');
    thumbnailsEl.innerHTML = product.images.map((img, index) => `
        <div class="thumbnail ${index === 0 ? 'active' : ''}" onclick="changeMainImage('${img}')">
            <img src="${img}" alt="${product.name}">
        </div>
    `).join('');

    // Update sizes
    const sizeButtonsEl = document.getElementById('sizeButtons');
    sizeButtonsEl.innerHTML = product.sizes.map(size => `
        <button class="size-btn-detail" onclick="selectSize('${size}')">${size}</button>
    `).join('');

    // Store product for add to cart
    window.currentProduct = product;

    // Add to cart button
    document.getElementById('addToCartBtn').onclick = () => {
        const selectedSize = document.querySelector('.size-btn-detail.selected')?.textContent;
        if (!selectedSize) {
            alert('Please select a size');
            return;
        }
        const quantity = parseInt(document.getElementById('quantity').value);
        cartManager.addToCart(product.id, selectedSize, quantity);
    };
}

function changeMainImage(imgSrc) {
    document.getElementById('mainProductImage').src = imgSrc;
    document.querySelectorAll('.thumbnail').forEach(thumb => {
        thumb.classList.remove('active');
        if (thumb.querySelector('img').src === imgSrc) {
            thumb.classList.add('active');
        }
    });
}

function selectSize(size) {
    document.querySelectorAll('.size-btn-detail').forEach(btn => {
        btn.classList.remove('selected');
        if (btn.textContent === size) {
            btn.classList.add('selected');
        }
    });
}

// Quantity controls
function setupQuantityControls() {
    const decreaseBtn = document.getElementById('decreaseQty');
    const increaseBtn = document.getElementById('increaseQty');
    const quantityInput = document.getElementById('quantity');

    if (decreaseBtn) {
        decreaseBtn.onclick = () => {
            const current = parseInt(quantityInput.value);
            if (current > 1) {
                quantityInput.value = current - 1;
            }
        };
    }

    if (increaseBtn) {
        increaseBtn.onclick = () => {
            const current = parseInt(quantityInput.value);
            if (current < 10) {
                quantityInput.value = current + 1;
            }
        };
    }
}

// Tab functionality
function setupTabs() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    tabButtons.forEach(btn => {
        btn.onclick = () => {
            const tabName = btn.dataset.tab;
            
            // Remove active from all
            tabButtons.forEach(b => b.classList.remove('active'));
            document.querySelectorAll('.tab-content').forEach(content => {
                content.classList.remove('active');
            });

            // Add active to selected
            btn.classList.add('active');
            document.getElementById(`${tabName}Tab`).classList.add('active');
        };
    });
}

// Size filter buttons
function setupSizeFilters() {
    const sizeButtons = document.querySelectorAll('.size-btn');
    sizeButtons.forEach(btn => {
        btn.onclick = () => {
            sizeButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            filterProducts();
        };
    });
}

// Clear filters
function setupClearFilters() {
    const clearBtn = document.querySelector('.clear-filters');
    if (clearBtn) {
        clearBtn.onclick = () => {
            document.querySelectorAll('input[type="checkbox"]').forEach(cb => {
                cb.checked = true;
            });
            document.querySelectorAll('.size-btn').forEach(btn => {
                btn.classList.remove('active');
            });
            filterProducts();
        };
    }
}

// Checkout form
function setupCheckout() {
    const placeOrderBtn = document.getElementById('placeOrderBtn');
    if (placeOrderBtn) {
        placeOrderBtn.onclick = (e) => {
            e.preventDefault();
            
            // Validate form
            const requiredFields = ['firstName', 'lastName', 'email', 'phone', 'address', 'city', 'state', 'zipCode', 'country', 'cardName', 'cardNumber', 'expiryDate', 'cvv'];
            let isValid = true;

            requiredFields.forEach(fieldId => {
                const field = document.getElementById(fieldId);
                if (!field || !field.value.trim()) {
                    isValid = false;
                    field.style.borderColor = '#dc3545';
                } else {
                    field.style.borderColor = '#e0e0e0';
                }
            });

            // Validate email
            const email = document.getElementById('email');
            if (email && !email.value.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
                isValid = false;
                email.style.borderColor = '#dc3545';
            }

            // Validate card number
            const cardNumber = document.getElementById('cardNumber');
            if (cardNumber && cardNumber.value.replace(/\s/g, '').length < 13) {
                isValid = false;
                cardNumber.style.borderColor = '#dc3545';
            }

            if (!isValid) {
                alert('Please fill in all required fields correctly.');
                return;
            }

            if (cartManager.cart.length === 0) {
                alert('Your cart is empty.');
                return;
            }

            // Show success modal
            const modal = document.getElementById('successModal');
            if (modal) {
                modal.classList.add('active');
                cartManager.cart = [];
                cartManager.saveCart();
                cartManager.renderCart();
            }
        };
    }

    // Format card number
    const cardNumberInput = document.getElementById('cardNumber');
    if (cardNumberInput) {
        cardNumberInput.oninput = (e) => {
            let value = e.target.value.replace(/\s/g, '');
            let formatted = value.match(/.{1,4}/g)?.join(' ') || value;
            e.target.value = formatted;
        };
    }

    // Format expiry date
    const expiryInput = document.getElementById('expiryDate');
    if (expiryInput) {
        expiryInput.oninput = (e) => {
            let value = e.target.value.replace(/\D/g, '');
            if (value.length >= 2) {
                value = value.substring(0, 2) + '/' + value.substring(2, 4);
            }
            e.target.value = value;
        };
    }
}

// Initialize page-specific functionality
document.addEventListener('DOMContentLoaded', () => {
    cartManager.updateCartCount();

    // Home page
    if (document.getElementById('featuredProducts')) {
        loadFeaturedProducts();
    }

    // Products page
    if (document.getElementById('productsGrid')) {
        loadAllProducts();
        
        // Setup filters
        document.querySelectorAll('input[data-filter]').forEach(input => {
            input.onchange = filterProducts;
        });
        
        document.getElementById('sortSelect').onchange = filterProducts;
        setupSizeFilters();
        setupClearFilters();
    }

    // Product detail page
    if (document.getElementById('productDetail')) {
        loadProductDetail();
        setupQuantityControls();
        setupTabs();
    }

    // Cart page
    if (document.getElementById('cartItems')) {
        cartManager.renderCart();
    }

    // Checkout page
    if (document.getElementById('checkoutSection') || document.querySelector('.checkout-section')) {
        cartManager.updateSummary();
        setupCheckout();
        
        const checkoutBtn = document.getElementById('checkoutBtn');
        if (checkoutBtn && cartManager.cart.length === 0) {
            checkoutBtn.style.display = 'none';
        }
    }
});

// Add notification styles
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

