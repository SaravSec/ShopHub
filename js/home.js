// Home Module
const Home = {
    // Render home page
    render() {
        this.renderFeaturedProducts();
        this.renderCategoryButtons();
    },

    // Render featured products (first 4 products)
    renderFeaturedProducts() {
        const container = document.getElementById('featuredProducts');
        const featuredProducts = productsData.slice(0, 4);

        container.innerHTML = featuredProducts.map(product => `
            <div class="col-md-6 col-lg-3">
                <div class="card product-card">
                    <div class="position-relative overflow-hidden">
                        <img src="${product.image}" class="card-img-top" alt="${product.name}">
                        <span class="badge bg-primary position-absolute top-0 end-0 m-2 category-badge">
                            ${product.category}
                        </span>
                    </div>
                    <div class="card-body">
                        <h5 class="card-title">${product.name}</h5>
                        <p class="card-text text-muted small">${product.description}</p>
                        <div class="d-flex justify-content-between align-items-center">
                            <span class="price">$${product.price.toFixed(2)}</span>
                            <button class="btn btn-primary btn-sm add-to-cart-btn" onclick="App.addToCart(${product.id})">
                                <i class="bi bi-cart-plus"></i> Add to Cart
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `).join('');
    },

    // Render category buttons
    renderCategoryButtons() {
        const container = document.getElementById('categoryButtons');

        const categoryIcons = {
            'Electronics': 'bi-laptop',
            'Sports': 'bi-bicycle',
            'Accessories': 'bi-bag',
            'Home & Kitchen': 'bi-house-door'
        };

        const categoryColors = {
            'Electronics': 'primary',
            'Sports': 'success',
            'Accessories': 'warning',
            'Home & Kitchen': 'danger'
        };

        container.innerHTML = categories.map(category => `
            <div class="col-6 col-md-3">
                <div class="card category-btn bg-light cursor-pointer" onclick="Home.filterByCategory('${category}')">
                    <div class="card-body">
                        <i class="bi ${categoryIcons[category] || 'bi-grid'} text-${categoryColors[category] || 'primary'}"></i>
                        <h6 class="mb-0">${category}</h6>
                    </div>
                </div>
            </div>
        `).join('');
    },

    // Filter products by category and navigate to products page
    filterByCategory(category) {
        App.showPage('products');

        // Set the category filter
        const categoryFilter = document.getElementById('categoryFilter');
        categoryFilter.value = category;

        // Trigger filter
        Products.applyFilters();

        // Update active nav
        document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active'));
        document.querySelector('[data-page="products"]').classList.add('active');
    }
};
