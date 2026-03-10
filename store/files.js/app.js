// Product Database
const products = [
    { id: 1, name: 'Mechanical Keyboard', price: 159, image: 'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=500', category: 'Hardware' },
    { id: 2, name: 'Ultrawide Monitor', price: 899, image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500', category: 'Hardware' },
    { id: 3, name: 'Ergonomic Chair', price: 450, image: 'https://images.unsplash.com/photo-1505797149-43b00fe2e225?w=500', category: 'Office' },
    { id: 4, name: 'Developer Desk Mat', price: 45, image: 'https://images.unsplash.com/photo-1616422285623-13ff0167c95c?w=500', category: 'Accessories' },
];

// App State
let cart = JSON.parse(localStorage.getItem('mhm-cart')) || [];

// Selectors
const productGrid = document.getElementById('productGrid');
const cartSidebar = document.getElementById('cartSidebar');
const cartItems = document.getElementById('cartItems');
const cartCount = document.getElementById('cartCount');
const cartTotal = document.getElementById('cartTotal');

// Initialize Store
function initStore() {
    renderProducts();
    updateUI();
}

// Render Products with Glassmorphism Cards
function renderProducts() {
    productGrid.innerHTML = products.map(product => `
        <div class="product-card glass rounded-2xl overflow-hidden group transition-all duration-300 hover:-translate-y-2">
            <div class="h-64 overflow-hidden">
                <img src="${product.image}" alt="${product.name}" class="img-zoom w-full h-full object-cover transition-transform duration-500">
            </div>
            <div class="p-6">
                <span class="text-xs text-cyan-400 font-bold uppercase tracking-widest">${product.category}</span>
                <h3 class="text-xl font-bold mt-1">${product.name}</h3>
                <div class="mt-4 flex justify-between items-center">
                    <span class="text-2xl font-mono">$${product.price}</span>
                    <button onclick="addToCart(${product.id})" class="bg-white/10 hover:bg-cyan-500 hover:text-white p-3 rounded-xl transition">
                        <i class="fa-solid fa-plus"></i>
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// Cart Logic
window.addToCart = (id) => {
    const item = products.find(p => p.id === id);
    const inCart = cart.find(p => p.id === id);
    
    if (inCart) {
        inCart.quantity++;
    } else {
        cart.push({ ...item, quantity: 1 });
    }
    
    saveAndUpdate();
};

function saveAndUpdate() {
    localStorage.setItem('mhm-cart', JSON.stringify(cart));
    updateUI();
}

function updateUI() {
    // Update Cart Count
    const totalQty = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.innerText = totalQty;

    // Update Cart Sidebar
    cartItems.innerHTML = cart.map(item => `
        <div class="flex items-center gap-4 bg-white/5 p-3 rounded-lg">
            <img src="${item.image}" class="w-16 h-16 rounded object-cover">
            <div class="flex-1">
                <h4 class="font-bold">${item.name}</h4>
                <p class="text-slate-400">$${item.price} x ${item.quantity}</p>
            </div>
            <button onclick="removeFromCart(${item.id})" class="text-red-400 hover:text-red-300">
                <i class="fa-solid fa-trash"></i>
            </button>
        </div>
    `).join('');

    // Update Total
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.innerText = `$${total.toFixed(2)}`;
}

window.removeFromCart = (id) => {
    cart = cart.filter(item => item.id !== id);
    saveAndUpdate();
}

// Sidebar Toggles
document.getElementById('cartBtn').addEventListener('click', () => {
    cartSidebar.classList.remove('hidden');
    cartSidebar.classList.add('cart-open');
});

document.getElementById('closeCart').addEventListener('click', () => {
    cartSidebar.classList.add('hidden');
});

initStore();
