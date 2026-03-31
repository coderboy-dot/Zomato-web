const restaurantData = [
    {
        id: 1,
        name: 'The Burger Joint',
        image: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?w=900',
        cuisine: 'American, Fast Food',
        rating: 4.5,
        time: '25-30 min',
        address: 'Downtown, Main Street',
        discount: '50% OFF',
        mode: 'all',
        menu: [
            { id: 'b1', name: 'Classic Burger', price: 249, image: 'download.webp', description: 'Flame-grilled patty with lettuce and house sauce.' },
            { id: 'b2', name: 'Cheese Fries', price: 139, image: 'img2.webp', description: 'Crispy fries loaded with melted cheddar.' },
            { id: 'b3', name: 'Vanilla Shake', price: 129, image: 'Dessert.png', description: 'Creamy shake with a soft vanilla finish.' }
        ]
    },
    {
        id: 2,
        name: 'Pizza Palace',
        image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=900',
        cuisine: 'Italian, Pizza',
        rating: 4.3,
        time: '30-35 min',
        address: 'Midtown, Oak Avenue',
        discount: '40% OFF',
        mode: 'dining',
        menu: [
            { id: 'p1', name: 'Margherita Pizza', price: 329, image: 'download.webp', description: 'Classic tomato, mozzarella, and basil.' },
            { id: 'p2', name: 'Pepperoni Pizza', price: 379, image: 'img2.webp', description: 'Loaded with pepperoni and mozzarella.' },
            { id: 'p3', name: 'Garlic Bread', price: 149, image: 'Dessert.png', description: 'Toasted bread with garlic butter and herbs.' }
        ]
    },
    {
        id: 3,
        name: 'Spice Garden',
        image: 'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=900',
        cuisine: 'Indian, North Indian',
        rating: 4.7,
        time: '35-40 min',
        address: 'Uptown, Garden Road',
        discount: '30% OFF',
        mode: 'all',
        menu: [
            { id: 'i1', name: 'Butter Chicken', price: 349, image: 'img2.webp', description: 'Tender chicken in a rich buttery tomato gravy.' },
            { id: 'i2', name: 'Butter Naan', price: 49, image: 'download.webp', description: 'Soft naan finished with butter.' },
            { id: 'i3', name: 'Veg Biryani', price: 279, image: 'Dessert.png', description: 'Aromatic basmati rice with spiced vegetables.' }
        ]
    },
    {
        id: 4,
        name: 'Sushi Master',
        image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=900',
        cuisine: 'Japanese, Sushi',
        rating: 4.6,
        time: '40-45 min',
        address: 'Westside, River Road',
        discount: '25% OFF',
        mode: 'dining',
        menu: [
            { id: 's1', name: 'California Roll', price: 289, image: 'img2.webp', description: 'Crab stick, avocado, and cucumber roll.' },
            { id: 's2', name: 'Miso Soup', price: 99, image: 'Dessert.png', description: 'Warm umami broth with tofu and spring onions.' },
            { id: 's3', name: 'Edamame', price: 119, image: 'download.webp', description: 'Steamed soybeans finished with sea salt.' }
        ]
    },
    {
        id: 5,
        name: 'Taco Haven',
        image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=900',
        cuisine: 'Mexican, Tex-Mex',
        rating: 4.4,
        time: '20-25 min',
        address: 'Eastside, Taco Street',
        discount: '20% OFF',
        mode: 'nightlife',
        menu: [
            { id: 't1', name: 'Beef Taco', price: 169, image: 'download.webp', description: 'Soft shell taco with seasoned beef and salsa.' },
            { id: 't2', name: 'Guacamole', price: 149, image: 'Dessert.png', description: 'Fresh avocado dip with chips.' },
            { id: 't3', name: 'Quesadilla', price: 219, image: 'img2.webp', description: 'Cheesy tortilla with peppers and onions.' }
        ]
    },
    {
        id: 6,
        name: 'Thai Delight',
        image: 'https://images.unsplash.com/photo-1559314809-0d155014e29e?w=900',
        cuisine: 'Thai, Asian',
        rating: 4.8,
        time: '28-33 min',
        address: 'Southside, Spice Lane',
        discount: '35% OFF',
        mode: 'all',
        menu: [
            { id: 'th1', name: 'Pad Thai', price: 299, image: 'download.webp', description: 'Rice noodles with tamarind, peanuts, and tofu.' },
            { id: 'th2', name: 'Tom Yum Soup', price: 169, image: 'img2.webp', description: 'Hot and sour soup with lemongrass.' },
            { id: 'th3', name: 'Mango Sticky Rice', price: 189, image: 'Dessert.png', description: 'Sweet mango with coconut sticky rice.' }
        ]
    }
];

