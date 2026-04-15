/**
 * script.js
 * Main JavaScript file for Aura Cafe Landing Page
 */

document.addEventListener('DOMContentLoaded', () => {
    
    /* ==========================================
       1. NAVBAR SCROLL EFFECT
       ========================================== */
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    /* ==========================================
       2. MOBILE MENU TOGGLE
       ========================================== */
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    const toggleIcon = menuToggle.querySelector('i');

    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        
        if (navLinks.classList.contains('active')) {
            toggleIcon.classList.remove('fa-bars');
            toggleIcon.classList.add('fa-xmark');
        } else {
            toggleIcon.classList.remove('fa-xmark');
            toggleIcon.classList.add('fa-bars');
        }
    });

    // Close menu when a link is clicked
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            toggleIcon.classList.remove('fa-xmark');
            toggleIcon.classList.add('fa-bars');
        });
    });

    /* ==========================================
       3. INTERSECTION OBSERVER FOR SCROLL ANIMATIONS
       ========================================== */
    const fadeElements = document.querySelectorAll('.fade-up');

    const fadeObserverOptions = {
        root: null,
        threshold: 0.15, // Trigger when 15% of the element is visible
        rootMargin: "0px 0px -50px 0px"
    };

    const fadeObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Optional: Stop observing once visualized
                observer.unobserve(entry.target);
            }
        });
    }, fadeObserverOptions);

    fadeElements.forEach(element => {
        fadeObserver.observe(element);
    });

    /* ==========================================
       4. PARALLAX EFFECT FOR HERO IMAGE
       ========================================== */
    const parallaxBg = document.querySelector('.parallax-bg');
    
    window.addEventListener('scroll', () => {
        let scrollValue = window.scrollY;
        // Move image slowly to create parallax depth
        if(parallaxBg && scrollValue < window.innerHeight) {
            parallaxBg.style.transform = `translateY(${scrollValue * 0.4}px)`;
        }
    });

    /* ==========================================
       5. REAL CART LOGIC
       ========================================== */
    let cart = [];
    const cartOverlay = document.getElementById('cart-overlay');
    const cartSidebar = document.getElementById('cart-sidebar');
    const closeCartBtn = document.getElementById('close-cart-btn');
    const mainCartBtn = document.querySelector('.cart-btn');
    const cartCountEl = document.querySelector('.cart-count');
    const cartItemsContainer = document.getElementById('cart-items-container');
    const cartTotalAmount = document.getElementById('cart-total-amount');
    const checkoutBtn = document.getElementById('checkout-btn');
    const checkoutFormContainer = document.getElementById('checkout-form-container');
    const checkoutForm = document.getElementById('checkout-form');
    const cancelCheckoutBtn = document.getElementById('cancel-checkout-btn');
    
    // Toggle cart
    mainCartBtn.addEventListener('click', (e) => {
        e.preventDefault();
        openCart();
    });
    
    closeCartBtn.addEventListener('click', closeCart);
    cartOverlay.addEventListener('click', closeCart);
    
    function openCart() {
        cartOverlay.classList.add('active');
        cartSidebar.classList.add('open');
        checkoutFormContainer.classList.add('hidden-section'); // Reset to cart view
    }
    
    function closeCart() {
        cartOverlay.classList.remove('active');
        cartSidebar.classList.remove('open');
    }
    
    function updateCartUI() {
        cartCountEl.textContent = cart.reduce((total, item) => total + item.qty, 0);
        
        if(cart.length === 0) {
            cartItemsContainer.innerHTML = '<div class="empty-cart-msg"><i class="fa-solid fa-basket-shopping fa-3x"></i><p>Your cart is empty.</p></div>';
            cartTotalAmount.textContent = '$0.00';
            checkoutBtn.disabled = true;
            return;
        }
        
        checkoutBtn.disabled = false;
        cartItemsContainer.innerHTML = '';
        let total = 0;
        
        cart.forEach((item, index) => {
            total += item.price * item.qty;
            const itemEl = document.createElement('div');
            itemEl.className = 'cart-item';
            itemEl.innerHTML = `
                <img src="${item.image}" alt="${item.name}" class="cart-item-img">
                <div class="cart-item-details">
                    <div class="cart-item-title">${item.name}</div>
                    <div class="cart-item-price">$${(item.price * item.qty).toFixed(2)}</div>
                    <div class="cart-item-qty">
                        <button class="qty-btn minus-btn" data-index="${index}">-</button>
                        <span>${item.qty}</span>
                        <button class="qty-btn plus-btn" data-index="${index}">+</button>
                        <button class="qty-btn remove-item-btn" data-index="${index}" style="margin-left: 0.5rem;"><i class="fa-solid fa-trash"></i></button>
                    </div>
                </div>
            `;
            cartItemsContainer.appendChild(itemEl);
        });
        
        cartTotalAmount.textContent = `$${total.toFixed(2)}`;
        
        // Attach qty listeners
        document.querySelectorAll('.minus-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const idx = btn.getAttribute('data-index');
                if(cart[idx].qty > 1) { cart[idx].qty--; updateCartUI(); }
            });
        });
        document.querySelectorAll('.plus-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const idx = btn.getAttribute('data-index');
                cart[idx].qty++; updateCartUI();
            });
        });
        document.querySelectorAll('.remove-item-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const idx = btn.getAttribute('data-index');
                cart.splice(idx, 1); updateCartUI();
            });
        });
    }

    function addToCart(itemObj) {
        const existing = cart.find(i => i.name === itemObj.name);
        if(existing) {
            existing.qty++;
        } else {
            cart.push({...itemObj, qty: 1});
        }
        updateCartUI();
        
        cartCountEl.style.transform = "scale(1.5)";
        setTimeout(() => { cartCountEl.style.transform = "scale(1)"; }, 200);
    }
    
    // Remove old listeners and attach to existing hardcoded items
    const existingAddToCartBtns = document.querySelectorAll('.menu-item-card .add-to-cart-quick');
    existingAddToCartBtns.forEach(btn => {
        // Clone and replace to remove inline mock listener set before DOMContentLoaded
        const newBtn = btn.cloneNode(true);
        btn.parentNode.replaceChild(newBtn, btn);
        
        newBtn.addEventListener('click', (e) => {
            e.preventDefault();
            newBtn.style.transform = "scale(0.9)";
            setTimeout(() => { newBtn.style.transform = "scale(1.1)"; setTimeout(() => newBtn.style.transform = "scale(1)", 150); }, 100);
            
            const card = newBtn.closest('.menu-item-card');
            const name = card.querySelector('h3').textContent;
            const price = parseFloat(card.querySelector('.price').textContent.replace('$', ''));
            const image = card.querySelector('img').src;
            addToCart({name, price, image});
        });
    });

    /* ==========================================
       6. CHECKOUT FLOW
       ========================================== */
    checkoutBtn.addEventListener('click', () => {
        cartItemsContainer.classList.add('hidden-section');
        checkoutFormContainer.classList.remove('hidden-section');
        checkoutBtn.style.display = 'none';
        
        const orderTypeSelect = document.getElementById('order-type');
        const tableGroup = document.getElementById('table-number-group');
        
        orderTypeSelect.addEventListener('change', (e) => {
            if(e.target.value === 'takeaway') {
                tableGroup.style.display = 'none';
                document.getElementById('table-num').required = false;
            } else {
                tableGroup.style.display = 'block';
                document.getElementById('table-num').required = true;
            }
        });
    });
    
    cancelCheckoutBtn.addEventListener('click', () => {
        checkoutFormContainer.classList.add('hidden-section');
        cartItemsContainer.classList.remove('hidden-section');
        checkoutBtn.style.display = 'block';
    });
    
    checkoutForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const customerName = document.getElementById('customer-name').value;
        const orderType = document.getElementById('order-type').value;
        const tableNum = document.getElementById('table-num').value;
        
        const newOrder = {
            id: 'ORD-' + Math.floor(1000 + Math.random() * 9000),
            customer: customerName,
            type: orderType,
            table: tableNum,
            items: [...cart],
            total: cart.reduce((acc, item) => acc + (item.price * item.qty), 0),
            status: 'Pending',
            date: new Date().toLocaleString()
        };
        
        let orders = JSON.parse(localStorage.getItem('cafe_orders')) || [];
        orders.push(newOrder);
        localStorage.setItem('cafe_orders', JSON.stringify(orders));
        
        alert(`Order placed successfully! Your order ID is ${newOrder.id}`);
        
        // Reset Cart
        cart = [];
        updateCartUI();
        closeCart();
        checkoutForm.reset();
        checkoutFormContainer.classList.add('hidden-section');
        cartItemsContainer.classList.remove('hidden-section');
        checkoutBtn.style.display = 'block';
        if(adminModal.classList.contains('open')) {
            loadAdminOrders(); // Refresh admin if open
        }
    });

    /* ==========================================
       7. EXPANDING SECTIONS (Story & Menu)
       ========================================== */
    const readMoreBtn = document.getElementById('read-more-story-btn');
    const expandedStory = document.getElementById('expanded-story');

    if(readMoreBtn && expandedStory) {
        readMoreBtn.addEventListener('click', () => {
            expandedStory.classList.toggle('expanded');
            if(expandedStory.classList.contains('expanded')) {
                readMoreBtn.textContent = 'View Less';
            } else {
                readMoreBtn.textContent = 'Read More About Us';
            }
        });
    }

    const viewMenuBtn = document.getElementById('view-full-menu-btn');
    const fullMenuSection = document.getElementById('full-menu-section');
    const menuActionContainer = document.querySelector('.full-menu-action');

    if(viewMenuBtn && fullMenuSection) {
        viewMenuBtn.addEventListener('click', () => {
            fullMenuSection.classList.add('expanded');
            menuActionContainer.style.display = 'none'; // Hide the button once expanded
            renderMenuItems('all'); // Render all items initially
        });
    }

    /* ==========================================
       8. DYNAMIC MENU RENDERING & FILTERING
       ========================================== */
    const menuGrid = document.getElementById('dynamic-menu-grid');
    const tabBtns = document.querySelectorAll('.tab-btn');

    function createMenuItemHTML(item) {
        return `
            <div class="menu-item-card fade-up visible" style="opacity:1; transform:translateY(0);">
                <div class="card-img">
                    <img src="${item.image}" alt="${item.name}">
                    <button class="add-to-cart-quick" aria-label="Add to cart"><i class="fa-solid fa-plus"></i></button>
                </div>
                <div class="card-content">
                    <div class="card-header">
                        <h3>${item.name}</h3>
                        <span class="price">$${item.price.toFixed(2)}</span>
                    </div>
                    <p>${item.description}</p>
                </div>
            </div>
        `;
    }

    function renderMenuItems(category) {
        if(!menuGrid) return;
        
        menuGrid.innerHTML = ''; // Clear current
        
        const filteredItems = category === 'all' 
            ? menuData 
            : menuData.filter(item => item.category === category);
            
        filteredItems.forEach((item, index) => {
            const tempDiv = document.createElement('div');
            tempDiv.innerHTML = createMenuItemHTML(item);
            const card = tempDiv.firstElementChild;
            // Add a slight stagger effect
            card.style.transitionDelay = `${(index % 4) * 50}ms`;
            menuGrid.appendChild(card);
            
            // Attach event listener to newly created add to cart button
            const addBtn = card.querySelector('.add-to-cart-quick');
            addBtn.addEventListener('click', (e) => {
                e.preventDefault();
                addBtn.style.transform = "scale(0.9)";
                setTimeout(() => { addBtn.style.transform = "scale(1.1)"; setTimeout(() => addBtn.style.transform = "scale(1)", 150); }, 100);
                
                addToCart({
                    name: item.name,
                    price: item.price,
                    image: item.image
                });
            });
        });
    }

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            tabBtns.forEach(t => t.classList.remove('active'));
            btn.classList.add('active');
            const category = btn.getAttribute('data-category');
            renderMenuItems(category);
        });
    });

    /* ==========================================
       9. ADMIN DASHBOARD LOGIC
       ========================================== */
    const adminLink = document.getElementById('admin-link');
    const adminModal = document.getElementById('admin-dashboard');
    const closeAdminBtn = document.getElementById('close-admin-btn');
    const adminOrdersGrid = document.getElementById('admin-orders-grid');
    const adminMenuList = document.getElementById('admin-menu-list');
    
    if(adminLink) {
        adminLink.addEventListener('click', (e) => {
            e.preventDefault();
            adminModal.classList.add('open');
            cartOverlay.classList.add('active'); // Reusing overlay
            loadAdminOrders();
        });
    }
    
    if(closeAdminBtn) {
        closeAdminBtn.addEventListener('click', () => {
            adminModal.classList.remove('open');
            cartOverlay.classList.remove('active');
        });
    }
    
    // Close admin on overlay click if admin is open
    cartOverlay.addEventListener('click', (e) => {
        if(adminModal.classList.contains('open') && e.target === cartOverlay) {
            adminModal.classList.remove('open');
            cartOverlay.classList.remove('active');
        }
    });
    
    // Admin Tabs
    const adminTabBtns = document.querySelectorAll('.admin-tab-btn');
    const adminViews = document.querySelectorAll('.admin-view');
    
    adminTabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            adminTabBtns.forEach(b => b.classList.remove('active'));
            adminViews.forEach(v => v.classList.add('hidden-section'));
            adminViews.forEach(v => v.classList.remove('active'));
            
            btn.classList.add('active');
            const target = document.getElementById(`admin-${btn.getAttribute('data-tab')}-view`);
            if(target) {
                target.classList.remove('hidden-section');
                target.classList.add('active');
                if(btn.getAttribute('data-tab') === 'menu') {
                    loadAdminMenu();
                }
            }
        });
    });
    
    function loadAdminOrders() {
        if(!adminOrdersGrid) return;
        const orders = JSON.parse(localStorage.getItem('cafe_orders')) || [];
        
        if(orders.length === 0) {
            adminOrdersGrid.innerHTML = '<p class="empty-msg" style="grid-column: 1/-1; text-align: center;">No active orders right now.</p>';
            return;
        }
        
        adminOrdersGrid.innerHTML = '';
        
        // Sort by pending first
        orders.sort((a,b) => (a.status === 'Pending' ? -1 : 1));
        
        orders.forEach((order) => {
            const itemsHTML = order.items.map(i => `<div>${i.qty}x ${i.name}</div>`).join('');
            
            const card = document.createElement('div');
            card.className = 'order-card';
            card.innerHTML = `
                <div style="display:flex; justify-content:space-between;">
                    <h4>${order.id}</h4>
                    <span class="order-badges" style="background: ${order.status === 'Completed' ? 'rgba(34, 197, 94, 0.2)' : 'rgba(217, 119, 6, 0.2)'}; color: ${order.status === 'Completed' ? '#4ade80' : 'var(--accent)'};">
                        ${order.status}
                    </span>
                </div>
                <p><strong>Customer:</strong> ${order.customer}</p>
                <p><strong>Type:</strong> ${order.type === 'takeaway' ? 'Takeaway' : 'Table ' + order.table}</p>
                <p><strong>Time:</strong> <small>${order.date}</small></p>
                
                <div class="order-items-list mt-4">
                    ${itemsHTML}
                </div>
                
                <div class="order-card-footer">
                    <span class="order-total">$${order.total.toFixed(2)}</span>
                    ${order.status === 'Pending' ? `<button class="btn btn-outline complete-order-btn" data-id="${order.id}" style="padding: 0.5rem 1rem; font-size: 0.9rem;">Mark Done</button>` : `<button class="btn delete-order-btn" data-id="${order.id}" style="padding: 0.5rem 1rem; font-size: 0.9rem; border: 1px solid #ef4444; color: #ef4444;"><i class="fa-solid fa-trash"></i></button>`}
                </div>
            `;
            adminOrdersGrid.appendChild(card);
        });
        
        // Mark Done
        document.querySelectorAll('.complete-order-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = e.target.getAttribute('data-id');
                const pOrders = JSON.parse(localStorage.getItem('cafe_orders')) || [];
                const matched = pOrders.find(o => o.id === id);
                if(matched) matched.status = 'Completed';
                localStorage.setItem('cafe_orders', JSON.stringify(pOrders));
                loadAdminOrders();
            });
        });
        
        // Delete Order
        document.querySelectorAll('.delete-order-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const trgt = e.target.closest('button');
                const id = trgt.getAttribute('data-id');
                let pOrders = JSON.parse(localStorage.getItem('cafe_orders')) || [];
                pOrders = pOrders.filter(o => o.id !== id);
                localStorage.setItem('cafe_orders', JSON.stringify(pOrders));
                loadAdminOrders();
            });
        });
    }

    function loadAdminMenu() {
        const menuView = document.getElementById('admin-menu-view');
        if(!menuView) return;
        
        let html = '<table style="width:100%; border-collapse: collapse; margin-top: 1rem;">';
        html += '<tr style="border-bottom: 1px solid var(--border-glass); text-align: left;"><th style="padding:1rem;">Item</th><th style="padding:1rem;">Category</th><th style="padding:1rem;">Price</th></tr>';
        
        menuData.forEach(item => {
            html += `<tr style="border-bottom: 1px solid rgba(255,255,255,0.05);">
                        <td style="padding:1rem;">${item.name}</td>
                        <td style="padding:1rem;">${item.category}</td>
                        <td style="padding:1rem;">$${item.price.toFixed(2)}</td>
                     </tr>`;
        });
        html += '</table>';
        menuView.innerHTML = html;
    }
});
