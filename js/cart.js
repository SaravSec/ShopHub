// Cart Module
const Cart = {
    // Render cart page
    render() {
        this.renderCartItems();
        this.updateCartSummary();
        this.setupCheckoutButton();
    },

    // Render cart items
    renderCartItems() {
        const container = document.getElementById('cartItems');
        const emptyCart = document.getElementById('emptyCart');
        const cartSummary = document.getElementById('cartSummary');

        if (App.cart.length === 0) {
            container.innerHTML = '';
            emptyCart.classList.remove('d-none');
            cartSummary.classList.add('d-none');
            return;
        }

        emptyCart.classList.add('d-none');
        cartSummary.classList.remove('d-none');

        container.innerHTML = App.cart.map(item => `
            <div class="card cart-item">
                <div class="card-body">
                    <div class="row align-items-center">
                        <div class="col-md-2 col-3">
                            <img src="${item.image}" alt="${item.name}" class="img-fluid rounded">
                        </div>
                        <div class="col-md-3 col-9 cart-item-details">
                            <h5 class="mb-1">${item.name}</h5>
                            <p class="text-muted small mb-1">${item.category}</p>
                            <p class="text-success fw-bold mb-0">$${item.price.toFixed(2)}</p>
                        </div>
                        <div class="col-md-3 col-6 mt-3 mt-md-0">
                            <div class="d-flex align-items-center quantity-controls">
                                <button class="btn btn-sm btn-outline-secondary" onclick="Cart.decreaseQuantity(${item.id})">
                                    <i class="bi bi-dash"></i>
                                </button>
                                <input type="number" class="form-control form-control-sm" 
                                       value="${item.quantity}" min="1" 
                                       onchange="Cart.changeQuantity(${item.id}, this.value)">
                                <button class="btn btn-sm btn-outline-secondary" onclick="Cart.increaseQuantity(${item.id})">
                                    <i class="bi bi-plus"></i>
                                </button>
                            </div>
                        </div>
                        <div class="col-md-2 col-3 mt-3 mt-md-0 text-center">
                            <h5 class="text-primary mb-0">$${(item.price * item.quantity).toFixed(2)}</h5>
                        </div>
                        <div class="col-md-2 col-3 mt-3 mt-md-0 text-end">
                            <button class="btn btn-danger btn-sm" onclick="Cart.removeItem(${item.id})">
                                <i class="bi bi-trash"></i> Remove
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `).join('');
    },

    // Update cart summary
    updateCartSummary() {
        const subtotal = App.getCartTotal();
        const tax = subtotal * 0.1; // 10% tax
        const total = subtotal + tax;

        document.getElementById('cartSubtotal').textContent = `$${subtotal.toFixed(2)}`;
        document.getElementById('cartTax').textContent = `$${tax.toFixed(2)}`;
        document.getElementById('cartTotal').textContent = `$${total.toFixed(2)}`;
    },

    // Increase quantity
    increaseQuantity(productId) {
        const item = App.cart.find(item => item.id === productId);
        if (item) {
            App.updateQuantity(productId, item.quantity + 1);
            this.render();
        }
    },

    // Decrease quantity
    decreaseQuantity(productId) {
        const item = App.cart.find(item => item.id === productId);
        if (item && item.quantity > 1) {
            App.updateQuantity(productId, item.quantity - 1);
            this.render();
        }
    },

    // Change quantity manually
    changeQuantity(productId, value) {
        const quantity = parseInt(value);
        if (quantity > 0) {
            App.updateQuantity(productId, quantity);
            this.render();
        }
    },

    // Remove item from cart
    removeItem(productId) {
        if (confirm('Are you sure you want to remove this item from cart?')) {
            App.removeFromCart(productId);
            this.render();
            App.showNotification('Item removed from cart', 'info');
        }
    },

    // Setup checkout button
    setupCheckoutButton() {
        const checkoutBtn = document.getElementById('proceedToCheckout');

        checkoutBtn.onclick = () => {
            if (App.cart.length === 0) {
                App.showNotification('Your cart is empty!', 'warning');
                return;
            }

            if (!App.currentUser) {
                App.showNotification('Please login to proceed to checkout', 'warning');
                App.showPage('auth');
                return;
            }

            App.showPage('checkout');
        };
    }
};