const cuisinesData = [
    'Burger', 'Pizza', 'Sushi', 'Biryani', 'Chinese', 'Continental', 'Desserts', 'Drinks',
    'Mexican', 'Italian', 'Indian', 'Japanese', 'Thai', 'American', 'Fast Food', 'Kebab'
];

const cuisineImages = {
    Burger: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=200',
    Pizza: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=200',
    Sushi: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=200',
    Biryani: 'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=200',
    Chinese: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?w=200',
    Continental: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=200',
    Desserts: 'Dessert.png',
    Drinks: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=200',
    Mexican: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=200',
    Italian: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=200',
    Indian: 'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=200',
    Japanese: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=200',
    Thai: 'https://images.unsplash.com/photo-1559314809-0d155014e29e?w=200',
    American: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?w=200',
    'Fast Food': 'download.webp',
    Kebab: 'https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=200'
};

const locationOptions = [
    'Koramangala, Bengaluru',
    'Indiranagar, Bengaluru',
    'HSR Layout, Bengaluru',
    'Whitefield, Bengaluru',
    'BTM Layout, Bengaluru',
    'Jayanagar, Bengaluru'
];

const storageKeys = {
    cart: 'zomatoCart',
    user: 'zomatoUser',
    location: 'zomatoLocation'
};

const state = {
    searchQuery: '',
    selectedCuisine: '',
    selectedMode: 'all',
    selectedLocation: localStorage.getItem(storageKeys.location) || 'Koramangala, Bengaluru',
    cart: parseStoredJSON(storageKeys.cart, []),
    user: parseStoredJSON(storageKeys.user, null),
    activeRestaurant: null,
    activeTestimonial: 0,
    testimonialTimer: null
};

document.addEventListener('DOMContentLoaded', () => {
    renderRestaurants();
    renderCuisines();
    updateRestaurantCount();
    hydrateLocation();
    updateCartUI();
    updateAuthUI();
    initSearch();
    initCuisineFilter();
    initQuickLinks();
    initMobileMenu();
    initTestimonials();
    initLocationPicker();
    initAuth();
    initCart();
    initCheckout();
    initModalControls();
});

function parseStoredJSON(key, fallback) {
    try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
    } catch (error) {
        return fallback;
    }
}

function renderRestaurants() {
    const grid = document.getElementById('restaurant-grid');
    const emptyState = document.getElementById('restaurant-empty-state');
    const summary = document.getElementById('results-summary');
    const clearButton = document.getElementById('clear-filters');
    const restaurants = getFilteredRestaurants();

    grid.innerHTML = '';

    restaurants.forEach((restaurant) => {
        const card = document.createElement('article');
        card.className = 'restaurant-card';
        card.dataset.restaurantId = String(restaurant.id);
        card.innerHTML = `
            <div class="restaurant-image">
                <img src="${restaurant.image}" alt="${restaurant.name}" loading="lazy">
                <span class="discount">${restaurant.discount}</span>
            </div>
            <div class="restaurant-info">
                <div class="card-head">
                    <div>
                        <h3>${restaurant.name}</h3>
                        <p class="cuisine">${restaurant.cuisine}</p>
                    </div>
                    <span class="rating-pill"><i class="fas fa-star"></i> ${restaurant.rating}</span>
                </div>
                <div class="card-meta">
                    <span><i class="fas fa-clock"></i> ${restaurant.time}</span>
                    <span><i class="fas fa-location-dot"></i> ${restaurant.address}</span>
                </div>
                <div class="card-actions">
                    <button class="secondary-btn view-menu-btn" type="button">View Menu</button>
                    <button class="primary-btn order-btn" type="button">Order Now</button>
                </div>
            </div>
        `;

        card.querySelector('.view-menu-btn').addEventListener('click', () => openRestaurantModal(restaurant.id));
        card.querySelector('.order-btn').addEventListener('click', () => openRestaurantModal(restaurant.id));
        grid.appendChild(card);
    });

    emptyState.classList.toggle('hidden', restaurants.length > 0);
    clearButton.classList.toggle('hidden', !state.searchQuery && !state.selectedCuisine && state.selectedMode === 'all');
    clearButton.onclick = resetFilters;

    if (restaurants.length === restaurantData.length && state.selectedMode === 'all' && !state.searchQuery && !state.selectedCuisine) {
        summary.textContent = 'Showing all available restaurants.';
    } else if (restaurants.length === 0) {
        summary.textContent = 'No results found for the active filters.';
    } else {
        summary.textContent = `Showing ${restaurants.length} matching restaurant${restaurants.length > 1 ? 's' : ''}.`;
    }
}

