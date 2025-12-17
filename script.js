// Shopping Cart Functionality
class ShoppingCart {
    constructor() {
        this.items = JSON.parse(localStorage.getItem('cart')) || [];
        this.updateCartCount();
        this.bindEvents();
    }
    
    addItem(book) {
        const existingItem = this.items.find(item => item.id === book.id);
        
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            this.items.push({
                ...book,
                quantity: 1
            });
        }
        
        this.saveCart();
        this.updateCartCount();
        this.showMessage(`${book.title} added to cart!`);
    }
    
    removeItem(bookId) {
        this.items = this.items.filter(item => item.id !== bookId);
        this.saveCart();
        this.updateCartCount();
        this.renderCart();
    }
    
    updateQuantity(bookId, quantity) {
        const item = this.items.find(item => item.id === bookId);
        if (item) {
            item.quantity = quantity;
            if (quantity <= 0) {
                this.removeItem(bookId);
            }
        }
        this.saveCart();
        this.updateCartCount();
        this.renderCart();
    }
    
    getTotal() {
        return this.items.reduce((total, item) => total + (item.price * item.quantity), 0);
    }
    
    saveCart() {
        localStorage.setItem('cart', JSON.stringify(this.items));
    }
    
    updateCartCount() {
        const count = this.items.reduce((total, item) => total + item.quantity, 0);
        const cartCountElement = document.querySelector('.cart-count');
        if (cartCountElement) {
            cartCountElement.textContent = count;
        }
    }
    
    renderCart() {
        const cartItemsElement = document.getElementById('cartItems');
        const cartTotalElement = document.getElementById('cartTotal');
        
        if (cartItemsElement && cartTotalElement) {
            if (this.items.length === 0) {
                cartItemsElement.innerHTML = '<p style="text-align: center;">Your cart is empty</p>';
                cartTotalElement.textContent = '0.00';
                return;
            }
            
            cartItemsElement.innerHTML = this.items.map(item => `
                <div class="cart-item" data-id="${item.id}">
                    <img src="${item.image}" alt="${item.title}" class="cart-item-img">
                    <div class="cart-item-info">
                        <h4>${item.title}</h4>
                        <p>${item.author}</p>
                        <p>$${item.price.toFixed(2)} x ${item.quantity}</p>
                        <div style="display: flex; align-items: center; gap: 0.5rem; margin-top: 0.5rem;">
                            <button onclick="cart.updateQuantity('${item.id}', ${item.quantity - 1})" style="padding: 0.2rem 0.5rem;">-</button>
                            <span>${item.quantity}</span>
                            <button onclick="cart.updateQuantity('${item.id}', ${item.quantity + 1})" style="padding: 0.2rem 0.5rem;">+</button>
                            <button onclick="cart.removeItem('${item.id}')" style="margin-left: 1rem; color: #e74c3c; background: none; border: none; cursor: pointer;">
                                Remove
                            </button>
                        </div>
                    </div>
                </div>
            `).join('');
            
            cartTotalElement.textContent = this.getTotal().toFixed(2);
        }
    }
    
    bindEvents() {
        // Cart toggle
        const cartButton = document.getElementById('cartButton');
        const cartModal = document.getElementById('cartModal');
        const closeCart = document.getElementById('closeCart');
        const overlay = document.getElementById('overlay');
        
        if (cartButton && cartModal && closeCart && overlay) {
            cartButton.addEventListener('click', () => {
                this.renderCart();
                cartModal.classList.add('active');
                overlay.classList.add('active');
            });
            
            closeCart.addEventListener('click', () => {
                cartModal.classList.remove('active');
                overlay.classList.remove('active');
            });
            
            overlay.addEventListener('click', () => {
                cartModal.classList.remove('active');
                overlay.classList.remove('active');
            });
        }
        
        // Checkout button
        const checkoutBtn = document.getElementById('checkoutBtn');
        if (checkoutBtn) {
            checkoutBtn.addEventListener('click', () => {
                if (this.items.length === 0) {
                    this.showMessage('Your cart is empty!');
                    return;
                }
                
                const total = this.getTotal();
                this.showMessage(`Order placed! Total: $${total.toFixed(2)}`);
                this.items = [];
                this.saveCart();
                this.updateCartCount();
                this.renderCart();
                
                // Close cart
                document.getElementById('cartModal')?.classList.remove('active');
                document.getElementById('overlay')?.classList.remove('active');
            });
        }
    }
    
    showMessage(text) {
        const messageElement = document.getElementById('message');
        if (messageElement) {
            messageElement.textContent = text;
            messageElement.classList.add('active');
            setTimeout(() => {
                messageElement.classList.remove('active');
            }, 3000);
        }
    }
}

