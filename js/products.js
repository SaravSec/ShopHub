// Products Module
const Products = {
    filteredProducts: [],

    // Render products page
    render() {
        this.setupFilters();
        this.renderCategoryFilter();
        this.applyFilters();
    },

    // Setup filter event listeners
    setupFilters() {
        const searchInput = document.getElementById('searchInput');
        const categoryFilter = document.getElementById('categoryFilter');
        const priceFilter = document.getElementById('priceFilter');
        const resetBtn = document.getElementById('resetFilters');

        searchInput.addEventListener('input', () => this.applyFilters());
        categoryFilter.addEventListener('change', () => this.applyFilters());
        priceFilter.addEventListener('change', () => this.applyFilters());

        resetBtn.addEventListener('click', () => {
            searchInput.value = '';
            categoryFilter.value = '';
            priceFilter.value = '';
            this.applyFilters();
        });
    },

    // Render category filter options
    renderCategoryFilter() {
        const categoryFilter = document.getElementById('categoryFilter');
        const currentValue = categoryFilter.value;

        categoryFilter.innerHTML = '<option value="">All Categories</option>' +
            categories.map(cat => `<option value="${cat}">${cat}</option>`).join('');

        categoryFilter.value = currentValue;
    },

    // Apply all filters
    applyFilters() {
        const searchQuery = document.getElementById('searchInput').value.toLowerCase();
        const categoryFilter = document.getElementById('categoryFilter').value;
        const priceFilter = document.getElementById('priceFilter').value;

        this.filteredProducts = productsData.filter(product => {
            // Search filter
            const matchesSearch = product.name.toLowerCase().includes(searchQuery) ||
                product.description.toLowerCase().includes(searchQuery);

            // Category filter
            const matchesCategory = !categoryFilter || product.category === categoryFilter;

            // Price filter
            let matchesPrice = true;
            if (priceFilter) {
                const [min, max] = priceFilter.split('-').map(Number);
                matchesPrice = product.price >= min && product.price <= max;
            }

            return matchesSearch && matchesCategory && matchesPrice;
        });

        this.renderProducts();
    },

    // Render products grid
    renderProducts() {
        const container = document.getElementById('productsGrid');
        const noResults = document.getElementById('noResults');

        if (this.filteredProducts.length === 0) {
            container.innerHTML = '';
            noResults.classList.remove('d-none');
            return;
        }

        noResults.classList.add('d-none');

        container.innerHTML = this.filteredProducts.map(product => `
            <div class="col-md-6 col-lg-4 col-xl-3">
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
                                <i class="bi bi-cart-plus"></i> Add
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `).join('');
    }
};
