(function() {
    'use strict';
    
    // API Configuration
    const API_BASE = 'https://openapi.programming-hero.com/api';
    const DEFAULT_PLANT_IMAGE = 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300';
    
    // State Management
    let state = {
        categories: [],
        plants: [],
        filteredPlants: [],
        currentCategory: 'all',
        cart: JSON.parse(localStorage.getItem('greenearth-cart') || '[]'),
        selectedPlant: null
    };
    
    // DOM Elements
    const elements = {
        categoryList: document.getElementById('category-list'),
        categoryLoading: document.getElementById('category-loading'),
        treeGrid: document.getElementById('tree-grid'),
        treeLoading: document.getElementById('tree-loading'),
        cartItems: document.getElementById('cart-items'),
        cartEmpty: document.getElementById('cart-empty'),
        cartTotal: document.getElementById('cart-total'),
        cartTotalSection: document.getElementById('cart-total-section'),
        modal: document.getElementById('tree-modal'),
        modalOverlay: document.getElementById('modal-overlay'),
        modalClose: document.getElementById('modal-close'),
        modalBody: document.getElementById('modal-body'),
        treeForm: document.getElementById('tree-form'),
        toast: document.getElementById('toast'),
        toastMessage: document.getElementById('toast-message')
    };
    
    // API Functions
    const api = {
        async fetchCategories() {
            try {
                elements.categoryLoading.style.display = 'block';
                const response = await fetch(`${API_BASE}/categories`);
                const data = await response.json();
                state.categories = data.categories || [];
                renderCategories();
                elements.categoryLoading.style.display = 'none';
            } catch (error) {
                console.error('Error fetching categories:', error);
                elements.categoryLoading.style.display = 'none';
            }
        },
        
        async fetchPlants() {
            try {
                elements.treeLoading.style.display = 'flex';
                const response = await fetch(`${API_BASE}/plants`);
                const data = await response.json();
                state.plants = data.plants || [];
                state.filteredPlants = state.plants;
                renderPlants();
                elements.treeLoading.style.display = 'none';
            } catch (error) {
                console.error('Error fetching plants:', error);
                elements.treeLoading.style.display = 'none';
            }
        },
        
        async fetchPlantsByCategory(categoryId) {
            try {
                elements.treeLoading.style.display = 'flex';
                const response = await fetch(`${API_BASE}/category/${categoryId}`);
                const data = await response.json();
                state.filteredPlants = data.plants || [];
                renderPlants();
                elements.treeLoading.style.display = 'none';
            } catch (error) {
                console.error('Error fetching category plants:', error);
                elements.treeLoading.style.display = 'none';
            }
        },
        
        async fetchPlantDetail(plantId) {
            try {
                const response = await fetch(`${API_BASE}/plant/${plantId}`);
                const data = await response.json();
                return data.plant;
            } catch (error) {
                console.error('Error fetching plant details:', error);
                return null;
            }
        }
    };
    
    // Cart Functions
    const cart = {
        add(plant) {
            const existingItem = state.cart.find(item => item.id === plant.id);
            if (existingItem) {
                showToast('Tree already in cart!');
                return;
            }
            
            const cartItem = {
                id: plant.id,
                name: plant.name,
                price: plant.price || '25.00',
                image: plant.image || DEFAULT_PLANT_IMAGE
            };
            
            state.cart.push(cartItem);
            this.save();
            this.updateUI();
            showToast(`${plant.name} added to cart!`);
        },
        
        remove(id) {
            state.cart = state.cart.filter(item => item.id !== id);
            this.save();
            this.updateUI();
        },
        
        getTotal() {
            return state.cart.reduce((total, item) => {
                return total + parseFloat(item.price || 25);
            }, 0);
        },
        
        save() {
            localStorage.setItem('greenearth-cart', JSON.stringify(state.cart));
        },
        
        updateUI() {
            renderCartItems();
        }
    };
    
    // Render Functions
    function renderCategories() {
        const existingCategories = elements.categoryList.querySelectorAll('.category-btn[data-category]:not([data-category="all"])');
        existingCategories.forEach(btn => btn.remove());
        
        state.categories.forEach(category => {
            const button = document.createElement('button');
            button.className = 'category-btn';
            button.setAttribute('data-category', category.id);
            button.textContent = category.category_name || category.name;
            button.addEventListener('click', () => selectCategory(category.id));
            elements.categoryList.appendChild(button);
        });
    }
    
    function renderPlants() {
        elements.treeGrid.innerHTML = '';
        
        if (state.filteredPlants.length === 0) {
            elements.treeGrid.innerHTML = `
                <div style="grid-column: 1 / -1; text-align: center; padding: 3rem; color: #666;">
                    <h3>No trees found</h3>
                    <p>Try selecting a different category</p>
                </div>
            `;
            return;
        }
        
        state.filteredPlants.forEach(plant => {
            const isInCart = state.cart.some(item => item.id === plant.id);
            const card = createPlantCard(plant, isInCart);
            elements.treeGrid.appendChild(card);
        });
    }
    
    function createPlantCard(plant, isInCart) {
        const card = document.createElement('div');
        card.className = 'tree-card';
        
        const price = plant.price || '25.00';
        const image = plant.image || DEFAULT_PLANT_IMAGE;
        
        card.innerHTML = `
            <div class="tree-image">
                <img src="${image}" alt="${plant.name}" loading="lazy">
            </div>
            <div class="tree-content">
                <h4 class="tree-name">${plant.name}</h4>
                <p class="tree-description">
                    ${plant.description || 'A beautiful tree perfect for reforestation efforts.'}
                </p>
                <div class="tree-info">
                    <span class="tree-type">${plant.category || 'Tree'}</span>
                    <span class="tree-price">৳${price}</span>
                </div>
                <button class="add-to-cart-btn ${isInCart ? 'added' : ''}" 
                        ${isInCart ? 'disabled' : ''}>
                    ${isInCart ? 'Added' : 'Add to Cart'}
                </button>
            </div>
        `;
        
        const nameElement = card.querySelector('.tree-name');
        const addButton = card.querySelector('.add-to-cart-btn');
        
        nameElement.addEventListener('click', () => openPlantModal(plant.id));
        addButton.addEventListener('click', () => {
            if (!isInCart) {
                cart.add(plant);
                addButton.textContent = 'Added';
                addButton.disabled = true;
                addButton.classList.add('added');
            }
        });
        
        return card;
    }
    
    function renderCartItems() {
        if (state.cart.length === 0) {
            elements.cartEmpty.style.display = 'block';
            elements.cartItems.style.display = 'none';
            elements.cartTotalSection.style.display = 'none';
            return;
        }
        
        elements.cartEmpty.style.display = 'none';
        elements.cartItems.style.display = 'block';
        elements.cartTotalSection.style.display = 'block';
        
        elements.cartItems.innerHTML = '';
        
        state.cart.forEach(item => {
            const cartItem = document.createElement('div');
            cartItem.className = 'cart-item';
            
            cartItem.innerHTML = `
                <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                <div class="cart-item-details">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">৳${item.price}</div>
                </div>
                <button class="cart-item-remove">
                    <i class="fas fa-times"></i>
                </button>
            `;
            
            const removeBtn = cartItem.querySelector('.cart-item-remove');
            removeBtn.addEventListener('click', () => {
                cart.remove(item.id);
                showToast(`${item.name} removed from cart`);
                renderPlants();
            });
            
            elements.cartItems.appendChild(cartItem);
        });
        
        const total = cart.getTotal();
        elements.cartTotal.textContent = `৳${total.toFixed(2)}`;
    }
    
    function selectCategory(categoryId) {
        state.currentCategory = categoryId;
        
        const allButtons = document.querySelectorAll('.category-btn');
        allButtons.forEach(btn => btn.classList.remove('active'));
        
        const activeButton = categoryId === 'all' 
            ? document.querySelector('.category-btn[data-category="all"]')
            : document.querySelector(`.category-btn[data-category="${categoryId}"]`);
        
        if (activeButton) {
            activeButton.classList.add('active');
        }
        
        if (categoryId === 'all') {
            state.filteredPlants = state.plants;
            renderPlants();
        } else {
            api.fetchPlantsByCategory(categoryId);
        }
    }
    
    async function openPlantModal(plantId) {
        const plant = await api.fetchPlantDetail(plantId);
        if (!plant) return;
        
        state.selectedPlant = plant;
        renderModal(plant);
        elements.modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
    
    function closeModal() {
        elements.modal.classList.remove('active');
        document.body.style.overflow = '';
        state.selectedPlant = null;
    }
    
    function renderModal(plant) {
        const isInCart = state.cart.some(item => item.id === plant.id);
        const price = plant.price || '25.00';
        const image = plant.image || DEFAULT_PLANT_IMAGE;
        
        elements.modalBody.innerHTML = `
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; align-items: start;">
                <div>
                    <img src="${image}" alt="${plant.name}" 
                         style="width: 100%; height: 250px; object-fit: cover; border-radius: 6px;">
                </div>
                <div>
                    <h3 style="font-size: 1.5rem; font-weight: bold; margin-bottom: 1rem; color: var(--primary-green);">${plant.name}</h3>
                    <p style="color: var(--text-light); margin-bottom: 1.5rem; line-height: 1.6;">
                        ${plant.description || 'A beautiful tree perfect for reforestation efforts.'}
                    </p>
                    
                    <div style="margin-bottom: 1.5rem;">
                        <div style="margin-bottom: 0.5rem;">
                            <span style="font-weight: 600;">Category: </span>
                            <span>${plant.category || 'General'}</span>
                        </div>
                        <div style="margin-bottom: 0.5rem;">
                            <span style="font-weight: 600;">Price: </span>
                            <span style="font-size: 1.25rem; font-weight: bold; color: var(--primary-green);">৳${price}</span>
                        </div>
                    </div>
                    
                    <button class="add-to-cart-btn ${isInCart ? 'added' : ''}" 
                            style="width: 100%;" 
                            ${isInCart ? 'disabled' : ''}>
                        ${isInCart ? 'Already in Cart' : 'Add to Cart'}
                    </button>
                </div>
            </div>
        `;
        
        const addButton = elements.modalBody.querySelector('.add-to-cart-btn');
        if (addButton && !isInCart) {
            addButton.addEventListener('click', () => {
                cart.add(plant);
                closeModal();
            });
        }
    }
    
    function handleFormSubmit(event) {
        event.preventDefault();
        
        const formData = new FormData(event.target);
        const data = {
            name: formData.get('name'),
            email: formData.get('email'),
            treeCount: formData.get('treeCount'),
            message: formData.get('message')
        };
        
        if (!data.name || !data.email || !data.treeCount) {
            showToast('Please fill in all required fields');
            return;
        }
        
        showToast(`Thank you ${data.name}! Your request to plant ${data.treeCount} trees has been submitted.`);
        event.target.reset();
    }
    
    function showToast(message) {
        elements.toastMessage.textContent = message;
        elements.toast.classList.add('active');
        
        setTimeout(() => {
            elements.toast.classList.remove('active');
        }, 3000);
    }
    
    function scrollToSection(selector) {
        const element = document.querySelector(selector);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    }
    
    // Event Listeners
    function initEventListeners() {
        if (elements.modalClose) {
            elements.modalClose.addEventListener('click', closeModal);
        }
        if (elements.modalOverlay) {
            elements.modalOverlay.addEventListener('click', closeModal);
        }
        
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && elements.modal.classList.contains('active')) {
                closeModal();
            }
        });
        
        if (elements.treeForm) {
            elements.treeForm.addEventListener('submit', handleFormSubmit);
        }
        
        document.addEventListener('click', (e) => {
            if (e.target.matches('a[href^="#"]')) {
                e.preventDefault();
                const target = e.target.getAttribute('href');
                scrollToSection(target);
            }
        });
        
        document.addEventListener('click', (e) => {
            if (e.target.matches('.category-btn[data-category="all"]')) {
                selectCategory('all');
            }
        });
    }
    
    // Initialize
    function init() {
        initEventListeners();
        cart.updateUI();
        api.fetchCategories();
        api.fetchPlants();
    }
    
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
    
})();