// Initialize cart
const cart = new ShoppingCart();

// Book data (in a real app, this would come from a database)
const books = [
    {
        id: '1',
        title: 'The Great Gatsby',
        author: 'F. Scott Fitzgerald',
        price: 12.99,
        image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=500&fit=crop',
        category: 'fiction'
    },
    {
        id: '2',
        title: 'To Kill a Mockingbird',
        author: 'Harper Lee',
        price: 10.99,
        image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&h=500&fit=crop',
        category: 'fiction'
    },
    {
        id: '3',
        title: '1984',
        author: 'George Orwell',
        price: 11.99,
        image: 'https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=400&h=500&fit=crop',
        category: 'fiction'
    },
    {
        id: '4',
        title: 'The Hobbit',
        author: 'J.R.R. Tolkien',
        price: 14.99,
        image: 'https://images.unsplash.com/photo-1621351183012-e2f9972dd9bf?w=400&h=500&fit=crop',
        category: 'fantasy'
    },
    {
        id: '5',
        title: 'Pride and Prejudice',
        author: 'Jane Austen',
        price: 9.99,
        image: 'https://images.unsplash.com/photo-1541963463532-d68292c34b19?w=400&h=500&fit=crop',
        category: 'classic'
    }
];

// Initialize book listings
document.addEventListener('DOMContentLoaded', function() {
    // Render books on books page
    const bookGrid = document.getElementById('bookGrid');
    if (bookGrid) {
        bookGrid.innerHTML = books.map(book => `
            <div class="book-card">
                <img src="${book.image}" alt="${book.title}" class="book-img">
                <div class="book-info">
                    <h3>${book.title}</h3>
                    <p class="author">${book.author}</p>
                    <p class="price">$${book.price.toFixed(2)}</p>
                    <button onclick="cart.addItem(${JSON.stringify(book).replace(/"/g, '&quot;')})" class="btn">
                        Add to Cart
                    </button>
                </div>
            </div>
        `).join('');
    }
    
    // Search functionality
    const searchInput = document.getElementById('searchInput');
    const categoryFilter = document.getElementById('categoryFilter');
    const sortFilter = document.getElementById('sortFilter');
    const searchButton = document.getElementById('searchButton');
    
    if (searchButton) {
        searchButton.addEventListener('click', performSearch);
    }
    
    function performSearch() {
        if (!bookGrid) return;
        
        let filteredBooks = [...books];
        
        // Filter by search term
        const searchTerm = searchInput ? searchInput.value.toLowerCase() : '';
        if (searchTerm) {
            filteredBooks = filteredBooks.filter(book => 
                book.title.toLowerCase().includes(searchTerm) || 
                book.author.toLowerCase().includes(searchTerm)
            );
        }
        
        // Filter by category
        const category = categoryFilter ? categoryFilter.value : '';
        if (category) {
            filteredBooks = filteredBooks.filter(book => book.category === category);
        }
        
        // Sort
        const sort = sortFilter ? sortFilter.value : '';
        if (sort === 'price-low') {
            filteredBooks.sort((a, b) => a.price - b.price);
        } else if (sort === 'price-high') {
            filteredBooks.sort((a, b) => b.price - a.price);
        }
        
        // Render filtered books
        bookGrid.innerHTML = filteredBooks.map(book => `
            <div class="book-card">
                <img src="${book.image}" alt="${book.title}" class="book-img">
                <div class="book-info">
                    <h3>${book.title}</h3>
                    <p class="author">${book.author}</p>
                    <p class="price">$${book.price.toFixed(2)}</p>
                    <button onclick="cart.addItem(${JSON.stringify(book).replace(/"/g, '&quot;')})" class="btn">
                        Add to Cart
                    </button>
                </div>
            </div>
        `).join('');
    }
    
    // Sell form submission
    const sellForm = document.getElementById('sellForm');
    if (sellForm) {
        sellForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = {
                title: document.getElementById('bookTitle').value,
                author: document.getElementById('author').value,
                price: parseFloat(document.getElementById('price').value),
                condition: document.getElementById('condition').value,
                description: document.getElementById('description').value
            };
            
            // In a real app, you would send this to a server
            console.log('Book submitted:', formData);
            
            // Show success message
            cart.showMessage('Book listing submitted successfully! We\'ll review it soon.');
            
            // Reset form
            this.reset();
        });
    }
    
    // Contact form submission
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            cart.showMessage('Message sent successfully! We\'ll get back to you soon.');
            this.reset();
        });
    }
});