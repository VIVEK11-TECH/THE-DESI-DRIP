// Product Data
const products = [
    {
        id: 1,
        name: 'Classic Kurta',
        category: 'kurta',
        price: 45,
        description: 'Traditional embroidered kurta in premium cotton',
        emoji: '👘'
    },
    {
        id: 2,
        name: 'Silk Saree',
        category: 'saree',
        price: 89,
        description: 'Luxurious silk saree with gold borders',
        emoji: '👗'
    },
    {
        id: 3,
        name: 'Royal Sherwani',
        category: 'sherwani',
        price: 129,
        description: 'Elegant sherwani for special occasions',
        emoji: '🎩'
    },
    {
        id: 4,
        name: 'Embroidered Lehenga',
        category: 'lehenga',
        price: 99,
        description: 'Festive lehenga with intricate embroidery',
        emoji: '👯'
    },
    {
        id: 5,
        name: 'Summer Kurta',
        category: 'kurta',
        price: 35,
        description: 'Light and breathable kurta for summer',
        emoji: '👕'
    },
    {
        id: 6,
        name: 'Banarasi Saree',
        category: 'saree',
        price: 149,
        description: 'Traditional Banarasi silk saree',
        emoji: '👗'
    },
    {
        id: 7,
        name: 'Festive Sherwani',
        category: 'sherwani',
        price: 159,
        description: 'Ornate sherwani for weddings and celebrations',
        emoji: '🎩'
    },
    {
        id: 8,
        name: 'Party Lehenga',
        category: 'lehenga',
        price: 119,
        description: 'Modern lehenga with traditional touch',
        emoji: '👯'
    }
];

// Shopping Cart
let cart = [];

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    displayProducts('all');
    setupEventListeners();
    loadCartFromLocalStorage();
    updateCartCount();
});

// Display products based on filter
function displayProducts(filter) {
    const grid = document.getElementById('products-grid');
    grid.innerHTML = '';
    
    const filtered = filter === 'all' ? products : products.filter(p => p.category === filter);
    
    filtered.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <div class="product-image">${product.emoji}</div>
            <div class="product-info">
                <p class="product-category">${product.category}</p>
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <p class="product-price">$${product.price}</p>
                <button class="add-to-cart-btn" onclick="addToCart(${product.id})">Add to Cart</button>
            </div>
        `;
        grid.appendChild(card);
    });
}

// Add to cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }
    
    updateCartCount();
    saveCartToLocalStorage();
    showNotification(`${product.name} added to cart!`);
}

// Update cart count
function updateCartCount() {
    const count = cart.reduce((total, item) => total + item.quantity, 0);
    document.getElementById('cart-count').textContent = count;
}

// Display cart
function displayCart() {
    const cartItems = document.getElementById('cart-items');
    cartItems.innerHTML = '';
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p>Your cart is empty</p>';
        return;
    }
    
    cart.forEach(item => {
        const itemElement = document.createElement('div');
        itemElement.className = 'cart-item';
        itemElement.innerHTML = `
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <p>Quantity: ${item.quantity}</p>
                <p class="cart-item-price">$${item.price}</p>
            </div>
            <button class="remove-btn" onclick="removeFromCart(${item.id})">Remove</button>
        `;
        cartItems.appendChild(itemElement);
    });
    
    updateTotalPrice();
}

// Remove from cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartCount();
    displayCart();
    saveCartToLocalStorage();
}

// Update total price
function updateTotalPrice() {
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    document.getElementById('total-price').textContent = `$${total.toFixed(2)}`;
}

// Modal functions
const modal = document.getElementById('cart-modal');
const cartBtn = document.getElementById('cart-btn');
const closeBtn = document.querySelector('.close');

cartBtn.onclick = function() {
    displayCart();
    modal.style.display = 'block';
};

closeBtn.onclick = function() {
    modal.style.display = 'none';
};

window.onclick = function(event) {
    if (event.target === modal) {
        modal.style.display = 'none';
    }
};

// Filter buttons
function setupEventListeners() {
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            displayProducts(this.getAttribute('data-filter'));
        });
    });
    
    // Contact form
    document.getElementById('contact-form').addEventListener('submit', function(e) {
        e.preventDefault();
        showNotification('Thank you for your message! We will get back to you soon.');
        this.reset();
    });
    
    // Checkout button
    document.getElementById('checkout-btn').addEventListener('click', function() {
        if (cart.length === 0) {
            alert('Your cart is empty!');
            return;
        }
        showNotification('Proceeding to checkout...');
        // Implement checkout logic here
    });
}

// Notification
function showNotification(message) {
    alert(message); // Replace with a better notification system later
}

// Local Storage
function saveCartToLocalStorage() {
    localStorage.setItem('desiDripCart', JSON.stringify(cart));
}

function loadCartFromLocalStorage() {
    const saved = localStorage.getItem('desiDripCart');
    if (saved) {
        cart = JSON.parse(saved);
    }
}