function renderCuisines() {
    const grid = document.getElementById('cuisine-grid');
    grid.innerHTML = '';

    cuisinesData.forEach((cuisine) => {
        const item = document.createElement('button');
        item.type = 'button';
        item.className = `cuisine-item${state.selectedCuisine === cuisine ? ' active' : ''}`;
        item.innerHTML = `
            <img src="${cuisineImages[cuisine] || 'download.webp'}" alt="${cuisine}">
            <span>${cuisine}</span>
        `;
        item.addEventListener('click', () => {
            state.selectedCuisine = state.selectedCuisine === cuisine ? '' : cuisine;
            renderCuisines();
            renderRestaurants();
            document.getElementById('restaurants-section').scrollIntoView({ behavior: 'smooth', block: 'start' });
            if (state.selectedCuisine) {
                showToast(`${state.selectedCuisine} filter applied.`);
            }
        });
        grid.appendChild(item);
    });
}

function getFilteredRestaurants() {
    const query = state.searchQuery.trim().toLowerCase();

    return restaurantData.filter((restaurant) => {
        const matchesMode = state.selectedMode === 'all' || restaurant.mode === state.selectedMode;
        const matchesCuisine = !state.selectedCuisine || restaurant.cuisine.toLowerCase().includes(state.selectedCuisine.toLowerCase());
        const matchesSearch = !query || [
            restaurant.name,
            restaurant.cuisine,
            restaurant.address,
            ...restaurant.menu.map((item) => item.name)
        ].join(' ').toLowerCase().includes(query);

        return matchesMode && matchesCuisine && matchesSearch;
    });
}

function initSearch() {
    const inputs = [document.getElementById('global-search'), document.getElementById('hero-search')];
    const syncSearch = debounce((value) => {
        state.searchQuery = value;
        inputs.forEach((input) => {
            if (input.value !== value) {
                input.value = value;
            }
        });
        renderRestaurants();
    }, 200);

    inputs.forEach((input) => {
        input.addEventListener('input', (event) => syncSearch(event.target.value));
        input.addEventListener('keydown', (event) => {
            if (event.key === 'Enter') {
                event.preventDefault();
                state.searchQuery = input.value;
                renderRestaurants();
            }
        });
    });
}

function initCuisineFilter() {
    document.getElementById('clear-filters').addEventListener('click', resetFilters);
}

function resetFilters() {
    state.searchQuery = '';
    state.selectedCuisine = '';
    state.selectedMode = 'all';
    document.getElementById('global-search').value = '';
    document.getElementById('hero-search').value = '';
    renderCuisines();
    renderRestaurants();
    showToast('Filters cleared.');
}

function initQuickLinks() {
    document.querySelectorAll('.link-card').forEach((card) => {
        card.addEventListener('click', () => {
            state.selectedMode = card.dataset.mode || 'all';
            renderRestaurants();
            document.getElementById('restaurants-section').scrollIntoView({ behavior: 'smooth', block: 'start' });
            const messageMap = {
                all: 'Delivery restaurants ready to browse.',
                dining: 'Dining out recommendations loaded.',
                nightlife: 'Nightlife spots loaded.'
            };
            showToast(messageMap[state.selectedMode] || 'Section updated.');
        });
    });
}

