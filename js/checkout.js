// Checkout Module
const Checkout = {
    // Render checkout page
    render() {
        this.renderOrderSummary();
        this.setupCheckoutForm();
        this.prefillUserData();
    },

    // Render order summary
    renderOrderSummary() {
        const container = document.getElementById('checkoutSummary');
        const subtotal = App.getCartTotal();
        const tax = subtotal * 0.1;
        const total = subtotal + tax;

        const itemsList = App.cart.map(item => `
            <div class="d-flex justify-content-between mb-2">
                <span>${item.name} x ${item.quantity}</span>
                <span class="fw-bold">$${(item.price * item.quantity).toFixed(2)}</span>
            </div>
        `).join('');

        container.innerHTML = `
            ${itemsList}
            <hr>
            <div class="d-flex justify-content-between mb-2">
                <span>Subtotal:</span>
                <span>$${subtotal.toFixed(2)}</span>
            </div>
            <div class="d-flex justify-content-between mb-2">
                <span>Tax (10%):</span>
                <span>$${tax.toFixed(2)}</span>
            </div>
            <div class="d-flex justify-content-between mb-2">
                <span>Shipping:</span>
                <span class="text-success">FREE</span>
            </div>
            <hr>
            <div class="d-flex justify-content-between fw-bold h5">
                <span>Total:</span>
                <span class="text-primary">$${total.toFixed(2)}</span>
            </div>
        `;
    },

    // Prefill user data if logged in
    prefillUserData() {
        if (App.currentUser) {
            document.getElementById('fullName').value = App.currentUser.name || '';
            document.getElementById('email').value = App.currentUser.email || '';
        }
    },

    // Setup checkout form
    setupCheckoutForm() {
        const form = document.getElementById('checkoutForm');

        form.onsubmit = (e) => {
            e.preventDefault();
            this.placeOrder();
        };
    },

    // Place order
    placeOrder() {
        const formData = {
            fullName: document.getElementById('fullName').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            address: document.getElementById('address').value,
            city: document.getElementById('city').value,
            state: document.getElementById('state').value,
            zipCode: document.getElementById('zipCode').value
        };

        // Validate form
        if (!this.validateForm(formData)) {
            return;
        }

        // Create order object
        const order = {
            id: Date.now(),
            user: App.currentUser,
            items: [...App.cart],
            deliveryDetails: formData,
            total: App.getCartTotal() * 1.1, // Including tax
            date: new Date().toISOString(),
            status: 'Pending'
        };

        // Save order to localStorage
        this.saveOrder(order);

        // Clear cart
        App.clearCart();

        // Show success message
        this.showOrderConfirmation(order);

        // Reset form
        document.getElementById('checkoutForm').reset();
    },

    // Validate form
    validateForm(data) {
        for (let key in data) {
            if (!data[key] || data[key].trim() === '') {
                App.showNotification('Please fill in all required fields', 'danger');
                return false;
            }
        }

        // Validate email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(data.email)) {
            App.showNotification('Please enter a valid email address', 'danger');
            return false;
        }

        // Validate phone
        const phoneRegex = /^[0-9]{10}$/;
        const cleanPhone = data.phone.replace(/\D/g, '');
        if (cleanPhone.length < 10) {
            App.showNotification('Please enter a valid phone number', 'danger');
            return false;
        }

        return true;
    },

    // Save order to localStorage
    saveOrder(order) {
        let orders = JSON.parse(localStorage.getItem('shophub_orders') || '[]');
        orders.push(order);
        localStorage.setItem('shophub_orders', JSON.stringify(orders));
    },

    // Show order confirmation
    showOrderConfirmation(order) {
        const confirmationHTML = `
            <div class="modal fade" id="orderConfirmationModal" tabindex="-1">
                <div class="modal-dialog modal-dialog-centered">
                    <div class="modal-content">
                        <div class="modal-header bg-success text-white">
                            <h5 class="modal-title">
                                <i class="bi bi-check-circle-fill"></i> Order Placed Successfully!
                            </h5>
                            <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"></button>
                        </div>
                        <div class="modal-body text-center">
                            <i class="bi bi-bag-check display-1 text-success mb-3"></i>
                            <h4>Thank you for your order!</h4>
                            <p class="text-muted">Order ID: #${order.id}</p>
                            <p>Your order has been placed successfully and will be delivered to:</p>
                            <div class="alert alert-light">
                                <strong>${order.deliveryDetails.fullName}</strong><br>
                                ${order.deliveryDetails.address}<br>
                                ${order.deliveryDetails.city}, ${order.deliveryDetails.state} ${order.deliveryDetails.zipCode}<br>
                                ${order.deliveryDetails.phone}
                            </div>
                            <h5 class="text-primary">Total: $${order.total.toFixed(2)}</h5>
                        </div>
                        <div class="modal-footer">
                            <button type="button" class="btn btn-primary" data-bs-dismiss="modal" onclick="App.showPage('home')">
                                Continue Shopping
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;

        // Remove existing modal if any
        const existingModal = document.getElementById('orderConfirmationModal');
        if (existingModal) {
            existingModal.remove();
        }

        // Add modal to body
        document.body.insertAdjacentHTML('beforeend', confirmationHTML);

        // Show modal
        const modal = new bootstrap.Modal(document.getElementById('orderConfirmationModal'));
        modal.show();

        // Remove modal from DOM after hidden
        document.getElementById('orderConfirmationModal').addEventListener('hidden.bs.modal', function () {
            this.remove();
        });
    }
};
