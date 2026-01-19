// Main Application Logic
const App = {
    currentUser: null,
    cart: [],

    // Initialize the application
    init() {
        this.loadFromLocalStorage();
        this.setupNavigation();
        this.setupEventListeners();
        this.updateCartBadge();
        this.checkAuthStatus();
        this.showPage('home');
    },

    // Load data from localStorage
    loadFromLocalStorage() {
        const savedCart = localStorage.getItem('shophub_cart');
        const savedUser = localStorage.getItem('shophub_user');

        if (savedCart) {
            this.cart = JSON.parse(savedCart);
        }

        if (savedUser) {
            this.currentUser = JSON.parse(savedUser);
        }
    },

    // Save cart to localStorage
    saveCart() {
        localStorage.setItem('shophub_cart', JSON.stringify(this.cart));
        this.updateCartBadge();
    },

    // Save user to localStorage
    saveUser() {
        if (this.currentUser) {
            localStorage.setItem('shophub_user', JSON.stringify(this.currentUser));
        } else {
            localStorage.removeItem('shophub_user');
        }
    },

    // Update cart badge count
    updateCartBadge() {
        const badge = document.getElementById('cartBadge');
        const totalItems = this.cart.reduce((sum, item) => sum + item.quantity, 0);
        badge.textContent = totalItems;

        if (totalItems > 0) {
            badge.classList.remove('d-none');
        } else {
            badge.classList.add('d-none');
        }
    },

    // Add item to cart
    addToCart(productId) {
        const product = productsData.find(p => p.id === productId);
        if (!product) return;

        const existingItem = this.cart.find(item => item.id === productId);

        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            this.cart.push({
                ...product,
                quantity: 1
            });
        }

        this.saveCart();
        this.showNotification('Product added to cart!', 'success');
    },

    // Remove item from cart
    removeFromCart(productId) {
        this.cart = this.cart.filter(item => item.id !== productId);
        this.saveCart();
    },

    // Update item quantity
    updateQuantity(productId, quantity) {
        const item = this.cart.find(item => item.id === productId);
        if (item) {
            item.quantity = Math.max(1, quantity);
            this.saveCart();
        }
    },

    // Clear cart
    clearCart() {
        this.cart = [];
        this.saveCart();
    },

    // Get cart total
    getCartTotal() {
        return this.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    },

    // Setup navigation
    setupNavigation() {
        const navLinks = document.querySelectorAll('[data-page]');

        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const page = link.getAttribute('data-page');
                this.showPage(page);

                // Update active nav link
                document.querySelectorAll('.nav-link').forEach(nl => nl.classList.remove('active'));
                if (link.classList.contains('nav-link')) {
                    link.classList.add('active');
                }

                // Collapse mobile menu
                const navbarCollapse = document.querySelector('.navbar-collapse');
                if (navbarCollapse.classList.contains('show')) {
                    navbarCollapse.classList.remove('show');
                }
            });
        });
    },

    // Show specific page
    showPage(pageName) {
        const sections = document.querySelectorAll('.section-container');
        sections.forEach(section => section.classList.add('d-none'));

        const targetSection = document.getElementById(`${pageName}Section`);
        if (targetSection) {
            targetSection.classList.remove('d-none');

            // Trigger page-specific functions
            switch (pageName) {
                case 'home':
                    Home.render();
                    break;
                case 'products':
                    Products.render();
                    break;
                case 'cart':
                    Cart.render();
                    break;
                case 'checkout':
                    Checkout.render();
                    break;
                case 'auth':
                    Auth.render();
                    break;
            }
        }
    },

    // Setup global event listeners
    setupEventListeners() {
        // Logout button
        document.getElementById('logoutBtn').addEventListener('click', (e) => {
            e.preventDefault();
            this.logout();
        });
    },

    // Check authentication status
    checkAuthStatus() {
        const loginNavItem = document.getElementById('loginNavItem');
        const logoutNavItem = document.getElementById('logoutNavItem');
        const authButtonText = document.getElementById('authButtonText');

        if (this.currentUser) {
            authButtonText.textContent = this.currentUser.name;
            loginNavItem.querySelector('.nav-link').setAttribute('data-page', 'home');
            logoutNavItem.classList.remove('d-none');
        } else {
            authButtonText.textContent = 'Login';
            loginNavItem.querySelector('.nav-link').setAttribute('data-page', 'auth');
            logoutNavItem.classList.add('d-none');
        }
    },

    // Login user
    login(user) {
        this.currentUser = user;
        this.saveUser();
        this.checkAuthStatus();
        this.showNotification(`Welcome back, ${user.name}!`, 'success');
        this.showPage('home');
    },

    // Logout user
    logout() {
        this.currentUser = null;
        this.saveUser();
        this.checkAuthStatus();
        this.showNotification('Logged out successfully!', 'info');
        this.showPage('home');
    },

    // Show notification
    showNotification(message, type = 'info') {
        // Create toast notification
        const toastHTML = `
            <div class="toast align-items-center text-white bg-${type} border-0 position-fixed top-0 end-0 m-3" role="alert" style="z-index: 9999;">
                <div class="d-flex">
                    <div class="toast-body">
                        ${message}
                    </div>
                    <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
                </div>
            </div>
        `;

        const toastContainer = document.createElement('div');
        toastContainer.innerHTML = toastHTML;
        document.body.appendChild(toastContainer);

        const toastElement = toastContainer.querySelector('.toast');
        const toast = new bootstrap.Toast(toastElement, { delay: 3000 });
        toast.show();

        // Remove from DOM after hidden
        toastElement.addEventListener('hidden.bs.toast', () => {
            toastContainer.remove();
        });
    }
};

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    App.init();
});