function openRestaurantModal(restaurantId) {
    const restaurant = restaurantData.find((item) => item.id === Number(restaurantId));
    if (!restaurant) {
        return;
    }

    state.activeRestaurant = restaurant;
    document.getElementById('restaurant-modal-title').textContent = restaurant.name;
    document.getElementById('restaurant-modal-subtitle').textContent = `${restaurant.cuisine} • ${restaurant.address}`;
    document.getElementById('restaurant-modal-image').src = restaurant.image;
    document.getElementById('restaurant-modal-image').alt = restaurant.name;
    document.getElementById('restaurant-modal-rating').innerHTML = `<i class="fas fa-star"></i> ${restaurant.rating}`;
    document.getElementById('restaurant-modal-time').innerHTML = `<i class="fas fa-clock"></i> ${restaurant.time}`;
    document.getElementById('restaurant-modal-offer').innerHTML = `<i class="fas fa-tag"></i> ${restaurant.discount}`;

    const menuGrid = document.getElementById('menu-grid');
    menuGrid.innerHTML = '';

    restaurant.menu.forEach((item) => {
        const card = document.createElement('article');
        card.className = 'menu-card';
        card.innerHTML = `
            <img src="${item.image}" alt="${item.name}">
            <div class="menu-card-content">
                <div>
                    <h4>${item.name}</h4>
                    <p>${item.description}</p>
                </div>
                <div class="menu-card-footer">
                    <strong>${formatCurrency(item.price)}</strong>
                    <button class="primary-btn" type="button">Add to Cart</button>
                </div>
            </div>
        `;
        card.querySelector('button').addEventListener('click', () => addToCart(restaurant.id, item.id));
        menuGrid.appendChild(card);
    });

    openModal('restaurant-modal');
}

function initMobileMenu() {
    const menuButton = document.getElementById('mobile-menu-btn');
    const navMenu = document.getElementById('nav-menu');

    menuButton.addEventListener('click', () => {
        const expanded = menuButton.getAttribute('aria-expanded') === 'true';
        menuButton.setAttribute('aria-expanded', String(!expanded));
        navMenu.classList.toggle('open');
    });

    window.addEventListener('resize', () => {
        if (window.innerWidth > 768) {
            navMenu.classList.remove('open');
            menuButton.setAttribute('aria-expanded', 'false');
        }
    });
}

function initTestimonials() {
    const testimonials = Array.from(document.querySelectorAll('.testimonial'));
    const prev = document.querySelector('.carousel-prev');
    const next = document.querySelector('.carousel-next');

    const show = (index) => {
        state.activeTestimonial = (index + testimonials.length) % testimonials.length;
        testimonials.forEach((item, testimonialIndex) => {
            item.classList.toggle('active', testimonialIndex === state.activeTestimonial);
        });
    };

    prev.addEventListener('click', () => show(state.activeTestimonial - 1));
    next.addEventListener('click', () => show(state.activeTestimonial + 1));

    state.testimonialTimer = window.setInterval(() => {
        show(state.activeTestimonial + 1);
    }, 5000);

    show(0);
}

function initLocationPicker() {
    const input = document.getElementById('location-input');
    const suggestions = document.getElementById('location-suggestions');
    const toggle = document.getElementById('location-toggle');

    const renderSuggestions = (query) => {
        const results = locationOptions.filter((location) => location.toLowerCase().includes(query.toLowerCase()));
        suggestions.innerHTML = '';

        results.forEach((location) => {
            const button = document.createElement('button');
            button.type = 'button';
            button.textContent = location;
            button.addEventListener('click', () => selectLocation(location));
            suggestions.appendChild(button);
        });

        suggestions.classList.toggle('hidden', results.length === 0);
    };

    input.addEventListener('focus', () => renderSuggestions(input.value));
    input.addEventListener('input', () => renderSuggestions(input.value));
    toggle.addEventListener('click', () => renderSuggestions(input.value));

    document.addEventListener('click', (event) => {
        if (!event.target.closest('.location-search')) {
            suggestions.classList.add('hidden');
        }
    });
}

function selectLocation(location) {
    state.selectedLocation = location;
    localStorage.setItem(storageKeys.location, location);
    document.getElementById('location-input').value = location;
    document.getElementById('location-suggestions').classList.add('hidden');
    showToast(`Location updated to ${location}.`);
}

function hydrateLocation() {
    document.getElementById('location-input').value = state.selectedLocation;
}

