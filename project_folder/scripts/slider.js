// Cart functionality
function initCart() {
    let cartCount = 0;
    const cartCountElement = document.querySelector('.cart-count');
    const cartButtons = document.querySelectorAll('.add-to-cart');
    
    // Initialize cart from localStorage if available
    if (localStorage.getItem('cartCount')) {
        cartCount = parseInt(localStorage.getItem('cartCount'));
        updateCartCount();
    }
    
    // Add event listeners to all "Add to Cart" buttons
    cartButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Get product info
            const product = this.closest('.product');
            const productName = product.querySelector('.product-title').textContent;
            const productPrice = product.querySelector('.product-price').textContent;
            
            // Add to cart
            cartCount++;
            updateCartCount();
            
            // Save to localStorage
            localStorage.setItem('cartCount', cartCount);
            
            // Show notification
            showCartNotification(productName);
        });
    });
    
    // Update cart count display
    function updateCartCount() {
        cartCountElement.textContent = cartCount;
    }
    
    // Show notification when product is added to cart
    function showCartNotification(productName) {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.innerHTML = `
            <i class="fas fa-check-circle" style="margin-right: 8px; color: var(--success-color);"></i>
            Đã thêm "${productName}" vào giỏ hàng
        `;
        
        // Style the notification
        notification.style.position = 'fixed';
        notification.style.bottom = '20px';
        notification.style.left = '50%';
        notification.style.transform = 'translateX(-50%)';
        notification.style.backgroundColor = 'white';
        notification.style.color = '#333';
        notification.style.padding = '12px 20px';
        notification.style.borderRadius = '4px';
        notification.style.zIndex = '2000';
        notification.style.boxShadow = '0 3px 10px rgba(0, 0, 0, 0.2)';
        notification.style.opacity = '0';
        notification.style.transition = 'opacity 0.3s';
        notification.style.borderLeft = '4px solid var(--success-color)';
        
        // Add to document
        document.body.appendChild(notification);
        
        // Show notification
        setTimeout(() => {
            notification.style.opacity = '1';
        }, 10);
        
        // Hide after 3 seconds
        setTimeout(() => {
            notification.style.opacity = '0';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 3000);
    }
}