function initAuth() {
    document.getElementById('login-trigger').addEventListener('click', () => openAuthModal('login'));
    document.getElementById('signup-trigger').addEventListener('click', () => openAuthModal('signup'));
    document.getElementById('logout-button').addEventListener('click', logout);

    document.querySelectorAll('.auth-tab').forEach((tab) => {
        tab.addEventListener('click', () => switchAuthView(tab.dataset.authView));
    });

    document.getElementById('login-form').addEventListener('submit', (event) => {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        const email = String(form.get('email') || '').trim();
        const password = String(form.get('password') || '').trim();

        if (!email || !password) {
            showToast('Enter both email and password.');
            return;
        }

        const currentUser = state.user || { name: email.split('@')[0], email };
        currentUser.email = email;
        saveUser(currentUser);
        closeModal('auth-modal');
        event.currentTarget.reset();
        showToast(`Welcome back, ${currentUser.name}.`);
    });

    document.getElementById('signup-form').addEventListener('submit', (event) => {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        const user = {
            name: String(form.get('name') || '').trim(),
            email: String(form.get('email') || '').trim(),
            phone: String(form.get('phone') || '').trim()
        };

        if (!user.name || !user.email || user.phone.length !== 10) {
            showToast('Fill out all signup details correctly.');
            return;
        }

        saveUser(user);
        closeModal('auth-modal');
        event.currentTarget.reset();
        document.getElementById('checkout-form').phone.value = user.phone;
        showToast(`Account created for ${user.name}.`);
    });
}

function openAuthModal(view) {
    switchAuthView(view);
    openModal('auth-modal');
}

function switchAuthView(view) {
    const isLogin = view === 'login';
    document.getElementById('auth-modal-title').textContent = isLogin ? 'Welcome back' : 'Create your account';

    document.querySelectorAll('.auth-tab').forEach((tab) => {
        tab.classList.toggle('active', tab.dataset.authView === view);
    });

    document.getElementById('login-form').classList.toggle('active', isLogin);
    document.getElementById('signup-form').classList.toggle('active', !isLogin);
}

function saveUser(user) {
    state.user = user;
    localStorage.setItem(storageKeys.user, JSON.stringify(user));
    updateAuthUI();
}

function logout() {
    state.user = null;
    localStorage.removeItem(storageKeys.user);
    updateAuthUI();
    showToast('You have been logged out.');
}

function updateAuthUI() {
    const userPill = document.getElementById('user-pill');
    const loginTrigger = document.getElementById('login-trigger');
    const signupTrigger = document.getElementById('signup-trigger');
    const userName = document.getElementById('user-name');
    const checkoutPhone = document.getElementById('checkout-form').phone;

    if (state.user) {
        userName.textContent = state.user.name || state.user.email || 'User';
        userPill.classList.remove('hidden');
        loginTrigger.classList.add('hidden');
        signupTrigger.classList.add('hidden');
        if (state.user.phone) {
            checkoutPhone.value = state.user.phone;
        }
    } else {
        userPill.classList.add('hidden');
        loginTrigger.classList.remove('hidden');
        signupTrigger.classList.remove('hidden');
        checkoutPhone.value = '';
    }
}

function initCart() {
    document.getElementById('cart-button').addEventListener('click', () => {
        renderCartModal();
        openModal('cart-modal');
    });
}

function addToCart(restaurantId, itemId) {
    const restaurant = restaurantData.find((entry) => entry.id === restaurantId);
    const menuItem = restaurant?.menu.find((item) => item.id === itemId);

    if (!restaurant || !menuItem) {
        showToast('Unable to add that item right now.');
        return;
    }

    const existing = state.cart.find((item) => item.itemId === itemId && item.restaurantId === restaurantId);
    if (existing) {
        existing.quantity += 1;
    } else {
        state.cart.push({
            restaurantId,
            restaurantName: restaurant.name,
            itemId,
            name: menuItem.name,
            price: menuItem.price,
            image: menuItem.image,
            quantity: 1
        });
    }

    persistCart();
    updateCartUI();
    showToast(`${menuItem.name} added to cart.`);
}

function updateCartItem(itemId, delta) {
    const item = state.cart.find((entry) => entry.itemId === itemId);
    if (!item) {
        return;
    }

    item.quantity += delta;
    if (item.quantity <= 0) {
        state.cart = state.cart.filter((entry) => entry.itemId !== itemId);
    }

    persistCart();
    updateCartUI();
    renderCartModal();
}

function persistCart() {
    localStorage.setItem(storageKeys.cart, JSON.stringify(state.cart));
}

function updateCartUI() {
    const totalItems = state.cart.reduce((sum, item) => sum + item.quantity, 0);
    document.querySelector('.cart-count').textContent = String(totalItems);
}

function renderCartModal() {
    const itemsContainer = document.getElementById('cart-items');
    const emptyState = document.getElementById('cart-empty-state');
    const subtotal = state.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    itemsContainer.innerHTML = '';

    state.cart.forEach((item) => {
        const row = document.createElement('div');
        row.className = 'cart-item';
        row.innerHTML = `
            <img src="${item.image}" alt="${item.name}">
            <div class="cart-item-content">
                <h4>${item.name}</h4>
                <p>${item.restaurantName}</p>
                <strong>${formatCurrency(item.price)}</strong>
            </div>
            <div class="qty-controls">
                <button type="button" aria-label="Decrease quantity">-</button>
                <span>${item.quantity}</span>
                <button type="button" aria-label="Increase quantity">+</button>
            </div>
        `;
        const buttons = row.querySelectorAll('button');
        buttons[0].addEventListener('click', () => updateCartItem(item.itemId, -1));
        buttons[1].addEventListener('click', () => updateCartItem(item.itemId, 1));
        itemsContainer.appendChild(row);
    });

    emptyState.classList.toggle('hidden', state.cart.length > 0);
    document.getElementById('cart-items-count').textContent = String(state.cart.reduce((sum, item) => sum + item.quantity, 0));
    document.getElementById('cart-subtotal').textContent = formatCurrency(subtotal);
    document.getElementById('cart-total').textContent = formatCurrency(subtotal + (subtotal > 0 ? 49 : 0));
}

function initCheckout() {
    document.getElementById('checkout-button').addEventListener('click', () => {
        if (!state.cart.length) {
            showToast('Your cart is empty.');
            return;
        }

        if (!state.user) {
            showToast('Please login before checking out.');
            openAuthModal('login');
            return;
        }

        closeModal('cart-modal');
        openModal('checkout-modal');
    });

    document.getElementById('checkout-form').addEventListener('submit', (event) => {
        event.preventDefault();
        if (!state.cart.length) {
            showToast('Your cart is empty.');
            return;
        }

        const form = new FormData(event.currentTarget);
        const address = String(form.get('address') || '').trim();
        const phone = String(form.get('phone') || '').trim();
        const payment = String(form.get('payment') || '').trim();

        if (!address || phone.length !== 10 || !payment) {
            showToast('Complete the checkout form before placing the order.');
            return;
        }

        const totalItems = state.cart.reduce((sum, item) => sum + item.quantity, 0);
        state.cart = [];
        persistCart();
        updateCartUI();
        renderCartModal();
        closeModal('checkout-modal');
        event.currentTarget.reset();
        if (state.user?.phone) {
            event.currentTarget.phone.value = state.user.phone;
        }
        showToast(`Order placed successfully for ${totalItems} item${totalItems > 1 ? 's' : ''} via ${payment}.`);
    });
}

function initModalControls() {
    document.querySelectorAll('[data-close]').forEach((button) => {
        button.addEventListener('click', () => closeModal(button.dataset.close));
    });

    const overlay = document.getElementById('modal-overlay');
    overlay.addEventListener('click', closeAllModals);

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            closeAllModals();
        }
    });
}

function openModal(id) {
    document.getElementById('modal-overlay').classList.remove('hidden');
    document.getElementById(id).classList.remove('hidden');
    document.body.classList.add('modal-open');
}

function closeModal(id) {
    document.getElementById(id).classList.add('hidden');

    if (!document.querySelector('.app-modal:not(.hidden)')) {
        document.getElementById('modal-overlay').classList.add('hidden');
        document.body.classList.remove('modal-open');
    }
}

function closeAllModals() {
    document.querySelectorAll('.app-modal').forEach((modal) => modal.classList.add('hidden'));
    document.getElementById('modal-overlay').classList.add('hidden');
    document.body.classList.remove('modal-open');
}

function showToast(message) {
    const stack = document.getElementById('toast-stack');
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    stack.appendChild(toast);

    window.setTimeout(() => {
        toast.classList.add('toast-out');
        window.setTimeout(() => toast.remove(), 250);
    }, 2800);
}

function updateRestaurantCount() {
    document.getElementById('restaurant-count').textContent = String(restaurantData.length);
}

function formatCurrency(value) {
    return `Rs. ${value}`;
}

function debounce(fn, delay) {
    let timer;
    return (...args) => {
        window.clearTimeout(timer);
        timer = window.setTimeout(() => fn(...args), delay);
    };
}
